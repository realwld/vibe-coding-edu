const projects={
 sensor:{category:'ELECTRONICS / 2026.05',title:'아두이노 환경 센서',summary:'온습도 센서로 주변 환경을 읽고 변화를 기록하는 프로젝트입니다.',detail:'DHT11 센서를 Arduino에 연결하고 일정한 간격으로 온도와 습도를 읽습니다. 센서 값이 안정적으로 들어오는지 시리얼 모니터에서 먼저 확인하고, 측정 간격과 표시 형식을 정리합니다. 다음 단계로는 시간대별 데이터를 그래프로 비교할 예정입니다.',tags:['Arduino','DHT11','온습도 측정']},
 gear:{category:'MECHANICAL / 2026.03',title:'기어 감속 장치',summary:'기어비가 회전 속도와 전달되는 힘에 미치는 영향을 비교합니다.',detail:'서로 다른 크기의 기어를 맞물려 간단한 감속 구조를 설계했습니다. 입력 기어와 출력 기어의 회전수를 표시해 기어비를 확인하고, 축 정렬과 마찰이 측정 결과에 어떤 영향을 주는지 관찰합니다. 실제 제작 후 설계값과 측정값을 비교해 개선점을 남깁니다.',tags:['기구 설계','기어비','CAD']},
 light:{category:'ELECTRONICS / 2025.11',title:'빛에 반응하는 회로',summary:'조도 센서의 입력에 따라 LED 밝기가 달라지는 회로입니다.',detail:'조도 센서(LDR)의 저항 변화로 주변 밝기를 읽고, 기준값에 따라 LED를 켜고 끄도록 구성합니다. 센서 방향과 주변 조명에 따라 값이 달라져 임계값을 여러 환경에서 비교하고 안정적인 동작 구간을 찾았습니다.',tags:['LDR','LED','회로 실험']},
 diode:{category:'SEMICONDUCTOR / 2025.08',title:'다이오드 전압 특성',summary:'순방향 전압을 바꾸며 다이오드의 전류 변화를 관찰합니다.',detail:'전원 전압을 단계적으로 바꾸고 직렬 저항을 통해 전류를 측정해 전압-전류 관계를 정리합니다. 측정값을 그래프에 표시해 전류가 빠르게 증가하는 구간을 찾아보고, 저항과 계측기 설정이 결과에 미치는 영향도 함께 기록합니다.',tags:['다이오드','전압·전류','측정 분석']}
};
const filterButtons=[...document.querySelectorAll('.filter-btn')];
const cards=[...document.querySelectorAll('.project-card')];
const search=document.querySelector('#project-search');
const empty=document.querySelector('#no-results');
let activeFilter='all';
function updateProjects(){const query=search.value.trim().toLocaleLowerCase();let visible=0;cards.forEach(card=>{const matchCategory=activeFilter==='all'||card.dataset.category===activeFilter;const matchText=!query||card.dataset.search.toLocaleLowerCase().includes(query);const show=matchCategory&&matchText;card.hidden=!show;if(show)visible++});empty.hidden=visible!==0}
filterButtons.forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;filterButtons.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected))});updateProjects()}));
search.addEventListener('input',updateProjects);
const dialog=document.querySelector('#project-dialog');
document.querySelectorAll('.card-open').forEach(button=>button.addEventListener('click',()=>{const project=projects[button.dataset.project];if(!project)return;document.querySelector('#dialog-category').textContent=project.category;document.querySelector('#dialog-title').textContent=project.title;document.querySelector('#dialog-summary').textContent=project.summary;document.querySelector('#dialog-detail').textContent=project.detail;const tags=document.querySelector('#dialog-tags');tags.replaceChildren(...project.tags.map(tag=>{const span=document.createElement('span');span.textContent=tag;return span}));dialog.showModal()}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','메뉴 열기')}));
document.addEventListener('keydown',event=>{if(event.key==='/'&&document.activeElement!==search&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){event.preventDefault();search.focus()}});