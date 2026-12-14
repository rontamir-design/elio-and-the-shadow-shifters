(function(){
"use strict";
var COLORS = ['#ff5a5a','#ff9a3c','#ffd84a','#7be36a','#3fd6c8','#4aa8ff','#7a6bff','#d46bff','#ff6fb5'];

document.addEventListener('DOMContentLoaded', function(){
  var field = document.querySelector('[data-field]');
  var itemsWrap = document.querySelector('[data-items]');
  var finish = document.querySelector('[data-finish]');
  var player = document.querySelector('[data-player]');
  var overlay = document.querySelector('[data-overlay]');
  var ovTitle = document.querySelector('[data-ov-title]');
  var ovText = document.querySelector('[data-ov-text]');
  var ovButton = document.querySelector('[data-ov-button]');
  var bonkEl = document.querySelector('[data-bonk]');
  var gotEl = document.querySelector('[data-got]');
  var clearedEl = document.querySelector('[data-cleared]');
  var timeEl = document.querySelector('[data-time]');
  var gemDots = document.querySelector('[data-gem-dots]');
  var hills = document.querySelector('[data-hills]');
  if(!field) return;

  var g, raf, last;

  function reset(){
    var obs = [], gems = [];
    for(var i=0;i<8;i++) obs.push({ x:700+i*420, kind:(i%2?'rock':'log'), hit:false, passed:false });
    for(var j=0;j<9;j++) gems.push({ x:520+j*400, h:(j%3===1?160:34), got:false, c:COLORS[j] });
    g = { mode:'ready', d:0, py:0, vy:0, t:0, penalty:0, stun:0, bonk:0, obs:obs, gems:gems, end:4150 };
  }
  reset();

  function renderGemDots(){
    gemDots.innerHTML = '';
    g.gems.forEach(function(s){
      var dot = document.createElement('span');
      dot.className = 'gem-dot';
      dot.style.borderColor = s.c;
      dot.style.background = s.got ? s.c : 'transparent';
      if(s.got) dot.style.boxShadow = '0 0 10px ' + s.c;
      gemDots.appendChild(dot);
    });
  }

  function X(wx){ return ((wx - g.d) / 10).toFixed(2) + '%'; }
  var GROUND = 360, H = 4.4;

  function render(){
    itemsWrap.innerHTML = '';
    g.obs.forEach(function(o){
      var sx = o.x - g.d;
      if(sx > -80 && sx < 1080){
        var el = document.createElement('div');
        el.className = 'obstacle';
        el.style.left = X(o.x);
        el.style.top = ((GROUND-46)/H).toFixed(2) + '%';
        el.style.width = '4.6%';
        el.style.height = (46/H).toFixed(2) + '%';
        el.style.borderRadius = o.kind==='log' ? '40%' : '45% 55% 30% 30%';
        el.style.background = o.kind==='log' ? 'linear-gradient(180deg,#8a5a32,#4a2d16)' : 'radial-gradient(circle at 40% 30%,#8a8fa3,#454a5e)';
        el.style.opacity = o.hit ? '.5' : '1';
        itemsWrap.appendChild(el);
      }
    });
    g.gems.forEach(function(s){
      var sx = s.x - g.d;
      if(!s.got && sx > -60 && sx < 1060){
        var el = document.createElement('div');
        el.className = 'gem';
        el.style.left = X(s.x);
        el.style.top = ((GROUND - s.h - 28)/H).toFixed(2) + '%';
        el.style.width = '2.4%';
        el.style.aspectRatio = '1';
        el.style.background = 'linear-gradient(135deg,#fff,' + s.c + ' 45%)';
        el.style.boxShadow = '0 0 14px ' + s.c;
        itemsWrap.appendChild(el);
      }
    });
    var got = g.gems.filter(function(s){ return s.got; }).length;
    var cleared = g.obs.filter(function(o){ return o.passed; }).length;
    var time = (g.t + g.penalty).toFixed(1);
    gotEl.textContent = got; clearedEl.textContent = cleared; timeEl.textContent = time;
    renderGemDots();

    var rockX = g.end - g.d;
    finish.hidden = !(rockX < 1100);
    if(!finish.hidden){
      finish.style.left = X(g.end);
      finish.style.top = ((GROUND-170)/H).toFixed(2) + '%';
      finish.style.width = '12%';
      finish.style.height = (170/H).toFixed(2) + '%';
    }

    player.style.left = '15%';
    player.style.top = ((GROUND - 112 - g.py)/H).toFixed(2) + '%';
    player.style.height = (112/H).toFixed(2) + '%';
    player.style.width = 'auto';
    player.style.filter = 'drop-shadow(0 6px 6px rgba(0,0,0,.5))' + (g.stun>0 ? '' : '');
    player.style.transform = g.stun>0 ? 'rotate(-8deg)' : 'none';

    bonkEl.hidden = !(g.bonk > 0);

    hills.style.backgroundPosition = ((-(g.d*0.3)) % 1000).toFixed(0) + 'px 100%';

    var ov = null;
    if(g.mode==='ready') ov = ['Ready, Talonnor?','Jump over logs and rocks. Collect every Selenite you can, then race across the finish line.','Start the course'];
    else if(g.mode==='done') ov = ['You crossed the finish line!','You collected '+got+' of 9 Selenites in '+time+' seconds.'+(got===9?' A perfect run!':' Can you find them all?'),'Run it again'];
    overlay.hidden = !ov;
    if(ov){ ovTitle.textContent = ov[0]; ovText.textContent = ov[1]; ovButton.textContent = ov[2]; field.setAttribute('aria-label', ov[2]); }
    else { field.setAttribute('aria-label','Jump'); }
  }

  function step(ts){
    if(g.mode !== 'run') return;
    var dt = Math.min(0.05, (ts-last)/1000); last = ts;
    g.t += dt; g.bonk = Math.max(0, g.bonk - dt);
    if(g.stun > 0) g.stun -= dt; else g.d += 270*dt;
    if(g.py > 0 || g.vy > 0){ g.vy -= 1500*dt; g.py = Math.max(0, g.py + g.vy*dt); if(g.py===0) g.vy=0; }
    var px = 150 + g.d;
    g.obs.forEach(function(o){
      if(!o.hit && !o.passed && o.x < px+50 && o.x+46 > px+10 && g.py < 46){ o.hit=true; g.stun=0.6; g.penalty+=2; g.bonk=0.9; }
      if(o.x+46 < px+10) o.passed = true;
    });
    g.gems.forEach(function(s){
      if(!s.got && s.x < px+60 && s.x+28 > px && s.h+28 > g.py && s.h < g.py+112) s.got = true;
    });
    if(g.d >= g.end - 150) g.mode = 'done';
    render();
    if(g.mode === 'run') raf = requestAnimationFrame(step);
  }

  function start(){
    reset();
    g.mode = 'run';
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(step);
    render();
  }

  function press(){
    if(g.mode !== 'run'){ start(); return; }
    if(g.py === 0){ g.vy = 640; g.py = 0.01; }
  }

  field.addEventListener('click', press);
  document.addEventListener('keydown', function(e){
    if(e.key === ' ' && document.activeElement === field){ e.preventDefault(); press(); }
  });

  render();
});
})();
