const welcome = document.querySelector('#welcome');
const conversation = document.querySelector('#conversation');
const messages = document.querySelector('#messages');
const questionInput = document.querySelector('#question-input');
const followupInput = document.querySelector('#followup-input');
const conversationHistory = [];
let activeRequest = null;
function setBusy(busy) {
  for (const field of [questionInput, followupInput]) field.disabled = busy;
  document.querySelectorAll('#send-button, #followup-send, [data-question]').forEach(button => { button.disabled = busy; });
  messages.setAttribute('aria-busy', String(busy));
}
const previewOnly = location.hostname.endsWith('.github.io');
if (previewOnly) {
  const note = document.createElement('p');
  note.className = 'preview-notice';
  note.textContent = '화면 미리보기입니다. 질문 답변은 별도 서버에서 실행할 수 있습니다. 이 배포본에서는 질문이 전송되지 않습니다.';
  welcome.prepend(note);
  setBusy(true);
}

function addMessage(text, isUser, citations = [], record = true) {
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
    if (record) conversationHistory.push({ role: 'assistant', content: text });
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
  if (previewOnly || activeRequest) return;
  const question = value.trim();
  if (!question) { input.focus(); return; }
  const controller = new AbortController();
  activeRequest = controller;
  welcome.classList.add('hidden');
  conversation.classList.remove('hidden');
  addMessage(question, true);
  input.value = '';
  const pending = document.createElement('div');
  pending.className = 'message assistant pending';
  pending.textContent = '성경 본문을 찾아 답을 정리하고 있어…';
  messages.append(pending);
  messages.scrollTop = messages.scrollHeight;
  setBusy(true);
  const timeout = setTimeout(() => controller.abort(), 60000);
  try {
    const response = await fetch('./api/ask', {
      method: 'POST', signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history: conversationHistory.slice(0, -1).slice(-10) })
    });
    if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('질문 서버에 연결할 수 없어요. 서버가 실행 중인지 확인해 주세요.');
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '답변을 가져오지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    if (typeof result.answer !== 'string' || !result.answer.trim()) throw new Error('답변이 비어 있어요. 다시 시도해 주세요.');
    if (activeRequest !== controller) return;
    pending.remove();
    addMessage(result.answer, false, Array.isArray(result.citations) ? result.citations : []);
  } catch (error) {
    if (activeRequest !== controller) return;
    pending.remove();
    addMessage(error.name === 'AbortError' ? '응답 대기 시간이 길어졌어요. 잠시 뒤 다시 시도해 주세요.' : error.message || '서버에 연결할 수 없어요.', false, [], false);
    input.value = question;
  } finally {
    clearTimeout(timeout);
    if (activeRequest === controller) {
      activeRequest = null;
      setBusy(false);
      input.focus();
      messages.scrollTop = messages.scrollHeight;
    }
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
  if (activeRequest) { activeRequest.abort(); activeRequest = null; }
  setBusy(previewOnly);
  conversation.classList.add('hidden');
  welcome.classList.remove('hidden');
  messages.replaceChildren();
  conversationHistory.length = 0;
  questionInput.value = '';
  questionInput.focus();
  window.scrollTo({top: 0, behavior: 'smooth'});
});
