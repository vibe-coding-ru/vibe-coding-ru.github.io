(function(){
  if(location.pathname.indexOf('wizard')>-1)return;
  function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
  function run(){
    if(document.querySelector('.pv-hl'))return;
    var hs=document.querySelectorAll('h1,h2,h3,h4,div,span,p,b,strong');
    var h=null;
    for(var i=0;i<hs.length;i++){if(txt(hs[i]).replace(/^💡\s*/,'')==='Идея дня'){h=hs[i];break}}
    if(!h)return;
    var card=h.parentElement;
    while(card&&card!==document.body&&!Array.prototype.some.call(card.querySelectorAll('button'),function(b){return /Ещё идею|Копировать как промпт/.test(txt(b))})){card=card.parentElement}
    if(!card||card===document.body)return;
    var box=document.createElement('div');
    box.className='pv-hl';
    box.style.cssText='margin:12px 0;padding:14px;border-radius:18px;background:var(--glass,rgba(255,255,255,.06));border:1px solid var(--ac,#58a6ff);font-size:14px;line-height:1.45';
    box.innerHTML='<div style="font-weight:800;font-size:16px;margin-bottom:8px">📲 Перед стартом установи</div>'+
      '<a href="https://f-droid.org/packages/com.termux/" target="_blank" rel="noopener" style="display:block;padding:11px 12px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));color:inherit;text-decoration:none;margin-bottom:8px"><b>📱 Termux</b> — скачать с F-Droid<div style="opacity:.7;font-size:12px">Версия из Google Play устарела</div></a>'+
      '<a href="https://play.google.com/store/apps/details?id=com.github.android" target="_blank" rel="noopener" style="display:block;padding:11px 12px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));color:inherit;text-decoration:none"><b>🐙 GitHub</b> — скачать из Google Play<div style="opacity:.7;font-size:12px">Нужен аккаунт, чтобы публиковать проект</div></a>';
    card.style.display='none';
    card.parentNode.insertBefore(box,card);
  }
  run();
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
})();
