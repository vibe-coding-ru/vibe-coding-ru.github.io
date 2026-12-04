(function(){
  function get(){try{return localStorage.getItem('pv_gh')||''}catch(e){return ''}}
  function set(v){try{localStorage.setItem('pv_gh',v)}catch(e){}}
  function skipped(){try{return sessionStorage.getItem('pv_gh_skip')==='1'}catch(e){return false}}
  function line(n){return 'Мой ник на GitHub: '+n+'. Используй его в ссылках и настройках проекта.'}
  function ask(cb){
    var o=document.createElement('div');
    o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px';
    o.innerHTML='<div style="width:100%;max-width:360px;padding:18px;border-radius:18px;background:#161b22;border:1px solid #58a6ff;color:#fff"><div style="font-weight:800;font-size:17px">Твой ник на GitHub</div><div style="opacity:.75;font-size:13px;margin:6px 0 12px">Запомним один раз и добавим в промпты, чтобы не вводить каждый раз.</div><input id="pvn" placeholder="например, ivan73738182" style="width:100%;padding:12px;border-radius:12px;border:1px solid #58a6ff;background:#0d1117;color:#fff;font-size:16px;box-sizing:border-box"><div id="pve" style="color:#ff6b6b;font-size:12px;min-height:16px;margin-top:6px"></div><div style="display:flex;gap:8px;margin-top:10px"><button id="pvs" style="flex:1;padding:12px;border-radius:12px;border:0;background:#58a6ff;color:#04101f;font-weight:800">Сохранить</button><button id="pvk" style="flex:1;padding:12px;border-radius:12px;border:1px solid #555;background:none;color:#fff">Пропустить</button></div></div>';
    document.body.appendChild(o);
    var inp=o.querySelector('#pvn');
    function close(v){o.remove();cb(v)}
    o.querySelector('#pvk').onclick=function(){try{sessionStorage.setItem('pv_gh_skip','1')}catch(e){}close('')};
    o.querySelector('#pvs').onclick=function(){
      var v=inp.value.trim().replace(/^@/,'');
      if(!/^[A-Za-z0-9-]{1,39}$/.test(v)){o.querySelector('#pve').textContent='Только латинские буквы, цифры и дефис';return}
      set(v);close(v);
    };
  }
  var orig=window.copyText;
  if(typeof orig!=='function')return;
  window.copyText=function(t,m){
    var self=this;
    if(typeof t!=='string')return orig.call(self,t,m);
    function go(n){
      if(!n||t.indexOf('Мой ник на GitHub')>-1)return orig.call(self,t,m);
      return orig.call(self,t.replace(/\s+$/,'')+'\n\n'+line(n),m);
    }
    var n=get();
    if(n)return go(n);
    if(skipped())return go('');
    ask(go);
  };
})();
