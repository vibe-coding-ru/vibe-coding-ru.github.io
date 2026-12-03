(function(){
  var L=[
    ['Telegram','https://t.me/VibeCodru','Промпты, новости, идеи'],
    ['MAX','https://max.ru/channel_VibeCodingRu','Канал Prompt Vibe в MAX']
  ];
  var box=document.createElement('div');
  box.style.cssText='margin:18px auto;max-width:640px;padding:16px;border-radius:18px;background:var(--glass,rgba(255,255,255,.06));border:1px solid var(--gb,rgba(255,255,255,.14))';
  var h=document.createElement('div');
  h.textContent='📣 Наши каналы';
  h.style.cssText='font-weight:800;font-size:17px;margin-bottom:10px';
  box.appendChild(h);
  L.forEach(function(x){
    var a=document.createElement('a');
    a.href=x[1];a.target='_blank';a.rel='noopener';
    a.style.cssText='display:block;margin-top:8px;padding:12px 14px;border-radius:12px;border:1px solid var(--ac,#58a6ff);color:inherit;text-decoration:none';
    a.innerHTML='<b>'+x[0]+'</b><div style="opacity:.7;font-size:13px;margin-top:2px">'+x[2]+'</div>';
    box.appendChild(a);
  });
  var host=document.querySelector('main')||document.querySelector('.wrap')||document.body;
  host.appendChild(box);
})();
