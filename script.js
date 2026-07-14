/* ---------- 탭 이동 로직 ---------- */
const sections = ['sec0','sec1','sec2','sec3','sec4','sec5','sec6'];
const navButtons = document.querySelectorAll('#tabNav button');

function goTo(id){
  sections.forEach(s => document.getElementById(s).classList.toggle('active', s===id));
  navButtons.forEach(b => b.classList.toggle('active', b.dataset.target===id));
  const idx = sections.indexOf(id);
  document.getElementById('progressFill').style.width = (((idx+1)/sections.length)*100) + '%';
  document.getElementById('progressLabel').textContent = (idx+1) + ' / ' + sections.length + ' 단계';
  window.scrollTo({top:0, behavior:'smooth'});
}

navButtons.forEach(b => b.addEventListener('click', () => goTo(b.dataset.target)));

/* ---------- 활동 1 / 3 : 기사 이해도 퀴즈 (공통 렌더러) ---------- */
const articleAQuiz = [
  {
    q:'기사 A에서 설문조사 결과, "쉬는 시간에 스마트폰을 쓸 수 있으면 좋겠다"고 답한 학생의 비율은?',
    options:['50%','68%','87%','95%'],
    answer:2,
    explain:'기사 A에는 "전체 학생의 87%가... 답했다"고 나와 있어요.'
  },
  {
    q:'기사 A에서 인터뷰한 사람은 누구였나요?',
    options:['담임교사와 정신건강 전문가','학생회장과 교육 전문가','교장 선생님과 학부모','반대하는 학생'],
    answer:1,
    explain:'기사 A는 학생회장 김민주와 교육 전문가 이하늘 박사를 인터뷰했어요.'
  },
  {
    q:'기사 A에서 스마트폰 허용 이후 교실에서 볼 수 있었던 모습으로 언급된 것은?',
    options:['조용히 책을 읽는 모습','친구들과 게임하거나 사진 찍는 모습','다 함께 운동장에 나가는 모습','다들 잠을 자는 모습'],
    answer:1,
    explain:'기사에는 "친구들과 게임을 하거나 사진을 찍으며 즐거워하는 모습을 볼 수 있었다"고 나와 있어요.'
  }
];

const articleBQuiz = [
  {
    q:'기사 B에서 "수업 집중도가 떨어졌다"고 답한 교사의 비율은?',
    options:['50%','68%','72%','87%'],
    answer:1,
    explain:'기사 B에는 "교사 대상 설문에서 68%가... 답했다"고 나와 있어요.'
  },
  {
    q:'기사 B에서 정신건강 전문가가 경고한 문제는 무엇인가요?',
    options:['학생들의 창의력 저하','눈 건강과 수면 문제','친구 관계 갈등','학업 성적 하락'],
    answer:1,
    explain:'최지훈 박사는 "눈 건강과 수면에도 나쁜 영향을 줄 수 있다"고 경고했어요.'
  },
  {
    q:'기사 B에서 담임교사가 우려한 점은 무엇인가요?',
    options:['친구 관계가 나빠짐','수업에 집중하지 못하는 아이들이 늘어남','스마트폰이 자주 고장남','성적표가 늦게 나옴'],
    answer:1,
    explain:'담임교사 박서연은 "쉬는 시간이 끝나고도 수업에 집중하지 못하는 아이들이 눈에 띄게 많아졌어요"라고 말했어요.'
  }
];

function renderQuiz(quizArr, containerId, prefix){
  const wrap = document.getElementById(containerId);
  wrap.innerHTML = quizArr.map((item, qi) => `
    <div class="question-block">
      <label class="q-label">${qi+1}. ${item.q}</label>
      ${item.options.map((opt, oi) => `
        <div class="option-row">
          <input type="radio" name="${prefix}-q${qi}" id="${prefix}-q${qi}-${oi}" value="${oi}">
          <label for="${prefix}-q${qi}-${oi}">${opt}</label>
        </div>
      `).join('')}
      <div class="feedback" id="${prefix}-q${qi}-fb"></div>
    </div>
  `).join('');
}

function checkQuiz(quizArr, prefix, scoreBoxId){
  let correctCount = 0;
  let allAnswered = true;
  quizArr.forEach((item, qi) => {
    const selected = document.querySelector(`input[name="${prefix}-q${qi}"]:checked`);
    const fb = document.getElementById(`${prefix}-q${qi}-fb`);
    if(!selected){
      allAnswered = false;
      fb.textContent = '⚠️ 아직 답을 고르지 않았어요.';
      fb.className = 'feedback show incorrect';
      return;
    }
    const isCorrect = parseInt(selected.value) === item.answer;
    if(isCorrect) correctCount++;
    fb.textContent = (isCorrect ? '✅ 정답! ' : '❌ 틀렸어요. ') + item.explain;
    fb.className = 'feedback show ' + (isCorrect ? 'correct' : 'incorrect');
  });

  const scoreBox = document.getElementById(scoreBoxId);
  scoreBox.className = 'score-box show';
  if(!allAnswered){
    scoreBox.style.background = '#fef9c3';
    scoreBox.style.color = '#854d0e';
    scoreBox.textContent = '모든 문제에 답한 후 다시 채점해주세요!';
    return;
  }
  const total = quizArr.length;
  let msg = '';
  if(correctCount === total){ msg = '완벽해요! 기사를 아주 꼼꼼히 읽었네요 🏆'; scoreBox.style.background='var(--good-bg)'; scoreBox.style.color='var(--good)';}
  else if(correctCount >= Math.ceil(total/2)){ msg = '잘했어요! 조금만 더 꼼꼼히 읽어볼까요? 👍'; scoreBox.style.background='#fef9c3'; scoreBox.style.color='#854d0e';}
  else { msg = '기사를 다시 한 번 천천히 읽어볼까요? 📖'; scoreBox.style.background='var(--bad-bg)'; scoreBox.style.color='var(--bad)';}
  scoreBox.textContent = `${correctCount} / ${total} 개 맞았어요! ${msg}`;
}

renderQuiz(articleAQuiz, 'quizA-container', 'qa');
renderQuiz(articleBQuiz, 'quizB-container', 'qb');

/* ---------- 활동 2: 프레이밍 체크리스트 ---------- */
const act1Items = [
  {text:'"행복도가 크게 높아진다"처럼 감정을 자극하는 표현을 사용했다.', correct:true,
   explain:'맞아요! "얼굴에 웃음이 번졌다", "즐거워졌어요" 같은 감정적 표현이 많이 쓰였어요.'},
  {text:'찬성하는 학생과 전문가의 말만 인용하고, 반대하는 사람의 말은 없다.', correct:true,
   explain:'맞아요! 학생회장과 교육전문가만 인터뷰했고, 반대 의견은 전혀 나오지 않아요.'},
  {text:'스마트폰 사용을 반대하는 학생의 인터뷰도 함께 실었다.', correct:false,
   explain:'아니에요. 이 기사에는 반대하는 학생의 인터뷰가 없어요. 그래서 한쪽으로 기울어져 있어요.'},
  {text:'스마트폰 사용의 부정적인 면을 보여주는 구체적인 통계도 함께 제시했다.', correct:false,
   explain:'아니에요. 이 기사는 찬성 관련 통계(87%)만 보여주고, 반대 관련 통계는 없어요.'},
  {text:'제목에서부터 좋은 점만 강조하고 있다.', correct:true,
   explain:'맞아요! "학생 87%가 반겼다"처럼 제목부터 긍정적인 반응만 강조하고 있어요.'}
];

function renderAct1(){
  const wrap = document.getElementById('act1-checklist');
  wrap.innerHTML = act1Items.map((item, i) => `
    <div class="checklist-item">
      <input type="checkbox" id="a1-${i}">
      <div style="flex:1;">
        <label for="a1-${i}">${item.text}</label>
        <div class="feedback" id="a1-fb-${i}"></div>
      </div>
    </div>
  `).join('');
}
renderAct1();

function checkAct1(){
  let correctCount = 0;
  act1Items.forEach((item, i) => {
    const checked = document.getElementById('a1-'+i).checked;
    const fb = document.getElementById('a1-fb-'+i);
    const userIsCorrect = checked === item.correct;
    if(userIsCorrect) correctCount++;
    fb.textContent = (userIsCorrect ? '✅ 정답! ' : '❌ 다시 생각해볼까요? ') + item.explain;
    fb.className = 'feedback show ' + (userIsCorrect ? 'correct' : 'incorrect');
  });
  const scoreBox = document.getElementById('act1-score');
  scoreBox.className = 'score-box show';
  scoreBox.style.background = correctCount === act1Items.length ? 'var(--good-bg)' : '#fef9c3';
  scoreBox.style.color = correctCount === act1Items.length ? 'var(--good)' : '#854d0e';
  scoreBox.textContent = `${correctCount} / ${act1Items.length} 개 맞았어요! ` + (correctCount === act1Items.length ? '완벽해요! 🎉' : '체크박스 아래 설명을 읽고 다시 확인해보세요.');
}

/* ---------- 사전/사후 생각 체크 ---------- */
const opinionLabels = {1:'매우 반대', 2:'반대', 3:'잘 모르겠음', 4:'찬성', 5:'매우 찬성'};

function savePreOpinion(){
  const checked = document.querySelector('input[name="preOpinion"]:checked');
  if(!checked){
    alert('생각을 하나 선택해주세요!');
    return;
  }
  localStorage.setItem('news-workshop-preOpinion', checked.value);
  localStorage.setItem('news-workshop-preReason', document.getElementById('preReason').value);
  const msg = document.getElementById('pre-saved-msg');
  msg.style.display = 'inline';
  setTimeout(() => msg.style.display = 'none', 2500);
}

function loadPreOpinion(){
  const val = localStorage.getItem('news-workshop-preOpinion');
  if(val){
    const el = document.querySelector(`input[name="preOpinion"][value="${val}"]`);
    if(el) el.checked = true;
  }
  const reason = localStorage.getItem('news-workshop-preReason');
  if(reason !== null) document.getElementById('preReason').value = reason;
}

function compareOpinion(){
  const preVal = localStorage.getItem('news-workshop-preOpinion');
  const postChecked = document.querySelector('input[name="postOpinion"]:checked');
  const resultBox = document.getElementById('opinion-compare-result');
  resultBox.className = 'compare-result show';

  if(!preVal){
    resultBox.textContent = '⚠️ 소개 단계에서 사전 생각 체크를 먼저 저장해야 비교할 수 있어요!';
    return;
  }
  if(!postChecked){
    resultBox.textContent = '⚠️ 지금 생각을 먼저 선택해주세요!';
    return;
  }

  const postVal = postChecked.value;
  const preLabel = opinionLabels[preVal];
  const postLabel = opinionLabels[postVal];
  let changeMsg = '';
  if(preVal === postVal){
    changeMsg = '생각이 그대로네요! 두 기사를 비교하면서 원래 생각에 더 확신이 생겼을 수도 있어요. 왜 그 생각을 유지했는지도 한번 되짚어보세요.';
  } else if(parseInt(postVal) > parseInt(preVal)){
    changeMsg = '찬성 쪽으로 조금 더 기울었네요. 어떤 정보가 그렇게 생각하게 만들었을까요?';
  } else {
    changeMsg = '반대 쪽으로 조금 더 기울었네요. 어떤 정보가 그렇게 생각하게 만들었을까요?';
  }

  resultBox.innerHTML = `
    <b>처음 생각:</b> ${preLabel} &nbsp;→&nbsp; <b>지금 생각:</b> ${postLabel}<br><br>
    ${changeMsg}
  `;
}

/* ---------- localStorage 저장/복원 (일반 텍스트 필드) ---------- */
const storageFields = ['a2q1','a2q2','a2q3','a2q4','a2q5','a4-title','a4-lead','a4-pro','a4-con','a4-conclusion','a5q1','a5q2','postReason','c1','c2','c3','c4'];

function loadSaved(){
  storageFields.forEach(id => {
    const el = document.getElementById(id);
    if(!el) return;
    const saved = localStorage.getItem('news-workshop-' + id);
    if(saved === null) return;
    if(el.type === 'checkbox') el.checked = saved === 'true';
    else el.value = saved;
  });
  loadPreOpinion();
}

function saveFields(ids, msgId){
  ids.forEach(id => {
    const el = document.getElementById(id);
    if(!el) return;
    const val = el.type === 'checkbox' ? el.checked : el.value;
    localStorage.setItem('news-workshop-' + id, val);
  });
  if(msgId){
    const msg = document.getElementById(msgId);
    msg.style.display = 'inline';
    setTimeout(() => msg.style.display = 'none', 2000);
  }
}

function saveAct2(){ saveFields(['a2q1','a2q2','a2q3','a2q4','a2q5'], 'a2-saved-msg'); }
function saveAct4(){ saveFields(['a4-title','a4-lead','a4-pro','a4-con','a4-conclusion','c1','c2','c3','c4'], 'a4-saved-msg'); }
function saveAct5(){ saveFields(['a5q1','a5q2','postReason'], 'a5-saved-msg'); }

function downloadAct4(){
  const title = document.getElementById('a4-title').value || '(제목 없음)';
  const lead = document.getElementById('a4-lead').value;
  const pro = document.getElementById('a4-pro').value;
  const con = document.getElementById('a4-con').value;
  const conclusion = document.getElementById('a4-conclusion').value;
  const content = `${title}\n\n${lead}\n\n[찬성 측 의견]\n${pro}\n\n[반대 측 의견]\n${con}\n\n[마무리]\n${conclusion}`;
  const blob = new Blob([content], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '내가_재구성한_기사.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function resetAll(){
  if(confirm('저장된 모든 답변이 삭제되고 처음부터 다시 시작합니다. 계속할까요?')){
    storageFields.forEach(id => localStorage.removeItem('news-workshop-' + id));
    localStorage.removeItem('news-workshop-preOpinion');
    localStorage.removeItem('news-workshop-preReason');
    location.reload();
  }
}

loadSaved();
