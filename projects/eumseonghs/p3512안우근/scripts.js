const toast = document.querySelector('#toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
const cards = [...document.querySelectorAll('.trend-card')];
const stored = GalleryStorage.json('mode-saved-styles', []);
const liked = new Set(Array.isArray(stored) ? stored.filter(id => Number.isInteger(id) && id >= 0 && id < cards.length) : []);
let filter = 'all';
let popular = true;
const search = document.querySelector('#styleSearch');
function renderStyles() {
  const term = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const show = (filter === 'all' || card.dataset.category === filter) && card.textContent.toLowerCase().includes(term);
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  const ordered = [...cards].sort((a, b) => popular ? Number(b.dataset.likes) - Number(a.dataset.likes) : cards.indexOf(a) - cards.indexOf(b));
  ordered.forEach(card => document.querySelector('#trend-grid').append(card));
  document.querySelector('#searchEmpty').hidden = visible > 0;
}
function showSaved() {
  const list = document.querySelector('#savedStyles');
  list.replaceChildren();
  if (!liked.size) {
    const item = document.createElement('li');
    item.textContent = '아직 저장한 무드가 없어요.';
    list.append(item);
  }
  cards.forEach((card, index) => {
    if (!liked.has(index)) return;
    const item = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = card.querySelector('h3').textContent;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '저장 해제';
    remove.setAttribute('aria-label', `${text.textContent} 저장 해제`);
    remove.addEventListener('click', () => card.querySelector('.like-button').click());
    item.append(text, remove);
    list.append(item);
  });
}
cards.forEach((card, index) => {
  const button = card.querySelector('.like-button');
  const baseLikes = Number(card.dataset.likes);
  function update() {
    const saved = liked.has(index);
    button.dataset.liked = String(saved);
    button.setAttribute('aria-pressed', String(saved));
    button.classList.toggle('liked', saved);
    button.querySelector('span').textContent = saved ? '♥' : '♡';
    card.dataset.likes = String(baseLikes + Number(saved));
    button.querySelector('small').textContent = card.dataset.likes;
  }
  update();
  button.addEventListener('click', () => {
    if (liked.has(index)) liked.delete(index); else liked.add(index);
    GalleryStorage.set('mode-saved-styles', JSON.stringify([...liked]));
    update();
    renderStyles();
    showSaved();
    notify(liked.has(index) ? '이 브라우저에 무드를 저장했어요.' : '저장을 해제했어요.');
  });
});
document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
  chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach(item => {
      const selected = item === chip;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderStyles();
  });
});
const searchToggle = document.querySelector('.search-toggle');
searchToggle.setAttribute('aria-controls', 'searchPanel');
searchToggle.setAttribute('aria-expanded', 'false');
searchToggle.addEventListener('click', () => {
  const panel = document.querySelector('#searchPanel');
  panel.hidden = !panel.hidden;
  searchToggle.setAttribute('aria-expanded', String(!panel.hidden));
  searchToggle.setAttribute('aria-label', panel.hidden ? '검색 열기' : '검색 닫기');
  if (!panel.hidden) { panel.scrollIntoView({ block: 'center' }); search.focus(); }
  else { search.value = ''; renderStyles(); }
});
search.addEventListener('input', renderStyles);
document.querySelector('#sortBtn').addEventListener('click', event => {
  popular = !popular;
  event.currentTarget.textContent = popular ? '이번 주 인기순' : '등록순';
  renderStyles();
});
document.querySelector('#loadMore').addEventListener('click', () => {
  search.value = '';
  document.querySelector('[data-filter="all"]').click();
  notify(`등록된 스타일 ${cards.length}개를 모두 표시했어요.`);
});
document.querySelector('#shareBtn').addEventListener('click', async () => {
  try {
    if (navigator.share) await navigator.share({ title: document.title, url: location.href });
    else { await navigator.clipboard.writeText(location.href); notify('페이지 주소를 복사했어요.'); }
  } catch (error) {
    if (error.name !== 'AbortError') notify('주소창의 페이지 주소를 복사해 공유해 주세요.');
  }
});
const dialog = document.querySelector('#joinDialog');
document.querySelector('#joinBtn').addEventListener('click', () => { showSaved(); dialog.showModal(); });
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
const menuToggle = document.querySelector('#menuToggle');
function closeMenu() {
  document.querySelector('.main-nav').classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '메뉴 열기');
}
menuToggle.addEventListener('click', () => {
  const open = document.querySelector('.main-nav').classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
renderStyles();
