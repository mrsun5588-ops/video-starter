const $=id=>document.getElementById(id);
let introSeen=false;
const show=id=>{if(id==='s4'&&!introSeen){setDeck(SCENES,'ابدأ الجزء الأول',enterPart,document.querySelector('.screen.on').id);id='sIntro'}document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));window.scrollTo(0,0)};
const SCENES=[
  ['🎬','فيديوك على أجزاء','كل مستطيل جزء من الفيديو مدته 30 ثانية. تركز على جزء واحد، فما تتوه في الفيديو كله.'],
  ['✨','حدد الإحساس','ابدأ بسمة: تشويق، حماس، فضول أو استكشاف. سمتين بكل جزء تخلي المشاهد يحس.'],
  ['📝','اكتب الحدث','اكتب وش يصير، ومن زر «الحدث» عطِ الجزء عنوان قصير يذكرك بفكرته.'],
  ['✂️','تخيّل المونتاج','اشخط على الكلام واكتب كيف يطلع، وحط 📌 على الشي اللي تحتاجه عشان ما تنساه وقت التصوير.'],
  ['⭐','ضيف المميزات','جهّز شرايط مميزاتك مرة وحدة، واسحبها بين الكلام وقت ما تبي.'],
  ['🔗','اربط وكمّل','بعد «انتهاء» ينفتح لك جزء جديد. كمّل 4 أجزاء أو أكثر، واربطها ويطلع فيديوك مرتب.']
];
let sc=0,deck=SCENES,endLabel='',onEnd=null,backTo='s1';
function setDeck(list,label,done,from){deck=list;endLabel=label;onEnd=done;backTo=from;sc=0;drawScene()}
const play=(list,label,target)=>{setDeck(list,label,()=>show(target),document.querySelector('.screen.on').id);show('sIntro')};
function drawScene(){
  const [icon,title,text]=deck[sc];
  $('scIcon').textContent=icon;$('scTitle').textContent=title;$('scText').textContent=text;
  $('dots').style.display=deck.length>1?'':'none';
  $('dots').innerHTML=deck.map((_,i)=>'<i class="'+(i===sc?'on':'')+'"></i>').join('');
  const last=sc===deck.length-1;
  $('introGo').textContent=last?endLabel:'التالي';
  $('introSkip').style.display=sc>=2&&!last?'':'none';
  const el=$('scene');el.classList.remove('go');void el.offsetWidth;el.classList.add('go');
}
const enterPart=()=>{introSeen=true;show('s4')};
$('introGo').onclick=()=>{if(sc<deck.length-1){sc++;drawScene()}else onEnd()};
$('introBack').onclick=()=>{if(sc>0){sc--;drawScene()}else show(backTo)};
$('introSkip').onclick=()=>onEnd();
$('start').onclick=()=>show('s2');
$('next').onclick=()=>show('sHave');
$('back1').onclick=()=>show('s1');
$('back2').onclick=()=>show('sKind');
$('back3').onclick=()=>{closePop();show(ideaScreen)};
$('ideaBtn').onclick=()=>{const c=$('chosen'),open=c.style.display==='none';c.style.display=open?'block':'none';$('ideaBtn').setAttribute('aria-expanded',String(open))};

const CORE=['تشويق','حماس','فضول','استكشاف'];
const TAGS=[...CORE,'كوميديا'];
const coreN=t=>CORE.filter(x=>t.has(x)).length;
const INFO={
  'استكشاف':{t:'الاستكشاف',
    d:'هو شعور ينتاب المستخدم عند رؤية أشياء جديدة لم يسبق له مشاهدتها أو إدراكها.',
    s:'اعرض للمستخدم أشياء جديدة تتطلب منه التفكير والإدراك، وتتضمن نوعًا من المخاطرة. والأهم هو إعداد مقدمات وتمهيدات للشيء الأساسي قبل عرضه، بحيث لا تكشف عنه بشكل مباشر، بل تجعل المستخدم يكتشف وجوده تدريجيًا.'},
  'تشويق':{t:'التشويق',
    d:'هو شعور ينتاب المستخدم عندما يعلم أنه سيحصل على مكافأة أو شيء إيجابي في المستقبل، لكنه لا يعرف حجم هذه المكافأة أو قيمتها.',
    s:'اجعل المشاهد يدرك بشكل واضح أن هناك جائزة أو مكافأة تنتظره بعد مدة زمنية محددة، مع إبقاء قيمتها أو حجمها مجهولًا حتى لحظة الحصول عليها.'},
  'حماس':{t:'الحماس',
    d:'ينشأ الحماس عندما تكون هناك مكافأة مؤكدة ينتظرها المستخدم، لكن الوصول إليها يتطلب اجتياز تحدٍّ صعب يتطلب جهدًا كبيرًا ومتواصلًا دون انقطاع.',
    s:'اجعل المشاهد على دراية واضحة بالجائزة والتحدي المطلوب للوصول إليها، ثم اجعل الوصول إلى الجائزة يتطلب خوض تجربة صعبة ومستمرة.'},
  'فضول':{t:'الفضول',
    d:'ينشأ الفضول عندما يحدث شيء غير مألوف يخالف توقعات المستخدم، أو عندما يواجه حدثًا غير طبيعي يدفعه إلى الرغبة في معرفة ما سيحدث بعد ذلك.',
    s:'اصنع أحداثًا تخالف توقعات المستخدم، وتتضمن أمورًا غير مألوفة، مع إضافة تفرعات وأحداث مشابهة تحافظ على رغبته في الاكتشاف ومعرفة النتائج.'},
  'كوميديا':{t:'الكوميديا',
    d:'هي شعور بالضحك والخفة ينتاب المشاهد عندما يرى موقفًا أو تصرفًا غير متوقع أو مبالغًا فيه بشكل طريف.',
    s:'أضف مواقف طريفة أو مفارقات أو ردود فعل مبالغ فيها في وقت غير متوقع، واختر التوقيت المناسب للضحكة، وخلّها تخدم فكرة الفيديو بدل ما تقطع تدفقه.'},
  'دافع التميّز':{t:'دافع التميّز',
    d:'هو رغبة المستخدم في امتلاك شيء يجعله مختلفًا عن الآخرين، ويمنحه شعورًا بالتفرّد والتميّز.',
    s:'ابتكر عنصرًا خاصًا يميزك عن الآخرين ويكون حاضرًا داخل الفيديو، بحيث يصبح جزءًا من هويتك وأسلوبك المميز الذي يتعرف عليه المشاهد.'}
};
let infoFrom=null;
function closeInfo(){
  $('infoSheet').classList.remove('open');
  if(infoFrom&&document.contains(infoFrom)){try{infoFrom.focus({preventScroll:true})}catch(_){}}
  infoFrom=null;
}
function showInfo(name,acts){
  const d=INFO[name];if(!d)return;
  infoFrom=document.activeElement;
  $('infoT').textContent=d.t;$('infoD').textContent=d.d;$('infoS').textContent=d.s;
  const box=$('infoActs');box.textContent='';
  const mk=(label,cls,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(cls)b.className=cls;b.onclick=()=>{closeInfo();if(fn)fn()};box.appendChild(b)};
  if(acts&&acts.add)mk('أضفه لفكرتي','',acts.add);
  if(acts&&acts.remove)mk('إزالة الشريط','ghost',acts.remove);
  mk('إغلاق','ghost');
  $('infoSheet').classList.add('open');
  box.querySelector('button').focus({preventScroll:true});
}
$('infoSheet').addEventListener('click',e=>{if(e.target===$('infoSheet'))closeInfo()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('infoSheet').classList.contains('open'))closeInfo()});
const ideas=[],cards=[];
let best=-1;
const list=$('ideas'),go=$('go3'),hint=$('hint3');

function check(){
  const left=ideas.filter(i=>!i.text()||coreN(i.tags())<4).length;
  let msg='';
  if(left>0)msg='باقي '+left+' من الأفكار تحتاج نصًا وكل الشرايط الأربعة.';
  else if(best<0)msg='اختر أفضل فكرة.';
  hint.textContent=msg;go.disabled=!!msg;
}
function rangeAt(x,y){
  if(document.caretRangeFromPoint)return document.caretRangeFromPoint(x,y);
  if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(!p)return null;const r=document.createRange();r.setStart(p.offsetNode,p.offset);r.collapse(true);return r}
  return null;
}
function drag(e,el,onDrop){
  e.preventDefault();
  const sx=e.clientX,sy=e.clientY;let g=null,lx=sx,ly=sy;
  const mv=ev=>{
    if(!g&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){g=el.cloneNode(true);g.className='chip bar ghostbar';document.body.appendChild(g)}
    lx=ev.clientX;ly=ev.clientY;
    if(g){g.style.left=ev.clientX+'px';g.style.top=ev.clientY+'px'}
  };
  const up=ev=>{
    document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
    if(g)g.remove();
    if(ev.type!=='pointercancel')onDrop(ev,!!g);else if(g)onDrop({clientX:lx,clientY:ly},true);
  };
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
}

function makeIdea(title,max,changed){
  const c=document.createElement('div');c.className='idea';
  const l=document.createElement('label');l.textContent=title;
  const box=document.createElement('div');box.className='box';
  const ed=document.createElement('div');ed.className='editor';ed.contentEditable='true';
  ed.setAttribute('role','textbox');ed.setAttribute('aria-multiline','true');ed.setAttribute('aria-label',title);
  ed.dataset.ph='اكتب فكرتك هنا…';
  box.appendChild(ed);
  const tray=document.createElement('div');tray.className='chips';
  const bars={};
  const idea={
    text:()=>{const k=ed.cloneNode(true);k.querySelectorAll('.chip').forEach(x=>x.remove());return k.textContent.trim()},
    tags:()=>new Set([...ed.querySelectorAll('.chip')].map(x=>x.dataset.tag))
  };
  const sync=()=>{
    const t=idea.tags();
    TAGS.forEach(nm=>{const b=bars[nm],d=t.has(nm),off=d||t.size>=max;b.classList.toggle('done',off);b.disabled=off;b.textContent=d?nm+' ✓ تم':nm});
    changed();
  };
  const inBox=(x,y)=>{const r=box.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom};
  function put(name,x,y){
    if(idea.tags().has(name)||idea.tags().size>=max)return;
    const s=document.createElement('span');s.className='chip on bar';s.contentEditable='false';s.dataset.tag=name;s.textContent=name;
    let r=x==null?null:rangeAt(x,y);
    if(!r||!ed.contains(r.startContainer)){r=document.createRange();r.setStart(ed,0);r.collapse(true)}
    else{
      const pe=r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentElement;
      const ch=pe&&pe.closest?pe.closest('.chip'):null;
      if(ch){r.setStartBefore(ch);r.collapse(true)}
      else if(r.startContainer.nodeType===3){
        const tx=r.startContainer.textContent;let o=r.startOffset;
        if(o>0&&o<tx.length&&!/\s/.test(tx[o])&&!/\s/.test(tx[o-1])){while(o>0&&!/\s/.test(tx[o-1]))o--;r.setStart(r.startContainer,o);r.collapse(true)}
      }
    }
    const f=document.createDocumentFragment();f.append(s,document.createTextNode(' '));
    r.insertNode(f);sync();
  }
  TAGS.forEach(nm=>{
    const b=document.createElement('button');b.type='button';b.className='chip bar';b.textContent=nm;bars[nm]=b;
    b.onpointerdown=e=>drag(e,b,(ev,moved)=>{
      if(!moved)showInfo(nm,{add:()=>put(nm,null)});
      else if(inBox(ev.clientX,ev.clientY))put(nm,ev.clientX,ev.clientY);
    });
    b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showInfo(nm,{add:()=>put(nm,null)})}};
    tray.appendChild(b);
  });
  ed.addEventListener('pointerdown',e=>{
    const ch=e.target.closest?e.target.closest('.chip'):null;
    if(!ch)return;
    const nm=ch.dataset.tag;
    drag(e,ch,(ev,moved)=>{
      if(!moved){showInfo(nm,{remove:()=>{ch.remove();sync()}});return}
      ch.remove();
      if(inBox(ev.clientX,ev.clientY))put(nm,ev.clientX,ev.clientY);else sync();
    });
  });
  ed.addEventListener('input',sync);
  ed.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text'))});
  c.append(l,box,tray);
  return {c,idea};
}
function mkIdeas(N){
  list.textContent='';ideas.length=0;cards.length=0;best=-1;
  $('s3').querySelector('h1').textContent=N===3?'ثلاث أفكار':'خمس أفكار';
  for(let n=0;n<N;n++){
    const {c,idea}=makeIdea('الفكرة '+(n+1),5,check);
    ideas.push(idea);
    const p=document.createElement('button');p.type='button';p.className='pick';p.textContent='هذه الأفضل';
    p.onclick=()=>{best=n;cards.forEach((x,i)=>x.classList.toggle('best',i===n));check()};
    c.appendChild(p);list.appendChild(c);cards.push(c);
  }
  check();
}
mkIdeas(5);
// الرجوع من الأجزاء يودي لنفس شاشة الفكرة اللي جا منها
let ideaScreen='s3';
let videoIdea='';
const useIdea=(text,from)=>{videoIdea=text;ideaScreen=from;$('chosen').textContent='فكرتك: '+text;show('s4')};
function single(pre,screen,need,max){
  let one;
  const ch=()=>{
    if(!one)return;
    const msg=!one.idea.text()?'اكتب فكرتك أول.':(need===4?coreN(one.idea.tags())<4:one.idea.tags().size<need)?(need===4?'لازم الأشرطة الأربعة الأساسية (الكوميديا اختيارية).':'حط شريطين من شرايط المشاعر على الأقل.'):'';
    $(pre+'Hint').textContent=msg;$(pre+'Go').disabled=!!msg;
  };
  one=makeIdea('فكرتك',max,ch);$(pre+'Box').appendChild(one.c);ch();
  $(pre+'Go').onclick=()=>useIdea(one.idea.text(),screen);
}
single('mine','sMine',4,5);single('easy','sEasy',2,Infinity);
$('haveYes').onclick=()=>play([
  ['🌟','حلو، عندك فكرة!','خلنا نطلعها من راسك ونكتبها بشكل واضح.'],
  ['🎭','أربع مشاعر','فكرتك لازم تحتوي على الاستكشاف والحماس والفضول والتشويق. اسحب كل شريط لمكانه داخل النص، وتقدر تضيف الكوميديا كمان.']
],'اكتب فكرتي','sMine');
$('haveNo').onclick=()=>play([['🤝','ولا يهمك','ما عندك فكرة؟ بنطلعها سوا، خطوة خطوة.']],'التالي','sKind');
$('haveBack').onclick=()=>show('s2');
$('kindEasy').onclick=()=>play([
  ['👀','كن أنت المشاهد','فكّر بفكرة، لو كنت أنت المشاهد، بتكون مهتم ومستمتع بالمشاهدة وتبي المزيد.'],
  ['✌️','مشاعر بلا حدود','اكتب فكرة وحدة، واختر لها شريطين أو أكثر من شرايط المشاعر. ما فيه حد أعلى.']
],'اكتب فكرتي','sEasy');
const tier=(N,name,icon)=>()=>{mkIdeas(N);play([
  [icon,'فكرة '+name,'بتكتب '+(N===3?'ثلاث':'خمس')+' أفكار. هالتمرين يعوّد عقلك تدريجياً على الأفكار العميقة.'],
  ['🎭','أربع مشاعر','كل فكرة لازم فيها التشويق والحماس والفضول والاستكشاف، والكوميديا اختيارية.'],
  ['🏆','اختر الأقوى','لما تخلص، اضغط «هذه الأفضل» على أقواها.']
],'يلا نبدأ','s3')};
$('kindStrong').onclick=tier(3,'قوية','🧠');
$('kindLegend').onclick=tier(5,'أسطورية','🏆');
$('kindBack').onclick=()=>show('sHave');
$('mineBack').onclick=()=>show('sHave');
$('easyBack').onclick=()=>show('sKind');
go.onclick=()=>useIdea(ideas[best].text(),'s3');
const WORDS=[...TAGS];
const ed4=$('ed4'),hint4=$('hint4'),done4=$('done4');
let armed=null;const MHELP='اشخط بإصبعك فوق الكلام، وبعدها اضغط على الملوّن.';
function setArmed(v){armed=v;const b=$('pinSrc');b.classList.toggle('on-pin',v==='pin');b.textContent=v==='pin'?'📌 اضغط على الكلمة':'📌 ضع دبوس';$('mHelp').textContent=v==='pin'?'اضغط على أقرب كلمة للشي اللي تحتاجه، والدبوس يجلس فوقها. اضغط الزر مرة ثانية لإيقافه.':MHELP}
function dropMark(cls,x,y){
  const w=nearestWord(x,y);if(!w)return null;
  const m=document.createElement('span');m.className=cls;m.contentEditable='false';
  m.dataset.word=w.word;m.dataset.need='';m.dataset.desc='';m.dataset.sec='';m.dataset.lbl='';m.style.setProperty('--w',w.w+'px');
  const r=document.createRange();r.setStart(w.n,w.end);r.collapse(true);r.insertNode(m);return m;
}
ed4.addEventListener('pointerdown',e=>{
  if(!armed||e.target.closest('.pin,.tm,.feat'))return;
  e.preventDefault();e.stopImmediatePropagation();
  const m=dropMark(armed,e.clientX,e.clientY);if(!m)return;
  renderNeeds();if(armed==='tm')openPop(m);
},true);
ed4.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.tm');if(t&&ed4.classList.contains('placing'))openPop(t)});
function fmtT(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function renderTimes(){
  const L=$('tList');if(!L)return;L.textContent='';
  const a=[...ed4.querySelectorAll('.tm')].filter(x=>x.dataset.sec!=='');
  if(!a.length){L.textContent='ما حطيت توقيتات بعد.';return}
  let prev=0;
  a.forEach(x=>{const n=+x.dataset.sec,d=document.createElement('div');d.className='mtxt';d.textContent='⏱ '+fmtT(n)+' — بعد «'+x.dataset.word+'» (+'+(n-prev)+' ث)'+(n<prev?' — انتبه: أقل من اللي قبله':'');prev=n;L.appendChild(d)});
}
let started=false,lastValid='';
const valid=tx=>tx===''||WORDS.some(w=>w.startsWith(tx));
const plain=()=>{const k=ed4.cloneNode(true);k.querySelectorAll('.chip').forEach(x=>x.remove());return k.textContent.replace(/\u00a0/g,' ').trim()};
function caretEnd(){const r=document.createRange();r.selectNodeContents(ed4);r.collapse(false);const g=getSelection();g.removeAllRanges();g.addRange(r)}
function update(){
  const n=ed4.querySelectorAll('.chip').length;
  let msg='';
  if(!started)msg='ابدأ بسمة شعورية: اكتب تشويق أو حماس أو فضول أو استكشاف. أي كلام ثاني ينحذف لما تضغط مسافة.';
  else if(!plain())msg='اكتب فكرتك بعد الشريط.';
  else if(n<2)msg='لازم سمتان شعوريتان قبل ما تنتقل: اكتب اسم سمة ثانية في المكان اللي تبيه.';
  else if(!$('title4').value.trim())msg='اضغط "الحدث" واكتب الفكرة المميزة الثانوية (عنوان المستطيل).';
  hint4.textContent=msg;done4.disabled=!!msg;
}
let SC=[],scEdit=-1;
try{const v=JSON.parse(localStorage.getItem('nameShortcuts'));if(Array.isArray(v))SC=v.map(x=>typeof x==='string'?{n:x,t:'يقول -'}:x).filter(x=>x&&typeof x.n==='string'&&x.n)}catch(_){}
function drawSC(){
  const L=$('scList');L.textContent='';
  SC.forEach((it,i)=>{
    const d=document.createElement('div');d.className='scbar';
    const t=document.createElement('div');t.className='t';const b=document.createElement('b');b.textContent=it.n;t.append(b);if(it.t)t.append(' '+it.t);
    const e=document.createElement('button');e.type='button';e.textContent='✎';e.setAttribute('aria-label','تعديل الاختصار '+it.n);
    e.onclick=()=>{$('scNew').value=it.n;$('scTxt').value=it.t||'';scEdit=i;$('scAdd').textContent='حفظ التعديل';$('scNew').focus()};
    const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','حذف الاختصار '+it.n);
    x.onclick=()=>{SC.splice(i,1);scEdit=-1;$('scAdd').textContent='إضافة الاختصار';saveSC()};
    d.append(t,e,x);L.appendChild(d);
  });
}
function saveSC(){try{localStorage.setItem('nameShortcuts',JSON.stringify(SC))}catch(_){}drawSC()}
function addSC(){
  const n=$('scNew').value.trim(),t=$('scTxt').value.trim();
  if(!n){$('scNew').focus();return}
  const it={n,t};
  if(scEdit>=0)SC[scEdit]=it;else SC=SC.filter(x=>x.n!==n).concat(it);
  scEdit=-1;$('scAdd').textContent='إضافة الاختصار';$('scNew').value='';$('scTxt').value='يقول -';saveSC();
}
$('scAdd').onclick=addSC;
['scNew','scTxt'].forEach(id=>$(id).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addSC()}});
drawSC();
function convert(){
  const g=getSelection();if(!g.rangeCount)return;
  const n=g.focusNode;if(!n||n.nodeType!==3||!ed4.contains(n))return;
  const before=n.data.slice(0,g.focusOffset);
  if(started){for(const it of SC){
    const nm=it.n,dbl=nm+nm.slice(-1);
    if(before.endsWith(dbl)){const st=before.length-dbl.length;
      if(st===0||/[\s\u00a0]/.test(before[st-1])){
        const r=document.createRange();r.setStart(n,st);r.setEnd(n,before.length);r.deleteContents();
        const c=document.createElement('span');c.className='sc';c.contentEditable='false';c.dataset.n=nm;
        const b=document.createElement('b');b.textContent=nm;c.append(b);if(it.t)c.append(' '+it.t);
        const sp=document.createTextNode('\u00a0');r.insertNode(sp);r.insertNode(c);
        const nr=document.createRange();nr.setStart(sp,1);nr.collapse(true);g.removeAllRanges();g.addRange(nr);return;
      }}
  }}
  const m=before.match(/(^|\s)(تشويق|حماس|فضول|استكشاف|كوميديا)(\s?)$/);
  if(!m)return;
  const start=before.length-m[2].length-m[3].length;
  const r=document.createRange();r.setStart(n,start);r.setEnd(n,before.length);r.deleteContents();
  const chip=document.createElement('span');chip.className='chip on';chip.contentEditable='false';chip.dataset.tag=m[2];chip.textContent=m[2];
  const sp=document.createTextNode('\u00a0');
  r.insertNode(sp);r.insertNode(chip);
  const nr=document.createRange();nr.setStart(sp,1);nr.collapse(true);g.removeAllRanges();g.addRange(nr);
  started=true;
}
function onInput(e){
  if(e.isComposing)return;
  unstick();
  convert();
  if(!started&&/[\s\u00a0]$/.test(ed4.textContent)){ed4.textContent='';caretEnd()}
  update();
}
ed4.addEventListener('beforeinput',e=>{
  if(!started&&(e.inputType==='insertParagraph'||e.inputType==='insertLineBreak')){e.preventDefault();ed4.textContent='';update()}
});
ed4.addEventListener('input',onInput);
ed4.addEventListener('compositionend',()=>onInput({}));
ed4.addEventListener('paste',e=>{e.preventDefault();if(started)document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text'))});
update();
const tabs={tabA:$('tabA'),tabM:$('tabM'),tabF:$('tabF'),tabT:$('tabT')};
const fit=()=>{const t=$('title4');while(t.value.length&&t.scrollWidth>t.clientWidth)t.value=t.value.slice(0,-1)};
$('title4').addEventListener('input',e=>{if(!e.isComposing)fit();update()});
$('title4').addEventListener('compositionend',()=>{fit();update()});
const marks={};let mId=0,cur=null,dragFrom=null,preview=null;
const marking=()=>ed4.classList.contains('marking');
const partsOf=id=>[...ed4.querySelectorAll('mark[data-m="'+id+'"]')];
function unwrap(m){const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);m.remove();p.normalize()}
const textNodes=()=>{const w=document.createTreeWalker(ed4,NodeFilter.SHOW_TEXT),a=[];let n;while(n=w.nextNode())if(!n.parentElement.closest('.chip,.sc'))a.push(n);return a};
// الكلمة اللي تحت الإصبع
function wordAt(x,y){
  const r=rangeAt(x,y);if(!r)return null;
  const n=r.startContainer;if(n.nodeType!==3||!ed4.contains(n)||n.parentElement.closest('.chip,.sc'))return null;
  let a=r.startOffset,b=a;const t=n.data;
  while(a>0&&!/\s/.test(t[a-1]))a--;while(b<t.length&&!/\s/.test(t[b]))b++;
  return a<b?{n,a,b}:null;
}
function span(p,q){
  const r=document.createRange(),s=document.createRange();r.setStart(p.n,p.a);r.setEnd(p.n,p.b);s.setStart(q.n,q.a);s.setEnd(q.n,q.b);
  if(s.compareBoundaryPoints(Range.START_TO_START,r)<0)r.setStart(q.n,q.a);
  if(s.compareBoundaryPoints(Range.END_TO_END,r)>0)r.setEnd(q.n,q.b);
  return r;
}
function wrap(range){
  const id=String(++mId);
  const segs=textNodes().filter(n=>range.intersectsNode(n)).map(n=>({n,a:n===range.startContainer?range.startOffset:0,b:n===range.endContainer?range.endOffset:n.length})).filter(g=>g.b>g.a&&g.n.data.slice(g.a,g.b).trim()&&!g.n.parentElement.closest('mark'));
  segs.forEach(g=>{const r=document.createRange();r.setStart(g.n,g.a);r.setEnd(g.n,g.b);const m=document.createElement('mark');m.dataset.m=id;r.surroundContents(m);m.dataset.t=m.textContent});
  if(segs.length)marks[id]={text:''};
}
let pts=[];
const draw=e=>{pts.push(e.clientX+','+e.clientY);$('trailLine').setAttribute('points',pts.join(' '))};
const wipe=()=>{pts=[];$('trailLine').setAttribute('points','')};
// ترقيم الشخطات حسب ترتيبها في النص
function renumber(){
  const seen={};let n=0;
  ed4.querySelectorAll('mark').forEach(m=>{m.removeAttribute('data-n');const id=m.dataset.m;if(!seen[id]){seen[id]=++n;m.dataset.n=n}});
  return seen;
}
// أي كتابة جديدة داخل الشخط أو بعده تطلع منه
function point(root,off){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n,last=null;
  while(n=w.nextNode()){if(off<=n.length)return [n,off];off-=n.length;last=n}
  return last?[last,last.length]:[root,0];
}
function cutTail(m,off){const r=document.createRange();r.setStart(...point(m,off));r.setEnd(m,m.childNodes.length);return r.extractContents()}
function unstick(){
  ed4.querySelectorAll('mark').forEach(m=>{
    const old=m.dataset.t,now=m.textContent;
    if(old===now&&now)return;
    let a=0;while(a<now.length&&a<old.length&&now[a]===old[a])a++;
    let z=0;while(z<now.length-a&&z<old.length-a&&now[now.length-1-z]===old[old.length-1-z])z++;
    const end=now.length-z;
    if(end>a){
      const g=getSelection();let caret=null;
      if(g.rangeCount&&m.contains(g.focusNode)){const r=document.createRange();r.setStart(m,0);r.setEnd(g.focusNode,g.focusOffset);caret=r.toString().length}
      const tail=cutTail(m,end),mid=cutTail(m,a);
      const added=document.createTextNode(mid.textContent);
      m.after(added);mid.querySelectorAll('.pin').forEach(x=>added.after(x));
      if(tail.textContent||tail.querySelector('.pin')){const t=m.cloneNode(false);t.classList.toggle('saved',m.classList.contains('saved'));t.append(tail);t.dataset.t=t.textContent;(added.nextSibling?added.parentNode.insertBefore(t,added.nextSibling):added.parentNode.appendChild(t))}
      if(caret!==null){
        if(caret>=a&&caret<=end)g.collapse(added,caret-a);
        else if(caret<a)g.collapse(...point(m,caret));
      }
    }
    m.dataset.t=m.textContent;
    if(!m.textContent){
      // نفك الشخط الفاضي ونخلي السطر الجديد والمؤشر مكانهم
      const g=getSelection(),inside=g.rangeCount&&m.contains(g.focusNode),par=m.parentNode,i=[...par.childNodes].indexOf(m);
      while(m.firstChild)par.insertBefore(m.firstChild,m);m.remove();
      if(inside)g.collapse(par,i);
    }
  });
}
function showSel(r){const g=getSelection();g.removeAllRanges();if(r)g.addRange(r)}
ed4.addEventListener('pointerdown',e=>{
  if(!marking())return;e.preventDefault();
  if(e.target.classList.contains('pin')){dragPin(e,e.target);return}
  closePop();
  const hit=e.target.closest('mark');
  dragFrom={x:e.clientX,y:e.clientY,hit,w:wordAt(e.clientX,e.clientY)};preview=null;
  ed4.setPointerCapture(e.pointerId);wipe();draw(e);
});
ed4.addEventListener('pointermove',e=>{
  if(!dragFrom)return;draw(e);
  if(!dragFrom.w||Math.hypot(e.clientX-dragFrom.x,e.clientY-dragFrom.y)<8)return;
  const w=wordAt(e.clientX,e.clientY);if(w){preview=span(dragFrom.w,w);showSel(preview)}
});
ed4.addEventListener('pointerup',()=>{
  const d=dragFrom;dragFrom=null;wipe();if(!d)return;showSel(null);
  if(preview){wrap(preview);preview=null;renderNeeds()}
  else if(d.hit)openM(d.hit.dataset.m);
});
ed4.addEventListener('pointercancel',()=>{dragFrom=preview=null;wipe();showSel(null)});
function renderNeeds(){
  renumber();
  const nl=$('mNeedsList');nl.textContent='';
  ed4.querySelectorAll('.pin').forEach(x=>{const d=document.createElement('div');d.className='mtxt';d.textContent='📌 '+x.dataset.word+' — '+(x.dataset.need||'ما كتبت الاحتياج بعد');nl.appendChild(d)});
  if(!nl.firstChild)nl.textContent='ما فيه احتياجات بعد.';
  renderTimes();
}
// أقرب كلمة لمكان ترك الدبوس
function nearestWord(x,y){
  let best=null,min=Infinity;
  textNodes().forEach(n=>{for(const m of n.data.matchAll(/[^\s\u00a0]+/g)){
    const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
    for(const b of r.getClientRects()){const d=Math.hypot(Math.max(b.left-x,0,x-b.right),Math.max(b.top-y,0,y-b.bottom));if(d<min){min=d;best={n,start:m.index,end:m.index+m[0].length,mid:(b.left+b.right)/2,w:b.width,word:m[0]}}}
  }});
  return best;
}
let curPin=null;
function closePop(){
  $('pinPop').style.display='none';
  const p=curPin;curPin=null;
  if(p&&p.classList.contains('feat')&&!p.dataset.need)removePin(p);
  else if(p&&p.classList.contains('tm')&&!p.dataset.sec){removePin(p);renderTimes()} // ميزة فاضية ما تنحفظ
}
function openPop(pin){
  curPin=pin;const pop=$('pinPop'),r=pin.getBoundingClientRect(),F=pin.classList.contains('feat'),T=pin.classList.contains('tm');
  $('pinText').placeholder=T?'الثانية (مثلاً 12)':F?'اكتب شرح الميزة':'وش تحتاج؟';$('pinText').setAttribute('aria-label',T?'الثانية':F?'شرح الميزة':'الاحتياج');$('pinText').inputMode=T?'numeric':'text';
  $('pinText').value=(T?pin.dataset.sec:F?pin.dataset.desc:pin.dataset.need)||'';pop.style.display='block';
  pop.style.left=Math.max(8,Math.min(r.left-110,innerWidth-248))+'px';
  pop.style.top=Math.max(8,Math.min(r.bottom+8,innerHeight-pop.offsetHeight-8))+'px';
  $('pinText').focus({preventScroll:true});
}
function removePin(pin){const par=pin.parentNode;pin.remove();if(par)par.normalize()}
function dragPin(e,old,kind,preset){
  const F=old?old.classList.contains('feat'):kind==='feat',icon=F?'⭐':'📌';
  e.preventDefault();closePop();
  const sx=e.clientX,sy=e.clientY;let g=null;
  const mv=ev=>{
    if(!g&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){g=document.createElement('div');g.className='pinghost';g.textContent=icon;document.body.appendChild(g)}
    if(g){g.style.left=ev.clientX+'px';g.style.top=ev.clientY+'px'}
  };
  const up=ev=>{
    document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
    const moved=!!g;if(g)g.remove();
    if(ev.type==='pointercancel')return;
    if(!moved){if(old)openPop(old);return}
    const b=boxEd.getBoundingClientRect(),inside=ev.clientX>=b.left&&ev.clientX<=b.right&&ev.clientY>=b.top&&ev.clientY<=b.bottom;
    const need=old?old.dataset.need:preset||'',desc=old?old.dataset.desc||'':'';
    if(!inside){if(old){removePin(old);renderNeeds()}return}
    if(old)removePin(old);
    const w=nearestWord(ev.clientX,ev.clientY);if(!w)return;
    const pin=document.createElement('span');pin.className=F?'feat':'pin';pin.contentEditable='false';pin.dataset.word=w.word;pin.dataset.need=need;pin.dataset.desc=desc;pin.style.setProperty('--w',w.w+'px');
    const r=document.createRange();r.setStart(w.n,F&&ev.clientX>w.mid?w.start:w.end);r.collapse(true);r.insertNode(pin);
    renderNeeds();
    if(F&&!need)openPop(pin);
  };
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
}
$('pinSrc').onclick=()=>setArmed(armed==='pin'?null:'pin');
// الشرايط الثابتة: تنحفظ في المتصفح
let strips=[];
try{const v=JSON.parse(localStorage.getItem('featStrips'));if(Array.isArray(v))strips=v.filter(x=>typeof x==='string')}catch(_){}
const lib=$('lib'),bar=$('libScroll'),libBox=$('libBox');
const room=()=>lib.scrollWidth-lib.clientWidth;
function syncBar(){const m=room();bar.disabled=m<=0;bar.value=m>0?Math.abs(lib.scrollLeft)/m*100:0}
bar.oninput=()=>{lib.scrollLeft=-bar.value/100*room()};
lib.onscroll=syncBar;
function renderLib(){
  lib.querySelectorAll('.strip').forEach(x=>x.remove());
  strips.forEach((t,i)=>{
    const d=document.createElement('div');d.className='strip';
    const n=document.createElement('span');n.textContent='⭐ '+t;n.onpointerdown=e=>dragPin(e,null,'feat',t);
    const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','حذف الشريط '+t);
    x.onclick=()=>{strips.splice(i,1);saveLib()};
    d.append(n,x);lib.insertBefore(d,libBox);
  });
  syncBar();
}
function saveLib(){try{localStorage.setItem('featStrips',JSON.stringify(strips))}catch(_){}renderLib()}
function addStrip(){const t=$('libNew').value.trim();if(!t){$('libNew').focus();return}if(!strips.includes(t))strips.push(t);$('libNew').value='';saveLib();lib.scrollLeft=-room();syncBar()}
$('libAdd').onclick=addStrip;
$('libNew').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addStrip()}};
renderLib();
ed4.addEventListener('pointerdown',e=>{
  if(!ed4.classList.contains('placing'))return;e.preventDefault();
  if(e.target.classList.contains('feat'))dragPin(e,e.target);else closePop();
});
$('pinSave').onclick=()=>{
  const v=$('pinText').value.trim();
  if(curPin&&curPin.classList.contains('tm')){
    const n=parseInt(v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),10);
    if(isNaN(n)||n<0||n>30){$('pinText').focus();return}
    curPin.dataset.sec=String(n);curPin.dataset.lbl='⏱ '+fmtT(n);
  }else if(curPin)curPin.dataset[curPin.classList.contains('feat')?'desc':'need']=v;
  closePop();renderNeeds();
};
$('pinDel').onclick=()=>{if(curPin)removePin(curPin);curPin=null;$('pinPop').style.display='none';renderNeeds()};
const around=()=>[boxEd,$('paneM'),$('back3'),$('ideaBtn').parentElement,document.querySelector('#s4 .tabs')];
let mY=0;
function openM(id){
  mY=window.scrollY;cur=id;const m=marks[id];$('mSel').textContent=renumber()[id]+'. '+partsOf(id).map(x=>x.textContent).join(' ');
  $('mText').value=m.text;closePop();
  around().forEach(x=>x.style.display='none');$('chosen').style.display='none';$('ideaBtn').setAttribute('aria-expanded','false');$('mFocus').style.display='block';$('linkAll').style.display='none';$('hintL').style.display='none';
}
function closeM(){$('mFocus').style.display='none';around().forEach(x=>x.style.display='');document.querySelector('#s4 .tabs').style.display='flex';$('paneM').style.display='block';$('hintL').style.display='';showLink();renderNeeds();requestAnimationFrame(()=>{scrollTo(0,mY);requestAnimationFrame(()=>scrollTo(0,mY))})}
$('mSave').onclick=()=>{
  const t=$('mText').value.trim();
  if(!t){$('mText').focus();return}
  marks[cur]={text:t};partsOf(cur).forEach(x=>x.classList.add('saved'));closeM();
};
$('mDel').onclick=()=>{partsOf(cur).forEach(unwrap);delete marks[cur];closeM()};
const boxEd=ed4.parentElement;
Object.entries(tabs).forEach(([key,b])=>b.onclick=()=>{
  let id=key;
  closePop();
  if(b.classList.contains('on'))id=null; // ضغطة ثانية تقفل الزر
  Object.values(tabs).forEach(x=>x.classList.toggle('on',!!id&&x===b));
  const A=id==='tabA',M=id==='tabM';
  const F=id==='tabF',T=id==='tabT';setArmed(T?'tm':null);
  ed4.contentEditable=String(!M&&!F&&!T);ed4.classList.toggle('placing',F||T);if(F||T)ed4.blur();ed4.classList.toggle('marking',M);if(M){ed4.blur();renderNeeds()}
  if(A){const t=$('title4');$('titleLbl').style.display='block';t.style.display='block'}
  else{$('titleLbl').style.display='none';$('title4').style.display='none'}
  $('pane4').style.display=A||!id?'block':'none';
  $('paneM').style.display=id==='tabM'?'block':'none';
  $('paneF').style.display=F?'block':'none';if(F)syncBar();
  $('paneT').style.display=T?'block':'none';if(T)renderNeeds();
  if(!id){ed4.focus({preventScroll:true});caretEnd()}
});
done4.onclick=()=>{$('advice').style.display='none';show('s5')};
const say=t=>{$('adviceText').textContent=t;$('advice').style.display='block'};
$('aMore').onclick=()=>say('احذف الأشياء غير المهمة وأبقِ المهمة فقط، ثم ارجع وعدّل.');
$('aLess').onclick=()=>say('أضف أجزاء بنفس الأهمية، ثم ارجع وعدّل.');
$('back4').onclick=()=>show('s4');
$('back5').onclick=()=>show('s4');
// كل مستطيل 30 ثانية مستقل: نحفظ محتواه ونبدل بينهم
const blank=()=>({html:'',title:'',started:false});
const rects=[blank()];let at=0;
const keep=()=>{rects[at]={html:ed4.innerHTML,title:$('title4').value,started}};
function parts(r){const d=document.createElement('div');d.innerHTML=r.html;const chips=d.querySelectorAll('.chip').length;d.querySelectorAll('.chip').forEach(x=>x.remove());return {chips,text:d.textContent.trim(),title:r.title.trim()}}
const isEmpty=r=>{const x=parts(r);return !x.chips&&!x.text&&!x.title&&!r.html.includes('class="feat"')};
const isDone=r=>{const x=parts(r);return x.chips>=2&&!!x.text&&!!x.title};
function drawRects(){
  const box=$('rects');box.textContent='';
  rects.forEach((r,i)=>{const b=document.createElement('button');b.type='button';b.textContent='الجزء '+(i+1);b.className=i===at?'on':'';b.setAttribute('aria-pressed',String(i===at));b.onclick=()=>{if(i!==at){keep();load(i)}};box.appendChild(b)});
  const add=document.createElement('button');add.type='button';add.textContent='＋ جزء';add.setAttribute('aria-label','إضافة جزء جديد');
  add.onclick=()=>{keep();if(rects.length-1===at&&isEmpty(rects[at]))return;const last=rects.length-1;if(isEmpty(rects[last])){load(last)}else{rects.push(blank());load(rects.length-1)}};
  box.appendChild(add);
  const sec=rects.length*30,mn=Math.floor(sec/60),sc2=sec%60;
  $('totalInfo').textContent='⏱️ مدة مقطعك صارت: '+(mn?mn+' دقيقة':'')+(mn&&sc2?' و ':'')+(sc2?sc2+' ثانية':'')+' ('+rects.length+' '+(rects.length>2&&rects.length<11?'أجزاء':'جزء')+')';
  $('partInfo').textContent='الجزء '+(at+1)+' من الفيديو (30 ثانية): اكتب وش يصير فيه.';
  $('hintL').textContent='';showLink();
}
// زر الربط يظهر بعد 4 مستطيلات مكتملة على الأقل، وبعدها يبقى
const MIN=4;let unlocked=false;
function showLink(){
  const live={html:ed4.innerHTML,title:$('title4').value};
  if(rects.filter((r,i)=>isDone(i===at?live:r)).length>=MIN)unlocked=true;
  $('linkAll').style.display=unlocked?'':'none';
}
['input','compositionend'].forEach(ev=>{ed4.addEventListener(ev,showLink);$('title4').addEventListener(ev,showLink)});
function load(i){
  closePop();at=i;const r=rects[i];
  ed4.innerHTML=r.html;$('title4').value=r.title;started=r.started;
  Object.values(tabs).forEach(x=>x.classList.remove('on'));
  ed4.contentEditable='true';ed4.classList.remove('placing','marking');
  around().forEach(x=>x.style.display='');
  ['titleLbl','title4','paneM','paneF','paneT','mFocus'].forEach(i=>$(i).style.display='none');setArmed(null);
  $('pane4').style.display='block';
  drawRects();update();renderNeeds();
}
drawRects();
// بعد 30 ثانية نعم: يفتح الجزء التالي
$('aYes').onclick=()=>{keep();if(at===rects.length-1)rects.push(blank());load(Math.min(at+1,rects.length-1));show('s4')};
// شاشة الربط
function drawLink(){const L=$('linkList');L.textContent='';rects.filter(isDone).forEach((r,i)=>{const d=document.createElement('div');d.className='mtxt';d.textContent=(i+1)+'. '+parts(r).title;L.appendChild(d)})}
$('linkAll').onclick=()=>{keep();drawLink();show('s6')};
// ترتيب تنفيذ المقطع
const run={steps:[],i:0};
const praise=(t,x)=>({icon:'👍',title:t,text:x,go:'التالي'});
function buildRun(){
  keep();
  const done=rects.filter(isDone),S=[],pinItems=[];
  const dom=r=>{const d=document.createElement('div');d.innerHTML=r.html;return d};
  done.forEach((r,k)=>dom(r).querySelectorAll('.pin').forEach((p,pi)=>pinItems.push({view:{k:k,type:'pin',i:pi},t:'📌 '+(p.dataset.need||'بدون وصف'),sub:'عند كلمة «'+p.dataset.word+'» — الجزء '+(k+1)})));
  S.push({icon:'🎒',title:'اجمع احتياجاتك',text:pinItems.length?'هذي كل الدبابيس اللي حطيتها. حط ✓ على كل وحدة بعد ما تجمعها.':'ما حطيت دبابيس، كمّل.',items:pinItems,go:'تم الجمع'});
  S.push(praise('جيد!','الحين نبدأ بالجزء الأول.'));
  done.forEach((r,k)=>{
    const d=dom(r),n=k+1;
    S.push({view:{k:k,type:'all'},icon:'🎥',title:'الجزء '+n+': '+parts(r).title,text:'أنشئ هذا المستطيل، وقم بتصويره. صوّر فقط بدون مونتاج.',go:'تم التصوير'});
    S.push(praise('رائع!','الحين المميزات.'));
    const feats=[...d.querySelectorAll('.feat')].map((f,fi)=>({view:{k:k,type:'feat',i:fi},t:'⭐ '+(f.dataset.need||'ميزة'),sub:(f.dataset.desc?f.dataset.desc+' · ':'')+'عند كلمة «'+f.dataset.word+'»'}));
    if(feats.length)S.push({icon:'⭐',title:'المميزات',text:'سوِّ كل ميزة وحدة على الفيديو. حط ✓ على كل وحدة.',items:feats,go:'تمت المميزات'});
    const g={},order=[];
    d.querySelectorAll('mark').forEach(m=>{const id=m.dataset.m;if(!g[id]){g[id]=[];order.push(id)}g[id].push(m.textContent)});
    order.forEach((id,j)=>S.push({view:{k:k,type:'mark',id:id},icon:'✂️',title:'المونتاج '+(j+1)+' من '+order.length,text:'ابدأ في هذا فقط:',quote:g[id].join(' '),note:(marks[id]&&marks[id].text)||'ما كتبت طريقة المونتاج.',go:j===order.length-1?'خلصت المونتاج':'التالي'}));
    const last=k===done.length-1;
    S.push({view:{k:k,type:'all'},icon:'✅',title:'تم إنهاء الجزء '+n,text:last?'خلصت كل الأجزاء! فيديوك جاهز.':'الانتقال للجزء '+(n+1)+'.',go:last?'انتهيت':'الانتقال للجزء '+(n+1)});
  });
  run.steps=S;run.i=0;
}
function drawRun(){
  const s=run.steps[run.i];s.checked=s.checked||[];
  $('runInfo').textContent=(run.i+1)+' / '+run.steps.length;
  $('runIcon').textContent=s.icon;$('runTitle').textContent=s.title;$('runText').textContent=s.text;
  const L=$('runList');L.textContent='';
  (s.items||[]).forEach((it,i)=>{
    const b=document.createElement('button');b.type='button';b.className='rcard'+(s.checked[i]?' on':'');b.setAttribute('aria-pressed',String(!!s.checked[i]));
    const m=document.createElement('span');m.className='rmark';m.textContent=s.checked[i]?'✓':'';
    const t=document.createElement('div');t.textContent=it.t;const sm=document.createElement('small');sm.textContent=it.sub;t.appendChild(sm);
    b.append(m,t);b.onclick=()=>{s.checked[i]=!s.checked[i];drawRun()};const row=document.createElement('div');row.className='rrow';row.appendChild(b);if(it.view)row.appendChild(starBtn(it.view));L.appendChild(row);
  });
  $('runQuote').style.display=s.quote?'block':'none';$('runQuote').textContent=s.quote?'«'+s.quote+'»':'';
  $('runNote').style.display=s.note?'block':'none';$('runNote').textContent=s.note||'';
  $('runStar').style.display=s.view?'flex':'none';
  $('runGo').textContent=s.go;
  $('runGo').disabled=!!(s.items&&s.items.length&&!s.items.every((_,i)=>s.checked[i]));
  window.scrollTo(0,0);
}
$('runGo').onclick=()=>{if(run.i<run.steps.length-1){run.i++;drawRun()}else thStart()};
$('runBack').onclick=()=>{if(run.i>0){run.i--;drawRun()}else show('s6')};
$('linkGo').onclick=()=>{buildRun();drawRun();play([['🎬','استعد لترتيب تنفيذ المقطع','بنمشي خطوة خطوة: نجمع الاحتياجات، نصوّر، نضيف المميزات، ثم المونتاج.']],'ابدأ','sRun')};
function starBtn(v){const b=document.createElement('button');b.type='button';b.className='ghost iconbtn';b.textContent='⭐';b.style.fontSize='1.4rem';b.setAttribute('aria-label','اذهب للفكرة');b.onclick=()=>openView(v);return b}
function wrapAt(n,i,len){const mid=n.splitText(i);mid.splitText(len);const sp=document.createElement('span');sp.className='hit';mid.replaceWith(sp);sp.appendChild(mid);return sp}
function hitWord(el){
  const w=el.dataset.word;let n=el.previousSibling;
  if(n&&n.nodeType===3){const i=n.data.lastIndexOf(w);if(i>=0&&!n.data.slice(i+w.length).trim())return wrapAt(n,i,w.length)}
  n=el.nextSibling;
  if(n&&n.nodeType===3){const i=n.data.indexOf(w);if(i>=0&&!n.data.slice(0,i).trim())return wrapAt(n,i,w.length)}
  return null;
}
function openView(v){
  const r=rects.filter(isDone)[v.k],d=document.createElement('div');d.innerHTML=r.html;
  $('viewTitle').textContent='الجزء '+(v.k+1)+': '+parts(r).title;
  const body=$('viewBody');body.textContent='';body.append(...d.childNodes);
  if(v.type==='pin'||v.type==='feat'){
    const el=body.querySelectorAll(v.type==='pin'?'.pin':'.feat')[v.i];
    if(el){hitWord(el);if(v.type==='feat')el.classList.add('hit')}
  }else if(v.type==='mark'){body.querySelectorAll('mark[data-m="'+v.id+'"]').forEach(m=>m.classList.add('hit'))}
  show('sView');
  const h=body.querySelector('.hit');if(h)h.scrollIntoView({block:'center'});
}
$('runStar').onclick=()=>openView(run.steps[run.i].view);
$('viewBack').onclick=()=>show('sRun');

// ===== الخطة 2: الصورة المصغرة =====
const P_BG=`Cinematic [اكتب اسم المكان هنا] background, no characters, dark and moody atmosphere, deep midnight purple and black color palette with soft gold accents and a subtle cool cyan glow, fully sharp and in focus, deep focus with crisp clean details from foreground to background, no blur, no depth of field, no bokeh, no motion blur, strong vignette on the edges, minimal clutter, low brightness and low saturation so a bright white-haired character stands out in front, empty space in the center, stylized game splash art style, 16:9, ultra high quality

Note: Create a space that you feel matches the video concept and the chosen thumbnail idea.`;

const P_UPSCALE=`Enhance and upscale the provided image to the highest possible quality while preserving the original image exactly as it is.

STRICT PRESERVATION RULES:

- Do NOT change the character's appearance, identity, facial features, expression, hairstyle, clothing, body proportions, pose, or position.
- Do NOT add, remove, replace, or redesign anything.
- Do NOT alter the original colors, lighting, shadows, composition, or background.
- Do NOT apply artistic filters or change the art style.

QUALITY ENHANCEMENT:

- Increase image resolution significantly.
- Improve sharpness and fine details.
- Remove pixelation, blur, compression artifacts, and visual noise.
- Restore clean, crisp edges and smooth outlines.
- Enhance texture clarity while maintaining the original details.
- Preserve the exact original color accuracy.
- Maintain all tiny details without inventing new ones.

FINAL REQUIREMENT:

The output must look exactly like the original image, as if the original artist had created it at a much higher resolution with perfectly clean and sharp details.

Enhance quality only. Zero creative modifications. Zero design changes.`;

const P_POSE=`You are a professional character composition artist and thumbnail character designer.

I will provide you with three things:

1. A background image for visual reference.
2. A character reference image.
3. A description of the video's concept and intended scene.

YOUR TASK:

Create a new image of the exact same character, placing them in a carefully chosen pose, expression, and body position that perfectly fits the video's concept and visually matches the provided background.

CHARACTER PRESERVATION:

- Preserve the character's exact identity and recognizable appearance.
- Keep the original facial features, hairstyle, clothing, colors, and distinctive details.
- Do not redesign, replace, or reinterpret the character.
- Maintain the original art style.

POSE AND COMPOSITION:

- Choose a natural, expressive, and visually appealing pose that communicates the video's concept.
- Make the character's body language and facial expression appropriate for the scene.
- Consider the background's perspective, camera angle, lighting direction, atmosphere, and visual environment.
- Make the character look as if they genuinely belong in that scene.

IMPORTANT OUTPUT REQUIREMENTS:

- Generate ONLY the character.
- Completely remove the background.
- Use a genuinely transparent PNG background (alpha channel).
- Do not include the original background, scenery, floor, environment, text, borders, or decorative elements.
- Do not crop any important part of the character.
- Keep the entire character clearly visible.

FINAL GOAL:

A professionally composed, high-quality, background-free character image that is ready to be manually placed over the provided background.

The character must visually fit the video's concept while remaining faithful to the original character reference.`;

const P_ASSETS=`You are a professional YouTube thumbnail artist, character illustrator, and visual asset designer.

I will provide four references:

1. CHARACTER IMAGE: The character whose identity must be preserved.
2. BACKGROUND IMAGE: The visual reference for the scene's art style, colors, lighting, and atmosphere.
3. VIDEO IDEA: The concept and story of the video.
4. DISTINCTIVE ELEMENT IMAGE: An original element that must be extracted and artistically recreated.

YOUR TASK:

Create TWO SEPARATE VISUAL ASSETS:

ASSET 1 — CHARACTER:

- Recreate the exact character from the reference.
- Choose a pose, expression, and body position that communicate the video idea.
- Preserve the character's identity, facial features, hairstyle, clothing, and distinctive details.
- Make the character visually compatible with the background's artistic style, lighting, and perspective.
- Output the character alone with a genuinely transparent background.

ASSET 2 — DISTINCTIVE ELEMENT:

- Identify and isolate the specified element from its original reference image.
- Carefully preserve its original identity, recognizable shape, proportions, and important details.
- Redraw and adapt it to match the background's exact illustration style, color palette, shading, textures, lighting, and level of detail.
- Do not simply paste the original element or leave it looking visually disconnected.
- Make it look as if it was originally illustrated by the same artist who created the background.
- Output the element alone with a genuinely transparent background.

STRICT REQUIREMENTS:

- Both assets must be delivered as separate images.
- Never combine the character and the distinctive element into one image.
- No background, scenery, environment, text, or unnecessary decorations.
- Do not introduce unrelated objects.
- Maintain high resolution, clean edges, and professional illustration quality.
- Both assets must be ready for independent placement and compositing in a YouTube thumbnail.

FINAL OBJECTIVE:
Two independent, high-quality, transparent visual assets that look naturally designed for the same video and artistic world.`;

const P_MERGE_CHAR=`You are a professional YouTube thumbnail illustrator and character composition artist.

I will provide you with:

1. A character reference image.
2. A distinctive element or object reference image.
3. A description of my video's concept and idea.

YOUR TASK:

Create ONE unified image featuring the character interacting naturally with the provided element in a way that visually communicates the video's concept.

CHARACTER PRESERVATION:

- Preserve the character's exact identity and recognizable appearance.
- Maintain the original facial features, hairstyle, clothing, colors, and proportions.
- Do not redesign the character.

ELEMENT PRESERVATION:

- Preserve the element's recognizable shape, identity, and essential details.
- Adapt its rendering style to match the character.
- Do not replace it with a different object.

COMPOSITION AND INTERACTION:

- Create a creative and visually appealing interaction between the character and the element.
- Choose the most suitable pose, facial expression, body position, and placement based on the video concept.
- Make both subjects look naturally connected rather than randomly placed next to each other.
- Establish clear visual hierarchy so both remain recognizable.
- Use professional thumbnail composition and appealing visual storytelling.

ARTISTIC CONSISTENCY:

- Ensure the character and element share the same artistic style, lighting, shading, outlines, and visual quality.
- Maintain consistent proportions and perspective.
- Produce a polished, high-resolution result.

STRICT OUTPUT REQUIREMENTS:

- Both the character and element must appear together in ONE image.
- Completely transparent background (PNG with alpha channel).
- No scenery, background, floor, environment, text, or additional objects.
- Do not crop important parts of either subject.
- Keep the entire composition isolated and ready to be placed over a background manually.

FINAL GOAL:

Create a professional, visually engaging composition where the character and element interact as if they were originally illustrated together specifically for this video's thumbnail.

Transparent background. One unified composition. Zero unnecessary additions.`;

const P_MERGE_BG=`You are a professional digital artist specializing in YouTube thumbnail design and advanced visual compositing.

I will provide you with:

1. A background image.
2. A reference image of a distinctive element.
3. A description of the video's concept.

YOUR TASK:

Integrate the provided element into the background in a creative, visually striking, and natural way that communicates the video's concept.

ELEMENT INTEGRATION:

- Preserve the element's original identity, recognizable shape, and essential details.
- Reposition, resize, rotate, or adapt the element as needed.
- Redraw or refine its appearance to match the background's artistic style.
- Make the element feel like a natural part of the scene rather than an ordinary pasted image.
- Create interesting visual interactions between the element and its surroundings.

VISUAL MATCHING:

- Match the background's color palette, lighting direction, shadows, highlights, textures, outlines, and artistic style.
- Ensure realistic visual depth and consistent perspective.
- Add appropriate contact shadows, reflections, glow, or environmental effects only when they serve the concept.
- Maintain the original background's visual identity.

CREATIVE DIRECTION:

- Use the video concept to determine the element's ideal position, scale, appearance, and relationship with the environment.
- Make the composition visually engaging and suitable for a professional YouTube thumbnail.
- Prioritize clarity and visual storytelling.

STRICT RULES:

- Keep the original background recognizable and preserve its important details.
- Do not introduce unrelated objects or unnecessary decorations.
- Do not add text, logos, or watermarks.
- Do not distort the element beyond recognition.

FINAL OUTPUT:

One complete, professionally composed image containing the original background with the element seamlessly integrated into it.

The result should look as if the element was originally designed and illustrated as part of the background itself.`;

const P_CLAUDE=`You are a professional visual art director and image enhancement specialist.

Analyze the provided background image carefully and generate a highly detailed, image-specific editing prompt designed to improve and prepare this exact background for professional character and object compositing.

YOUR ANALYSIS MUST IDENTIFY:

- The existing lighting direction, intensity, and color temperature.
- The dominant color palette and overall atmosphere.
- Shadows, highlights, reflections, and depth.
- Perspective, composition, and visual balance.
- Image quality issues, visual inconsistencies, and rendering errors.
- Areas that may conflict with future character or object placement.

YOUR OUTPUT:

Write ONE customized English image-editing prompt specifically tailored to the provided background.

The generated prompt must instruct the image editor to:

1. Improve lighting consistency and create balanced cinematic illumination.
2. Refine shadows, highlights, reflections, and ambient lighting.
3. Correct visual inconsistencies and obvious rendering errors.
4. Improve resolution, sharpness, textures, and fine details.
5. Harmonize colors while preserving the original artistic identity.
6. Improve depth, atmosphere, and visual separation between foreground and background.
7. Create natural lighting conditions that will allow separately illustrated characters and objects to blend seamlessly into the scene.
8. Preserve the original composition, perspective, environment, and recognizable elements.

STRICT PRESERVATION:

- Do not redesign the environment.
- Do not replace the background.
- Do not add characters or objects.
- Do not add text, logos, or watermarks.
- Do not change the original artistic style.
- Avoid excessive effects, artificial sharpening, or oversaturated colors.

IMPORTANT:
The editing prompt must be specifically written for the actual uploaded image, not a generic enhancement prompt.

OUTPUT FORMAT:
Return only the final customized English editing prompt, ready to copy and use together with the original background image.

The goal is to transform the background into a polished, high-quality, visually coherent scene that is perfectly prepared for future character and object compositing.`;

const P_TEXT=`You are a professional YouTube thumbnail copywriter.

Using the video idea and the thumbnail idea written above, YOU must write the short text that will appear on the thumbnail. Do not ask me any questions, do not ask for more details, and do not wait for my input. Generate the result right now.

TEXT REQUIREMENTS:

- Write the text in Arabic, in simple and catchy wording.
- Exactly two words (three at most).
- Create instant curiosity, excitement, or shock related to the idea.
- Do not reveal the full answer or the ending of the video.
- No hashtags, emojis, quotation marks, or explanations.

OUTPUT:

- Generate one image only: the thumbnail text by itself, in a bold, large, high-contrast, eye-catching style.
- Send the text alone on a plain background with nothing else around it, so I can add it myself.
- Do not add characters, scenery, borders, logos, or any other elements.`;

const DONE_SCENES=[
  ['🎉','تم الفيديو!','خلصت كل أجزاء فيديوك وصار جاهز.'],
  ['🖼️','الخطة 2: الصورة المصغرة','الحين نسوي لفيديوك صورة مصغرة تشد المشاهد، خطوة بخطوة.']
];
const APPS=[['💬','ChatGPT'],['🎨','ibis Paint'],['🌐','Chrome'],['🧠','Claude']];
const TH={list:[],pick:-1,sug:-1,apps:[false,false,false,false],step:0,merge:'',text:''};

function thPart(r){
  const d=document.createElement('div');d.innerHTML=r.html;
  const p=parts(r);
  return {title:p.title,text:p.text.replace(/\s+/g,' ').trim(),feats:d.querySelectorAll('.feat').length,tags:p.chips};
}
// المرشحات: كل الأجزاء المكتملة غير الأول. المقترح = الأكثر شرايط مميزات، وعند التساوي الأكثر سمات
function thBuild(){
  const done=rects.filter(isDone),skip=done.length>1?1:0;
  TH.list=done.slice(skip).map((r,i)=>Object.assign({n:i+skip+1},thPart(r)));
  let b=0;
  TH.list.forEach((x,i)=>{const y=TH.list[b];if(x.feats>y.feats||(x.feats===y.feats&&x.tags>y.tags))b=i});
  TH.sug=TH.pick=TH.list.length?b:-1;
}
function thStart(){
  thBuild();
  if(!TH.list.length){show('s6');return}
  Object.assign(TH,{apps:[false,false,false,false],step:0,merge:'',text:''});
  drawThPick();
  play(DONE_SCENES,'ابدأ','sThPick');
}
function drawThPick(){
  const L=$('thList');L.textContent='';
  TH.list.forEach((x,i)=>{
    const on=i===TH.pick,b=document.createElement('button');
    b.type='button';b.className='rcard'+(on?' on':'');b.setAttribute('aria-pressed',String(on));
    const m=document.createElement('span');m.className='rmark';m.textContent=on?'✓':'';
    const t=document.createElement('div');t.textContent='الجزء '+x.n+': '+x.title;
    const s=document.createElement('small');s.textContent=(i===TH.sug?'⭐ مقترح · ':'')+'شرايط المميزات: '+x.feats+' · السمات: '+x.tags;
    t.appendChild(s);b.append(m,t);
    b.onclick=()=>{TH.pick=i;drawThPick()};
    L.appendChild(b);
  });
}
function drawThNeed(){const x=TH.list[TH.pick];$('thIdeaBox').textContent='الجزء '+x.n+': '+x.title+(x.text?'\n'+x.text:'')}
function drawApps(){
  const g=$('thApps');g.textContent='';
  APPS.forEach(([ic,nm],i)=>{
    const b=document.createElement('button');b.type='button';b.className='apptile'+(TH.apps[i]?' on':'');
    b.setAttribute('aria-pressed',String(TH.apps[i]));b.setAttribute('aria-label',nm);
    const t=document.createElement('div');t.style.fontWeight='700';t.textContent=ic+' '+nm;
    const m=document.createElement('span');m.className='rmark';m.textContent=TH.apps[i]?'✓':'';
    b.append(t,m);b.onclick=()=>{TH.apps[i]=!TH.apps[i];drawApps()};
    g.appendChild(b);
  });
  $('thAppsGo').disabled=!TH.apps.every(Boolean);
}
// فكرة الفيديو + فكرة الصورة المصغرة تنضاف أول النص
const thCtx=()=>{
  const t=TH.list[TH.pick];
  return (videoIdea?'Video idea: '+videoIdea+'\n':'')+'Thumbnail idea: '+t.title+(t.text?' — '+t.text:'')+'\n\n';
};
function hookPart(){
  const d=rects.filter(isDone);
  const r=(rects[2]&&isDone(rects[2]))?rects[2]:d[d.length-1];
  if(!r)return {n:3,title:'',txt:''};
  const txt=(new DOMParser().parseFromString(r.html||'','text/html').body.textContent||'').replace(/\s+/g,' ').trim();
  return {n:rects.indexOf(r)+1,title:r.title||'',txt};
}
function thSteps(){
  const c=thCtx(),m=TH.merge,mc=m==='char';
  const layers=mc?'1) الخلفية\n2) الشخصية مع العنصر (الصورة المدموجة)':'1) الخلفية اللي فيها العنصر\n2) الشخصية';
  return [
    {icon:'🏞️',title:'الخلفية',text:'انسخ هذا النص وروح أعطه لـ ChatGPT. لما تطلع لك الخلفية اضغط «تم».',prompt:c+P_BG},
    {icon:'🧑‍🎤',title:'الشخصية',text:'انسخ هذا النص وأرسله لـ ChatGPT، وأرسل معه صورة شخصيتك. لما تطلع لك الصورة المحسّنة اضغط «تم».',prompt:P_UPSCALE},
    {icon:'🕺',title:'وضعية الشخصية',text:'أرسل لـ ChatGPT الخلفية وصورة الشخصية، مع هذا النص (فكرة الفيديو مكتوبة فيه). لما تطلع لك الشخصية بوضعيتها اضغط «تم».',prompt:c+P_POSE},
    {icon:'✨',title:'العنصر المميز',text:'أرسل لـ ChatGPT: الخلفية، وصورة الشخصية، وصورة الشي المميز من الفكرة، مع هذا النص (فكرة الفيديو مكتوبة فيه). بيطلع لك ملفين منفصلين: الشخصية والعنصر. اضغط «تم» لما تخلص.',prompt:c+P_ASSETS},
    {icon:'🧩',title:'دمج العنصر',
      text:!m?'كيف تبي تدمج العنصر؟ اختر واحد:':mc?'أرسل لـ ChatGPT شخصيتك والعنصر، مع هذا النص. لما تطلع لك الصورة المدموجة اضغط «تم».':'أرسل لـ ChatGPT الخلفية والعنصر، مع هذا النص. لما تطلع لك الصورة اضغط «تم».',
      choices:[{k:'bg',label:'مع الخلفية'},{k:'char',label:'مع الشخصية'}],
      prompt:!m?'':c+(mc?P_MERGE_CHAR:P_MERGE_BG),block:!m},
    {icon:'🎨',title:'ibis Paint',text:'افتح ibis Paint وضيف كل شي بهالترتيب (من تحت لفوق):\n'+layers+'\nولما تخلص احفظ الصورة، واضغط «تم».'},
    {icon:'🧠',title:'Claude',text:'روح لـ Claude وأرسل له صورتك (اللي طلعتها من ibis Paint) مع هذا النص. بيعطيك كلام جديد، انسخه واضغط «تم».',prompt:P_CLAUDE},
    {icon:'✨',title:'التحسين النهائي',text:'روح لـ ChatGPT وأرسل له صورتك مع الكلام الجديد اللي نسخته من Claude. لما تطلع لك الصورة اضغط «تم».'},
    {icon:'🔤',title:'النص',text:'انسخ هذا النص وأعطه لـ ChatGPT. هو اللي بيكتب لك الكلام اللي يطلع على الصورة من فكرة فيديوك، وبيعطيك إياه لحاله بدون خلفية. لما يطلع لك النص اضغط «تم».',prompt:c+P_TEXT},
    {icon:'✍️',title:'ضع النص',text:'حط النص في ibis Paint فوق الصورة. لما تخلص اضغط «تم».'},
    {icon:'🎉',title:'تم إنجاز الصورة المصغرة',text:'مبروك! صورتك المصغرة جاهزة. اضغط «تم» وننتقل للهوك.'},
    {icon:'🪝',title:'الحين دور الهوك',text:'الهوك هو أول شي يشوفه المشاهد: لقطة وحدة قصيرة تشدّه من أول ثانية. بنختار لك اللقطة من أجزائك.'},
    (()=>{const h=hookPart();return {icon:'✂️',title:'قص لقطة الهوك',quote:h.txt,text:'الهوك من الجزء '+h.n+(h.title?': «'+h.title+'»':'')+'\n\nقص من بداية هذا الجزء اللقطة اللي فيها الإحساس، وخلها قصيرة. لما تخلص اضغط «تم».'}})(),
    {icon:'🎬',title:'حطه في أول الفيديو',text:'حط اللقطة في بداية فيديوك، قبل الجزء الأول، وبعدها احفظ الفيديو. لما تخلص اضغط «تم».'},
    {icon:'🏁',title:'خلص فيديوك',text:'مبروك! الفيديو والصورة المصغرة والهوك كلها جاهزة.',final:true}
  ];
}
function drawTh(){
  const S=thSteps(),s=S[TH.step];
  $('thCount').textContent=(TH.step+1)+' / '+S.length;
  $('thIcon').textContent=s.icon;$('thTitle').textContent=s.title;$('thText').textContent=s.text||'';
  $('thPart').style.display=s.quote?'block':'none';$('thPart').textContent=s.quote||'';
  const C=$('thChoices');C.textContent='';
  if(s.choices){
    C.style.display='flex';
    s.choices.forEach(ch=>{
      const on=TH.merge===ch.k,b=document.createElement('button');
      b.type='button';b.className='tab'+(on?' on':'');b.textContent=ch.label;b.setAttribute('aria-pressed',String(on));
      b.onclick=()=>{TH.merge=ch.k;drawTh()};C.appendChild(b);
    });
  }else C.style.display='none';
  $('thInput').style.display=s.input?'block':'none';
  if(s.input&&$('thInput').value!==TH.text)$('thInput').value=TH.text;
  $('thCard').style.display=(s.prompt&&!s.block)?'block':'none';
  $('thPrompt').textContent=s.prompt||'';$('thPrompt').style.display='none';
  $('thCopy').textContent='نسخ';
  $('thGo').style.display=s.final?'none':'';$('thGo').disabled=!!s.block;
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(_){}
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(_){}
  a.remove();return ok;
}
let copyTimer;
$('thCopy').onclick=async()=>{
  const ok=await copyText($('thPrompt').textContent);
  $('thCopy').textContent=ok?'تم النسخ ✓':'ما اننسخ، حدد النص وانسخه';
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>{$('thCopy').textContent='نسخ'},2200);
};
$('thInput').addEventListener('input',e=>{TH.text=e.target.value;drawTh()});
$('thGo').onclick=()=>{if(TH.step<thSteps().length-1){TH.step++;drawTh();window.scrollTo(0,0)}};
$('thBack').onclick=()=>{if(TH.step>0){TH.step--;drawTh();window.scrollTo(0,0)}else show('sThApps')};
$('thPickBack').onclick=()=>show('sRun');
$('thPickGo').onclick=()=>{drawThNeed();show('sThNeed')};
$('thNeedBack').onclick=()=>show('sThPick');
$('thNeedGo').onclick=()=>{drawApps();show('sThApps')};
$('thAppsBack').onclick=()=>show('sThNeed');
$('thAppsGo').onclick=()=>{TH.step=0;drawTh();show('sTh')};

// ===== أصوات الواجهة: نقرات بلورية خيالية (مولّدة بالكود، بدون ملفات) =====
(()=>{
  let ctx,out,muted=false;
  try{muted=localStorage.getItem('sndMuted')==='1'}catch(_){}
  const sb=document.getElementById('sndBtn');
  const paint=()=>{sb.textContent=muted?'🔇':'🔊';sb.setAttribute('aria-pressed',String(!muted))};
  function init(){
    if(ctx){if(ctx.state==='suspended')ctx.resume();return true}
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();
    const master=ctx.createGain();master.gain.value=.4;master.connect(ctx.destination);
    const dly=ctx.createDelay(.5);dly.delayTime.value=.11;
    const fb=ctx.createGain();fb.gain.value=.32;
    const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3800;
    const wet=ctx.createGain();wet.gain.value=.38;
    dly.connect(lp);lp.connect(fb);fb.connect(dly);lp.connect(wet);wet.connect(master);
    out=ctx.createGain();out.connect(master);out.connect(dly);
    return true;
  }
  function bell(f,t,vol,dur){
    [[1,1],[2.76,.28],[5.4,.1]].forEach(([m,v])=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.type='sine';o.frequency.value=f*m;
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(vol*v,t+.008);
      g.gain.exponentialRampToValueAtTime(.0001,t+dur/m**.3);
      o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05);
    });
  }
  const SND={
    confirm:t=>{[784,1174.7,1568,2349.3].forEach((f,i)=>bell(f,t+i*.055,.2,.55))},
    back:t=>{[1174.7,784].forEach((f,i)=>bell(f,t+i*.07,.16,.4))},
    select:t=>{bell(1318.5,t,.17,.35);bell(1975.5,t+.04,.1,.3)}
  };
  function play(k){
    if(muted||!init())return;
    SND[k](ctx.currentTime+.01);
  }
  const SEL='.tab,.chip,.pick,.rcard,.apptile,.strip button,#rects button,#libAdd,.iconbtn';
  document.addEventListener('pointerdown',init,{passive:true});
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled||b===sb)return;
    play(b.matches(SEL)?'select':b.classList.contains('ghost')?'back':'confirm');
  },true);
  sb.onclick=()=>{
    muted=!muted;paint();
    try{localStorage.setItem('sndMuted',muted?'1':'0')}catch(_){}
    if(!muted)play('confirm');
  };
  paint();
})();

// ===== حفظ التقدم تلقائيًا =====
(()=>{
  const KEY='contentMakerProgress_v1';
  let saveOn=false,timer=null,snap=null;
  try{
    const raw=localStorage.getItem(KEY);
    if(raw){const v=JSON.parse(raw);if(v&&Array.isArray(v.rects)&&v.rects.length)snap=v}
  }catch(_){}
  const worth=()=>!!videoIdea||rects.some(r=>!isEmpty(r));
  function save(){
    if(!saveOn)return;
    try{
      keep();
      if(!worth())return;
      localStorage.setItem(KEY,JSON.stringify({v:1,rects,at,videoIdea,marks,mId,unlocked,ts:Date.now()}));
    }catch(_){}
  }
  const sched=()=>{clearTimeout(timer);timer=setTimeout(save,500)};
  ['input','click','pointerup','keyup','change'].forEach(e=>document.addEventListener(e,sched,true));
  new MutationObserver(sched).observe(ed4,{childList:true,subtree:true,characterData:true,attributes:true});
  addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);save()}});
  addEventListener('pagehide',()=>{clearTimeout(timer);save()});

  function restore(v){
    rects.length=0;
    v.rects.forEach(r=>rects.push({html:String(r.html||''),title:String(r.title||''),started:!!r.started}));
    if(!rects.length)rects.push(blank());
    Object.keys(marks).forEach(k=>delete marks[k]);
    Object.assign(marks,v.marks||{});
    mId=+v.mId||0;
    videoIdea=v.videoIdea||'';
    ideaScreen='s1';
    introSeen=true;
    unlocked=!!v.unlocked;
    $('chosen').textContent=videoIdea?'فكرتك: '+videoIdea:'';
    load(Math.min(Math.max(+v.at||0,0),rects.length-1));
    show('s4');
  }

  if(snap){
    const n=snap.rects.filter(r=>!isEmpty(r)).length;
    const rb=$('resumeBtn'),st=$('start');
    rb.textContent='كمّل من حيث وقفت'+(n?' ('+n+' '+(n>2&&n<11?'أجزاء':'جزء')+')':'');
    rb.style.display='';
    st.textContent='ابدأ من جديد';st.className='ghost';
    rb.addEventListener('click',()=>{saveOn=true;restore(snap)});
    st.addEventListener('click',()=>{saveOn=true});
  }else{
    saveOn=true;
  }
})();

// ===== شرح الشريط عند الضغط عليه داخل محرر الجزء =====
ed4.addEventListener('click',e=>{
  const ch=e.target.closest&&e.target.closest('.chip');
  if(!ch||ed4.classList.contains('marking')||ed4.classList.contains('placing'))return;
  if(INFO[ch.dataset.tag])showInfo(ch.dataset.tag);
});

// ===== أيقونات خطية بدل الإيموجي =====
(()=>{
  const P={
    bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    sprout:'<path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
    rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    pin:'<path d="M12 22.6C12 22.6 4.2 15.2 4.2 9.3A7.8 7.8 0 0 1 19.8 9.3C19.8 15.2 12 22.6 12 22.6Z" fill="#F3D27A" stroke="#2B2350" stroke-width="1.3"/><circle cx="12" cy="9.3" r="4.1" fill="#2B2350" stroke="none"/><path d="M12 5.9L14.6 9.3L12 12.7L9.4 9.3Z" fill="#FFF3C4" stroke="none"/>',
    timer:'<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    star:'<path d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z" fill="#F3D27A" stroke="#2B2350" stroke-width="1.3"/><path d="M12 7.2C12.4 10.2 13.8 11.6 16.8 12C13.8 12.4 12.4 13.8 12 16.8C11.6 13.8 10.2 12.4 7.2 12C10.2 11.6 11.6 10.2 12 7.2Z" fill="#fff" stroke="none"/>',
    trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    vol:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mute:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/>',
    clap:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="m6.2 5.3 3.1 3.9M12.4 3.4l3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/>',
    note:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    cut:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
    smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    brain:'<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4M12 5v13"/>',
    bag:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5M8 10h8"/>',
    cam:'<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    ok:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    party:'<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01M22 8h.01M15 2h.01M22 20h.01"/><path d="M22 2l-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10M22 13l-.82-.33c-.86-.34-1.82.2-1.98 1.11-.11.7-.72 1.22-1.43 1.22H17M11 2l.33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2z"/>',
    flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    mount:'<path d="m8 3 4 8 5-5 5 15H2z"/>',
    user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    pose:'<circle cx="12" cy="5" r="1"/><path d="m9 20 3-6 3 6M6 8l6 2 6-2M12 10v4"/>',
    layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    anchor:'<circle cx="12" cy="5" r="3"/><path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3"/>',
    chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    palette:'<circle cx="13.5" cy="6.5" r=".6"/><circle cx="17.5" cy="10.5" r=".6"/><circle cx="8.5" cy="7.5" r=".6"/><circle cx="6.5" cy="12.5" r=".6"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
    globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    thumb:'<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    x:'<path d="M18 6 6 18M6 6l12 12"/>',
    arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>'
  };
  const M={'💡':'bulb','🎯':'target','✍':'pen','🌱':'sprout','🚀':'rocket','📌':'pin','⏱':'timer','🔗':'link','⭐':'star','🌟':'star','🏆':'trophy','🖼':'image','🛠':'wrench','🔊':'vol','🔇':'mute','🎬':'clap','✨':'spark','📝':'note','✂':'cut','🎭':'smile','🤝':'users','👀':'eye','✌':'heart','🧠':'brain','🎒':'bag','🎥':'cam','✅':'ok','🎉':'party','🏁':'flag','🏞':'mount','🧑\u200d🎤':'user','🕺':'pose','🧩':'layers','🔤':'type','🪝':'anchor','💬':'chat','🎨':'palette','🌐':'globe','👍':'thumb','✓':'check','✕':'x','→':'arrow'};
  const GOLD={star:1,pin:1};
  const re=new RegExp(Object.keys(M).sort((a,b)=>b.length-a.length).map(k=>k+'\uFE0F?').join('|'),'g');
  const has=new RegExp(re.source);
  const svg=k=>'<svg class="ic'+(GOLD[k]?' ic-gold':'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[k]+'</svg>';
  function fix(t){
    const par=t.parentElement;
    if(!par||par.closest('.editor,script,style,pre,textarea,#trail'))return;
    if(!has.test(t.nodeValue))return;
    const f=document.createDocumentFragment();let last=0,m;
    const v=t.nodeValue;re.lastIndex=0;
    while((m=re.exec(v))){
      if(m.index>last)f.append(v.slice(last,m.index));
      const k=M[m[0].replace(/\uFE0F/g,'')];
      const w=document.createElement('template');w.innerHTML=svg(k);f.append(w.content);
      last=m.index+m[0].length;
    }
    if(last<v.length)f.append(v.slice(last));
    t.replaceWith(f);
  }
  function walk(n){
    if(n.nodeType===3){fix(n);return}
    if(n.nodeType!==1||n.closest('.editor,script,style,pre,textarea'))return;
    const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),a=[];
    while(w.nextNode())a.push(w.currentNode);
    a.forEach(fix);
  }
  walk(document.body);
  new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==='characterData')fix(m.target);
    else m.addedNodes.forEach(walk);
  })).observe(document.body,{childList:true,subtree:true,characterData:true});
})();

// ===== العمل دون إنترنت =====
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
