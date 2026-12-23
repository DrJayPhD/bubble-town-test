/* ============================================================
   Bubble Town: the car shop and the garages.

   The girls earn coins with their lemonade stands and missions, and
   can spend them here: cars, and upgrades for the bicycle and scooter.
   What they own is parked in the garage beside their house, where
   everything can be dragged around.
   Saved in save.town.life.veh. Its own file, so a mistake here can
   never stop the game (see house.js).
   ============================================================ */
(function(){
"use strict";
if(window.Garage) return;
var CARS = {
  car:  {n:'Bubble car', cost:0, col:'', say:'Your first car. Small and friendly.', horn:[392, 330]},
  jeep: {n:'Red jeep', cost:40, col:'#e0231f', off:1, say:'Big wheels and no roof! It drives fast on grass and snow.', horn:[330, 330]},
  truck:{n:'Pickup truck', cost:55, col:'#2f8f8a', off:1, say:'Strong and tall. Good on grass, too.', horn:[262, 196]},
  van:  {n:'Camper van', cost:70, col:'#ff9a3c', say:'A tiny house on wheels, with curtains.', horn:[523, 659]},
  sport:{n:'Sports car', cost:90, col:'#7a4fe0', say:'Low and shiny. The speed limit is still the speed limit!', horn:[494, 622]}};
var UPS = {
  basket:{r:'bike', ic:'🧺', n:'Flower basket', cost:8, say:'On the front of your bicycle'}, gears:{r:'bike', ic:'⚙️', n:'Fast gears', cost:15, say:'Your bicycle goes faster'}, bikegold:{r:'bike', ic:'🌟', n:'Golden bicycle', cost:35, say:'Shiny gold paint'},
  glow:{r:'scoot', ic:'✨', n:'Glowing wheels', cost:10, say:'Your scooter wheels light up'}, wheels:{r:'scoot', ic:'🛞', n:'Smooth wheels', cost:15, say:'Your scooter goes faster'}, scootgold:{r:'scoot', ic:'🌟', n:'Golden scooter', cost:35, say:'Shiny gold paint'}};
UPS.wheels.ic = '💨';                                     // the wheel emoji is too new for the old iPad
var STUFF = {rug:{ic:'🟥', n:'Race car rug', cost:6}, plant:{ic:'🌵', n:'Cactus', cost:5}, sofa:{ic:'🛋️', n:'Comfy sofa', cost:12}, neon:{ic:'⭐', n:'Star light', cost:15}};
STUFF.rug.ic = '🏁';
var PAINT = ['#e0231f', '#ff7ab0', '#ff9a3c', '#ffd23f', '#3fae5a', '#2f8f8a', '#3f7fe0', '#7a4fe0', '#f4f4f6', '#2b2f38'];
var OMAR = 'omar', GAR = {}, room = null, tryT = 0, tryK = '';

function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x !== undefined) e.textContent = x; return e; }
function mine(){ var L = Life.saved(); if(!L.veh) L.veh = {}; return fix(L.veh); }
function fix(v){ v.own = v.own || ['car']; v.cur = CARS[v.cur] ? v.cur : 'car'; v.col = v.col || {}; v.up = v.up || {}; v.stuff = v.stuff || {}; v.at = v.at || {}; return v; }
function theirs(id){
  if(id === P) return mine(); var v = {}, s = null; try{ s = JSON.parse(localStorage.getItem('bubbletown.' + id)); v = s.town.life.veh || {}; }catch(e){} v = fix(v); v.suit = s ? s.suit : 1; return v;
}
function colorOf(v, k, suit){ return v.col[k] || CARS[k].col || SUITS[suit === undefined ? save.suit : suit] || SUITS[0]; }
function kind(){ return tryT > 0 ? tryK : mine().cur; }
function color(){ return colorOf(mine(), kind()); }
function coins(){ return Life.biz().coins; }
function keep(){ persist(); }

/* the car shop's yard, with three cars on show */
var YARD = {x:612, y:966, w:140, h:124}, SHOW = [['jeep', 640], ['van', 682], ['sport', 724]];
function solids(){ return spots().concat(SHOW.map(function(s){ return {x:s[1] - 15, y:1000, w:30, h:60, show:1}; })); }
function onShow(){ return SHOW.map(function(s){ return {x:s[1], y:1030, a:Math.PI/2, kind:s[0], col:CARS[s[0]].col}; }); }
/* ---- the garages in town, one beside each girl's house ---- */
function spots(){ if(GAR.list) return GAR.list; GAR.list = []; TOWN_HOUSES.forEach(function(h){ if(h.kid) GAR.list.push({id:h.kid, gar:1, x:h.x + h.w + 14, y:h.y + 14, w:84, h:100, c:h.c, roof:h.roof, stop:[h.x + h.w + 56, 500]}); }); return GAR.list; }
function name(id){ if(!spots().some(function(s){ return s.id === id; })) return 'Our garage'; return (window.House ? House.title(id) : 'The house').replace(/house$/, 'garage'); }
function near(D){ var b = null, bd = 60; spots().forEach(function(s){ var d = Math.hypot(D.x - s.stop[0], D.y - s.stop[1]); if(d < bd){ bd = d; b = {k:'garage', id:s.id, name:name(s.id), d:d}; } }); return b; }

/* ============================ THE SHOP ============================ */
function face(){ return FOLKS[OMAR]; }
function money(b){ var p = el('p', 'stat', '💰 ' + coins() + ' coins'); p.style.cssText = 'font-size:20px;margin:4px 0 10px'; b.appendChild(p); }
function pic(k, col, size){ var c = window.Town3D && Town3D.pic ? Town3D.pic(k, col) : null; if(!c){ c = el('span', 'big', '🚗'); } else c.style.cssText = 'display:block;margin:0 auto 4px;max-width:100%;width:' + (size || 150) + 'px'; return c; }
function tile(g, top, t, s, fn, sel){ var c = el('div', 'tile' + (sel ? ' sel' : '')); c.appendChild(typeof top === 'string' ? el('span', 'big', top) : top); c.appendChild(document.createTextNode(t)); if(s) c.appendChild(el('span', 'cost', s)); c.onclick = fn; g.appendChild(c); return c; }
function shop(say){
  var v = mine(); placeShow('🚙 Car shop', 'Mr. Omar’s cars', face(), say || 'Welcome, ' + kidName() + '! Look around. You can try any car before you buy it.', function(b){
    money(b); var g = el('div', 'grid3'); b.appendChild(g);
    Object.keys(CARS).forEach(function(k){ var c = CARS[k], own = v.own.indexOf(k) >= 0; tile(g, pic(k, colorOf(v, k)), c.n, own ? (v.cur === k ? '✅ You drive this' : '✅ Yours') : c.cost + ' 💰', function(){ carPanel(k); }, v.cur === k); });
    b.appendChild(el('p', 'eyebrow', 'More to see')); var g2 = el('div', 'grid3'); b.appendChild(g2);
    tile(g2, '🚲', 'Bicycle', 'Upgrades', function(){ upPanel('bike'); }); tile(g2, '🛴', 'Scooter', 'Upgrades', function(){ upPanel('scoot'); }); tile(g2, '🛋️', 'For the garage', 'Fun things', stuffPanel);
  });
}
/* saving up: how much is still missing, and about how many cups of lemonade that is */
function saving(b, cost){
  var have = coins(), need = cost - have, w = el('div'), f = el('div'); w.style.cssText = 'height:22px;border-radius:11px;background:rgba(255,255,255,.15);overflow:hidden;margin:10px 0;max-width:340px'; f.style.cssText = 'height:100%;background:linear-gradient(90deg,#6ee6a0,#ffd479);width:' + Math.round(clamp(have/cost, .03, 1)*100) + '%'; w.appendChild(f); b.appendChild(w);
  var p = el('p', 'note', need > 0 ? cost + ' − ' + have + ' = ' + need + '. You need ' + need + ' more coin' + (need === 1 ? '' : 's') + '. That is about ' + Math.ceil(need/Math.max(1, Life.biz().price)) + ' cups of lemonade!' : cost + ' coins. After you buy it, you will have ' + have + ' − ' + cost + ' = ' + (have - cost) + ' left.'); p.style.fontSize = '17px'; b.appendChild(p); return need <= 0;
}
function carPanel(k){
  var v = mine(), c = CARS[k], own = v.own.indexOf(k) >= 0;
  placeShow('🚙 Car shop', c.n, null, c.say, function(b){
    b.appendChild(pic(k, colorOf(v, k), 260));
    if(own){ if(v.cur !== k) plBtn(b, '🚗 Drive this one', function(){ choose(k); placeLeave(); }); paints(b, k, function(){ carPanel(k); }); }
    else { var ok = saving(b, c.cost); if(ok) plBtn(b, '✅ Buy it (' + c.cost + ' 💰)', function(){ if(coins() < c.cost) return; Life.biz().coins -= c.cost; v.own.push(k); choose(k, 1); keep(); Audio_.great(); Life.remember('car_' + k, '🚙', 'I saved up and bought a ' + c.n.toLowerCase()); shop('Congratulations! The ' + c.n.toLowerCase() + ' is yours. It is parked outside, and it has a place in your garage.'); }); else if(v.goal !== k) plBtn(b, '⭐ I am saving for this', function(){ v.goal = k; keep(); toast('⭐ I will tell you when you have enough!'); placeLeave(); });
      plBtn(b, '🚦 Try it first', function(){ tryK = k; tryT = 60; placeLeave(); if(dv2 && dv2.foot) Life.toCar(); toast('🚦 A test drive! You have one minute'); }, 'ghost'); }
    plBtn(b, '‹ Back', function(){ shop(); }, 'ghost');
  });
}
function choose(k, quiet){ var v = mine(); v.cur = k; tryT = 0; keep(); if(!quiet) toast('🚗 ' + CARS[k].n + ', ready to go!'); }
function paints(b, k, done){ b.appendChild(el('p', 'eyebrow', 'Choose a color')); var g = el('div'); g.style.cssText = 'display:flex;flex-wrap:wrap;margin:6px 0 12px'; b.appendChild(g);
  PAINT.forEach(function(c){ var s = el('button'); s.type = 'button'; s.setAttribute('aria-label', 'color'); s.style.cssText = 'width:46px;height:46px;border-radius:50%;margin:0 10px 10px 0;border:3px solid rgba(255,255,255,.7);background:' + c; s.onclick = function(){ mine().col[k] = c; keep(); Audio_.pop(); done(c); }; g.appendChild(s); }); }
function upPanel(r){
  var v = mine(); placeShow('🚙 Car shop', r === 'bike' ? 'Your bicycle' : 'Your scooter', face(), 'What should we add?', function(b){ money(b); var g = el('div', 'grid3'); b.appendChild(g);
    Object.keys(UPS).forEach(function(u){ var q = UPS[u]; if(q.r !== r) return; tile(g, q.ic, q.n, v.up[u] ? '✅ You have it' : q.cost + ' 💰. ' + q.say, function(){ if(v.up[u]) return; buy(q, function(){ v.up[u] = 1; upPanel(r); }); }, v.up[u]); }); plBtn(b, '‹ Back', function(){ shop(); }, 'ghost'); });
}
function buy(q, fn){ if(coins() < q.cost){ placeSay('That costs ' + q.cost + ' and you have ' + coins() + '. You need ' + (q.cost - coins()) + ' more. Your lemonade stand can earn it!'); Audio_.nope(); return; } Life.biz().coins -= q.cost; fn(); keep(); Audio_.great(); }
function stuffPanel(){
  var v = mine(); placeShow('🚙 Car shop', 'For the garage', face(), 'Make it cozy! You can move these around in your garage.', function(b){ money(b); var g = el('div', 'grid3'); b.appendChild(g);
    Object.keys(STUFF).forEach(function(u){ var q = STUFF[u]; tile(g, q.ic, q.n, v.stuff[u] ? '✅ In your garage' : q.cost + ' 💰', function(){ if(v.stuff[u]) return; buy(q, function(){ v.stuff[u] = 1; stuffPanel(); }); }, v.stuff[u]); }); plBtn(b, '‹ Back', function(){ shop(); }, 'ghost'); });
}

/* ============================ INSIDE A GARAGE ============================
   the floor is 340 wide (x) and 230 deep (y), with 0,0 in the middle */
var W = 158, H = 100;
function list(v, own){
  var L = [], n = 0; function add(id, k, x, y, a, r, o){ var s = v.at[id]; o = o || {}; o.id = id; o.k = k; o.r = r; o.x = s ? s[0] : x; o.y = s ? s[1] : y; o.a = s ? s[2] : a; L.push(o); }
  if(v.stuff.rug) add('rug', 'rug', 0, 30, 0, 0, {flat:1});
  v.own.forEach(function(k){ add('c_' + k, k, [-105, -35, 35, 105, 0][n], [10, 10, 10, 10, 72][n], n === 4 ? 0 : Math.PI/2, 27, {car:1, col:colorOf(v, k, own ? save.suit : v.suit)}); n++; });
  add('bike', 'bike', -120, 74, .3, 14, {col:bikeColor(v, 'bike'), up:v.up.basket ? 'basket' : ''}); add('scoot', 'scoot', -70, 78, .3, 12, {col:bikeColor(v, 'scoot'), up:v.up.glow ? 'glow' : ''});
  add('bench', 'bench', 95, -84, 0, 24); add('tires', 'tires', -138, -80, 0, 13); add('tools', 'tools', 30, -86, 0, 13); add('ball', 'ball', 60, 80, 0, 9); add('box', 'box', -100, -84, .2, 11);
  if(v.stuff.plant) add('plant', 'plant', 142, 82, 0, 11); if(v.stuff.sofa) add('sofa', 'sofa', -40, -80, Math.PI/2, 24); if(v.stuff.neon) add('neon', 'neon', 140, -50, 0, 10); return L;
}
function open(id){ var v = theirs(id); room = {id:id, own:id === P, v:v, L:list(v, id === P), sel:null, drag:null, t:0}; G.on = true; D0(); showPads(false); bar(); Audio_.sweep(180, 320, .5, 'triangle', .06);
  toast(room.own ? '🏠 Drag anything to move it' : '👀 This is ' + name(id) + '. Looking is fine!'); if(room.own && dv2) Life.remember('garage', '🔧', 'I fixed up my garage'); }
function D0(){ var D = dv2; if(D){ D.v = 0; D.auto = D.goal = null; } }
function close(){ if(!G.on) return; G.on = false; room = null; if(window.Town3D && Town3D.reset) Town3D.reset(); document.querySelector('#boatBar').dataset.key = ''; if(dv2 && scene === 'drive'){ showPads(true); if(Life.pads) Life.pads(); } }
function bar(){
  var b = document.querySelector('#boatBar'), s = room.sel, W_ = [['x', '🚪 Back to town']], key; if(room.own && s){ W_.push(['turn', '🔄 Turn it']); if(s.car) W_.push(['drive', mine().cur === s.k ? '✅ You drive this one' : '🚗 Drive this one']); if(s.car) W_.push(['paint', '🎨 Color']); if(s.k === 'bike' || s.k === 'scoot') W_.push(['ride', s.k === 'bike' ? '🚲 Ride it' : '🛴 Ride it']); }
  key = 'garage' + W_.join(); if(b.dataset.key === key) return; b.dataset.key = key; b.hidden = false; b.innerHTML = '';
  W_.forEach(function(w){ var c = el('button', 'chip', w[1]); c.type = 'button'; c.onclick = function(e){ e.stopPropagation(); act(w[0]); }; b.appendChild(c); });
}
function act(id){
  var s = room && room.sel; Audio_.blip(700); if(id === 'x') return close(); if(!s) return;
  if(id === 'turn'){ s.a = (s.a + Math.PI/4) % (Math.PI*2); put(s); } else if(id === 'drive'){ choose(s.k); close(); if(dv2 && dv2.foot) Life.toCar(); }
  else if(id === 'paint'){ s.col = PAINT[(PAINT.indexOf(s.col) + 1) % PAINT.length]; mine().col[s.k] = s.col; keep(); } else if(id === 'ride'){ var k = s.k; close(); if(dv2 && !dv2.foot) Life.act('out'); Life.act(k); }
  if(room) bar();
}
function put(o){ mine().at[o.id] = [Math.round(o.x), Math.round(o.y), +o.a.toFixed(2)]; }
/* things push each other out of the way */
function settle(m){ var L = room.L, i, j, n, a, b, d, k; for(n=0; n<4; n++) for(i=0; i<L.length; i++) for(j=0; j<L.length; j++){ a = L[i]; b = L[j]; if(a === b || b === m || a.flat || b.flat) continue; d = Math.hypot(b.x - a.x, b.y - a.y) || 1; k = a.r + b.r - d; if(k > 0){ b.x = clamp(b.x + (b.x - a.x + .01)/d*k*.6, -W, W); b.y = clamp(b.y + (b.y - a.y)/d*k*.6, -H, H); b.mv = 1; } } }
function ground(x, y){ if(window.Town3D && Town3D.ok()) return Town3D.roomAt(x, y); var z = flatZ(); return [(x - VW/2)/z, (y - VH*.54)/z]; }
function flatZ(){ return Math.min(VW/370, VH*.62/250); }
function down(e){
  if(!room) return; var p = ground(e.clientX, e.clientY), b = null, bd = 1e9; if(window.Town3D && Town3D.ok()) b = Town3D.roomPick(e.clientX, e.clientY, room.L); else if(p) room.L.forEach(function(o){ var d = Math.hypot(o.x - p[0], o.y - p[1]) + (o.flat ? 40 : 0); if(d < Math.max(20, o.r) + (o.flat ? 40 : 0) && d < bd){ bd = d; b = o; } });
  room.sel = b; if(b && !room.own){ toast('👀 Only looking here'); room.sel = null; } else if(b && p){ room.drag = {o:b, dx:b.x - p[0], dy:b.y - p[1], id:e.pointerId}; Audio_.pop(.05); } bar();
}
function move(e){ var d = room && room.drag, p; if(!d || d.id !== e.pointerId) return; p = ground(e.clientX, e.clientY); if(!p) return; d.o.x = clamp(p[0] + d.dx, -W, W); d.o.y = clamp(p[1] + d.dy, -H, H); d.mv = 1; if(!d.o.flat) settle(d.o); }
function up(e){ var d = room && room.drag; if(!d || d.id !== e.pointerId) return; room.drag = null; if(d.mv){ put(d.o); room.L.forEach(function(o){ if(o.mv){ o.mv = 0; put(o); } }); keep(); Audio_.thud(); } }
function draw(g, t){
  if(!room) return; room.t = t;
  if(!(window.Town3D && Town3D.room(t, room))){ var z = flatZ(), sx = function(x){ return VW/2 + x*z; }, sy = function(y){ return VH*.54 + y*z; }; g.fillStyle = '#3d4650'; g.fillRect(0, 0, VW, VH); g.fillStyle = '#b9b3a8'; g.fillRect(sx(-172), sy(-115), 344*z, 230*z); g.strokeStyle = '#f2ead8'; g.lineWidth = 8*z; g.strokeRect(sx(-172), sy(-115), 344*z, 230*z);
    room.L.forEach(function(o){ if(o === room.sel){ g.strokeStyle = '#ffd23f'; g.lineWidth = 4; g.beginPath(); g.arc(sx(o.x), sy(o.y), (o.r + 8)*z, 0, 7); g.stroke(); } if(o.car) carTop(g, sx(o.x), sy(o.y), o.a, z, o.col); else { g.font = Math.round(26*z) + 'px serif'; g.textAlign = 'center'; g.fillText({bike:'🚲', scoot:'🛴', bench:'🔨', tires:'⚫', tools:'🔧', ball:'⚽', box:'📦', plant:'🌵', sofa:'🛋️', neon:'⭐', rug:'🏁'}[o.k] || '📦', sx(o.x), sy(o.y) + 9*z); } }); }
  shadowText(g, name(room.id), VW/2, VH*.89, Math.min(VW*.05, 28), '#ffffff'); if(room.own && !room.sel) shadowText(g, 'Touch something and drag it', VW/2, VH*.89 + 30, 17, '#ffd479');
}

/* ============================ ON THE ROAD ============================ */
function bikeColor(v, r){ return v.up[r === 'bike' ? 'bikegold' : 'scootgold'] ? '#ffc52e' : r === 'bike' ? '#ff4d6d' : '#4a78c2'; }
function ride(r){ var v = mine(); return {col:bikeColor(v, r), up:r === 'bike' ? (v.up.basket ? 'basket' : '') : v.up.glow ? 'glow' : ''}; }
function fast(r){ var v = mine(); return r === 'bike' && v.up.gears ? 60 : r === 'scoot' && v.up.wheels ? 60 : 0; }
var gT = 0;
function tick(dt){
  if(G.on){ if(!dv2 || scene !== 'drive') return close(); bar(); return; }
  if(tryT > 0){ tryT -= dt; if(tryT <= 0){ tryT = 0; toast('🚦 The test drive is over. Did you like it?'); } }
  gT -= dt; if(gT <= 0){ gT = 3; var v = mine(); if(v.goal && v.own.indexOf(v.goal) < 0 && coins() >= CARS[v.goal].cost){ toast('⭐ You saved enough for the ' + CARS[v.goal].n.toLowerCase() + '! Go to the car shop'); Audio_.great(); v.goal = ''; keep(); } }
}
function honk(){ var h = CARS[kind()].horn; Audio_.tone(h[0], .22, 'square', .06); Audio_.tone(h[1], .24, 'square', .05, .16); }
var G = window.Garage = {on:false, open:open, close:close, shop:shop, kind:kind, color:color, rough:function(){ return !!CARS[kind()].off; }, near:near, spots:spots, solids:solids, onShow:onShow, YARD:YARD, home:function(){ return !spots().some(function(s){ return s.id === P; }); }, name:name, down:down, move:move, up:up, draw:draw, tick:tick, honk:honk, ride:ride, fast:fast, CARS:CARS, _:function(){ return {room:room, v:mine(), tryT:tryT}; }};
cv.addEventListener('pointermove', function(e){ if(G.on) move(e); }); ['pointerup', 'pointercancel'].forEach(function(n){ addEventListener(n, function(e){ if(G.on) up(e); }); });
})();
