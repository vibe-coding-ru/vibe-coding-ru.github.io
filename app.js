(function(){
'use strict';
var D=document,H=D.documentElement;
function $(id){return D.getElementById(id)}
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var PAGES=(typeof PV_PAGES!=='undefined')?PV_PAGES:[];
var cur=location.pathname.split('/').pop()||'index.html';
if(cur.indexOf('.')<0)cur+='.html';
var S=Object.assign({acc:'blue',vib:true,snd:false,swipe:true},ld('pv_set',{}));
var M=Object.assign({copies:0,visited:{},theme:0,accent:0,search:0},ld('pv_meta',{}));
function saveM(){sv('pv_meta',M)}

var ICONS={
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 16l-5-5-8 8"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
heart:'<path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/>',
news:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v9a2 2 0 0 1-2 2M8 9h5M8 13h5"/>',
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
doc:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
bug:'<rect x="8" y="7" width="8" height="13" rx="4"/><path d="M12 7V4M8 12H4M16 12h4M8 17H5M16 17h3M9 4l1.5 2M15 4l-1.5 2"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h14v-4"/>',
rocket:'<path d="M12 2c4 2 6 6 6 10l-3 3H9l-3-3c0-4 2-8 6-10z"/><circle cx="12" cy="10" r="2"/><path d="M9 15l-2 5 5-2M15 15l2 5-5-2"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
wand:'<path d="M5 19L19 5"/><path d="M15 3v3M13.5 4.5h3M20 9v3M18.5 10.5h3M5 5v2M4 6h2"/>',
filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
grid:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
file:'<path d="M6 2h9l5 5v15H6z"/><path d="M9 12h6M9 16h6M9 8h2"/>',
note:'<path d="M5 3h14v18l-4-3-3 3-3-3-4 3z"/><path d="M9 8h6M9 12h6"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
more:'<circle cx="5" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'
};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||ICONS.info)+'</svg>'}
var LOGO='<svg viewBox="0 0 64 64"><defs><linearGradient id="lgx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ac)"/><stop offset="1" stop-color="#a371f7"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#lgx)"/><path d="M36 8L18 36h12l-4 20 20-30H34z" fill="#fff"/></svg>';
var ACC={blue:['#58a6ff','#0969da','#1f6feb'],green:['#3fb950','#1a7f37','#238636'],purple:['#a371f7','#8250df','#8250df'],orange:['#f0883e','#bc4c00','#c2570c'],red:['#ff6b81','#d1242f','#da3633']};

function applyAccent(){
var a=ACC[S.acc]||ACC.blue,l=H.getAttribute('data-theme')==='light',st=H.style;
st.setProperty('--ac',l?a[1]:a[0]);st.setProperty('--acb',a[2])}
function setTheme(t,user){
H.setAttribute('data-theme',t);
try{localStorage.setItem('pv_theme',t)}catch(e){}
var m=D.querySelector('meta[name=theme-color]');
if(m)m.setAttribute('content',t==='light'?'#f6f8fa':'#0d1117');
applyAccent();
if(user){M.theme=1;saveM()}}

var ctx=null,lastXY=[0,0];
function buzz(p){if(S.vib&&navigator.vibrate){try{navigator.vibrate(p||10)}catch(e){}}}
function tick(f){
if(!S.snd)return;
try{
ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
o.type='sine';o.frequency.value=f||600;
g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12);
o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.13)
}catch(e){}}
var sayT;
function say(m){
var t=$('pvt');
if(!t){t=el('div');t.id='pvt';D.body.appendChild(t)}
t.textContent=m;t.className='show';clearTimeout(sayT);
sayT=setTimeout(function(){t.className=''},1600)}
function burst(){
var x=lastXY[0],y=lastXY[1];
if(!x&&!y){x=innerWidth/2;y=innerHeight/2}
var r=el('div','burst');r.style.left=x+'px';r.style.top=y+'px';
D.body.appendChild(r);setTimeout(function(){r.remove()},700);
buzz([20,40,20]);tick(880)}
function confetti(){
var cols=['#58a6ff','#a371f7','#3fb950','#f0883e','#ff6b81'];
for(var i=0;i<26;i++){
var d=el('i','cf');
d.style.left=(10+Math.random()*80)+'vw';
d.style.background=cols[i%5];
d.style.setProperty('--dx',(Math.random()*160-80)+'px');
d.style.animationDelay=(Math.random()*.25)+'s';
D.body.appendChild(d);
(function(x){setTimeout(function(){x.remove()},2300)})(d)}}
function onCopy(){M.copies=(M.copies||0)+1;saveM();burst();setTimeout(function(){checkAch()},300)}
try{
if(navigator.clipboard&&navigator.clipboard.writeText){
var ow=navigator.clipboard.writeText.bind(navigator.clipboard);
navigator.clipboard.writeText=function(t){onCopy();return ow(t)}}
}catch(e){}
function fb(t){
var a=D.createElement('textarea');a.value=t;D.body.appendChild(a);a.select();
try{D.execCommand('copy')}catch(e){}
a.remove()}
function copyTxt(t){
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(function(){fb(t)})}
else{fb(t);onCopy()}}
D.addEventListener('click',function(e){
var t=e.target.closest&&e.target.closest('button,a');
if(t){lastXY=[e.clientX,e.clientY];buzz(10);tick(520)}},true);

/* ---------- достижения ---------- */
function arrN(k){var v=ld(k,[]);return Array.isArray(v)?v.length:0}
var ACH=[
{id:'first',i:'🎉',n:'Первый промпт',d:'Скопируй любой промпт',ok:function(){return M.copies>=1}},
{id:'c10',i:'🔥',n:'Разогнался',d:'10 копирований',ok:function(){return M.copies>=10}},
{id:'c50',i:'🚀',n:'Вайб-мастер',d:'50 копирований',ok:function(){return M.copies>=50}},
{id:'own',i:'✍️',n:'Автор',d:'Добавь свой промпт в библиотеку',ok:function(){return arrN('pv_custom')>=1}},
{id:'fav',i:'💖',n:'Любимчик',d:'Добавь промпт в избранное',ok:function(){return arrN('pv_fav')>=1}},
{id:'hist',i:'🕘',n:'Генератор в деле',d:'Скопируй промпт из генератора',ok:function(){return arrN('pv_hist')>=1}},
{id:'spec',i:'📋',n:'Архитектор',d:'Заполни название проекта в ТЗ',ok:function(){return String(ld('pv_spec_draft',{}).name||'').trim().length>0}},
{id:'rel',i:'🏁',n:'Релиз готов',d:'Отметь все пункты чек-листа релиза',ok:function(){return Object.keys(ld('pv_release',{})).length>=18}},
{id:'tour',i:'🧭',n:'Исследователь',d:'Открой 6 разных страниц',ok:function(){return Object.keys(M.visited||{}).length>=6}},
{id:'theme',i:'🌗',n:'Двойная жизнь',d:'Переключи тему',ok:function(){return !!M.theme}},
{id:'color',i:'🎨',n:'Художник',d:'Смени акцентный цвет',ok:function(){return !!M.accent}},
{id:'search',i:'🔍',n:'Следопыт',d:'Воспользуйся поиском по сайту',ok:function(){return !!M.search}},
{id:'wiz',i:'🧙',n:'Волшебник',d:'Собери промпт в мастере «Хочу приложение»',ok:function(){return !!ld('pv_wiz',0)}},
{id:'proj',i:'🗂️',n:'Менеджер',d:'Создай первый проект',ok:function(){return arrN('pv_projects')>=1}},
{id:'learn',i:'🎓',n:'Студент',d:'Отметь 5 терминов как понятые',ok:function(){return arrN('pv_learn')>=5}},
{id:'notes',i:'📝',n:'Организатор',d:'Добавь задачу в заметки сессии',ok:function(){var n=ld('pv_notes',{});return ((n.todo||[]).length+(n.done||[]).length)>=1}},
{id:'safe',i:'🛡️',n:'Бдительный',d:'Скопируй очищенный текст в «Защите от утечек»',ok:function(){return !!ld('pv_safe',0)}},
{id:'icon',i:'🎨',n:'Дизайнер иконок',d:'Скачай иконку приложения',ok:function(){return !!ld('pv_icon',0)}},
{id:'wf',i:'⚙️',n:'Автоматизатор сборки',d:'Скопируй workflow для GitHub Actions',ok:function(){return !!ld('pv_wf',0)}},
{id:'owl',i:'🦉',n:'Ночная сова',d:'Зайди на сайт ночью',ok:function(){return new Date().getHours()<5}}
];
var q=[],showing=false;
function checkAch(silent){
var got=ld('pv_ach',{}),ch=false;
ACH.forEach(function(a){
if(got[a.id])return;
var ok=false;try{ok=a.ok()}catch(e){}
if(ok){got[a.id]=Date.now();ch=true;if(!silent){q.push(a)}}});
if(ch)sv('pv_ach',got);
if(q.length&&!showing)nextAch()}
function nextAch(){
var a=q.shift();
if(!a){showing=false;return}
showing=true;
var p=el('div','achpop');
p.appendChild(el('b','',a.i));
var t=el('div');t.appendChild(el('small','','Достижение открыто'));t.appendChild(el('strong','',a.n));
p.appendChild(t);D.body.appendChild(p);
buzz([30,60,30]);tick(990);confetti();
setTimeout(function(){p.classList.add('out');setTimeout(function(){p.remove();nextAch()},400)},2600)}

/* ---------- нижнее меню ---------- */
var MAIN=[['index.html','home','Главная'],['generator.html','bolt','Генератор'],['spec.html','doc','ТЗ'],['cheats.html','book','Шпаргалки']];
function buildNav(){
var n=el('nav');n.id='bnav';
var inMain=false;
MAIN.forEach(function(m){
var a=el('a','bi'+(cur===m[0]?' on':''));
if(cur===m[0])inMain=true;
a.href=m[0];a.innerHTML=ic(m[1])+'<span>'+m[2]+'</span>';n.appendChild(a)});
var b=el('button','bi'+(inMain?'':' on'));
b.type='button';b.id='bmore';b.innerHTML=ic('more')+'<span>Ещё</span>';
b.onclick=openMenu;n.appendChild(b);
D.body.appendChild(n)}

/* ---------- шторка ---------- */
var sheet,ov;
function buildSheet(){
ov=el('div','ov');ov.id='ov';
sheet=el('div');sheet.id='sheet';
D.body.appendChild(ov);D.body.appendChild(sheet);
ov.onclick=closeSheet;dragInit()}
function showSheet(build){
sheet.innerHTML='';
sheet.appendChild(el('div','grip'));
build(sheet);
ov.classList.add('on');sheet.classList.add('on');
D.body.classList.add('lock');sheet.scrollTop=0}
function dragInit(){
var y0=0,dy=0,drag=false,can=false,grip=false,t0=0;
sheet.addEventListener('touchstart',function(e){
if(e.touches.length!==1)return;
y0=e.touches[0].clientY;dy=0;drag=false;t0=Date.now();
grip=!!e.target.closest('.grip');
can=grip||sheet.scrollTop<=0},{passive:true});
sheet.addEventListener('touchmove',function(e){
if(!can)return;
dy=e.touches[0].clientY-y0;
if(!drag){
if(dy>8&&(grip||sheet.scrollTop<=0)){drag=true;sheet.style.transition='none';ov.style.transition='none'}
else return}
if(e.cancelable)e.preventDefault();
var d=Math.max(dy,0);
sheet.style.transform='translate(-50%,'+d+'px)';
ov.style.opacity=String(Math.max(0,1-d/Math.max(sheet.offsetHeight,1)))},{passive:false});
function end(){
if(!drag)return;
drag=false;
var fast=(Date.now()-t0)<250&&dy>40;
sheet.style.transition='';ov.style.transition='';
if(dy>110||fast){buzz(10);closeSheet()}
else{sheet.style.transform='';ov.style.opacity=''}}
sheet.addEventListener('touchend',end,{passive:true});
sheet.addEventListener('touchcancel',end,{passive:true})}
function closeSheet(){
sheet.style.transform='';ov.style.opacity='';
ov.classList.remove('on');sheet.classList.remove('on');
D.body.classList.remove('lock')}
function setRow(label,ctrl){
var r=el('div','setrow');r.appendChild(el('span','',label));r.appendChild(ctrl);return r}
function toggle(key){
var b=el('button','tgl'+(S[key]?' on':''));
b.type='button';b.setAttribute('aria-label',key);
b.onclick=function(){S[key]=!S[key];sv('pv_set',S);b.classList.toggle('on',S[key])};
return b}
function swatches(){
var w=el('div','sws');
Object.keys(ACC).forEach(function(k){
var b=el('button','swc'+(S.acc===k?' on':''));
b.type='button';b.style.background=ACC[k][0];b.setAttribute('aria-label',k);
b.onclick=function(){
S.acc=k;sv('pv_set',S);applyAccent();M.accent=1;saveM();
Array.prototype.forEach.call(w.children,function(x){x.classList.remove('on')});
b.classList.add('on');checkAch()};
w.appendChild(b)});
return w}
function openMenu(){
showSheet(function(s){
var h=el('div','sh-h');
h.innerHTML=LOGO.split('lgx').join('lgm')+'<div><strong>Prompt Vibe</strong><small>меню и настройки</small></div>';
s.appendChild(h);
var g=el('div','tiles');
PAGES.forEach(function(p){
var a=el('a','tile'+(p.h===cur?' on':''));
a.href=p.h;a.innerHTML=ic(p.i);a.appendChild(el('span','',p.n));g.appendChild(a)});
s.appendChild(g);
s.appendChild(el('div','sh-t','Настройки'));
var seg=el('div','seg');
['light','dark'].forEach(function(t){
var b=el('button',H.getAttribute('data-theme')===t?'on':'',t==='light'?'☀️':'🌙');
b.type='button';
b.onclick=function(){
setTheme(t,1);
Array.prototype.forEach.call(seg.children,function(x){x.classList.remove('on')});
b.classList.add('on');checkAch()};
seg.appendChild(b)});
s.appendChild(setRow('Тема',seg));
s.appendChild(setRow('Цвет акцента',swatches()));
s.appendChild(setRow('Вибро-отклик',toggle('vib')));
s.appendChild(setRow('Звуки нажатий',toggle('snd')));
s.appendChild(setRow('Свайпы между страницами',toggle('swipe')));
var r=el('div','mrow');
var a1=el('button','btn2','🏆 Достижения');a1.type='button';a1.onclick=function(){showSheet(achView)};
var a2=el('button','btn2','👋 Приветствие');a2.type='button';a2.onclick=function(){closeSheet();welcome()};
r.appendChild(a1);r.appendChild(a2);s.appendChild(r)})}
function achView(s){
s.appendChild(el('div','sh-t','Достижения'));
var got=ld('pv_ach',{}),n=0;
ACH.forEach(function(a){if(got[a.id])n++});
s.appendChild(el('p','sh-s','Открыто '+n+' из '+ACH.length));
ACH.forEach(function(a){
var r=el('div','ach'+(got[a.id]?' on':''));
r.appendChild(el('b','',got[a.id]?a.i:'🔒'));
var t=el('div');t.appendChild(el('strong','',a.n));t.appendChild(el('small','',a.d));
r.appendChild(t);s.appendChild(r)});
var b=el('button','btn2','← В меню');b.type='button';b.onclick=openMenu;
b.style.marginTop='12px';s.appendChild(b)}

/* ---------- поиск по сайту ---------- */
var pal,pq,pr,corpus=[];
function loadJS(src,test,cb){
if(test()){cb();return}
var s=D.createElement('script');s.src=src;s.onload=cb;s.onerror=cb;D.head.appendChild(s)}
function buildCorpus(){
corpus=[];
PAGES.forEach(function(p){corpus.push({k:'page',t:p.n,s:p.d||'',h:p.h,i:p.i,x:(p.n+' '+(p.d||'')+' '+(p.kw||'')).toLowerCase()})});
if(typeof PROMPTS!=='undefined')PROMPTS.forEach(function(p){corpus.push({k:'prompt',t:p.title,s:p.tags.join(', '),c:p.text,x:(p.title+' '+p.text+' '+p.tags.join(' ')).toLowerCase()})});
var cu=ld('pv_custom',[]);
if(Array.isArray(cu))cu.forEach(function(p){corpus.push({k:'mine',t:p.title,s:(p.tags||[]).join(', '),c:p.text,x:(p.title+' '+p.text+' '+(p.tags||[]).join(' ')).toLowerCase()})});
if(typeof CHEATS!=='undefined')CHEATS.forEach(function(sec){sec.i.forEach(function(it){corpus.push({k:'cheat',t:it[0],s:it[1],c:it[0],x:(it[0]+' '+it[1]+' '+sec.t).toLowerCase()})})});
if(typeof IDEAS!=='undefined')IDEAS.forEach(function(t){corpus.push({k:'idea',t:t,s:'Идея проекта',c:'Помоги мне сделать проект: '+t+'. Предложи название, экраны, стек и план из 5 шагов. Я работаю в Termux без nano, команды давай для вставки в терминал.',x:t.toLowerCase()})})}
function prepare(cb){
loadJS('prompts.js',function(){return typeof PROMPTS!=='undefined'},function(){
loadJS('ideas.js',function(){return typeof IDEAS!=='undefined'},function(){
loadJS('cheats-data.js',function(){return typeof CHEATS!=='undefined'},function(){buildCorpus();cb()})})})}
var KL={page:'Страница',prompt:'Промпт',mine:'Мой промпт',cheat:'Команда',idea:'Идея'};
function runSearch(){
var qq=pq.value.trim().toLowerCase();
var words=qq.split(/\s+/).filter(Boolean);
pr.innerHTML='';
var res;
if(!words.length){res=corpus.filter(function(c){return c.k==='page'})}
else{
if(!M.search){M.search=1;saveM();checkAch()}
res=corpus.filter(function(c){return words.every(function(w){return c.x.indexOf(w)>-1})})}
res=res.slice(0,40);
if(!res.length){pr.appendChild(el('p','pr-e','Ничего не найдено'));return}
res.forEach(function(c){
var b=el('button','pri');b.type='button';
var i=el('span','pri-i');
i.innerHTML=ic(c.k==='page'?c.i:c.k==='cheat'?'code':c.k==='idea'?'wand':'doc');
var t=el('span','pri-t');
t.appendChild(el('strong','',c.t.length>90?c.t.slice(0,90)+'…':c.t));
t.appendChild(el('small','',KL[c.k]+(c.s?' · '+c.s:'')));
b.appendChild(i);b.appendChild(t);
b.onclick=function(){
if(c.k==='page'){location.href=c.h;return}
copyTxt(c.c);closePal();say('Скопировано ✅')};
pr.appendChild(b)})}
function buildPal(){
pal=el('div');pal.id='pal';
var h=el('div','pal-h');h.innerHTML=ic('search');
pq=el('input');pq.id='pq';pq.type='text';
pq.placeholder='Поиск: промпты, команды, страницы...';
pq.setAttribute('autocomplete','off');
var x=el('button','pcx','✕');x.type='button';x.onclick=closePal;
h.appendChild(pq);h.appendChild(x);
pr=el('div');pr.id='pr';
pal.appendChild(h);pal.appendChild(pr);
D.body.appendChild(pal);
pq.oninput=runSearch}
function openPal(){
prepare(function(){
pal.classList.add('on');D.body.classList.add('lock');
pq.value='';runSearch();
setTimeout(function(){pq.focus()},120)})}
function closePal(){pal.classList.remove('on');D.body.classList.remove('lock');pq.blur()}
function buildSearchBtn(){
var b=el('button');b.id='sbtn';b.type='button';
b.setAttribute('aria-label','Поиск');b.innerHTML=ic('search');
b.onclick=openPal;D.body.appendChild(b)}

/* ---------- заставка и приветствие ---------- */
function splash(){
if(cur!=='index.html')return;
try{if(sessionStorage.getItem('pv_sp'))return;sessionStorage.setItem('pv_sp','1')}catch(e){}
var s=el('div','splash');
s.innerHTML=LOGO+'<b>Prompt Vibe</b><span>для вайб-кодеров</span>';
D.body.appendChild(s);
setTimeout(function(){s.classList.add('out');setTimeout(function(){s.remove()},500)},1100)}
function welcome(){
var SL=[
['👋','Привет! Это Prompt Vibe','Готовые промпты, генератор и шпаргалки, чтобы вайб-кодить быстрее и без нервов.'],
['📋','Копируй и вставляй','Нажми «Копировать» у промпта и отправь его любому ИИ. Свои промпты можно сохранять и добавлять в избранное.'],
['🎨','Выбери стиль','Любой цвет акцента, тёмная или светлая тема. Потом всё меняется в меню «Ещё».']];
var i=0,bg=el('div','ov on'),m=el('div','modal');
bg.style.zIndex=140;
D.body.appendChild(bg);D.body.appendChild(m);D.body.classList.add('lock');
function end(){sv('pv_welcome',1);bg.remove();m.remove();D.body.classList.remove('lock')}
function draw(){
m.innerHTML='';
var s=SL[i];
m.appendChild(el('div','m-e',s[0]));
m.appendChild(el('h2','m-h',s[1]));
m.appendChild(el('p','m-p',s[2]));
if(i===2)m.appendChild(swatches());
var dots=el('div','dots');
SL.forEach(function(_,k){dots.appendChild(el('i',k===i?'on':''))});
m.appendChild(dots);
var r=el('div','m-r');
var sk=el('button','btn2','Пропустить');sk.type='button';sk.onclick=end;
var nx=el('button','btn1',i<2?'Дальше':'Поехали');nx.type='button';
nx.onclick=function(){if(i<2){i++;draw()}else{end()}};
r.appendChild(sk);r.appendChild(nx);m.appendChild(r)}
draw()}

/* ---------- свайпы и обновление ---------- */
function go(dir){
var idx=-1;
PAGES.forEach(function(p,k){if(p.h===cur)idx=k});
if(idx<0)return;
var n=idx+dir;
if(n<0||n>=PAGES.length)return;
try{sessionStorage.setItem('pv_dir',dir>0?'1':'-1')}catch(e){}
H.classList.add(dir>0?'out-l':'out-r');buzz(12);
setTimeout(function(){location.href=PAGES[n].h},160)}
var tx=0,ty=0,tt=0,sw=false;
D.addEventListener('touchstart',function(e){
var t=e.touches[0];tx=t.clientX;ty=t.clientY;tt=Date.now();
sw=e.touches.length===1&&tx>28&&tx<innerWidth-28&&!D.body.classList.contains('lock')&&!e.target.closest('input,textarea,select,pre,code,.cmd,canvas')},{passive:true});
D.addEventListener('touchend',function(e){
if(!sw||!S.swipe)return;
var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;
if(Math.abs(dx)>100&&Math.abs(dy)<45&&Math.abs(dx)>Math.abs(dy)*2.5&&Date.now()-tt<500){go(dx<0?1:-1)}},{passive:true});
function pullToRefresh(){
if(!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches))return;
var p=el('div');p.id='ptr';p.innerHTML=ic('refresh');D.body.appendChild(p);
var y0=0,d=0,on=false;
D.addEventListener('touchstart',function(e){
on=window.scrollY<=0&&!D.body.classList.contains('lock')&&!e.target.closest('textarea,pre');
y0=e.touches[0].clientY;d=0},{passive:true});
D.addEventListener('touchmove',function(e){
if(!on)return;
d=e.touches[0].clientY-y0;
if(d>0){p.style.transform='translate(-50%,'+(Math.min(d*.5,80)-50)+'px)';p.style.opacity=Math.min(d/90,1)}},{passive:true});
D.addEventListener('touchend',function(){
if(!on)return;
if(d>90){p.classList.add('spin');p.style.opacity=1;location.reload()}
else{p.style.transform='';p.style.opacity=0}
on=false},{passive:true})}

/* ---------- запуск ---------- */
try{
var dr=sessionStorage.getItem('pv_dir');
if(dr){sessionStorage.removeItem('pv_dir');H.classList.add(dr==='1'?'in-r':'in-l')}
}catch(e){}
applyAccent();
M.visited=M.visited||{};M.visited[cur]=1;saveM();
buildNav();buildSheet();buildSearchBtn();buildPal();
splash();pullToRefresh();
if(!ld('pv_welcome',0)){setTimeout(welcome,cur==='index.html'?1500:300)}
checkAch(true);
setInterval(function(){checkAch()},3000);
})();
