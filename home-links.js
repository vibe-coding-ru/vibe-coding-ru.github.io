(function(){
  if(location.pathname.indexOf('wizard')>-1)return;
  function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
  function done(){try{return localStorage.getItem('pv_inst_ok')==='1'}catch(e){return false}}
  function findCard(){
    var hs=document.querySelectorAll('h1,h2,h3,h4,div,span,p,b,strong');
    var h=null;
    for(var i=0;i<hs.length;i++){if(txt(hs[i]).replace(/^💡\s*/,'')==='Идея дня'){h=hs[i];break}}
    if(!h)return null;
    var card=h.parentElement;
    while(card&&card!==document.body&&!Array.prototype.some.call(card.querySelectorAll('button'),function(b){return /Ещё идею|Копировать как промпт/.test(txt(b))})){card=card.parentElement}
    return (card&&card!==document.body)?card:null;
  }
  function run(){
    var c=findCard();
    if(!c)return;
    var old=document.querySelector('.pv-hl');
    if(done()){
      c.style.display='';
      if(old)old.remove();
      return;
    }
    if(old)return;
    c.style.display='none';
    var box=document.createElement('div');
    box.className='pv-hl';
    box.style.cssText='margin:12px 0;padding:14px;border-radius:18px;background:var(--glass,rgba(255,255,255,.06));border:1px solid var(--ac,#58a6ff);font-size:14px;line-height:1.45';
    box.innerHTML='<div style="font-weight:800;font-size:16px;margin-bottom:8px">📲 Перед стартом установи</div>'+
      '<a href="https://f-droid.org/packages/com.termux/" target="_blank" rel="noopener" style="display:block;padding:11px 12px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));color:inherit;text-decoration:none;margin-bottom:8px"><b>📱 Termux</b> — скачать с F-Droid<div style="opacity:.7;font-size:12px">Версия из Google Play устарела</div></a>'+
      '<a href="https://play.google.com/store/apps/details?id=com.github.android" target="_blank" rel="noopener" style="display:block;padding:11px 12px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));color:inherit;text-decoration:none"><b>🐙 GitHub</b> — скачать из Google Play<div style="opacity:.7;font-size:12px">Нужен аккаунт, чтобы публиковать проект</div></a>'+
      '<label style="display:flex;align-items:center;gap:10px;margin-top:12px;font-weight:700;cursor:pointer"><input type="checkbox" class="pv-hc" style="width:20px;height:20px"> Я установил Termux и GitHub</label>'+
      '<button type="button" class="pv-hb" disabled style="margin-top:10px;width:100%;padding:13px;border-radius:12px;border:0;background:var(--ac,#58a6ff);color:#04101f;font-weight:800;font-size:15px;opacity:.4">Готово</button>';
    var cb=box.querySelector('.pv-hc');
    var bt=box.querySelector('.pv-hb');
    cb.addEventListener('change',function(){bt.disabled=!cb.checked;bt.style.opacity=cb.checked?'1':'.4'});
    bt.addEventListener('click',function(){
      try{localStorage.setItem('pv_inst_ok','1')}catch(e){}
      box.remove();
      var c2=findCard();
      if(c2)c2.style.display='';
    });
    c.parentNode.insertBefore(box,c);
  }
  run();
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
})();
