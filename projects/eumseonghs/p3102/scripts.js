const welcome = document.querySelector('#welcome');
const conversation = document.querySelector('#conversation');
const messages = document.querySelector('#messages');
const questionInput = document.querySelector('#question-input');
const followupInput = document.querySelector('#followup-input');
const conversationHistory = [];

function addMessage(text, isUser, citations = []) {
  const node = document.createElement('div');
  node.className = `message ${isUser ? 'user' : 'assistant'}`;
  if (isUser) {
    node.textContent = text;
    conversationHistory.push({ role: 'user', content: text });
  } else {
    const label = document.createElement('span');
    label.className = 'message-label';
    label.textContent = '곁의 답변';
    const body = document.createElement('div');
    body.className = 'answer-text';
    body.textContent = text;
    node.append(label, body);
    conversationHistory.push({ role: 'assistant', content: text });
    if (citations.length) {
      const sources = document.createElement('div');
      sources.className = 'scripture-sources';
      const heading = document.createElement('strong');
      heading.textContent = '확인한 성경 본문 · KDV';
      sources.append(heading);
      for (const citation of citations) {
        const item = document.createElement('div');
        item.className = 'scripture-quote';
        const reference = document.createElement('strong');
        reference.textContent = citation.reference;
        const verse = document.createElement('span');
        verse.textContent = citation.text;
        item.append(reference, verse);
        sources.append(item);
      }
      node.append(sources);
    }
  }
  messages.append(node);
}

async function ask(value, input) {
  const question = value.trim();
  if (!question) { input.focus(); return; }
  welcome.classList.add('hidden');
  conversation.classList.remove('hidden');
  addMessage(question, true);
  input.value = '';
  const pending = document.createElement('div');
  pending.className = 'message assistant pending';
  pending.textContent = '성경 본문을 찾아 답을 정리하고 있어…';
  messages.append(pending);
  messages.scrollTop = messages.scrollHeight;
  input.disabled = true;

  try {
    const response = await fetch('./api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history: conversationHistory.slice(0, -1).slice(-10) })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '답변을 가져오지 못했어. 잠시 뒤 다시 시도해 줘.');
    pending.remove();
    addMessage(result.answer, false, result.citations || []);
  } catch (error) {
    pending.remove();
    addMessage(error.message || '서버에 연결할 수 없어. 사이트 서버가 실행 중인지 확인해 줘.', false);
  } finally {
    input.disabled = false;
    input.focus();
    messages.scrollTop = messages.scrollHeight;
  }
}

document.querySelector('#send-button').addEventListener('click', () => ask(questionInput.value, questionInput));
document.querySelector('#followup-send').addEventListener('click', () => ask(followupInput.value, followupInput));
for (const input of [questionInput, followupInput]) input.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); ask(input.value, input); }
});
document.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => {
  ask(button.dataset.question, button.closest('#followup') ? followupInput : questionInput);
}));
document.querySelector('#new-chat').addEventListener('click', () => {
  conversation.classList.add('hidden');
  welcome.classList.remove('hidden');
  messages.replaceChildren();
  conversationHistory.length = 0;
  questionInput.value = '';
  questionInput.focus();
  window.scrollTo({top: 0, behavior: 'smooth'});
});
