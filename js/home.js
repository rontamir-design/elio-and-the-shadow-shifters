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
  { id:'research', left:21, top:67, bg:'linear-gradient(115deg,#4f5e96 0%,#d7ddf7 30%,#52619c 45%,#c0cbf2 65%,#404f87 100%)', ink:'#1c2033', short:'Research', name:'The Research Wing',
    blurb:'Halls of mirrors that stretch and shrink your reflection, classrooms buried in papers and teetering telescopes, and the inventors of the Honeycomb’s see-through walls. At the very top is the Second Library of Light, where the books write themselves. And perhaps a secret lab or two…' },
  { id:'sixth', left:21, top:33, bg:'linear-gradient(180deg,#4a4138 0%,#231e19 100%)', ink:'#c9c2b5', short:'Sixth (locked)', name:'The Sixth Wing', locked:true,
    blurb:'Pale, bare gray walls and doors that stay closed. First-years aren’t allowed inside, and nobody will say what lies behind them… yet.' },
  { id:'hub', left:50, top:50, bg:'radial-gradient(circle at 50% 45%,#5c9e3a,#2f6a23 55%,#173f15)', short:'The Field', name:'The Field',
    blurb:'At the heart of the Honeycomb lies a great hexagonal field, its grass the darkest green you’ve ever seen. Shadow practice happens here, and on the longest winter nights the older Talonnors cast their Shadow Beasts together under the moon. Tap any wing to step inside.' }
];

function buildHoneycomb(){
  var board = document.querySelector('[data-hive-board]');
  var panel = document.querySelector('[data-wing-panel]');
  if(!board || !panel) return;
  WINGS.forEach(function(w){
    var cell = document.createElement('div');
    cell.className = 'hexcell';
    cell.style.left = w.left + '%';
    cell.style.top = w.top + '%';
    var ring = document.createElement('div');
    ring.className = 'hexring';
    var btn = document.createElement('button');
    btn.className = 'hexbtn';
    btn.type = 'button';
    btn.setAttribute('data-wing-btn', w.id);
    btn.setAttribute('aria-pressed', 'false');
    btn.style.background = w.bg;
    if(w.ink){ btn.style.color = w.ink; btn.style.textShadow = 'none'; }
    if(w.locked){ btn.classList.add('sixth-locked'); cell.classList.add('cell-locked'); }
    btn.innerHTML = '<span class="lbl">' + w.short + '</span>';
    btn.addEventListener('click', function(){
      board.querySelectorAll('.hexbtn').forEach(function(b){ b.classList.remove('selected'); b.setAttribute('aria-pressed','false'); });
      board.querySelectorAll('.hexring').forEach(function(r){ r.classList.remove('on'); });
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed','true');
      ring.classList.add('on');
      showWing(w);
    });
    cell.appendChild(ring);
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
