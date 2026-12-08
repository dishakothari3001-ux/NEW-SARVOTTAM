// [name, note, price]
const MENU = [
 {id:'special',title:'Most Special Sabji',unit:'600 gm',items:[
  ['Today Sp. Paneer','',320],['Kaju Tadka','Brown gravy',330],['Kaju Angara','Red gravy',330],['Paneer Dilkhush','Red gravy',320],['Paneer Golden','Brown gravy',320],['Paneer Diamond','Brown gravy',320],['Paneer Kesari','Brown gravy',320],['Paneer Khushbu','Red gravy',320],['Paneer Adraki','Green gravy',320],['Veg. Hangama','Red gravy',280],['Veg. Maharaja','Red gravy',280],['Veg. Hariyali','Green gravy',280],['Veg. Shalimar','Green gravy',280]]},
 {id:'kofta',title:'Kofta & Korma',unit:'380 gm',items:[
  ['Navratan Korma','Sweet',199],['Shahi Korma','Sweet',199],['Malai Kofta','Sweet',199],['Kashmiri Kofta','Sweet',199],['Veg. Kofta','',180],['Nargis Kofta','',199],['Paneer Kofta','',200],['Kaju Kofta','',220]]},
 {id:'veg',title:'Indian Veg. Sabji',unit:'400 gm',items:[
  ['Veg. Makhanwala','',165],['Veg. Amravati','',180],['Veg. Mastani','',180],['Veg. Kolhapuri / Veg. Jaipuri','',165],['Veg. Toofani','',165],['Veg. Handi','',165],['Veg. Kadai','',165],['Veg. Hyderabadi','Green',165],['Dum Aloo','',165],['Mushroom Masala','',210],['Lasaniya Palak','',165],['Chana Masala','',120],['Mix Veg','',120],['Sev Tomato','',120],['Aloo Mutter / Aloo Palak','',120],['Aloo Gobi','',120],['Jeera Aloo / Aloo Fry','',120],['Plain Palak / Dal Palak','',120],['Bhindi Masala','',120],['Bhindi Fry','',130],['Dahi Fry','',120],['Dal Fry','350 gm',95],['Dal Fry Butter','350 gm',120],['Dal Tadka','350 gm',120]]},
 {id:'cheese',title:'Sp. Cheese Sabji',unit:'400 gm',items:[
  ['Kaju Cheese Masala','Brown gravy',250],['Cheese Paneer Bt. Masala','Red gravy',235],['Cheese Angoori','Green gravy',235],['Cheese Butter Masala','Brown gravy',225],['Cheese Kofta','Brown gravy',225]]},
 {id:'paneer',title:'Indian Paneer Sabji',unit:'400 gm',items:[
  ['Paneer Lucknowi Tawa','',210],['Paneer Banjara','',210],['Paneer Lasaniya','',215],['Paneer Tawa','',200],['Paneer Sultan','',200],['Paneer Angara','',200],['Paneer Toofani','',200],['Paneer Chatpata','',200],['Paneer Nawabi','',200],['Paneer Pasanda','',220],['Paneer Patiyala','Green',200],['Paneer Tikka Masala','',200],['Paneer Butter Masala','',200],['Paneer Kadai','Green',200],['Paneer Handi','',200],['Paneer Bhurji','',220],['Shahi Paneer','',200],['Paneer Balti','',200],['Paneer Mushroom','',230],['Paneer Mutter','',160],['Palak Paneer','',160],['Paneer Chana','',160]]},
 {id:'kaju',title:'Indian Sp. Kaju',unit:'400 gm',items:[
  ['Sp. Kaju Curry','',220],['Kaju Tawa','',230],['Kaju Masala','',220],['Khoya Kaju','Sweet',230],['Kaju Paneer','',230]]},
 {id:'soup',title:'Soup',unit:'450 ml',items:[
  ['Tomato Soup','',110],['Manchow Soup','',120],['Hot & Sour Soup','',120],['Lemon Coriander Soup','',130]]},
 {id:'starter',title:'Starter',unit:'400 gm',items:[
  ['Paneer Rosemee Dry','',245],['Paneer Shangai Dry','',245],['Paneer Butter Garlic Dry','',245],['Paneer Chilly','Dry / Gravy',230],['Paneer Schezwan Dry','',230],['Veg. Manchurian','Dry / Gravy',170],['Veg. Crispy Dry','',190],['Veg 65 Dry','',190],['Paneer Tikka Dry','8 pcs',280]]},
 {id:'chinese',title:'Chinese Rice & Noodles',unit:'350 gm',items:[
  ['Veg. Fried Rice','',170],['Schezwan Fried Rice','',190],['Combination Rice','',190],['Hong-Kong Fried Rice','',190],['Mushroom Fried Rice','',220],['Manchurian Fried Rice','',190],['Triple Schezwan Fried Rice','',235],['Veg. Hakka Noodles','',190],['Veg. Schezwan Noodles','',190],['Chinese Bhel','',190]]},
 {id:'rice',title:'Rice & Pulav',unit:'',items:[
  ['Half Rice','150 gm',65],['Full Rice','250 gm',80],['Half Jeera Rice','170 gm',70],['Full Jeera Rice','250 gm',90],['Veg. Pulav','380 gm',120],['Veg. Tawa Pulav','400 gm',140],['Kaju Pulav','350 gm',180],['Veg. Biryani','500 gm',150],['Hydrabadi Biryani (Green)','500 gm',150],['Chana Paneer Biryani','400 gm',175],['Kadhi Pulav','500 gm',190],['Paneer Pulav','380 gm',160],['Kadhi Khichdi','500 gm',110],['Masala Khichdi','350 gm',110],['Masala Rice','350 gm',110]]},
 {id:'lassi',title:'Lassi & Drinks',unit:'',items:[
  ['Butter Milk','200 ml',20],['Plain Lassi','200 ml',70],['Rose Lassi','250 ml',80],['Sp. Lassi','250 ml',95],['Pineapple Juice','250 ml',80],['Kaju Anjeer Milkshake','250 ml',120]]},
 {id:'roti',title:'Roti / Naan / Paratha',unit:'',items:[
  ['Tandoor Roti','50 gm',16],['Butter Tandoor Roti','50 gm',18],['Tandoor Paratha','100 gm',32],['Butter Tandoor Paratha','100 gm',36],['Tandoor Plain Nan','130 gm',32],['Tandoor Butter Nan','100 gm',36],['Stuff Naan','100 gm',85],['Cheese Nan / Cheese Kulcha','100 gm',85],['Garlic Nan','100 gm',75],['Kashmiri Nan','100 gm',85],['Tandoor Butter Kulcha','130 gm',48],['Aloo Parotha (with Curd)','130 gm',85],['Stuff Paratha','130 gm',80],['Messi Roti','80 gm',65],['Chapati Roti','40 gm',13],['Butter Chapati Roti','40 gm',15],['Chapati Paratha','80 gm',32],['Butter Chapati Paratha','80 gm',35]]},
 {id:'sides',title:'Salad / Papad / Raita',unit:'',items:[
  ['Green Salad','',70],['French Fry','150 gm',90],['Veg. Raita','250 gm',70],['Bundi Raita','250 gm',75],['Pineapple Raita','250 gm',75],['Curd (Dahi)','250 gm',40],['Roasted Papad','17 cm',16],['Fry Papad','17 cm',18],['Masala Papad','17 cm',40]]}
];

const PARCEL = [
 ['Sadi Sabji','Chana Masala, Mix Veg, Sev Tamata, Aloo Mutter, Aloo Palak, Aloo Gobi, Plain Palak, Bhindi Masala',150,300],
 ['Veg. Sabji','Veg. Kadai, Toofani, Makhanwala, Hyderabadi, Kolhapuri, Jaipuri, Handi',205,410],
 ['Paneer Sadi Sabji','Palak Paneer, Mutter Paneer, Chana Paneer',200,400],
 ['Paneer Sabji','Paneer Kadai, Handi, Toofani, Tikka Masala, Tawa, Chatpata, Nawabi, Shahi Paneer',250,500],
 ['Kaju Sabji','Kaju Curry, Kaju Masala, Kaju Paneer, Paneer Bhurji',275,550],
 ['Sp. Paneer','Sp. Paneer, Paneer Dilkhush, Diamond, Golden, Khushbu',265,530],
 ['Sp. Veg.','Veg. Hangama, Maharaja, Hariyali, Shalimar',230,460],
 ['Sp. Cheese','Cheese Butter Masala, Cheese Paneer Butter Masala, Cheese Angoori',280,560],
 ['Sp. Kaju','Kaju Angara, Kaju Tadka',275,550]
];

const list = document.getElementById('list');
const chips = document.getElementById('chips');
const q = document.getElementById('q');
let active = 'all';

function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}

function renderChips(){
  const all = [{id:'all',title:'All'}].concat(MENU);
  chips.innerHTML = all.map(c =>
    `<button class="chip" type="button" data-id="${c.id}" aria-pressed="${c.id===active}">${esc(c.title)}</button>`).join('');
}
function render(){
  const term = q.value.trim().toLowerCase();
  let html = '';
  MENU.forEach(g => {
    if(active!=='all' && g.id!==active) return;
    const rows = g.items.map((i,n)=>({i,id:g.id+'-'+n}))
      .filter(r => !term || (r.i[0]+' '+r.i[1]+' '+g.title).toLowerCase().includes(term));
    if(!rows.length) return;
    html += `<div class="group"><h3>${esc(g.title)}${g.unit?`<small>${g.unit}</small>`:''}</h3><ul class="items">` +
      rows.map(r => `<li><span>${esc(r.i[0])}${r.i[1]?`<small>${esc(r.i[1])}</small>`:''}</span><span class="r"><span class="price">₹${r.i[2]}</span>${ctl(r.id)}</span></li>`).join('') +
      `</ul></div>`;
  });
  list.innerHTML = html || '<div class="empty">No dishes match that search. Try a shorter word.</div>';
}
chips.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if(!b) return;
  active = b.dataset.id; renderChips(); render();
});
q.addEventListener('input', render);

function renderParcel(){
  document.getElementById('parcelBody').innerHTML = PARCEL.map((r,n) =>
    `<tr><td class="n">${esc(r[0])}</td><td>${esc(r[1])}</td>` +
    `<td class="p"><span class="r">₹${r[2]}${ctl('p'+n+'-500')}</span></td>` +
    `<td class="p"><span class="r">₹${r[3]}${ctl('p'+n+'-1000')}</span></td></tr>`).join('');
}

/* ---------- order cart ---------- */
const WA = '919714744666';
const CATALOG = {};
MENU.forEach(g => g.items.forEach((i,n) => {
  CATALOG[g.id+'-'+n] = {name:i[0], note:[g.unit,i[1]].filter(Boolean).join(' · '), price:i[2]};
}));
PARCEL.forEach((r,n) => {
  CATALOG['p'+n+'-500'] = {name:r[0]+' (parcel)', note:'500 g pack', price:r[2]};
  CATALOG['p'+n+'-1000'] = {name:r[0]+' (parcel)', note:'1 kg pack', price:r[3]};
});
let cart = {};
try{ const s = JSON.parse(localStorage.getItem('sarvottamCart')||'{}'); Object.keys(s).forEach(k => { if(CATALOG[k] && s[k]>0) cart[k]=s[k]; }); }catch(e){}
function save(){ try{ localStorage.setItem('sarvottamCart', JSON.stringify(cart)); }catch(e){} }

function ctl(id){
  const q = cart[id]||0;
  return q ? `<span class="step"><button type="button" data-dec="${id}" aria-label="Remove one">−</button><b>${q}</b><button type="button" data-inc="${id}" aria-label="Add one">+</button></span>`
           : `<button class="add" type="button" data-inc="${id}">Add</button>`;
}
const fmt = n => '₹' + n.toLocaleString('en-IN');
function totals(){
  let count=0,total=0;
  Object.keys(cart).forEach(k => { count += cart[k]; total += cart[k]*CATALOG[k].price; });
  return {count,total};
}
function waText(){
  const name = document.getElementById('cName').value.trim();
  const note = document.getElementById('cNote').value.trim();
  const t = totals();
  const lines = Object.keys(cart).map((k,n) => {
    const c = CATALOG[k];
    return `${n+1}. ${c.name}${c.note?' ['+c.note+']':''} x ${cart[k]} = ${fmt(cart[k]*c.price)}`;
  });
  return `Hello New Sarvottam, I would like to place a parcel order:\n\n${lines.join('\n')}\n\nTotal: ${fmt(t.total)}` +
    (name?`\nName: ${name}`:'') + (note?`\nNote: ${note}`:'');
}
function renderCart(){
  const t = totals();
  const bar = document.getElementById('cartbar');
  bar.hidden = t.count===0;
  document.body.classList.toggle('cart-pad', t.count>0);
  document.getElementById('cbCount').textContent = t.count;
  document.getElementById('cbTotal').textContent = fmt(t.total);
  document.getElementById('drTotal').textContent = fmt(t.total);
  const keys = Object.keys(cart);
  document.getElementById('drLines').innerHTML = keys.length ? keys.map(k => {
    const c = CATALOG[k];
    return `<div class="line"><div class="nm">${esc(c.name)}<small>${esc(c.note)} · ${fmt(c.price)} each</small></div><div class="lt">${fmt(c.price*cart[k])}</div>` +
      `<span class="step" style="justify-self:start"><button type="button" data-dec="${k}" aria-label="Remove one">−</button><b>${cart[k]}</b><button type="button" data-inc="${k}" aria-label="Add one">+</button></span></div>`;
  }).join('') : '<div class="dr-empty">Your order is empty. Add dishes from the menu.</div>';
  const wa = document.getElementById('sendWa');
  wa.setAttribute('aria-disabled', keys.length?'false':'true');
  wa.href = keys.length ? `https://wa.me/${WA}?text=${encodeURIComponent(waText())}` : '#';
  if(!keys.length) closeCart();
}
function refresh(){ render(); renderParcel(); renderCart(); save(); }

function openCart(){
  document.getElementById('overlay').hidden = false;
  document.getElementById('drawer').hidden = false;
  document.querySelector('[data-close-cart]').focus();
}
function closeCart(){
  document.getElementById('overlay').hidden = true;
  document.getElementById('drawer').hidden = true;
}
document.addEventListener('click', e => {
  const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if(inc){ const k=inc.dataset.inc; cart[k]=(cart[k]||0)+1; refresh(); return; }
  if(dec){ const k=dec.dataset.dec; cart[k]=(cart[k]||0)-1; if(cart[k]<=0) delete cart[k]; refresh(); return; }
  if(e.target.closest('[data-open-cart]')){ openCart(); return; }
  if(e.target.closest('[data-close-cart]') || e.target.id==='overlay'){ closeCart(); }
});
document.addEventListener('keydown', e => { if(e.key==='Escape') closeCart(); });
document.getElementById('clearCart').addEventListener('click', () => { cart = {}; refresh(); });
['cName','cNote'].forEach(id => document.getElementById(id).addEventListener('input', renderCart));

renderChips(); refresh();
