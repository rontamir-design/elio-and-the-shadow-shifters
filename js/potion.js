(function(){
"use strict";
var ING = [
  { id:'cirumcap', name:'Cirumcap herb', note:'Helps nerves and muscles heal', color:'#5aa83c' },
  { id:'icespar', name:'Icespar shard', note:'Brilliant light — too pure raw', color:'#bfe8ff' },
  { id:'moonwater', name:'Moonwater', note:'Calms whatever it touches', color:'#9aa7d8' },
  { id:'barley', name:'Barley sweet', note:'From Gobbles and Wobbles', color:'#e0a23a' },
  { id:'web', name:'Tickleback’s web', note:'Very, very sticky', color:'#d9d4e8' },
  { id:'ember', name:'Ember dust', note:'Warm. Possibly too warm.', color:'#ff7a2b' }
];

document.addEventListener('DOMContentLoaded', function(){
  var ingWrap = document.querySelector('[data-ingredients]');
  var liquid = document.querySelector('[data-liquid]');
  var cauldron = document.querySelector('[data-cauldron]');
  var bubbles = document.querySelector('[data-bubbles]');
  var dropHint = document.querySelector('[data-drop-hint]');
  var inPotWrap = document.querySelector('[data-inpot]');
  var brewBtn = document.querySelector('[data-brew]');
  var emptyBtn = document.querySelector('[data-empty]');
  var hintBtn = document.querySelector('[data-hint]');
  var msgBox = document.querySelector('[data-potion-msg]');
  if(!ingWrap) return;

  var pot = [];

  function hexToRgb(h){ return [1,3,5].map(function(i){ return parseInt(h.substr(i,2),16); }); }
  function mixColor(){
    if(!pot.length) return '#2b3a2b';
    var c=[0,0,0];
    pot.forEach(function(id){ var g=ING.find(function(x){return x.id===id;}); var rgb=hexToRgb(g.color); rgb.forEach(function(v,i){ c[i]+=v; }); });
    return 'rgb(' + c.map(function(v){ return Math.round(v/pot.length); }).join(',') + ')';
  }
  function has(id){ return pot.indexOf(id) >= 0; }

  function renderIngredients(){
    ingWrap.innerHTML = '';
    ING.forEach(function(g){
      var used = has(g.id) || pot.length >= 3;
      var btn = document.createElement('button');
      btn.className = 'ingredient' + (has(g.id) ? ' used' : '');
      btn.type = 'button';
      btn.draggable = true;
      btn.disabled = used && !has(g.id);
      btn.innerHTML = '<span class="swatch" aria-hidden="true" style="background:radial-gradient(circle at 35% 35%,#fff8,' + g.color + ' 60%);box-shadow:0 0 12px ' + g.color + '"></span>' +
        '<span class="txt"><span class="n">' + g.name + '</span><span class="note">' + g.note + '</span></span>';
      btn.addEventListener('click', function(){ addIngredient(g.id); });
      btn.addEventListener('dragstart', function(e){ e.dataTransfer.setData('text/plain', g.id); });
      ingWrap.appendChild(btn);
    });
  }
  function addIngredient(id){
    if(pot.length >= 3 || has(id)) return;
    pot.push(id);
    msgBox.hidden = true;
    renderAll();
  }
  function renderPotState(){
    liquid.style.background = 'radial-gradient(ellipse at 50% 40%, #fff3, ' + mixColor() + ' 55%)';
    liquid.style.boxShadow = pot.length ? '0 0 40px ' + mixColor() : 'none';
    bubbles.innerHTML = '';
    if(pot.length){
      [['35%','0s'],['52%','.8s'],['64%','1.5s']].forEach(function(pair){
        var b = document.createElement('span');
        b.className = 'bub';
        b.style.left = pair[0];
        b.style.animationDelay = pair[1];
        bubbles.appendChild(b);
      });
    }
    dropHint.textContent = pot.length ? (pot.length + ' of 3 ingredients') : 'Drop ingredients here';
    inPotWrap.innerHTML = '';
    pot.forEach(function(id){
      var g = ING.find(function(x){ return x.id===id; });
      var span = document.createElement('span');
      span.textContent = g.name;
      inPotWrap.appendChild(span);
    });
    brewBtn.disabled = pot.length === 0;
  }
  function renderAll(){ renderIngredients(); renderPotState(); }

  cauldron.addEventListener('dragover', function(e){ e.preventDefault(); });
  cauldron.addEventListener('drop', function(e){
    e.preventDefault();
    var id = e.dataTransfer.getData('text/plain');
    if(id) addIngredient(id);
  });

  brewBtn.addEventListener('click', function(){
    var r;
    if(pot.length === 3 && has('cirumcap') && has('icespar') && has('moonwater')) r = { t:'Success!', m:'A shimmering Anti-Paralysis Potion. Master brewers would be proud.', c:'#7cd35a' };
    else if(has('icespar') && !has('moonwater')) r = { t:'Too pure!', m:'The raw Icespar flashes so bright that the whole Greenhouse Wing blinks for an hour.', c:'#bfe8ff', flash:true };
    else if(has('web')) r = { t:'Sticky!', m:'Your spoon is now stuck to the cauldron. Tickleback would like his web back.', c:'#d9d4e8' };
    else if(has('ember')) r = { t:'Fizz… POP!', m:'A tiny puff of smoke shaped exactly like a sneeze.', c:'#ff9a4a' };
    else if(has('barley')) r = { t:'Delicious…', m:'…and absolutely useless. It smells like Gobbles and Wobbles, though.', c:'#e0a23a' };
    else r = { t:'Hmm.', m:'Nothing happened. Maybe something is missing?', c:'#9aa7d8' };
    msgBox.hidden = false;
    msgBox.style.borderColor = r.c;
    msgBox.innerHTML = '<strong style="color:' + r.c + '">' + r.t + '</strong>' + r.m;
    if(r.flash){
      var flash = document.createElement('div');
      flash.className = 'cauldron-flash';
      flash.setAttribute('aria-hidden','true');
      cauldron.appendChild(flash);
      setTimeout(function(){ flash.remove(); }, 1300);
    }
  });
  emptyBtn.addEventListener('click', function(){ pot = []; msgBox.hidden = true; renderAll(); });
  hintBtn.addEventListener('click', function(){
    msgBox.hidden = false;
    msgBox.style.borderColor = '#5c9e3a';
    msgBox.innerHTML = '<strong style="color:#5c9e3a">A whisper from the greenhouse&hellip;</strong>Healing herbs need light &mdash; but light that strong must be calmed first.';
  });

  renderAll();
});
})();
