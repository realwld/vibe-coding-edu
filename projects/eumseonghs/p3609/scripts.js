const eras = {
  ancient: { icon: '◉', label: 'ANCIENT TABLE · 고대의 식탁', title: '불과 곡물이 바꾼 식사', copy: '농경이 시작되면서 사람들은 곡물을 저장하고 빵과 죽을 만들기 시작했어요. 불을 다루는 법은 재료의 맛과 식사 문화를 크게 바꾸었죠.' },
  medieval: { icon: '❋', label: 'MEDIEVAL TABLE · 중세의 식탁', title: '향신료를 찾아 떠난 긴 여행', copy: '후추와 계피 같은 향신료는 먼 지역을 잇는 교역의 중심이었어요. 향신료를 따라 사람들이 오가며 새로운 재료와 조리법도 함께 퍼졌답니다.' },
  modern: { icon: '✳', label: 'MODERN TABLE · 근대의 식탁', title: '대륙을 건너 만난 새로운 재료', copy: '대항해 시대 이후 토마토와 감자, 옥수수 같은 작물이 바다를 건너 이동했어요. 각 지역의 식탁은 낯선 재료를 만나 조금씩 달라졌죠.' },
  today: { icon: '◎', label: 'TODAY’S TABLE · 오늘의 식탁', title: '전 세계의 맛이 한 식탁에', copy: '이제는 여러 지역의 음식과 조리법을 가까이에서 만날 수 있어요. 오래된 전통과 새로운 아이디어가 함께 오늘의 맛을 만들어가요.' }
};

document.querySelectorAll('.era').forEach((button) => {
  button.addEventListener('click', () => {
    const era = eras[button.dataset.era];
    if (!era) return;
    document.querySelectorAll('.era').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    document.querySelector('.era-detail-icon').textContent = era.icon;
    document.querySelector('.detail-label').textContent = era.label;
    document.querySelector('.era-detail h3').textContent = era.title;
    document.querySelector('.detail-copy').textContent = era.copy;
    document.querySelector('.detail-link').setAttribute('aria-label', `${button.querySelector('.era-name').textContent} 관련 이야기 보기`);
    document.querySelector('.era-detail').setAttribute('aria-labelledby', button.id);
  });
});

const tabs = [...document.querySelectorAll('.era')];
const panel = document.querySelector('.era-detail');
panel.id = 'era-panel'; panel.setAttribute('role', 'tabpanel');
tabs.forEach((tab, index) => {
  tab.id = `era-tab-${index}`;
  tab.setAttribute('aria-controls', panel.id);
  tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
  tab.addEventListener('keydown', event => {
    let target;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') target = 0;
    if (event.key === 'End') target = tabs.length - 1;
    if (target !== undefined) { event.preventDefault(); tabs[target].focus(); tabs[target].click(); }
  });
});
panel.setAttribute('aria-labelledby', tabs[0].id);
