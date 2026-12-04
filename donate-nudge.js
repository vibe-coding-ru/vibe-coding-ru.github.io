(function(){
  var STEP=1800, TICK=15000, KEY='pv_active', LAST='pv_nudge_last';
  function num(k){try{return +(localStorage.getItem(k)||0)}catch(e){return 0}}
  function put(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
  var url='about.html';
  fetch('about.html').then(function(r){return r.text()}).then(function(t){
    var m=t.match(/DONATE\s*=\s*['"]([^'"]+)['"]/);
    if(m)url=m[1];
  }).catch(function(){});
  function show(){
    if(document.querySelector('.pv-dn'))return;
    var b=document.createElement('div');
    b.className='pv-dn';
    b.style.cssText='position:fixed;left:12px;right:12px;bottom:88px;z-index:9998;padding:14px;border-radius:18px;background:rgba(22,27,34,.97);border:1px solid var(--ac,#58a6ff);color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.5);font-size:14px;line-height:1.45';
    b.innerHTML='<div style="font-weight:800;margin-bottom:4px">☕ Prompt Vibe бесплатный</div><div style="opacity:.8;margin-bottom:10px">Если сайт помогает, поддержи донатом. Это то, что оплачивает время на развитие.</div>';
    var row=document.createElement('div');row.style.cssText='display:flex;gap:8px';
    var go=document.createElement('a');go.href=url;go.target='_blank';go.rel='noopener';go.textContent='Поддержать';
    go.style.cssText='flex:1;text-align:center;padding:11px;border-radius:12px;background:var(--ac,#58a6ff);color:#04101f;font-weight:800;text-decoration:none';
    go.onclick=function(){close()};
    var no=document.createElement('button');no.type='button';no.textContent='Не сейчас';
    no.style.cssText='flex:1;padding:11px;border-radius:12px;border:1px solid #555;background:none;color:#fff';
    no.onclick=function(){close()};
    row.appendChild(go);row.appendChild(no);b.appendChild(row);
    document.body.appendChild(b);
    function close(){b.remove()}
  }
  var lastSeen=num(LAST);
  setInterval(function(){
    if(document.visibilityState!=='visible')return;
    var a=num(KEY)+TICK/1000;
    put(KEY,a);
    var step=Math.floor(a/STEP);
    if(step>lastSeen){
      lastSeen=step;put(LAST,step);
      show();
    }
  },TICK);
})();
