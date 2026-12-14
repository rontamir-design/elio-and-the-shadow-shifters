(function(){
"use strict";
var PLAIN = 'THE HONEYCOMB HAS SIX WINGS', KEY = 3;
function rot(s, n){
  return s.replace(/[A-Z]/g, function(c){ return String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65); });
}
function norm(s){ return (s || '').toUpperCase().replace(/[^A-Z]/g, ''); }

document.addEventListener('DOMContentLoaded', function(){
  var coded1 = document.querySelector('[data-coded1]');
  var decoded1 = document.querySelector('[data-decoded1]');
  var shiftRange = document.querySelector('[data-shift-range]');
  var shiftVal = document.querySelector('[data-shift-val]');
  var ans2 = document.querySelector('[data-ans2]');
  var status2 = document.querySelector('[data-status2]');
  var ans3 = document.querySelector('[data-ans3]');
  var status3 = document.querySelector('[data-status3]');
  var solvedCount = document.querySelector('[data-solved-count]');
  var winBox = document.querySelector('[data-win-box]');
  if(!coded1) return;

  var coded = rot(PLAIN, KEY);
  coded1.textContent = coded;

  var ok1 = false, ok2 = false, ok3 = false;

  function update(){
    var shift = Number(shiftRange.value);
    shiftVal.textContent = shift;
    var dec = rot(coded, -shift);
    decoded1.textContent = dec;
    ok1 = dec === PLAIN;
    decoded1.classList.toggle('ok', ok1);

    ok2 = norm(ans2.value) === 'MEETINTHEAUROROOM';
    status2.textContent = ok2 ? 'Solved!' : (ans2.value ? 'Not yet…' : '');
    status2.style.color = ok2 ? '#2e7a1f' : '#8a3a1a';

    ok3 = norm(ans3.value) === 'LOOKUNDERTHESECONDSHELF';
    status3.textContent = ok3 ? 'Solved!' : (ans3.value ? 'Not yet…' : '');
    status3.style.color = ok3 ? '#2e7a1f' : '#8a3a1a';

    var count = [ok1, ok2, ok3].filter(Boolean).length;
    solvedCount.textContent = 'Solved ' + count + ' / 3';
    winBox.hidden = !(ok1 && ok2 && ok3);
  }

  shiftRange.addEventListener('input', update);
  ans2.addEventListener('input', update);
  ans3.addEventListener('input', update);
  update();
});
})();
