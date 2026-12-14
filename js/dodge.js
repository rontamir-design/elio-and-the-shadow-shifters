(function(){
"use strict";
var MAP = ['...#...#..D', '.#...#...#.', '.#.#...#...', '...#.#.#.#.', '#.#..#.....', '....#..#.#.', 'S.#........'];
var fw = [[5,6],[4,6],[3,6],[2,6],[1,6],[1,7],[1,8],[2,8],[3,8],[4,8]];
var PATROL = fw.concat(fw.slice(1,-1).reverse());

function wall(r,c){ return r<0 || r>6 || c<0 || c>10 || MAP[r][c]==='#'; }
function lit(i){
  var cur = PATROL[i % PATROL.length], nxt = PATROL[(i+1) % PATROL.length];
  var dr = Math.sign(nxt[0]-cur[0]), dc = Math.sign(nxt[1]-cur[1]);
  var out = [];
  for(var k=1;k<=3;k++){
    var r = cur[0]+dr*k, c = cur[1]+dc*k;
    if(wall(r,c)) break;
    out.push(r+','+c);
  }
  return { at:cur, set:out };
}
function check(p, i){
  var L = lit(i);
  if((L.at[0]===p[0] && L.at[1]===p[1]) || L.set.indexOf(p[0]+','+p[1]) >= 0) return 'caught';
  if(MAP[p[0]][p[1]] === 'D') return 'win';
  return null;
}

document.addEventListener('DOMContentLoaded', function(){
  var board = document.querySelector('[data-board]');
  var grid = document.querySelector('[data-grid]');
  var overlay = document.querySelector('[data-overlay]');
  var ovTitle = document.querySelector('[data-ov-title]');
  var ovText = document.querySelector('[data-ov-text]');
  var ovButton = document.querySelector('[data-ov-button]');
  var flashEl = document.querySelector('[data-flash]');
  var caughtEl = document.querySelector('[data-caught]');
  var movesEl = document.querySelector('[data-moves]');
  if(!board) return;

  var st = { mode:'ready', p:[6,0], i:0, caught:0, moves:0, flash:'' };
  var timer;

  function apply(p, i, extra){
    var res = check(p, i);
    if(res === 'caught'){
      st = Object.assign({}, st, { p:[6,0], i:i, caught: st.caught+1, flash:'“Out of bed after curfew, Talonnor? Back to the start!”' }, extra);
      render();
      return;
    }
    if(res === 'win'){
      clearInterval(timer);
      st = Object.assign({}, st, { p:p, i:i, mode:'won', flash:'' }, extra);
      render();
      return;
    }
    st = Object.assign({}, st, { p:p, i:i }, extra);
    render();
  }
  function start(){
    clearInterval(timer);
    st = { mode:'run', p:[6,0], i:0, caught:0, moves:0, flash:'' };
    render();
    timer = setInterval(function(){
      if(st.mode === 'run') apply(st.p, st.i+1, {});
    }, 520);
  }
  function move(dr, dc){
    if(st.mode !== 'run') return;
    var r = st.p[0]+dr, c = st.p[1]+dc;
    if(wall(r,c)) return;
    apply([r,c], st.i, { moves: st.moves+1, flash:'' });
  }

  function render(){
    var L = lit(st.i);
    grid.innerHTML = '';
    for(var r=0;r<7;r++){
      for(var c=0;c<11;c++){
        var ch = MAP[r][c];
        var isLit = L.set.indexOf(r+','+c) >= 0;
        var isInsp = L.at[0]===r && L.at[1]===c;
        var isPlayer = st.p[0]===r && st.p[1]===c;
        var isDorm = ch === 'D';
        var bg = ch === '#' ? 'radial-gradient(circle at 40% 35%,#5a6080,#2c3050 70%)' :
          (isDorm ? 'linear-gradient(180deg,#ffe08a,#e6b23e)' :
          (isLit ? 'radial-gradient(circle,#c9902e,#6b4f1c)' :
          (ch === 'S' ? '#24305a' : '#1c2044')));
        var cell = document.createElement('div');
        cell.className = 'dodge-cell';
        cell.style.borderRadius = ch === '#' ? '50%' : '6px';
        cell.style.background = bg;
        if(isLit) cell.style.boxShadow = '0 0 14px rgba(255,190,90,.45)';
        if(isDorm){
          cell.innerHTML = '<svg viewBox="0 0 24 24" width="60%" height="60%" aria-hidden="true" fill="none" stroke="#1a0f05" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"></rect><circle cx="15" cy="12" r="1.2" fill="#1a0f05"></circle></svg>';
        } else if(isInsp){
          cell.innerHTML = '<svg viewBox="0 0 40 48" width="82%" height="82%" role="img" aria-label="Inspector Vermingham" style="animation:sway 1s ease-in-out infinite"><rect x="11" y="2" width="18" height="10" rx="2" fill="#0b0b12"></rect><rect x="7" y="11" width="26" height="3" rx="1.5" fill="#0b0b12"></rect><circle cx="20" cy="19" r="6" fill="#2a2338"></circle><path d="M9 46 L12 27 Q20 23 28 27 L31 46 Z" fill="#0b0b12"></path><circle cx="33" cy="33" r="4" fill="#ffcf6a"></circle></svg>';
        } else if(isPlayer){
          cell.innerHTML = '<img src="images/elio-staff.webp" alt="You (Elio)" style="height:92%;width:auto">';
        }
        grid.appendChild(cell);
      }
    }
    caughtEl.textContent = st.caught;
    movesEl.textContent = st.moves;
    var ov = st.mode==='ready' ? ['Lights out!','Get from the bottom-left corner to your dorm room door at the top right. The Inspector walks his rounds with a lantern — stay out of its light.','Start sneaking']
      : (st.mode==='won' ? ['You made it!','Back in your dorm room in '+st.moves+' moves'+(st.caught?(', caught '+st.caught+' time'+(st.caught>1?'s':'')):', never caught once')+'. Kai and Ryann are waiting for you.','Play again'] : null);
    overlay.hidden = !ov;
    if(ov){ ovTitle.textContent = ov[0]; ovText.textContent = ov[1]; ovButton.textContent = ov[2]; board.setAttribute('aria-label', ov[2]); }
    else { board.setAttribute('aria-label','Hallway — use arrow keys to move'); }
    flashEl.hidden = !st.flash;
    flashEl.textContent = st.flash;
  }

  board.addEventListener('click', function(){ if(st.mode !== 'run') start(); });
  var KEYMAP = { ArrowUp:[-1,0], ArrowDown:[1,0], ArrowLeft:[0,-1], ArrowRight:[0,1] };
  document.addEventListener('keydown', function(e){
    var d = KEYMAP[e.key];
    if(d){ e.preventDefault(); move(d[0], d[1]); }
  });
  document.querySelector('[data-up]').addEventListener('click', function(){ move(-1,0); });
  document.querySelector('[data-down]').addEventListener('click', function(){ move(1,0); });
  document.querySelector('[data-left]').addEventListener('click', function(){ move(0,-1); });
  document.querySelector('[data-right]').addEventListener('click', function(){ move(0,1); });

  render();
});
})();
