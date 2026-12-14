(function(){
"use strict";
var BEASTS = [
  { id:'pegasus', name:'Pegasus', img:'images/pegasus.webp' },
  { id:'phoenix', name:'Phoenix', img:'images/phoenix-rider.webp' },
  { id:'dragon', name:'Dragon', img:'images/dragon-rider.webp' }
];

document.addEventListener('DOMContentLoaded', function(){
  var picksWrap = document.querySelector('[data-beast-picks]');
  var nickInput = document.querySelector('[data-nick]');
  var wingSelect = document.querySelector('[data-wing-select]');
  var woodSelect = document.querySelector('[data-wood-select]');
  var printBtn = document.querySelector('[data-print-btn]');
  var nickShown = document.querySelector('[data-nick-shown]');
  var beastImg = document.querySelector('[data-beast-img]');
  var beastName = document.querySelector('[data-beast-name]');
  var wingShown = document.querySelector('[data-wing-shown]');
  var woodShown = document.querySelector('[data-wood-shown]');
  var idNoEl = document.querySelector('[data-id-no]');
  if(!picksWrap) return;

  var st = { beast:'pegasus' };

  function renderPicks(){
    picksWrap.innerHTML = '';
    BEASTS.forEach(function(b){
      var sel = st.beast === b.id;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'beast-pick' + (sel ? ' selected' : '');
      btn.innerHTML = '<img src="' + b.img + '" alt=""><span>' + b.name + '</span>';
      btn.addEventListener('click', function(){ st.beast = b.id; renderAll(); });
      picksWrap.appendChild(btn);
    });
  }

  function renderCard(){
    var b = BEASTS.find(function(x){ return x.id === st.beast; });
    var nick = (nickInput.value || '').trim();
    nickShown.textContent = nick || 'Your nickname';
    beastImg.src = b.img;
    beastImg.alt = b.name;
    beastName.textContent = b.name;
    wingShown.textContent = wingSelect.value;
    woodShown.textContent = woodSelect.value;
    var h = 7;
    var src = nick || 'Talonnor';
    for(var i=0;i<src.length;i++){ h = (h*31 + src.charCodeAt(i)) % 9000; }
    idNoEl.textContent = 'TAL-' + String(1000 + h);
  }
  function renderAll(){ renderPicks(); renderCard(); }

  nickInput.addEventListener('input', renderCard);
  wingSelect.addEventListener('change', renderCard);
  woodSelect.addEventListener('change', renderCard);
  printBtn.addEventListener('click', function(){ window.print(); });

  renderAll();
});
})();
