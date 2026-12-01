(() => {
  const form = document.querySelector('#idea-form');
  const result = document.querySelector('#result');
  const keywordInput = document.querySelector('#keyword');
  const count = document.querySelector('#char-count');
  const categories = {
    character: { label: '캐릭터', symbol: '✳', word: 'a quiet\nlittle dream', ideas: [
      ['달을 수집하는 아이', '주머니에 작은 달 조각을 모으는 아이. 오늘은 가장 오래된 달을 꺼내 빛을 비춰본다.', '인물을 화면 한쪽 아래에 작게 두고, 위쪽에 커다란 달의 여백을 남기는 로우 앵글.', '짙은 남색 위로 은빛 달빛. 손끝과 유리병에만 옅은 노란 빛.', '달 조각마다 다른 표정과 날짜를 새겨 수집의 시간을 보여준다.'],
      ['비밀 정원을 돌보는 우체부', '아무도 찾지 않는 온실로 매일 편지와 씨앗을 배달하는 사람.', '반쯤 열린 온실 문 너머로 인물을 바라보는 프레임 인 프레임 구도.', '잎 사이로 스며드는 따뜻한 초록빛과 편지 봉투의 크림색.', '가방 밖으로 삐져나온 씨앗 봉투, 편지에 묻은 흙자국.'],
      ['구름을 수선하는 정비사', '찢어진 구름을 꿰매고 빗방울을 다시 채우는 작은 정비사의 하루.', '커다란 구름을 올려다보는 아래쪽 시점. 인물은 화면 가장자리에 배치.', '먹구름의 회청색과 바늘 끝에 맺힌 작은 코랄빛.', '실타래에 걸린 빗방울과 구름에 남은 바느질 자국.']
    ] },
    background: { label: '배경', symbol: '⌂', word: 'somewhere\nunknown', ideas: [
      ['새벽 세 시의 온실', '잠든 도시 한가운데, 혼자 불을 밝힌 온실에서 식물들이 밤의 숨을 고른다.', '온실의 반복되는 아치 너머로 시선을 이끄는 중앙 소실점 구도.', '유리창 밖의 푸른 새벽과 안쪽 식물등의 연둣빛 대비.', '유리창에 맺힌 물방울마다 다른 작은 풍경이 비친다.'],
      ['바다 위에 놓인 기차역', '기차를 기다리는 사람은 없고, 플랫폼 끝에는 파도만 천천히 도착한다.', '플랫폼 선을 대각선으로 길게 뻗어 먼 수평선으로 시선을 연결.', '안개 낀 청록색과 역 안의 오래된 호박색 조명.', '젖은 승차권이 바람에 움직이고 표지판 글자는 바래 있다.'],
      ['구름 아래 잠긴 골목', '비가 그친 뒤 골목 위에 낮게 내려앉은 구름 사이로 창문들이 깨어난다.', '골목 끝을 작게 잡고 양쪽 건물의 큰 형태로 깊이를 만드는 원근 구도.', '젖은 아스팔트의 남보라색과 창문마다 다른 주황빛.', '전깃줄에 걸린 작은 종이배 하나가 바람을 기다린다.']
    ] },
    object: { label: '사물', symbol: '◇', word: 'things with\na story', ideas: [
      ['기억을 담는 유리병', '오래된 방의 빛과 소리를 한 병씩 모아둔 수집가의 책상.', '병 하나를 크게 클로즈업하고 뒤쪽 병들은 흐릿하게 겹치는 구도.', '유리 가장자리의 차가운 반사광과 병 속에 갇힌 따뜻한 노을빛.', '라벨마다 날짜 대신 짧은 감각의 문장이 손글씨로 적혀 있다.'],
      ['주인을 기다리는 우산', '비가 오지 않는 날에도 현관 한쪽에서 조용히 바깥을 기다리는 우산.', '우산을 화면 중앙에 세우고 바닥의 긴 그림자를 대각선으로 놓는다.', '회색빛 공간 안에서 우산 손잡이의 선명한 붉은색 하나.', '우산 끝에 맺힌 물방울 하나에 창밖의 맑은 하늘이 비친다.'],
      ['작은 행성의 손목시계', '초침이 한 바퀴 돌 때마다 다르게 자라는 아주 작은 행성의 시계.', '시계판을 행성처럼 정면에 두고 초침의 궤적을 원으로 강조한다.', '어두운 배경과 금빛 금속, 시계판의 깊은 청록색.', '숫자 대신 작은 산맥과 바다가 시간의 눈금처럼 둘러싸고 있다.']
    ] }
  };
  const moods = {
    dreamy: { label: '몽환적인', composition: ['위에서 아래를 내려다보는 하이 앵글 반측면 구도', '중앙에서 살짝 벗어난 비대칭 구도와 넉넉한 여백', '가까운 대상을 크게 두고 배경을 부드럽게 겹치는 구도'], color: ['보랏빛 그림자와 흐린 달빛의 은색', '연보라와 옅은 민트, 빛바랜 크림색', '푸른 회색 위에 번지는 연분홍빛'] },
    calm: { label: '고요한', composition: ['수평선을 화면 아래에 두고 넓은 하늘을 담는 구도', '정면 시점의 안정적인 중앙 구도', '시선을 천천히 안쪽으로 이끄는 대칭 구도'], color: ['채도를 낮춘 세이지 그린과 따뜻한 회색', '안개 낀 청록색과 부드러운 백색광', '짙은 남색과 희미한 아이보리'] },
    vivid: { label: '선명한', composition: ['강한 사선을 따라 시선이 움직이는 역동적인 구도', '대상을 화면 가까이 당긴 과감한 클로즈업', '전경과 배경을 크게 나누는 로우 앵글 구도'], color: ['짙은 배경에 라임과 코랄을 선명하게', '강한 청색과 오렌지의 보색 대비', '진한 자주색 위에 레몬빛 하이라이트'] },
    mysterious: { label: '신비로운', composition: ['어두운 전경 너머로 장면을 엿보는 프레임 구도', '중심을 비워두고 단서를 가장자리에 배치', '안개 속 소실점을 향해 깊어지는 원근 구도'], color: ['먹색과 딥그린, 한 점의 금빛', '푸른 검정과 희미한 보랏빛 안개', '차가운 회청색에 작은 호박색 광원'] },
    warm: { label: '따뜻한', composition: ['눈높이에서 가까이 바라보는 편안한 시점', '인물을 화면 한쪽에 두고 공간을 함께 담는 구도', '둥근 형태를 중심에 모은 부드러운 구도'], color: ['꿀빛 조명과 짙은 올리브 그린', '테라코타와 크림색, 부드러운 갈색', '노을빛 오렌지와 차분한 적갈색'] }
  };
  let category = 'character';
  let mood = 'dreamy';
  let lastIndex = -1;
  let current = null;
  document.querySelectorAll('.choice').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    document.querySelectorAll('.choice').forEach(item => { const selected = item === button; item.classList.toggle('selected', selected); item.setAttribute('aria-pressed', String(selected)); });
  }));
  document.querySelectorAll('.mood').forEach(button => button.addEventListener('click', () => {
    mood = button.dataset.mood;
    document.querySelectorAll('.mood').forEach(item => { const selected = item === button; item.classList.toggle('selected', selected); item.setAttribute('aria-pressed', String(selected)); });
  }));
  keywordInput.addEventListener('input', () => { count.textContent = String(keywordInput.value.length); });
  function pick(length, previous) { if (length < 2) return 0; let index = Math.floor(Math.random() * length); while (index === previous) index = Math.floor(Math.random() * length); return index; }
  function renderIdea() {
    const group = categories[category];
    const index = pick(group.ideas.length, lastIndex);
    lastIndex = index;
    const idea = group.ideas[index];
    const feeling = moods[mood];
    const keyword = keywordInput.value.trim();
    current = { category: group.label, mood: feeling.label, title: keyword ? `${keyword} — ${idea[0]}` : idea[0], description: idea[1], composition: feeling.composition[index], color: feeling.color[index], detail: idea[4] };
    document.querySelector('#result-category').textContent = current.category;
    document.querySelector('#result-mood').textContent = current.mood;
    document.querySelector('#result-theme').textContent = current.title;
    document.querySelector('#result-description').textContent = current.description;
    document.querySelector('#result-composition').textContent = current.composition;
    document.querySelector('#result-color').textContent = current.color;
    document.querySelector('#result-detail').textContent = current.detail;
    document.querySelector('#result-symbol').textContent = group.symbol;
    document.querySelector('#result-word').innerHTML = group.word.replace('\n', '<br>');
    document.querySelector('#result-index').textContent = String(index + 1).padStart(2, '0');
    result.hidden = false;
    document.querySelector('#copy-status').textContent = '';
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  form.addEventListener('submit', event => { event.preventDefault(); renderIdea(); });
  document.querySelector('#refresh-button').addEventListener('click', renderIdea);
  document.querySelector('#copy-button').addEventListener('click', async event => {
    if (!current) return;
    const text = `주제: ${current.title}\n분야: ${current.category} · 분위기: ${current.mood}\n${current.description}\n구도: ${current.composition}\n빛과 색: ${current.color}\n작은 디테일: ${current.detail}`;
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(text);
      button.innerHTML = '<span aria-hidden="true">✓</span> 복사했어요';
      document.querySelector('#copy-status').textContent = '아이디어를 클립보드에 복사했어요.';
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text; temp.setAttribute('readonly', '');
      temp.style.position = 'fixed'; temp.style.opacity = '0';
      document.body.appendChild(temp); temp.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Explain how to copy manually. */ }
      temp.remove(); button.focus();
      if (copied) {
        button.innerHTML = '<span aria-hidden="true">✓</span> 복사했어요';
        document.querySelector('#copy-status').textContent = '아이디어를 복사했어요.';
      } else document.querySelector('#copy-status').textContent = '자동 복사를 사용할 수 없어요. 결과 내용을 선택한 뒤 직접 복사해 주세요.';
    }
    window.setTimeout(() => { button.innerHTML = '<span aria-hidden="true">▢</span> 아이디어 복사하기'; }, 1800);
  });
})();
