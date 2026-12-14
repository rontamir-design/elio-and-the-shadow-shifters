(function(){
"use strict";
var PLACES = [
  ['Brightfort', 'A Shadow Shifter town that lies in the shadow of our world, hidden from ordinary eyes.'],
  ['Shifters’ Point', 'The first permanent settlement in Brightfort. It began as an outpost on the edge of town and has grown ever since the Battle of Light and Might in 1753.'],
  ['Brightfort Town Center', 'A big fountain ringed by tall towers, with shadows swinging and sliding from their tops. The restaurant umbrellas below warn: “No Shadow Casting.” Every year, Morphing Day is celebrated here.'],
  ['Gobbles and Wobbles', '“Barley Sweets from East to West.” Rows of dispensers hold sweets in every color, some as small as grains of rice, others as plump as grapes. You’ll smell it before you see it.'],
  ['Berthold’s Telescope Shop', 'A shop with a wide selection, run by Berthold, an old friend of Fargus Langrock. He builds telescopes to order.'],
  ['The Bakery', 'Breads as small as a mouse and as big as a cat.'],
  ['Broch Pawn Shop', 'Hidden behind a narrow door and a hallway that winds like a maze. “Welcome to Broch pawn shop, the fragile items be careful not to drop.”'],
  ['The Ruins', 'Legend says Brightfort was built on an ancient city destroyed hundreds of years ago, and that tunnels beneath the town still hold part of it.'],
  ['The Hexagon', 'Six wings joined in a ring, which is why many call it the Honeycomb. A stone dragon and a Pegasus guard its entrance hall.'],
  ['The Open Field', 'The grassy field at the heart of the Hexagon, marked with painted lines and shapes that only make sense once shadow practice begins.'],
  ['The Hall of Great Beasts', 'Behind a heavy, iron-banded door deep in the Shadows Wing, where most indoor shadow practice takes place. Listen closely, and you may hear roars.'],
  ['The Auroroom', 'A room open to everyone in their spare time, with a light show you won’t forget. It’s best at night, when the blinds are open.'],
  ['The Second Library of Light', 'Home of Valeria Griselle, Harvester and Distributor of Knowledge. Open Monday to Saturday, 8:00 am to 9:00 pm.'],
  ['The Convex Chamber', 'Where every Shadow Shifter in Brightfort first saw their Shadow Beast.'],
  ['Ward Eight for the Sick and Injured', 'Where Talonnors go when training goes wrong, which happens more often than you’d think.'],
  ['Anthelion', 'A town two days’ walk west of Brightfort, home to the national archives.'],
  ['The Sunny Dog Inn', 'An inn in the town of Anthelion, and a welcome stop for weary travelers.'],
  ['Dalsefawn', 'A town almost no one has ever heard of.'],
  ['Beacon Square', 'In Elio’s hometown, the busy square where he promised his mother he’d stay where it was safe.']
];
var WAYS = [
  ['Shadow Shifter', 'Someone whose shadow can separate from their body and take the form of a beast.'],
  ['Talonnor', 'A Shadow Shifter in training.'],
  ['Shadow Beast', 'A reflection of the one who casts it. It starts small and grows as its master’s skill grows. There are no evil Shadow Beasts, only evil Shadow Shifters.'],
  ['Silhouetters', 'Harmless shadows that drift through the Honeycomb with no animal to cast them.'],
  ['Shadow Portal', 'A dark passage that lets a Shifter step through a solid wall.'],
  ['Hoverock', 'A rock that hangs in midair. It should be your Shadow Beast’s best friend.'],
  ['Selenites', 'Colored, stone-like objects that only a Shadow Beast can collect.'],
  ['Morphing Day', 'Brightfort’s annual festival, celebrated for more than a hundred years.'],
  ['The Longest Night', 'The one night of the year when shadows are said to be at their strongest. At the first sight of the moon, the older Talonnors gather on the snowy field and cast their Shadow Beasts all at once.'],
  ['The Council of Shadows', 'The body that governs Shadow Shifters, and once stopped those who tried to rule the world.']
];
var WHO = [
  ['Talonnors','Elio Bickle','A boy with short black hair, brown eyes, and a shadow that won’t stay still. He lets his little sister win at hide-and-seek just to hear her laugh, and spends his best nights stargazing through his dad’s old telescope.'],
  ['Talonnors','Kai Dickenson','Elio’s roommate, with sparkling blue eyes and a mustard-yellow sweatshirt. He talks fast, loves Beast Studies, and rarely goes anywhere without his pet spider, Tickleback.'],
  ['Talonnors','Ryann Nentwig','Light-brown hair pulled back into a bun, and a real talent with a staff. Meditation comes easily to her, and she refuses to fail.'],
  ['Talonnors','Tickleback','A black spider the size of a tennis ball. He calms down when Kai tickles his back.'],
  ['Talonnors','Dylan Night','Will fight anyone for a pancake, and usually that anyone is Silas.'],
  ['Talonnors','Silas Morning','Dylan’s best friend and pancake rival, and the one who nicknamed the inspector “Inspector Clipboard.”'],
  ['Talonnors','Twyla Farron','Freckled, with a brown ponytail and a thick book always open nearby. She’s been reading about the Hexagon since she was six.'],
  ['Talonnors','Olivia Gampper','Quiet, with frizzy black hair and a notebook in her lap. Call her Liv.'],
  ['Talonnors','Todd Bean','An older Talonnor who doesn’t welcome newcomers, especially Elio. Behind his back, he’s Toad Bean.'],
  ['Talonnors','Caleb Belt','Todd’s sidekick, big enough to loom over everyone even when sitting down.'],
  ['Talonnors','Reese','A Talonnor Ryann goes out of her way to avoid. She even looked up what Reese’s name means.'],
  ['Talonnors','Marcus Bean','Todd’s older brother, and one of the most talented Talonnors the Hexagon has seen.'],
  ['Talonnors','Victoria Van Cleve','This year’s Obstacle Course champion.'],
  ['Talonnors','Delilah Yang','Every Talonnor’s cautionary tale. Nobody wants to end up like Delilah Yang.'],
  ['Talonnors','Timothy Fulgent','Rumor says he lost his Shadow Beast in a portal and never returned.'],
  ['Teachers and Staff','Fargus Langrock','The stout man from the park, and the Shadow Shifter who brought Elio to Brightfort. He knows more about Elio’s father than he’s ready to share.'],
  ['Teachers and Staff','Alderik Westergard','Chief Director of the Hexagon, and a close friend of Elio’s dad.'],
  ['Teachers and Staff','Layla Ryker','The young woman in white who knelt beside Bekki at the park, then came back for Elio through a solid wall.'],
  ['Teachers and Staff','Professor Raymond Sage','Teaches Light and Shadow. Brilliant, absent-minded, and certain he’s heard the name Bickle somewhere before.'],
  ['Teachers and Staff','Staff Master Quillon','Short, sturdy and always on time. He trains first-years in the Greenhouse Wing, so don’t wander off.'],
  ['Teachers and Staff','Instructor Heddwyn','Teaches meditation, built on three words: Clarity! Decisiveness! Discipline!'],
  ['Teachers and Staff','Valeria Griselle','Harvester and Distributor of Knowledge at the Second Library of Light, with glasses on a beaded chain and a cart full of books.'],
  ['Teachers and Staff','Chief Inspector Vermingham','Director of Safety and Security, in heavy leather boots. Some Talonnors call him Inspector Clipboard, though not too loudly.'],
  ['Teachers and Staff','Professor Halloway','Teaches history. Her voice is quiet, yet it reaches the back of the room without effort.'],
  ['Teachers and Staff','Beast Master Cobb','Teaches Beast Studies, Kai’s favorite class, and is a close friend of Langrock.'],
  ['Teachers and Staff','Madam Alvera','A member of the Council of Shadows who arrives through a Shadow Portal in an emerald-green cloak.'],
  ['Teachers and Staff','Mrs. Rice','The kitchen manager, who still blames Langrock’s doughnuts for the rat infestation five years ago.'],
  ['Teachers and Staff','Grand Staff Master Gerwig','Seventy-six years old, and according to Ryann, the best staff master she’s ever seen.'],
  ['Brightfort and Beyond','Berthold','Runs the telescope shop and greets Langrock like an old friend.'],
  ['Brightfort and Beyond','Ms. Flynn','Runs the predicting booth on Morphing Day in a paint-stained apron. She can tell which Shadow Beast you’ll cast, but only if you’re shadow-enabled.'],
  ['Brightfort and Beyond','Dugald Partridge','Langrock’s dear friend and the Shifters’ scout.'],
  ['Brightfort and Beyond','Mr. Porter','Host of the Sunny Dog Inn, who twirls his mustache and never misses a conversation.'],
  ['Brightfort and Beyond','Katherina Fairchild','The new champion of Anthelion’s Shadow Beast Battle Extravaganza.'],
  ['Brightfort and Beyond','Desmond Ryker','Last year’s champion, until Katherina Fairchild came along.'],
  ['Elio’s Family and Hometown','Bekki Bickle','Elio’s little sister, with copper-brown hair. She loves to win, especially at hide-and-seek.'],
  ['Elio’s Family and Hometown','Mrs. Bickle','Elio and Bekki’s mother, a summer-school teacher.'],
  ['Elio’s Family and Hometown','Jonathan Bickle','Elio’s father, who left behind an old brass telescope and more questions than Elio can count.'],
  ['Elio’s Family and Hometown','Orson','The tallest kid in Elio’s grade, with shoulders as broad as a grizzly bear’s, and always up to no good.'],
  ['Elio’s Family and Hometown','Henry','The white-and-pink carousel horse Bekki named.'],
  ['Legends and Records','Kendryek Nightshade','The previous Chief Director, who retired at eighty-eight.'],
  ['Legends and Records','Varek Morrow','More than two hundred years ago, he tried to make the ordinary world kneel before the Shadow Shifters.'],
  ['Legends and Records','Fredrick Macroscian','The first man ever to open a Shadow Portal and cast a Shadow Beast.'],
  ['Legends and Records','Mallory Kculon','Remembered in the Obstacle Course Book of Records. She will forever be in our hearts.'],
  ['Legends and Records','The Obstacle Course Book of Records','Kept by Zech Henlein, timed with a light stopwatch. World record: George Nelson, 7:42, Black Scaled Dragon. Third-year: Sophie Rockliffe, 8:01, Griffin. Second-year: Magnus Sinclair, 8:37, Thunderbird. First-year: Yolanda Fairchild, 9:17, Yellow Phoenix.'],
  ['Legends and Records','Library Authors','Ludwig Mirage, The History of Shadows. Miervaldis Gelian, The Art of Meditation. Adriana Stellan, The Shadow Beast Within You.']
];
var GROUPS = ['All','Talonnors','Teachers and Staff','Brightfort and Beyond','Elio’s Family and Hometown','Legends and Records'];

document.addEventListener('DOMContentLoaded', function(){
  var tabBtns = document.querySelectorAll('[data-tab-btn]');
  var chipsWrap = document.querySelector('[data-chips]');
  var cardsWrap = document.querySelector('[data-cards]');
  if(!cardsWrap) return;

  var tab = 'places', group = 'All';
  var hash = (window.location.hash || '').replace('#','');
  if(hash === 'who' || hash === 'ways') tab = hash;

  function renderTabs(){
    tabBtns.forEach(function(btn){
      var sel = btn.getAttribute('data-tab-btn') === tab;
      btn.classList.toggle('active', sel);
      btn.setAttribute('aria-selected', sel ? 'true' : 'false');
    });
  }
  function renderChips(){
    if(tab !== 'who'){ chipsWrap.hidden = true; return; }
    chipsWrap.hidden = false;
    chipsWrap.innerHTML = '';
    GROUPS.forEach(function(g){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'file-chip' + (g === group ? ' active' : '');
      b.textContent = g;
      b.addEventListener('click', function(){ group = g; renderChips(); renderCards(); });
      chipsWrap.appendChild(b);
    });
  }
  function renderCards(){
    cardsWrap.innerHTML = '';
    var list;
    if(tab === 'who'){
      list = WHO.filter(function(e){ return group === 'All' || e[0] === group; })
        .map(function(e){ return { group: group === 'All' ? e[0] : '', name: e[1], text: e[2] }; });
    } else {
      list = (tab === 'places' ? PLACES : WAYS).map(function(e){ return { group:'', name:e[0], text:e[1] }; });
    }
    list.forEach(function(item){
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = (item.group ? '<span class="file-group">'+item.group+'</span>' : '') +
        '<span class="name">'+item.name+'</span><p>'+item.text+'</p>';
      cardsWrap.appendChild(card);
    });
  }
  tabBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      tab = btn.getAttribute('data-tab-btn');
      renderTabs(); renderChips(); renderCards();
    });
  });
  renderTabs(); renderChips(); renderCards();
});
})();
