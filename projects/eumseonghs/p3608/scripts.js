const steps = [
  { icon: '☁', title: '어깨에 들어간 힘을<br>슬쩍 내려놓아요.', copy: '숨을 천천히 들이마시고, 내쉬면서 어깨를 툭.', label: '서두르지 않아도 돼요' },
  { icon: '◌', title: '머릿속 생각 하나를<br>구름에 실어 보내요.', copy: '지금 붙잡고 있던 생각, 잠깐 내려놔도 괜찮아요.', label: '구름은 잘 받아줍니다' },
  { icon: '☼', title: '좋아요, 창문이 열렸어요.', copy: '물 한 모금 마시고, 맑아진 마음으로 천천히 돌아가요.', label: '오늘도 충분히 잘했어요' }
];

let current = 0;
const title = document.querySelector('#prompt-title');
const copy = document.querySelector('#prompt-copy');
const icon = document.querySelector('#prompt-icon');
const count = document.querySelector('#step-count');
const fill = document.querySelector('#progress-fill');
const label = document.querySelector('#timer-label');
const button = document.querySelector('#next-step');

button.addEventListener('click', () => {
  current = (current + 1) % steps.length;
  const step = steps[current];
  title.innerHTML = step.title;
  copy.textContent = step.copy;
  icon.textContent = step.icon;
  count.textContent = `0${current + 1} / 03`;
  fill.style.width = `${((current + 1) / steps.length) * 100}%`;
  label.textContent = step.label;
  button.innerHTML = current === steps.length - 1 ? '처음부터 <span aria-hidden="true">↻</span>' : '다음으로 <span aria-hidden="true">→</span>';
});

function restartRitual() {
  current = 0;
  const step = steps[0];
  title.innerHTML = step.title;
  copy.textContent = step.copy;
  icon.textContent = step.icon;
  count.textContent = '01 / 03';
  fill.style.width = `${100 / steps.length}%`;
  label.textContent = step.label;
  button.innerHTML = '다음으로 <span aria-hidden="true">→</span>';
}
document.querySelectorAll('a[href="#ritual"]').forEach(link => link.addEventListener('click', restartRitual));
restartRitual();
