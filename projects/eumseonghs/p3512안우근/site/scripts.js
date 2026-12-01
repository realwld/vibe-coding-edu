const toast = document.querySelector('#toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((item) => item.classList.remove('selected'));
    chip.classList.add('selected');
    const filter = chip.dataset.filter;
    document.querySelectorAll('.trend-card').forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll('.like-button').forEach((button) => {
  button.addEventListener('click', () => {
    const liked = button.dataset.liked === 'true';
    const count = button.querySelector('small');
    count.textContent = Number(count.textContent) + (liked ? -1 : 1);
    button.dataset.liked = String(!liked);
    button.classList.toggle('liked', !liked);
    button.querySelector('span').textContent = liked ? '♡' : '♥';
    if (!liked) notify('마음에 드는 무드를 저장했어요.');
  });
});

document.querySelector('#sortBtn').addEventListener('click', (event) => {
  const grid = document.querySelector('#trend-grid');
  const popular = event.currentTarget.dataset.popular !== 'true';
  event.currentTarget.dataset.popular = String(popular);
  [...grid.children]
    .sort((a, b) => popular ? Number(b.dataset.likes) - Number(a.dataset.likes) : 0)
    .forEach((card) => grid.append(card));
  event.currentTarget.innerHTML = `${popular ? '인기순' : '최신순'} <span>⌄</span>`;
});

document.querySelector('#loadMore').addEventListener('click', () => notify('새로운 스타일 영감을 준비 중이에요.'));
document.querySelector('#shareBtn').addEventListener('click', () => notify('스타일 공유 기능을 곧 만날 수 있어요.'));

const dialog = document.querySelector('#joinDialog');
document.querySelector('#joinBtn').addEventListener('click', () => dialog.showModal());
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#submitEmail').addEventListener('click', () => {
  const input = document.querySelector('#emailInput');
  if (!input.checkValidity() || !input.value.trim()) {
    input.focus();
    input.reportValidity();
    return;
  }
  dialog.close();
  input.value = '';
  notify('MODE에 오신 걸 환영해요!');
});

const menuToggle = document.querySelector('#menuToggle');
menuToggle.addEventListener('click', () => {
  const open = document.querySelector('.main-nav').classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
