/* ============================================================
   Elio and the Shadow Shifters — shared site behavior
   Calm-mode toggle + hidden ⟡ symbol hunt (shared across pages)
   ============================================================ */
(function(){
  "use strict";

  function safeGet(key){
    try{ return window.localStorage.getItem(key); }catch(e){ return null; }
  }
  function safeSet(key,val){
    try{ window.localStorage.setItem(key,val); }catch(e){ /* ignore */ }
  }

  /* ---------- calm mode ---------- */
  function initCalm(){
    var btn=document.querySelector('[data-calm-toggle]');
    var on=safeGet('elio_calm')==='1';
    function apply(){
      document.body.classList.toggle('calm',on);
      if(btn){ btn.textContent = on ? 'Motion: off' : 'Motion: on'; }
    }
    apply();
    if(btn){
      btn.addEventListener('click',function(){
        on=!on;
        safeSet('elio_calm', on ? '1':'0');
        apply();
      });
    }
  }

  /* ---------- hidden symbol hunt ---------- */
  var SYMS=['hero','hive','foot'];
  function getFound(){
    var raw=safeGet('elio_symbols');
    var found={};
    if(raw){
      try{ found=JSON.parse(raw)||{}; }catch(e){ found={}; }
    }
    return found;
  }
  function setFound(found){
    safeSet('elio_symbols', JSON.stringify(found));
  }
  function countFound(found){
    var n=0;
    for(var i=0;i<SYMS.length;i++){ if(found[SYMS[i]]) n++; }
    return n;
  }
  function updateBadges(found){
    var n=countFound(found);
    document.querySelectorAll('[data-symbol-badge]').forEach(function(el){
      el.textContent='⟡ '+n+'/3 found';
    });
    document.querySelectorAll('[data-symbol-btn]').forEach(function(el){
      var key=el.getAttribute('data-symbol-btn');
      if(found[key]){ el.classList.add('found'); }
    });
    var secret=document.querySelector('[data-secret-unlock]');
    if(secret){
      secret.hidden = n < SYMS.length;
    }
    var secretNavLink=document.querySelector('[data-secret-nav]');
    if(secretNavLink){
      secretNavLink.hidden = n < SYMS.length;
    }
    var footerMsg=document.querySelector('[data-footer-msg]');
    if(footerMsg){
      footerMsg.textContent = n >= SYMS.length
        ? 'You found every hidden ⟡. A secret page has appeared just above the footer.'
        : 'Psst… three ⟡ symbols are hidden on this page.';
    }
  }
  function sparkle(el){
    el.classList.add('spark-now');
    clearTimeout(el._sparkT);
    el._sparkT=setTimeout(function(){ el.classList.remove('spark-now'); },850);
    document.querySelectorAll('[data-symbol-badge]').forEach(function(badge){
      badge.classList.add('spark-now');
      clearTimeout(badge._sparkT);
      badge._sparkT=setTimeout(function(){ badge.classList.remove('spark-now'); },850);
    });
  }
  function initSymbols(){
    var found=getFound();
    updateBadges(found);
    document.querySelectorAll('[data-symbol-btn]').forEach(function(el){
      el.addEventListener('click',function(){
        var key=el.getAttribute('data-symbol-btn');
        if(!found[key]){
          found[key]=true;
          setFound(found);
          updateBadges(found);
          sparkle(el);
          if(countFound(found)===SYMS.length){
            var secret=document.querySelector('[data-secret-unlock]');
            if(secret){ secret.scrollIntoView({behavior:'smooth',block:'center'}); }
          }
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded',function(){
    initCalm();
    initSymbols();
  });
})();
