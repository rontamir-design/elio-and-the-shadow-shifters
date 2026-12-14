(function(){
"use strict";
var PLACES = [
  { id:'hexagon', name:'The Hexagon', kind:'School', x:50, y:22, blurb:'Home of the Honeycomb, where Talonnors train to become Shadow Shifters. Climb to the top of its Research Wing and you’ll find the Second Library of Light, where Valeria Griselle watches over every shelf, because knowledge elevates the mind.', link:'index.html#honeycomb', linkLabel:'Explore the Honeycomb' },
  { id:'point', name:'Shifters’ Point', kind:'Landmark', x:11, y:58, blurb:'The first permanent settlement in Brightfort, built as an outpost on the edge of town after the Battle of Light and Might in 1753. With towers rising on both sides, it looks more like a castle, and the rhombus atop its steeple casts a diamond-shaped shadow on the street below. It’s where Elio first steps out of the Shadow Portal.' },
  { id:'ruins', name:'The Ruins of Brightfort', kind:'Ruins', x:84, y:23, blurb:'Marble mausoleums and fallen pillars from a city that stood here long ago. It’s quiet here, a good place to think, and some say the ruins hide more than they show…' },
  { id:'news', name:'The Newsstand', kind:'Newspapers', x:22, y:34, blurb:'Pick up The Daily Shadow for the latest headlines, or Beast Weekly to see which young rider is bound for greatness this year.' },
  { id:'square', name:'The Fountain Square', kind:'Town square', x:48, y:55, blurb:'The heart of Shifters’ Point: a big fountain ringed by tall towers, where shadows climb and slide from the tower-tops. Every café umbrella here reads “No Shadow Casting.” Watch the beasts swoop over the rooftops and you’ll understand why. Every autumn, Morphing Day fills the town center with booths from nine in the morning to nine at night.', selected:true },
  { id:'gobbles', name:'Gobbles and Wobbles', kind:'Sweet shop', x:27, y:64, blurb:'Barley Sweets from East to West: rows of dispensers in yellow, orange, golden brown, emerald, ruby and indigo, some as small as grains of rice, others as plump as grapes. Langrock’s advice? Skip the black and yellow ones, and the white ones taste a little chalky. And nobody ever takes from the full dispenser on the bottom row…' },
  { id:'bakery', name:'The Bakery', kind:'Bakery', x:75, y:40, blurb:'Breads as small as a mouse and as big as a cat. Next door, a clothing shop sells cloaks, hats and shoes you won’t find anywhere else.' },
  { id:'berthold', name:'Berthold’s Telescopes', kind:'Telescope shop', x:68, y:66, blurb:'Golden telescopes as big as a car on towering tripods, and small silver ones that fold up. Look all you like, but mind the “no touching” signs: Berthold is very strict about how he runs his business.' },
  { id:'anthelion', name:'Road to Anthelion', kind:'The road out', x:86, y:84, blurb:'Follow the road far enough and you reach the town of Anthelion, and the Sunny Dog Inn.' }
];

document.addEventListener('DOMContentLoaded', function(){
  var frame = document.querySelector('[data-town-pins]');
  var infoKind = document.querySelector('[data-info-kind]');
  var infoName = document.querySelector('[data-info-name]');
  var infoBlurb = document.querySelector('[data-info-blurb]');
  var infoLink = document.querySelector('[data-info-link]');
  if(!frame) return;

  PLACES.forEach(function(p){
    var btn = document.createElement('button');
    btn.className = 'town-pin' + (p.selected ? ' selected' : '');
    btn.type = 'button';
    btn.style.left = p.x + '%';
    btn.style.top = p.y + '%';
    btn.innerHTML = '<span class="dot" aria-hidden="true"></span><span class="lbl">' + p.name + '</span>';
    btn.addEventListener('click', function(){
      frame.querySelectorAll('.town-pin').forEach(function(b){ b.classList.remove('selected'); });
      btn.classList.add('selected');
      showPlace(p);
    });
    frame.appendChild(btn);
  });

  function showPlace(p){
    infoKind.textContent = p.kind;
    infoName.textContent = p.name;
    infoBlurb.textContent = p.blurb;
    if(p.link){
      infoLink.href = p.link;
      infoLink.textContent = p.linkLabel;
      infoLink.hidden = false;
    } else {
      infoLink.hidden = true;
    }
  }
  showPlace(PLACES.find(function(p){ return p.selected; }) || PLACES[0]);
});
})();
