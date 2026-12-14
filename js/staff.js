(function(){
"use strict";
var GROUPS = [
  { key:'wood', label:'Branch', options:[['oak','Oak','#7a4e2a'],['willow','Willow','#a8865a'],['ash','Ash','#cdb58c'],['blackthorn','Blackthorn','#3d2b22']] },
  { key:'len', label:'Length', options:[['short','Short',null],['medium','Medium',null],['tall','Tall',null]] },
  { key:'carve', label:'Carving', options:[['star','Star',null],['crescent','Crescent',null],['flame','Flame',null],['spiral','Spiral',null]] },
  { key:'wrap', label:'Grip bands', options:[['gold','Gold','#e6b23e'],['magenta','Magenta','#e0407a'],['silver','Silver','#c9d0dc'],['green','Green','#5c9e3a']] }
];
var WOODS = { oak:['#4a2d16','#8a5a32'], willow:['#6e5434','#b9976a'], ash:['#9c8664','#e0cba2'], blackthorn:['#1e140f','#4e382c'] };
var WRAPS = { gold:'#e6b23e', magenta:'#e0407a', silver:'#c9d0dc', green:'#5c9e3a' };
var LEN_F = { short:0.68, medium:0.84, tall:0.98 };
var CARVES = {
  star:'M0,-12 L3.5,-4 L12,-4 L5,2 L8,11 L0,6 L-8,11 L-5,2 L-12,-4 L-3.5,-4 Z',
  crescent:'M4,-12 A12,12 0 1,0 4,12 A9,9 0 1,1 4,-12 Z',
  flame:'M0,-14 C6,-5 9,0 7,6 C5,11 -5,11 -7,6 C-9,0 -3,-3 0,-14 Z',
  spiral:'M0,0 C0,-3 4,-3 4,0 C4,5 -5,5 -5,0 C-5,-8 8,-8 8,0 C8,10 -9,10 -9,0'
};
var LINES = {
  oak:'Strong and steady oak. It will not bend when you need it most.',
  willow:'Willow — flexible, patient, quietly surprising.',
  ash:'Ash. Light in the hand and quick to answer.',
  blackthorn:'Blackthorn… a stubborn wood for a stubborn Talonnor. I approve.'
};
var EXTRA = {
  star:'And a star carving — you mean to find your way, even in the dark.',
  crescent:'The crescent suits someone who works best by night.',
  flame:'A flame. Bold. Try not to set anything on fire in my class.',
  spiral:'A spiral… always turning things over in your mind, aren’t you?'
};

document.addEventListener('DOMContentLoaded', function(){
  var groupsWrap = document.querySelector('[data-staff-groups]');
  var inspectBtn = document.querySelector('[data-inspect]');
  var surpriseBtn = document.querySelector('[data-surprise]');
  var verdictBox = document.querySelector('[data-verdict-box]');
  var verdictText = document.querySelector('[data-verdict-text]');
  if(!groupsWrap) return;

  var st = { wood:'oak', len:'medium', carve:'star', wrap:'gold' };

  function renderGroups(){
    groupsWrap.innerHTML = '';
    GROUPS.forEach(function(g){
      var fs = document.createElement('fieldset');
      fs.className = 'staff-group';
      var legend = document.createElement('legend');
      legend.textContent = g.label;
      fs.appendChild(legend);
      var row = document.createElement('div');
      row.className = 'staff-opts';
      g.options.forEach(function(o){
        var sel = st[g.key] === o[0];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'staff-opt' + (sel ? ' selected' : '');
        if(o[2]){
          btn.innerHTML = '<span class="swatch" style="background:' + o[2] + '"></span>' + o[1];
        } else {
          btn.textContent = o[1];
        }
        btn.addEventListener('click', function(){
          st[g.key] = o[0];
          verdictBox.hidden = true;
          renderAll();
        });
        row.appendChild(btn);
      });
      fs.appendChild(row);
      groupsWrap.appendChild(fs);
    });
  }

  function renderStaff(){
    var lenF = LEN_F[st.len];
    var h = Math.round(590 * lenF), y0 = 600 - h;
    var woodDark = WOODS[st.wood][0], woodLight = WOODS[st.wood][1], wrapColor = WRAPS[st.wrap];
    document.querySelector('[data-stop-dark]').setAttribute('stop-color', woodDark);
    document.querySelector('[data-stop-light]').setAttribute('stop-color', woodLight);
    document.querySelector('[data-stop-dark2]').setAttribute('stop-color', woodDark);
    var rect = document.querySelector('[data-staff-rect]');
    rect.setAttribute('y', y0); rect.setAttribute('height', h);
    document.querySelector('[data-staff-knots]').setAttribute('d',
      'M54,' + (y0 + h*0.6).toFixed(0) + ' q4,4 0,8 M66,' + (y0 + h*0.75).toFixed(0) + ' q-4,4 0,8 M55,' + (y0 + h*0.25).toFixed(0) + ' q3,3 0,6');
    document.querySelector('[data-staff-knots]').setAttribute('stroke', woodDark);
    var b1 = document.querySelector('[data-band1]'), b2 = document.querySelector('[data-band2]');
    b1.setAttribute('y', y0 + Math.round(h*0.38)); b1.setAttribute('fill', wrapColor);
    b2.setAttribute('y', y0 + Math.round(h*0.46)); b2.setAttribute('fill', wrapColor);
    var carveG = document.querySelector('[data-carve-g]');
    carveG.setAttribute('transform', 'translate(60,' + (y0 + 34) + ')');
    var carvePath = document.querySelector('[data-carve-path]');
    carvePath.setAttribute('d', CARVES[st.carve]);
    carvePath.setAttribute('fill', st.carve === 'spiral' ? 'none' : 'rgba(255,224,138,.35)');
    document.querySelector('[data-staff-svg]').setAttribute('aria-label',
      'A ' + st.len + ' ' + st.wood + ' staff with ' + st.wrap + ' grip bands and a ' + st.carve + ' carving');
  }

  function renderAll(){ renderGroups(); renderStaff(); }

  inspectBtn.addEventListener('click', function(){
    verdictBox.hidden = false;
    verdictText.textContent = LINES[st.wood] + ' ' + EXTRA[st.carve];
  });
  surpriseBtn.addEventListener('click', function(){
    function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
    st.wood = pick(['oak','willow','ash','blackthorn']);
    st.len = pick(['short','medium','tall']);
    st.carve = pick(['star','crescent','flame','spiral']);
    st.wrap = pick(['gold','magenta','silver','green']);
    verdictBox.hidden = true;
    renderAll();
  });

  renderAll();
});
})();
