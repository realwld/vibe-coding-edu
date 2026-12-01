const genres = ['로맨스','로맨스 판타지','판타지','액션','무협','학원','드라마','일상','개그','스릴러','공포','미스터리','추리','SF','스포츠','음악','음식','역사','시대극','성장','힐링','모험','초능력','마법','게임','생존','범죄','복수','가족','직장','동물'];
const catalog = [
  ['로맨스','비 오는 날의 편지','오래된 우편함에서 매주 도착하는 익명의 편지. 답장을 쓰기 시작하며 두 사람의 계절이 바뀐다.','감성 로맨스 · 완결','아련함'],
  ['로맨스','우리 사이의 온도','같은 동아리에서 만난 두 사람, 친구와 연인 사이의 온도를 천천히 알아간다.','청춘 로맨스 · 연재중','설렘'],
  ['로맨스 판타지','달빛 아래 계약결혼','정략결혼으로 만난 두 사람이 서로의 비밀과 마음을 알아가는 궁정 이야기.','궁정 로맨스 · 완결','두근두근'],
  ['로맨스 판타지','악역의 정원','소설 속 악역으로 눈을 뜬 주인공, 운명을 바꾸기 위해 정원을 가꾼다.','빙의 로맨스 · 연재중','반전'],
  ['판타지','마지막 별의 지도','사라진 별을 찾는 견습 지도 제작자와 고대의 수호자가 떠나는 여정.','정통 판타지 · 연재중','웅장함'],
  ['판타지','마법사의 두 번째 생','모든 것을 잃은 대마법사가 과거로 돌아와 새로운 선택을 시작한다.','회귀 판타지 · 완결','카타르시스'],
  ['액션','제로 아워','도시의 정전과 함께 나타난 미지의 존재. 평범한 배달원이 사람들을 구하기 위해 나선다.','도시 액션 · 연재중','긴장감'],
  ['액션','검은 파도','전설의 검을 쥔 신입 경호원이 거대한 조직의 음모에 맞선다.','액션 스릴러 · 완결','속도감'],
  ['무협','청운객잔','객잔을 지키는 젊은 주인이 강호의 고수들과 엮이며 벌어지는 이야기.','정통 무협 · 연재중','호쾌함'],
  ['무협','돌아온 소협','뜻밖의 기연으로 과거의 몸에 깨어난 협객, 이번엔 강호의 균형을 지키려 한다.','회귀 무협 · 완결','통쾌함'],
  ['학원','우리 반 탐정단','사소한 교실 사건을 해결하던 친구들이 학교의 오래된 수수께끼를 발견한다.','학원 추리 · 연재중','재미'],
  ['학원','방과 후 밴드부','서툰 신입 부원들이 첫 공연을 준비하며 진짜 친구가 되어가는 청춘물.','학원 드라마 · 완결','청량함'],
  ['드라마','여름의 기록','작은 해변 마을로 돌아온 사진가가 오래된 가족의 이야기를 마주한다.','휴먼 드라마 · 완결','여운'],
  ['드라마','세 번째 면접','취업 준비생들의 오늘과 내일을 현실적인 시선으로 담은 이야기.','휴먼 드라마 · 연재중','공감'],
  ['일상','고양이와 커피 한 잔','동네 카페와 단골 고양이가 선물하는 느긋하고 다정한 하루.','일상 힐링 · 연재중','포근함'],
  ['일상','월요일 사용법','매주 월요일을 힘겹게 시작하는 직장인의 소소한 생존기.','직장 일상 · 완결','유쾌함'],
  ['개그','용사님 잠시만요','세상을 구하러 가는 길마다 엉뚱한 민원을 만나는 용사 파티.','코믹 판타지 · 연재중','웃음'],
  ['개그','천재는 출근 중','회사에서 천재로 오해받은 신입의 기상천외한 오피스 코미디.','오피스 코미디 · 완결','빵 터짐'],
  ['스릴러','새벽 네 시의 목격자','매일 같은 시간 들리는 소리를 추적하던 이웃이 예상 못 한 진실에 다가간다.','심리 스릴러 · 연재중','몰입감'],
  ['스릴러','빈 방의 규칙','새 아파트의 입주자들에게 전달된 이상한 규칙, 하나씩 어길 때마다 사건이 생긴다.','미스터리 스릴러 · 완결','소름'],
  ['공포','폐교 방송실','철거를 앞둔 학교에 들어간 영상 동아리, 꺼진 방송실에서 목소리가 들린다.','학교 괴담 · 완결','오싹함'],
  ['공포','수요일의 손님','작은 숙박업소에 매주 찾아오는 손님은 늘 같은 방을 고집한다.','생활 공포 · 연재중','으스스함'],
  ['미스터리','유리 온실의 비밀','주인 없는 온실에서 발견된 식물 표본이 오래된 실종 사건을 가리킨다.','미스터리 드라마 · 완결','궁금증'],
  ['추리','열한 번째 단서','현장의 작은 흔적을 놓치지 않는 기록광과 형사가 풀어가는 사건들.','수사 추리 · 연재중','치밀함'],
  ['SF','달 기지 2049','달 기지의 통신이 끊긴 뒤, 지구와 마지막 생존자가 진실을 좇는다.','우주 SF · 완결','스케일'],
  ['스포츠','코트 위의 약속','해체 직전의 농구부가 전국 대회를 목표로 다시 뭉친다.','스포츠 성장 · 연재중','뜨거움'],
  ['음악','우리들의 첫 소절','각자 다른 이유로 음악을 시작한 친구들이 한 팀으로 무대에 선다.','음악 청춘 · 완결','벅참'],
  ['음식','오늘의 작은 식탁','제철 재료로 만든 한 끼와 그 음식을 찾은 사람들의 사연.','푸드 힐링 · 연재중','따뜻함'],
  ['역사','왕도의 기록관','기록관 견습생이 역사책에 적히지 않은 궁궐의 진실을 찾는다.','역사 미스터리 · 완결','흥미진진'],
  ['시대극','바람 부는 한양','전통 공방을 이어받은 장인과 여행객이 만나는 조선의 어느 봄날.','시대극 로맨스 · 연재중','정취'],
  ['성장','열일곱의 체크포인트','작은 목표를 하나씩 이뤄가며 자신만의 속도를 찾는 학생의 이야기.','청소년 성장 · 완결','응원'],
  ['힐링','숲속 우체국','숲마을 우체국에서 편지를 배달하며 상처받은 마음을 보듬는다.','힐링 판타지 · 완결','평온함'],
  ['모험','바다 끝 탐험대','미지의 섬을 향해 떠난 탐험대가 지도에 없는 세계와 만난다.','해양 모험 · 연재중','두근거림'],
  ['초능력','나만 들리는 신호','사람들의 감정을 색으로 보는 능력을 가진 주인공의 선택과 성장.','초능력 드라마 · 연재중','신선함'],
  ['마법','마녀의 수습 일지','아직 주문이 서툰 견습 마녀가 마을의 작은 고민을 해결한다.','마법 판타지 · 완결','사랑스러움'],
  ['게임','로그아웃 불가','가상현실 게임 속에서 깨어난 길드원들이 숨겨진 퀘스트에 도전한다.','게임 판타지 · 연재중','박진감'],
  ['생존','안개 구역','도시를 뒤덮은 안개 속에서 생존자들이 안전 구역을 찾아 나선다.','재난 생존 · 완결','숨막힘'],
  ['범죄','회색 지대','사라진 증거를 쫓는 보험 조사관이 예상 밖의 범죄 조직을 파헤친다.','범죄 드라마 · 연재중','묵직함'],
  ['복수','그날의 이름','누명을 쓰고 모든 걸 잃은 주인공이 자신의 이름을 되찾기 위해 돌아온다.','복수 스릴러 · 완결','통쾌함'],
  ['가족','우리 집 식탁','서로 다른 세대가 한집에 살며 조금씩 가족이 되어가는 이야기.','가족 드라마 · 완결','뭉클함'],
  ['직장','퇴근은 미정','기상천외한 업무 요청 속에서도 자기만의 기준을 지키려는 회사원들.','오피스 코미디 · 연재중','현실웃음'],
  ['동물','작은 발자국 병원','동물 병원의 수의사와 보호자들이 만나는 따뜻한 에피소드.','동물 힐링 · 완결','다정함']
];
const grid = document.querySelector('#genreGrid');
const selected = new Set();
const pickButton = document.querySelector('#pickButton');
const hint = document.querySelector('#selectionHint');
let lastResults = [];
genres.forEach((genre, index) => {
  const button = document.createElement('button');
  button.className = 'genre-button'; button.type = 'button'; button.dataset.genre = genre;
  button.setAttribute('aria-pressed', 'false');
  button.innerHTML = `<span>${String(index + 1).padStart(2, '0')}　${genre}</span><span class="check" aria-hidden="true">✓</span>`;
  button.addEventListener('click', () => {
    if (selected.has(genre)) selected.delete(genre); else selected.add(genre);
    button.classList.toggle('selected', selected.has(genre));
    button.setAttribute('aria-pressed', String(selected.has(genre)));
    document.querySelector('#genreCount').textContent = selected.size ? `${selected.size} / 31` : '31';
    pickButton.disabled = selected.size === 0;
    hint.textContent = selected.size ? `${[...selected].join(', ')} 장르를 선택했어요.` : '장르를 선택하면 추천이 시작돼요.';
  });
  grid.append(button);
});
function showRecommendations(reshuffle = false) {
  if (!selected.size) return;
  const matches = catalog.filter(item => selected.has(item[0]));
  const pool = matches.length ? matches : catalog;
  // Fisher–Yates keeps selection unbiased; use another set when alternatives exist.
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  let next = shuffled.slice(0, 3);
  if (reshuffle && pool.length > next.length && next.every(item => lastResults.includes(item))) {
    const alternative = pool.find(item => !lastResults.includes(item));
    next[next.length - 1] = alternative;
  }
  lastResults = next;
  const colors = ['#c9d9ff','#d9d0ff','#ffe0ba'];
  document.querySelector('#cardGrid').innerHTML = lastResults.map((item, i) => `<article class="webtoon-card" style="--tint:${colors[i%3]}"><div class="card-top"><span class="card-genre">${item[0]}</span><span class="card-score">PICK 0${i+1}</span></div><h3>${item[1]}</h3><p>${item[2]}</p><span class="card-bottom">${item[3]}　·　${item[4]}</span></article>`).join('');
  document.querySelector('#resultCount').textContent = `${[...selected].join(' · ')} 기반 추천`;
  document.querySelector('#results').hidden = false;
  document.querySelector('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
pickButton.addEventListener('click', () => showRecommendations());
document.querySelector('#againButton').addEventListener('click', () => showRecommendations(true));
document.querySelector('#resetButton').addEventListener('click', () => {
  selected.clear();
  document.querySelectorAll('.genre-button').forEach(button => { button.classList.remove('selected'); button.setAttribute('aria-pressed','false'); });
  document.querySelector('#genreCount').textContent = '31'; pickButton.disabled = true;
  hint.textContent = '장르를 선택하면 추천이 시작돼요.';
  document.querySelector('#results').hidden = true;
});
