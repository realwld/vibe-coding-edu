const DEMO_ROUTES = [
  { destination: '음성터미널', route: '610', direction: '음성공용버스터미널 → 무극버스터미널', stop: '첫차 07:00 · 막차 20:30 · 약 90분 간격', departure: '07:00', schedule: '첫차', platform: '농어촌버스' },
  { destination: '음성터미널', route: '611', direction: '음성공용버스터미널 → 무극버스터미널', stop: '하루 1회 운행', departure: '13:10', schedule: '1회 운행', platform: '농어촌버스' },
  { destination: '음성터미널', route: '612', direction: '음성공용버스터미널 → 무극버스터미널', stop: '하루 1회 운행', departure: '08:00', schedule: '1회 운행', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '07:10', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '08:20', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '09:10', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '09:40', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '12:30', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '15:50', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '17:40', schedule: '운행 시각', platform: '농어촌버스' },
  { destination: '맹동', route: '164', direction: '무극버스터미널 → 맹동 경유 → 진천', stop: '맹동·이주 경유', departure: '20:20', schedule: '막차', platform: '농어촌버스' },
];

const form = document.querySelector('#search-form');
const input = document.querySelector('#destination');
const list = document.querySelector('#result-list');
const count = document.querySelector('#result-count');
const announcement = document.querySelector('#announcement');
const voiceButton = document.querySelector('#voice-button');
const speechToggle = document.querySelector('#speech-toggle');
const speechToggleLabel = document.querySelector('#speech-toggle-label');
let speechEnabled = true;
let speechVolume = 0.8;
let fontScale = 1;
let recognition;

function searchDestination(rawQuery) {
  const query = rawQuery.trim();
  input.value = query;
  if (!query) {
    input.focus();
    announcement.textContent = '도착 장소를 먼저 입력해 주세요.';
    return;
  }
  const normalized = query.replace(/\s+/g, '').toLowerCase();
  const searchKey = normalized.includes('음성') || normalized.includes('무극') ? '음성터미널' : normalized;
  const matches = DEMO_ROUTES.filter(item => item.destination.replace(/\s+/g, '').toLowerCase().includes(searchKey) || searchKey.includes(item.destination.replace(/\s+/g, '').toLowerCase()));
  count.textContent = matches.length ? `${matches.length}개 버스를 찾았습니다` : '검색 결과가 없습니다';
  if (!matches.length) {
    list.innerHTML = `<div class="empty-state"><span class="empty-icon" aria-hidden="true">⌕</span><p>‘${escapeHTML(query)}’에 대한 예시 정보가 없습니다.<br>음성터미널, 무극, 맹동을 검색해 주세요.</p></div>`;
    const message = `${query}에 대한 버스 예시 정보를 찾지 못했습니다. 음성터미널, 무극 또는 맹동을 검색해 주세요.`;
    announcement.textContent = message;
    speak(message);
    return;
  }
  list.innerHTML = matches.map(item => `<article class="bus-card"><div class="route-number" aria-label="${escapeHTML(item.route)}번 버스">${escapeHTML(item.route)}</div><div class="route-info"><strong>${escapeHTML(item.direction)}</strong><p>${escapeHTML(item.stop)} · ${escapeHTML(item.platform)}</p><span class="time-chip">${escapeHTML(item.schedule)}</span></div><div class="route-time"><strong>${escapeHTML(item.departure)}</strong><span>예정 출발</span></div></article>`).join('');
  const message = `${query} 방면 버스 ${matches.length}대를 찾았습니다. ` + matches.map(item => `${item.route}번 버스는 ${item.departure} 출발 예정입니다. ${item.stop}.`).join(' ');
  announcement.textContent = message;
  speak(message);
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function speak(message) {
  if (!speechEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = 'ko-KR';
  utterance.rate = 0.92;
  utterance.volume = speechVolume;
  window.speechSynthesis.speak(utterance);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  searchDestination(input.value);
});
document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => searchDestination(button.dataset.query)));
speechToggle.addEventListener('click', () => {
  speechEnabled = speechToggle.getAttribute('aria-pressed') !== 'true';
  speechToggle.setAttribute('aria-pressed', String(speechEnabled));
  speechToggleLabel.textContent = speechEnabled ? '음성 안내 켜짐' : '음성 안내 꺼짐';
  if (!speechEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  announcement.textContent = speechEnabled ? '음성 안내를 켰습니다.' : '음성 안내를 껐습니다.';
});


const fontLevels = [1, 1.15, 1.3];
const fontSizeLabel = document.querySelector('#font-size-label');
function applyFontScale() {
  document.documentElement.style.setProperty('--text-scale', String(fontScale));
  document.body.classList.remove('font-size-large', 'font-size-xlarge');
  if (fontScale === 1.15) document.body.classList.add('font-size-large');
  if (fontScale === 1.3) document.body.classList.add('font-size-xlarge');
  fontSizeLabel.textContent = fontScale === 1 ? '보통' : fontScale === 1.15 ? '크게' : '더 크게';
  GalleryStorage.set('bus-font-scale', String(fontScale));
}
fontScale = Number(GalleryStorage.get('bus-font-scale')) || 1;
if (!fontLevels.includes(fontScale)) fontScale = 1;
applyFontScale();
document.querySelector('#font-smaller').addEventListener('click', () => {
  fontScale = fontLevels[Math.max(0, fontLevels.indexOf(fontScale) - 1)];
  applyFontScale();
  announcement.textContent = `글씨 크기를 ${fontSizeLabel.textContent}로 조절했습니다.`;
});
document.querySelector('#font-larger').addEventListener('click', () => {
  fontScale = fontLevels[Math.min(fontLevels.length - 1, fontLevels.indexOf(fontScale) + 1)];
  applyFontScale();
  announcement.textContent = `글씨 크기를 ${fontSizeLabel.textContent}로 조절했습니다.`;
});
const volumeInput = document.querySelector('#speech-volume');
const volumeValue = document.querySelector('#volume-value');
const storedVolume = Number(GalleryStorage.get('bus-speech-volume', 80));
speechVolume = Number.isFinite(storedVolume) ? Math.min(100, Math.max(0, storedVolume)) / 100 : 0.8;
volumeInput.value = String(Math.round(speechVolume * 100));
volumeValue.value = `${volumeInput.value}%`;
volumeInput.setAttribute('aria-valuetext', `${volumeInput.value}퍼센트`);
volumeInput.addEventListener('input', () => {
  speechVolume = Number(volumeInput.value) / 100;
  volumeValue.value = `${volumeInput.value}%`;
  volumeInput.setAttribute('aria-valuetext', `${volumeInput.value}퍼센트`);
  GalleryStorage.set('bus-speech-volume', volumeInput.value);
  if (speechEnabled && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    speak('음량을 조절했습니다.');
  }
});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'ko-KR';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => { voiceButton.setAttribute('aria-pressed', 'true'); voiceButton.setAttribute('aria-label', '듣고 있습니다. 음성 검색 중지'); };
  recognition.onend = () => { voiceButton.setAttribute('aria-pressed', 'false'); voiceButton.setAttribute('aria-label', '음성으로 장소 검색'); };
  recognition.onresult = event => searchDestination(event.results[0][0].transcript);
  recognition.onerror = event => { announcement.textContent = event.error === 'not-allowed' ? '마이크 사용 권한을 허용해 주세요.' : '음성을 인식하지 못했습니다. 다시 말씀해 주세요.'; };
  voiceButton.addEventListener('click', () => {
    if (voiceButton.getAttribute('aria-pressed') === 'true') recognition.stop();
    else { try { recognition.start(); } catch { announcement.textContent = '잠시 후 다시 음성 검색을 시도해 주세요.'; } }
  });
} else {
  voiceButton.addEventListener('click', () => {
    announcement.textContent = '이 브라우저에서는 음성 검색을 지원하지 않습니다. 장소를 입력해 주세요.';
  });
  voiceButton.title = '현재 브라우저에서 음성 인식을 지원하지 않습니다';
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
