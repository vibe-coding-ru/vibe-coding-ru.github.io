(function(){
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
  if(standalone)return;
  var dp=null, path=location.pathname;
  var isAbout=/about/.test(path);
  var isHome=/\/$|index\.html$/.test(path);
  function ok(){try{return !localStorage.getItem('pv_inst_x')}catch(e){return true}}
  function install(){
    if(dp){dp.prompt();dp.userChoice.then(function(){dp=null;rm()});}
    else alert('Открой меню браузера (⋮ или ≡) и выбери «Добавить на главный экран» или «Установить приложение».');
  }
  function rm(){document.querySelectorAll('.pv-inst').forEach(function(x){x.remove()})}
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(isHome&&ok())banner();});
  window.addEventListener('appinstalled',rm);
  function banner(){
    if(document.querySelector('.pv-inst'))return;
    var b=document.createElement('div');b.className='pv-inst';
    b.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:9999;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(22,27,34,.96);border:1px solid var(--ac,#58a6ff);color:#fff;box-shadow:0 8px 30px rgba(0,0,0,.5)';
    b.innerHTML='<img src="icon-192.png" width="40" height="40" style="border-radius:10px"><div style="flex:1;font-size:14px"><b>Prompt Vibe</b><div style="opacity:.7;font-size:12px">Установить приложение</div></div>';
    var i=document.createElement('button');i.textContent='Установить';
    i.style.cssText='padding:9px 14px;border-radius:12px;border:0;background:var(--ac,#58a6ff);color:#04101f;font-weight:800';
    i.onclick=install;
    var x=document.createElement('button');x.textContent='✕';
    x.style.cssText='border:0;background:none;color:#fff;font-size:18px;opacity:.6';
    x.onclick=function(){try{localStorage.setItem('pv_inst_x','1')}catch(e){};rm()};
    b.appendChild(i);b.appendChild(x);document.body.appendChild(b);
  }
  if(isAbout){
    var c=document.createElement('div');c.className='pv-inst';
    c.style.cssText='margin:18px auto;max-width:640px;padding:16px;border-radius:18px;background:var(--glass,rgba(255,255,255,.06));border:1px solid var(--gb,rgba(255,255,255,.14))';
    c.innerHTML='<div style="display:flex;align-items:center;gap:12px"><img src="icon-192.png" width="56" height="56" style="border-radius:14px"><div><div style="font-weight:800;font-size:17px">Prompt Vibe на рабочий стол</div><div style="opacity:.7;font-size:13px;margin-top:2px">Откроется как приложение, без адресной строки</div></div></div>';
    var btn=document.createElement('button');btn.textContent='📲 Установить приложение';
    btn.style.cssText='width:100%;margin-top:12px;padding:13px;border-radius:12px;border:0;background:var(--ac,#58a6ff);color:#04101f;font-weight:800;font-size:15px';
    btn.onclick=install;c.appendChild(btn);
    var a=document.createElement('a');a.href='icon-512.png';a.download='PromptVibe-icon.png';a.textContent='Скачать иконку (PNG)';
    a.style.cssText='display:block;margin-top:10px;text-align:center;font-size:13px;opacity:.75;color:inherit';c.appendChild(a);
    (document.querySelector('main')||document.querySelector('.wrap')||document.body).appendChild(c);
  }
})();
