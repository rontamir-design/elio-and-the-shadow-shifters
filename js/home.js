/* ============================================================
   Elio and the Shadow Shifters — homepage interactivity
   Honeycomb hex-map, Shadow Beast quiz + Convex Chamber,
   hero starfield/embers, two Quick Quizzes
   ============================================================ */
(function(){
"use strict";

/* ---------- starfield + embers ---------- */
function seededRand(seed){
  let s = seed;
  return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; };
}
function buildHero(){
  var starsWrap = document.querySelector('[data-stars]');
  var embersWrap = document.querySelector('[data-embers]');
  if(!starsWrap || !embersWrap) return;
  var r = seededRand(7);
  var frag = document.createDocumentFragment();
  for(var i=0;i<60;i++){
    var s = document.createElement('span');
    s.className = 'star';
    var size = (1 + r()*2.2).toFixed(1);
    s.style.left = (r()*100).toFixed(1)+'%';
    s.style.top = (r()*100).toFixed(1)+'%';
    s.style.width = size+'px';
    s.style.height = size+'px';
    s.style.animationDelay = (r()*3).toFixed(2)+'s';
    s.style.animationDuration = (2+r()*3).toFixed(1)+'s';
    frag.appendChild(s);
  }
  starsWrap.appendChild(frag);
  var efrag = document.createDocumentFragment();
  for(var j=0;j<14;j++){
    var e = document.createElement('span');
    e.className = 'ember';
    e.style.left = (20 + r()*60).toFixed(1)+'%';
    e.style.animationDelay = (r()*6).toFixed(2)+'s';
    e.style.animationDuration = (4+r()*4).toFixed(1)+'s';
    efrag.appendChild(e);
  }
  embersWrap.appendChild(efrag);
}

function heroParallax(){
  var hero = document.querySelector('[data-hero-parallax]');
  if(!hero) return;
  var layers = hero.querySelectorAll('[data-depth]');
  hero.addEventListener('mousemove', function(e){
    if(document.body.classList.contains('calm')) return;
    var r = hero.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * 2 - 1;
    var y = (e.clientY - r.top) / r.height * 2 - 1;
    layers.forEach(function(el){
      var d = parseFloat(el.getAttribute('data-depth')) || 0;
      el.style.transform = 'translate(' + (x*d).toFixed(1) + 'px,' + (y*d).toFixed(1) + 'px)';
    });
  });
  hero.addEventListener('mouseleave', function(){
    layers.forEach(function(el){ el.style.transform = 'translate(0,0)'; });
  });
}

/* ---------- honeycomb ---------- */
var WINGS = [
  { id:'prime', left:50, top:17, bg:'linear-gradient(160deg,#ebe5d8 0%,#cfc6b2 100%)', ink:'#2a2340', shadow:'none', short:'Prime', name:'The Prime Wing',
    blurb:'White walls, the dorm rooms and corridors where Silhouetters chase each other across the walls (but never past a door’s glowing light barrier). At its center is the cafeteria, where no one pays and the ice cream changes color as you eat it. One level up is the Auroroom: beanbags, tall windows, and a night sky worth staying up for. First-years may not leave the Prime Wing after dark.' },
  { id:'shadows', left:79, top:33, bg:'linear-gradient(160deg,#3b4058 0%,#1d2136 100%)', short:'Shadows', name:'The Shadows Wing',
    blurb:'The biggest and highest wing in the Honeycomb. Stone dragons, phoenixes and griffins guard its entrance, lit so cleverly they seem about to pounce. Inside you’ll find the obstacle course hall of fame and its Book of Records, and deep within, behind an iron-banded door, the Hall of Great Beasts.' },
  { id:'meditation', left:79, top:67, bg:'linear-gradient(160deg,#94512d 0%,#5c2e18 100%)', short:'Meditation', name:'The Meditation Wing',
    blurb:'Mahogany posts and wind chimes singing in the breeze. In meditation hall number eight, on soft white mats among candles and sweet incense, Instructor Heddwyn teaches first-years the three words every Shifter lives by: Clarity! Decisiveness! Discipline!' },
  { id:'greenhouse', left:50, top:83, bg:'linear-gradient(160deg,#5fd3b4 0%,#1b6f66 100%)', short:'Greenhouse', name:'The Greenhouse Wing',
    blurb:'A glass hall several stories high, full of bushes, ivies and carnivorous plants. Keep your arms to yourself near the Grand Dionaea Musciputa! Staff Master Quillon trains first-years here, and one level up is the advanced combat dojo. Rare herbs grow here too, like the Cirumcap, prized for healing nerves and muscles. Try brewing in the Potion Lab below.' },
  { id:'research', left:21, top:67, bg:'linear-gradient(115deg,#8c95a8 0%,#eef2f9 30%,#8d95a8 45%,#dde3ee 65%,#7a8296 100%)', ink:'#1c2033', short:'Research', name:'The Research Wing',
    blurb:'Halls of mirrors that stretch and shrink your reflection, classrooms buried in papers and teetering telescopes, and the inventors of the Honeycomb’s see-through walls. At the very top is the Second Library of Light, where the books write themselves. And perhaps a secret lab or two…' },
  { id:'sixth', left:21, top:33, bg:'linear-gradient(180deg,#5b5e6c 0%,#3a3d49 100%)', ink:'#c3c6d3', short:'Sixth (locked)', name:'The Sixth Wing', locked:true,
    blurb:'Pale, bare gray walls and doors that stay closed. First-years aren’t allowed inside, and nobody will say what lies behind them… yet.' },
  { id:'hub', left:50, top:50, bg:'radial-gradient(circle at 50% 45%,#5c9e3a,#2f6a23 55%,#173f15)', short:'The Field', name:'The Field',
    blurb:'At the heart of the Honeycomb lies a great hexagonal field, its grass the darkest green you’ve ever seen. Shadow practice happens here, and on the longest winter nights the older Talonnors cast their Shadow Beasts together under the moon. Tap any wing to step inside.' }
];

var WING_SVG = {
  hub: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><circle cx="76" cy="18" r="5" fill="#f4efe6" opacity=".85"></circle><circle cx="78.2" cy="16.4" r="4.2" fill="#2f6a23"></circle><g fill="#ffffff"><circle cx="22" cy="16" r=".8"></circle><circle cx="34" cy="10" r=".7"></circle><circle cx="60" cy="9" r=".8"></circle></g><path class="anim drift" style="animation-duration:15s" d="M0 66 q6 -7 12 0 q-3 -1.5 -6 2 q-3 -3.5 -6 -2z" fill="rgba(0,0,0,.28)"></path></svg>',
  prime: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><g fill="#e6a92e"><circle cx="38" cy="14" r="2.2"></circle><circle cx="46" cy="11.5" r="2.2"></circle><circle cx="54" cy="11.5" r="2.2"></circle><circle cx="62" cy="14" r="2.2"></circle></g><g class="anim drift" style="animation-duration:9s"><g transform="translate(0 63)" fill="rgba(42,35,64,.38)"><ellipse cx="0" cy="0" rx="6" ry="3"></ellipse><circle cx="6.5" cy="-2.5" r="2.4"></circle><rect x="-4.5" y="2" width="1.3" height="3.5"></rect><rect x="3" y="2" width="1.3" height="3.5"></rect><rect x="-10" y="-3" width="4.5" height="1.2"></rect></g></g><g class="anim drift" style="animation-duration:13s;animation-delay:-6s"><g transform="translate(0 73)" fill="rgba(42,35,64,.32)"><ellipse cx="0" cy="0" rx="4.5" ry="2.4"></ellipse><circle cx="5" cy="-2.2" r="2"></circle><path d="M3.6 -3.6 l1 -2.6 l1.2 2.2z M5.8 -3.6 l1 -2.6 l1.2 2.2z"></path><path d="M-4.5 -0.5 q-4 -1 -4 -5" fill="none" stroke="rgba(42,35,64,.32)" stroke-width="1"></path></g></g></svg>',
  shadows: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><polyline points="14,20 26,12 38,20 50,12 62,20 74,12 86,20" fill="none" stroke="#f2c14e" stroke-width="1.6" opacity=".85"></polyline><g fill="rgba(242,193,78,.55)"><path d="M18 75 l6 -11 l3 4 l4 -9 l2 16z"></path><path d="M44 77 q6 -16 12 0 q-6 -5 -12 0z"></path><path d="M70 75 l4 -13 l3 6 l6 -4 l-3 11z"></path></g></svg>',
  meditation: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><line x1="24" y1="6" x2="76" y2="6" stroke="rgba(255,225,190,.55)" stroke-width="1"></line><g class="anim sway" style="animation-delay:-.4s"><line x1="34" y1="6" x2="34" y2="16" stroke="#e8d3a8" stroke-width=".7"></line><rect x="32.6" y="16" width="2.8" height="9" rx="1" fill="#e8d3a8"></rect></g><g class="anim sway" style="animation-delay:-1.3s"><line x1="50" y1="6" x2="50" y2="14" stroke="#e8d3a8" stroke-width=".7"></line><rect x="48.6" y="14" width="2.8" height="12" rx="1" fill="#e8d3a8"></rect></g><g class="anim sway" style="animation-delay:-2.1s"><line x1="66" y1="6" x2="66" y2="17" stroke="#e8d3a8" stroke-width=".7"></line><rect x="64.6" y="17" width="2.8" height="7" rx="1" fill="#e8d3a8"></rect></g><g fill="#ffd27a"><circle class="anim flick" cx="32" cy="74" r="1.8"></circle><circle class="anim flick" style="animation-delay:-.7s" cx="50" cy="77" r="1.8"></circle><circle class="anim flick" style="animation-delay:-1.4s" cx="68" cy="74" r="1.8"></circle></g></svg>',
  greenhouse: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><path d="M58 4 q-4 5 1 9 t-1 9 t2 8" fill="none" stroke="#1f6e33" stroke-width="1.2"></path><g fill="#2f9a4c"><ellipse cx="56" cy="9" rx="2.6" ry="1.3" transform="rotate(-35 56 9)"></ellipse><ellipse cx="61" cy="14" rx="2.6" ry="1.3" transform="rotate(30 61 14)"></ellipse><ellipse cx="56.5" cy="20" rx="2.6" ry="1.3" transform="rotate(-30 56.5 20)"></ellipse><ellipse cx="61" cy="26" rx="2.6" ry="1.3" transform="rotate(25 61 26)"></ellipse></g><path d="M72 4 q3 6 -1 11 t1 10" fill="none" stroke="#1f6e33" stroke-width="1.1"></path><g fill="#3cb85c"><ellipse cx="74" cy="9" rx="2.4" ry="1.2" transform="rotate(30 74 9)"></ellipse><ellipse cx="69.5" cy="15" rx="2.4" ry="1.2" transform="rotate(-30 69.5 15)"></ellipse><ellipse cx="73" cy="22" rx="2.4" ry="1.2" transform="rotate(25 73 22)"></ellipse></g><g fill="#ff8fb8"><circle cx="20" cy="23" r="1.3"></circle><circle cx="32" cy="33" r="1.3"></circle></g><g fill="#ffd76a"><circle cx="43" cy="23" r="1.2"></circle><circle cx="9" cy="31" r="1.1"></circle></g><g transform="translate(22 70)"><path d="M-5 4 h10 l-1.5 8 h-7z" fill="#a0522d"></path><rect x="-6" y="2.6" width="12" height="2" rx=".8" fill="#8a4424"></rect><g fill="#2f9a4c"><ellipse cx="-4" cy="-1" rx="4" ry="1.6" transform="rotate(-40 -4 -1)"></ellipse><ellipse cx="4" cy="-1" rx="4" ry="1.6" transform="rotate(40 4 -1)"></ellipse><ellipse cx="0" cy="-3" rx="1.6" ry="4.5"></ellipse></g></g><g transform="translate(42 80)" stroke="#2f9a4c" stroke-width="1" fill="none"><path d="M0 0 q-2 -8 -9 -12"></path><path d="M0 0 q1 -9 -1 -15"></path><path d="M0 0 q3 -8 9 -11"></path><path d="M-3 -5 l-2.5 1 M-5 -8 l-2.5 .5 M0 -6 l2.2 1 M0 -10 l-2.2 .6 M3 -5 l2.5 .4 M6 -8 l2.2 .8"></path></g><g transform="translate(89 76)"><line x1="0" y1="6" x2="0" y2="-10" stroke="#1f6e33" stroke-width="1.2"></line><g fill="#3cb85c"><ellipse cx="-2.5" cy="-4" rx="3" ry="1.3" transform="rotate(-35 -2.5 -4)"></ellipse><ellipse cx="2.5" cy="-8" rx="3" ry="1.3" transform="rotate(35 2.5 -8)"></ellipse></g><circle cx="0" cy="-11.5" r="1.8" fill="#ff8fb8"></circle></g><path d="M10 28 q10 -8 18 2 t18 -2" fill="none" stroke="#1f6e33" stroke-width="1.6"></path><g fill="#2f9a4c"><ellipse cx="15" cy="26" rx="3.2" ry="1.6" transform="rotate(-30 15 26)"></ellipse><ellipse cx="26" cy="31" rx="3.2" ry="1.6" transform="rotate(25 26 31)"></ellipse><ellipse cx="38" cy="26" rx="3.2" ry="1.6" transform="rotate(-20 38 26)"></ellipse></g><g transform="translate(74 66)"><line x1="0" y1="10" x2="0" y2="2" stroke="#1f6e33" stroke-width="1.4"></line><path d="M0 2 q-9 -2 -8 -10 l8 6z" fill="#3cb85c" class="trapL"></path><path d="M0 2 q9 -2 8 -10 l-8 6z" fill="#3cb85c" class="trapR"></path></g></svg>',
  research: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><g opacity=".8"><rect x="14" y="16" width="16" height="4" rx="1.5" fill="#2c3247" transform="rotate(-25 22 18)"></rect><line x1="22" y1="20" x2="18" y2="30" stroke="#2c3247" stroke-width="1.2"></line><line x1="22" y1="20" x2="26" y2="30" stroke="#2c3247" stroke-width="1.2"></line></g><circle class="anim flick" cx="76" cy="11" r="5" fill="rgba(255,214,110,.6)"></circle><rect x="68" y="22" width="16" height="3.2" fill="#5b1a3d"></rect><rect x="70" y="18.6" width="13" height="3.2" fill="#1f4e8c"></rect><rect x="69" y="15.2" width="14" height="3.2" fill="#8a5a14"></rect></svg>',
  sixth: '<svg viewBox="0 0 100 86" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><g transform="translate(50 15)"><path d="M-4 0 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#c3c6d3" stroke-width="1.4"></path><rect x="-6" y="0" width="12" height="9" rx="1.5" fill="#c3c6d3"></rect></g><g class="anim fog" fill="rgba(220,224,235,.2)"><ellipse cx="30" cy="67" rx="22" ry="5"></ellipse><ellipse cx="68" cy="73" rx="26" ry="5"></ellipse></g></svg>'
};

function buildHoneycomb(){
  var board = document.querySelector('[data-hive-board]');
  var panel = document.querySelector('[data-wing-panel]');
  if(!board || !panel) return;
  WINGS.forEach(function(w){
    var cell = document.createElement('div');
    cell.className = 'hexcell';
    cell.style.left = w.left + '%';
    cell.style.top = w.top + '%';
    var btn = document.createElement('button');
    btn.className = 'hexbtn' + (w.id === 'hub' ? ' selected' : '');
    btn.type = 'button';
    btn.setAttribute('data-wing-btn', w.id);
    btn.setAttribute('aria-pressed', w.id === 'hub' ? 'true' : 'false');
    btn.style.background = w.bg;
    if(w.ink){ btn.style.color = w.ink; btn.style.textShadow = 'none'; }
    if(w.locked){ btn.classList.add('sixth-locked'); cell.classList.add('cell-locked'); }
    btn.innerHTML = (WING_SVG[w.id] || '') + '<span class="lbl">' + w.short + '</span>';
    btn.addEventListener('click', function(){
      board.querySelectorAll('.hexbtn').forEach(function(b){ b.classList.remove('selected'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed','true');
      showWing(w);
    });
    cell.appendChild(btn);
    board.appendChild(cell);
  });
  function showWing(w){
    panel.querySelector('[data-wing-banner]').style.background = w.bg;
    panel.querySelector('[data-wing-name]').textContent = w.name;
    panel.querySelector('[data-wing-blurb]').textContent = w.blurb;
  }
  showWing(WINGS.find(function(w){ return w.id === 'hub'; }));
}

/* ---------- Shadow Beast quiz ---------- */
var BEAST_Q = [
  { text:'A storm rolls in over Brightfort. What do you do?', options:[
    ['Make sure everyone gets home safe','pegasus'],['Climb up high and watch the lightning','phoenix'],
    ['Guard the door and plan your next move','dragon'],['Fly ahead to see where it’s heading','griffin']] },
  { text:'Which wing would you explore first?', options:[
    ['The Greenhouse Wing','pegasus'],['The Shadows Wing','phoenix'],
    ['The Research Wing','dragon'],['The locked Sixth Wing','griffin']] },
  { text:'A friend is in trouble. You…', options:[
    ['Stay by their side, no matter what','pegasus'],['Charge in first, ask questions later','phoenix'],
    ['Find the cleverest way out','dragon'],['Spot the danger before anyone else does','griffin']] }
];
var BEASTS = {
  pegasus:{ name:'Pegasus', img:'images/pegasus.webp', blurb:'Loyal, gentle and braver than you think. Your shadow takes wing when the people you love need you most.' },
  phoenix:{ name:'Phoenix', img:'images/phoenix-rider.webp', blurb:'Bold and blazing. You rise again every time you fall — and light the way for everyone behind you.' },
  dragon:{ name:'Dragon', img:'images/dragon-rider.webp', blurb:'Clever, watchful and fiercely protective. You think three moves ahead, then strike.' },
  griffin:{ name:'Griffin', img:'', blurb:'Part eagle, part lion: sharp-eyed and steady. You see trouble coming long before anyone else, and you never leave a friend behind.' }
};

function initBeastQuiz(){
  var root = document.querySelector('[data-beast-root]');
  if(!root) return;
  var picks = [], step = 0, holding = false, holdFrac = 0, raf = null, quiver = false, lastTouch = 0;

  function render(){
    if(step < 3){ renderQuiz(); }
    else { renderChamber(); }
  }
  var BEAST_COLOR = {pegasus:'rgba(150,200,255,.55)',phoenix:'rgba(255,138,74,.55)',dragon:'rgba(47,154,76,.55)',griffin:'rgba(230,169,46,.55)'};
  function renderQuiz(){
    var q = BEAST_Q[step];
    var tally = {}, best = null, bestN = -1;
    picks.forEach(function(p){ tally[p] = (tally[p]||0)+1; });
    Object.keys(tally).forEach(function(k){ if(tally[k] > bestN){ bestN = tally[k]; best = k; } });
    var borderColor = best ? BEAST_COLOR[best] : 'rgba(224,64,122,.45)';
    var html = '<div class="quiz-box" style="border-color:' + borderColor + '">' +
      '<p class="quiz-label">Question ' + (step+1) + ' of 3</p>' +
      '<p class="quiz-q"></p>' +
      '<div class="quiz-opts"></div></div>';
    root.innerHTML = html;
    root.querySelector('.quiz-q').textContent = q.text;
    var opts = root.querySelector('.quiz-opts');
    q.options.forEach(function(o){
      var b = document.createElement('button');
      b.className = 'quiz-opt';
      b.type = 'button';
      b.textContent = o[0];
      b.addEventListener('click', function(){
        picks.push(o[1]);
        step++;
        render();
      });
      opts.appendChild(b);
    });
  }
  function renderChamber(){
    root.innerHTML =
      '<div class="stage">' +
        '<p class="quiz-label">The Convex Chamber</p>' +
        '<span class="anim" style="font-family:\'Mystery Quest\',serif;font-size:56px;line-height:1;color:var(--gold);text-shadow:0 0 24px rgba(242,193,78,.6);animation:boom .8s ease-out both">BEGIN!</span>' +
        '<svg viewBox="0 0 200 220" aria-hidden="true" style="width:200px;height:220px">' +
          '<g data-shadow-g><ellipse class="shiver" cx="100" cy="200" rx="38" ry="9" fill="#000" opacity=".85" data-shadow-ellipse></ellipse></g>' +
          '<g fill="#0d0f24" stroke="rgba(242,193,78,.45)" stroke-width="1.5"><circle cx="100" cy="58" r="17"></circle><path d="M82 80 h36 l7 60 h-50z"></path><rect x="86" y="138" width="12" height="58" rx="4"></rect><rect x="102" y="138" width="12" height="58" rx="4"></rect><path d="M82 84 l-14 44 l8 3 l12 -38z"></path><path d="M118 84 l14 44 l-8 3 l-12 -38z"></path></g>' +
        '</svg>' +
        '<p data-hold-msg style="margin:0;font-size:17px;line-height:1.6;max-width:520px;text-align:center;color:#e4ddf5">Stand still and clear your mind. Then press and hold “Separate!” until the ring fills.</p>' +
        '<button class="hold-btn" data-hold-btn aria-label="Press and hold to say Separate" tabindex="0"><span class="hold-inner" data-hold-inner>Separate!</span></button>' +
        '<p style="margin:0;font-size:14px;color:var(--muted)">Hold with your mouse, finger, or the space bar.</p>' +
      '</div>';
    var btn = root.querySelector('[data-hold-btn]');
    var inner = root.querySelector('[data-hold-inner]');
    var msg = root.querySelector('[data-hold-msg]');
    var ellipse = root.querySelector('[data-shadow-ellipse]');

    function paint(){
      btn.style.background = 'conic-gradient(#f2c14e ' + Math.round(holdFrac*360) + 'deg, rgba(255,255,255,.14) 0)';
      inner.style.background = holding ? 'linear-gradient(180deg,#ffe08a,#e6a92e)' : 'linear-gradient(180deg,#ffd76a,#d9952a)';
      inner.style.boxShadow = '0 0 ' + Math.round(10 + holdFrac*40) + 'px rgba(242,193,78,.6)';
      var scaleX = (1 + holdFrac*1.1).toFixed(2), scaleY = (1 + holdFrac*0.8).toFixed(2);
      ellipse.parentElement.style.transformBox = 'fill-box';
      ellipse.parentElement.style.transformOrigin = '50% 50%';
      ellipse.parentElement.style.transform = 'scale(' + scaleX + ',' + scaleY + ')';
      if(!document.body.classList.contains('calm') && holding){
        ellipse.style.animation = 'shiver ' + (0.45 - holdFrac*0.33).toFixed(2) + 's linear infinite';
      } else if(!document.body.classList.contains('calm') && quiver){
        ellipse.style.animation = 'shiver .16s linear 5';
      } else {
        ellipse.style.animation = 'none';
      }
      if(quiver){
        msg.textContent = 'Your shadow quivered… but stayed at your feet. Take a breath, clear your mind, and try again.';
        msg.style.color = '#ffb38a';
      } else if(holding){
        msg.textContent = holdFrac < 0.5 ? 'Clarity… Decisiveness…' : 'Discipline… Don’t let go!';
        msg.style.color = '#e4ddf5';
      } else {
        msg.textContent = 'Stand still and clear your mind. Then press and hold “Separate!” until the ring fills.';
        msg.style.color = '#e4ddf5';
      }
    }
    var last;
    function tick(ts){
      if(!holding) return;
      if(!last) last = ts;
      holdFrac = Math.min(1, holdFrac + (ts-last)/2600);
      last = ts;
      if(holdFrac >= 1){
        holding = false;
        step = 'reveal';
        renderReveal();
        return;
      }
      paint();
      raf = requestAnimationFrame(tick);
    }
    function start(){
      if(holding) return;
      holding = true; quiver = false; holdFrac = 0; last = undefined;
      paint();
      raf = requestAnimationFrame(tick);
    }
    function end(){
      if(!holding) return;
      holding = false;
      cancelAnimationFrame(raf);
      holdFrac = 0;
      quiver = true;
      paint();
      setTimeout(function(){ quiver = false; paint(); }, 2600);
    }
    btn.addEventListener('mousedown', function(){ if(Date.now()-lastTouch<800) return; start(); });
    btn.addEventListener('mouseup', function(){ if(Date.now()-lastTouch<800) return; end(); });
    btn.addEventListener('mouseleave', function(){ if(Date.now()-lastTouch<800) return; end(); });
    btn.addEventListener('touchstart', function(e){ lastTouch=Date.now(); start(); }, {passive:true});
    btn.addEventListener('touchend', function(){ lastTouch=Date.now(); end(); });
    btn.addEventListener('keydown', function(e){ if((e.key===' '||e.key==='Enter') && !e.repeat){ e.preventDefault(); start(); } });
    btn.addEventListener('keyup', function(e){ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); end(); } });
    paint();
  }
  function renderReveal(){
    var tally = {};
    picks.forEach(function(p){ tally[p] = (tally[p]||0)+1; });
    var best = 'pegasus', bestN = -1;
    Object.keys(tally).forEach(function(k){ if(tally[k] > bestN){ bestN = tally[k]; best = k; } });
    var b = BEASTS[best];
    root.innerHTML =
      '<div class="stage">' +
        '<p class="quiz-label">Your shadow parts from your body…</p>' +
        '<div class="reveal-stage">' +
          '<div class="blob anim" style="position:absolute;left:50%;bottom:4%;width:46%;height:12%;border-radius:50%;background:#000;animation:blobRise 2.2s ease-in forwards"></div>' +
          (b.img ? '<img class="reveal-anim" src="'+b.img+'" alt="'+b.name+'" style="animation:beastForm 2.4s ease-out 1.1s both">'
                 : '<div class="noimg reveal-anim" style="animation:beastForm 2.4s ease-out 1.1s both">[' + b.name + ' art to come]</div>') +
        '</div>' +
      '</div>' +
      '<div class="reveal-card reveal-anim" style="animation:fadeUp .8s ease-out 3.3s both">' +
        '<div style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px">' +
          '<p class="quiz-label">Your Shadow Beast is…</p>' +
          '<h3 style="margin:0;font-family:\'Nunito\',\'Segoe UI\',sans-serif;font-weight:800;font-size:32px;color:var(--gold)">' + b.name + '</h3>' +
          '<p style="margin:0;font-size:17px;line-height:1.6">' + b.blurb + '</p>' +
          '<p style="margin:0;font-size:16px;line-height:1.6;font-style:italic;color:var(--lav)">“Your beast will be small now, but as your skills improve, it will grow with them.”</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px">' +
            '<button class="btn btn-outline liftbtn" type="button" data-restart>Try again</button>' +
            '<a class="btn btn-gold liftbtn" href="id-card.html">Make my Talonnor card</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    root.querySelector('[data-restart]').addEventListener('click', function(){
      picks = []; step = 0; holdFrac = 0; holding = false; quiver = false;
      render();
    });
  }
  render();
}

/* ---------- Quick Quizzes ---------- */
var WQ = [
  ['A free afternoon. You…', [['Sit somewhere quiet and think','meditation'],['Practice until you get it right','shadows'],['Go outside and dig in the dirt','greenhouse'],['Take something apart to see how it works','research']]],
  ['Pick a sound:', [['Birds high in the trees','greenhouse'],['Wind chimes in a breeze','meditation'],['The hum of a machine','research'],['A roar behind a heavy door','shadows']]],
  ['Your friends count on you to…', [['Be brave','shadows'],['Figure it out','research'],['Stay calm','meditation'],['Help someone heal','greenhouse']]],
  ['Pick an object:', [['A mirror','research'],['A seed','greenhouse'],['A staff','shadows'],['A smooth stone','meditation']]],
  ['Your biggest strength:', [['Curiosity','research'],['Patience','meditation'],['Care','greenhouse'],['Courage','shadows']]]
];
var CQ = [
  ['What game are Elio and Bekki playing when the story begins?', ['Tag','Hide-and-seek','A board game','Catch'], 1],
  ['Where does Elio hide?', ['Under his bed','Behind the couch','In the coat closet','In the attic'], 2],
  ['What did Elio’s dad leave behind in the attic?', ['An old brass telescope','A map of the stars','A locked trunk','A pocket watch'], 0],
  ['How old is Bekki?', ['Five','Six','Seven','Nine'], 2],
  ['What does Bekki name her carousel horse?', ['Star','Henry','Pinky','Thunder'], 1],
  ['What does the man in black hold?', ['A silver dagger','A glowing wand','A black stone ring','A shard of dark crystal that swallows light'], 3],
  ['Where does the stranger disappear?', ['Into the crowd','Into the wall at the end of an alley','Behind the big red tent','Into a parked car'], 1],
  ['What name does Layla call the stout man?', ['Alderik','Berthold','Fargus','Dugald'], 2]
];
var WING_NAME = { prime:'The Prime Wing', shadows:'The Shadows Wing', meditation:'The Meditation Wing', greenhouse:'The Greenhouse Wing', research:'The Research Wing' };
var WING_BLURB = {};
WINGS.forEach(function(w){ WING_BLURB[w.id] = w.blurb; });

function initQuickQuizzes(){
  var wingBtn = document.querySelector('[data-open-wingquiz]');
  var ch1Btn = document.querySelector('[data-open-ch1quiz]');
  var panel = document.querySelector('[data-quiz-panel]');
  if(!wingBtn || !ch1Btn || !panel) return;
  var active = null;

  function open(which){
    active = which;
    wingBtn.classList.toggle('on', which==='wing');
    ch1Btn.classList.toggle('on', which==='ch1');
    var qStep = 0, qScore = 0, qPicks = [], chosen = null;
    var list = which==='wing' ? WQ : CQ;

    function renderQ(){
      panel.hidden = false;
      if(which==='wing'){
        var item = list[qStep];
        panel.innerHTML = '<p class="quiz-progress">Question ' + (qStep+1) + ' of ' + list.length + '</p>' +
          '<p class="quiz-q2"></p><div class="quiz-opts2" style="display:flex;flex-direction:column;gap:10px"></div>';
        panel.querySelector('.quiz-q2').textContent = item[0];
        var wrap = panel.querySelector('.quiz-opts2');
        item[1].forEach(function(o){
          var b = document.createElement('button');
          b.className = 'quiz-opt2';
          b.type = 'button';
          b.textContent = o[0];
          b.addEventListener('click', function(){
            qPicks.push(o[1]);
            qStep++;
            if(qStep >= list.length) renderResult(); else renderQ();
          });
          wrap.appendChild(b);
        });
      } else {
        var cq = list[qStep];
        panel.innerHTML = '<p class="quiz-progress">Question ' + (qStep+1) + ' of ' + list.length + '</p>' +
          '<p class="quiz-q2"></p><div class="quiz-opts2" style="display:flex;flex-direction:column;gap:10px"></div>';
        panel.querySelector('.quiz-q2').textContent = cq[0];
        var wrap2 = panel.querySelector('.quiz-opts2');
        cq[1].forEach(function(label, i){
          var b = document.createElement('button');
          b.className = 'quiz-opt2';
          b.type = 'button';
          b.textContent = label;
          b.addEventListener('click', function(){
            if(chosen !== null) return;
            chosen = i;
            if(i === cq[2]) qScore++;
            cq[1].forEach(function(_, j){
              var el = wrap2.children[j];
              if(j === cq[2]) el.classList.add('correct');
              else if(j === i) el.classList.add('wrong');
              else el.classList.add('disabled');
            });
            var fb = document.createElement('p');
            fb.style.margin = '0';
            fb.style.fontSize = '17px';
            fb.style.fontWeight = '700';
            fb.style.color = (i===cq[2]) ? '#7be36a' : '#ffb38a';
            fb.textContent = (i===cq[2]) ? 'Correct!' : ('Not quite. The answer is: ' + cq[1][cq[2]] + '.');
            panel.appendChild(fb);
            var next = document.createElement('button');
            next.className = 'btn btn-gold';
            next.type = 'button';
            next.style.alignSelf = 'flex-start';
            next.textContent = (qStep+1 >= list.length) ? 'See my score' : 'Next question';
            next.addEventListener('click', function(){
              qStep++; chosen = null;
              if(qStep >= list.length) renderResult(); else renderQ();
            });
            panel.appendChild(next);
          });
          wrap2.appendChild(b);
        });
      }
    }
    function renderResult(){
      var label, title, text;
      if(which==='wing'){
        var tally = {};
        qPicks.forEach(function(p){ tally[p]=(tally[p]||0)+1; });
        var top = 'meditation', bestN=-1;
        Object.keys(tally).forEach(function(k){ if(tally[k]>bestN){ bestN=tally[k]; top=k; } });
        label = 'You would train in'; title = WING_NAME[top]; text = WING_BLURB[top];
      } else {
        label = 'Your score'; title = qScore + ' / ' + CQ.length;
        text = qScore === CQ.length ? 'A perfect score. Langrock would be proud.' :
          (qScore >= 5 ? 'Sharp eyes, Talonnor. Read Chapter One again to catch what you missed.' :
          'Time to read Chapter One again, and keep an eye on your shadow while you do.');
      }
      panel.innerHTML = '<p class="quiz-progress"></p><p style="margin:0;font-family:\'Nunito\',\'Segoe UI\',sans-serif;font-weight:800;font-size:28px;color:var(--gold)"></p>' +
        '<p style="margin:0;font-size:17px;line-height:1.6;color:var(--lav)"></p>' +
        '<button class="btn btn-gold" type="button" style="align-self:flex-start" data-qz-restart>Try again</button>';
      panel.querySelector('.quiz-progress').textContent = label;
      panel.querySelectorAll('p')[1].textContent = title;
      panel.querySelectorAll('p')[2].textContent = text;
      panel.querySelector('[data-qz-restart]').addEventListener('click', function(){ open(which); });
    }
    renderQ();
  }
  wingBtn.addEventListener('click', function(){ open('wing'); });
  ch1Btn.addEventListener('click', function(){ open('ch1'); });
}

document.addEventListener('DOMContentLoaded', function(){
  buildHero();
  heroParallax();
  buildHoneycomb();
  initBeastQuiz();
  initQuickQuizzes();
});
})();
