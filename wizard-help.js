(function(){
  if(!/wizard/.test(location.pathname))return;
  var STK={
    'Android, Kotlin, Jetpack Compose':'Экран рисуется кодом, как из кубиков. Самый современный способ, рекомендую новичку.',
    'Android, Kotlin, XML-разметка':'Экран описывают отдельным XML-файлом. Классический способ, примеров в интернете много, но кода больше.',
    'HTML, CSS, JavaScript':'Сайт или веб-страница. Открывается в браузере, Android не нужен.',
    'Python':'Скрипты, боты и программы для компьютера или Termux. Не для приложения с кнопками в телефоне.'
  };
  function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
  function deepest(label){
    var all=document.querySelectorAll('button,a,div,span,label,p,li');
    var hits=[];
    for(var i=0;i<all.length;i++){if(txt(all[i])===label)hits.push(all[i])}
    return hits.filter(function(h){return !Array.prototype.some.call(h.querySelectorAll('*'),function(c){return txt(c)===label})});
  }
  function stackHelp(){
    Object.keys(STK).forEach(function(label){
      var t=deepest(label)[0];
      if(!t)return;
      var a=t.closest('button,[role=button]')||t;
      var p=a.parentElement;
      var row=p&&getComputedStyle(p).display.indexOf('flex')>-1&&p.children.length>1;
      var anchor=row?p:a;
      if(anchor.dataset.pvh)return;
      anchor.dataset.pvh='1';
      var box=document.createElement('div');
      box.className='pv-wzh';
      box.style.cssText='margin:-2px 4px 10px;font-size:13px;opacity:.8;line-height:1.4';
      if(row){
        var lines=[];
        Array.prototype.forEach.call(p.children,function(c){
          var k=txt(c);
          if(STK[k])lines.push('<b>'+k+'</b>: '+STK[k]);
        });
        box.innerHTML=lines.join('<br>');
      }else{
        box.innerHTML='<b>'+label+'</b>: '+STK[label];
      }
      anchor.parentNode.insertBefore(box,anchor.nextSibling);
    });
  }
  function gate(){
    var sb=deepest('Собрать ✨')[0]||Array.prototype.filter.call(document.querySelectorAll('button,a'),function(b){return txt(b).indexOf('Собрать')===0})[0];
    if(!sb||sb.dataset.pvg)return;
    sb.dataset.pvg='1';
    var ok=false;try{ok=localStorage.getItem('pv_wz_ok')==='1'}catch(e){}
    var box=document.createElement('div');
    box.className='pv-wzg';
    box.style.cssText='margin:14px 0;padding:14px;border-radius:16px;background:rgba(88,166,255,.1);border:1px solid var(--ac,#58a6ff);font-size:14px;line-height:1.45';
    box.innerHTML='<b>Перед стартом установи два приложения:</b>'+
      '<div style="margin-top:10px"><a href="https://f-droid.org/packages/com.termux/" target="_blank" rel="noopener" style="display:block;padding:11px 12px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));color:inherit;text-decoration:none;margin-bottom:8px"><b>📱 Termux</b> — скачать с F-Droid<div style="opacity:.7;font-size:12px">Версия из Google Play устарела, берём с F-Droid</div></a>'+
      '<a href="https://play.google.com/store/apps/details?id=com.github.android" target="_blank" rel="noopener" style="display:block;padding:11px 12px;border-radius:12px;border:1px solid var(--gb,rgba(255,255,255,.2));color:inherit;text-decoration:none"><b>🐙 GitHub</b> — скачать из Google Play<div style="opacity:.7;font-size:12px">Нужен аккаунт GitHub, чтобы публиковать проект</div></a></div>'+
      '<label style="display:flex;align-items:center;gap:10px;margin-top:12px;font-weight:700;cursor:pointer"><input type="checkbox" class="pv-wzc" '+(ok?'checked':'')+' style="width:20px;height:20px"> Я установил Termux и GitHub</label>';
    var row=sb.parentElement;
    (row&&row.parentNode?row.parentNode:sb.parentNode).insertBefore(box,row&&row.parentNode?row:sb);
    var cb=box.querySelector('.pv-wzc');
    function sync(){
      var on=cb.checked;
      try{localStorage.setItem('pv_wz_ok',on?'1':'0')}catch(e){}
      sb.disabled=!on;sb.style.opacity=on?'':'.4';sb.style.pointerEvents=on?'':'none';
    }
    cb.addEventListener('change',sync);
    sb.addEventListener('click',function(e){if(!cb.checked){e.preventDefault();e.stopImmediatePropagation();box.style.borderColor='#ff6b6b';box.scrollIntoView({behavior:'smooth',block:'center'})}},true);
    sync();
  }
  function run(){stackHelp();gate()}
  run();
  new MutationObserver(function(){run()}).observe(document.body,{childList:true,subtree:true});
})();
