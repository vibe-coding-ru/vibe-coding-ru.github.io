(function(){
  var KEY='pv_level';
  function get(){try{return localStorage.getItem(KEY)||'novice'}catch(e){return 'novice'}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  var S={
    novice:"Объясняй понятно, я новичок. Если нужно создать или изменить файл, давай команду cat > файл <<'EOF' (без nano), чтобы я мог вставить её сразу в терминал.",
    expert:"Отвечай коротко и по делу. Файлы можно править через nano."
  };
  function add(t){
    var s=S[get()];
    if(!s||typeof t!=='string'||t.indexOf(s)>-1)return t;
    return t.replace(/\s+$/,'')+'\n\n'+s;
  }
  var o=window.copyText;
  if(typeof o==='function'){
    window.copyText=function(t,m){return o.call(this,add(t),m)};
  }
  if(!/\/$|index|generator|wizard/.test(location.pathname))return;
  var box=document.createElement('div');
  box.style.cssText='margin:12px auto;max-width:640px;padding:12px;border-radius:16px;background:var(--glass,rgba(255,255,255,.06));border:1px solid var(--gb,rgba(255,255,255,.14))';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px';
  var opts=[['novice','🌱 Новичок'],['expert','⚡ Опытный'],['off','Без добавок']];
  var btns=[];
  function paint(){
    var cur=get();
    btns.forEach(function(b){
      var on=b.dataset.v===cur;
      b.style.background=on?'var(--ac,#58a6ff)':'transparent';
      b.style.color=on?'#04101f':'inherit';
      b.style.fontWeight=on?'800':'600';
    });
  }
  opts.forEach(function(x){
    var b=document.createElement('button');
    b.type='button';b.dataset.v=x[0];b.textContent=x[1];
    b.style.cssText='flex:1;padding:10px 4px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));font-size:14px';
    b.onclick=function(){set(x[0]);paint()};
    btns.push(b);row.appendChild(b);
  });
  var cap=document.createElement('div');
  cap.style.cssText='font-size:12px;opacity:.7;margin-bottom:8px';
  cap.textContent='Твой уровень: к промпту при копировании добавится подходящая строка';
  box.appendChild(cap);box.appendChild(row);
  paint();
  var h=document.querySelector('h1');
  if(h&&h.parentNode)h.parentNode.insertBefore(box,h.nextSibling);
  else (document.querySelector('main')||document.body).insertBefore(box,(document.querySelector('main')||document.body).firstChild);
})();
