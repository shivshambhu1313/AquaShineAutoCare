/* assets/scripts.js - AquaShine interactive JS */
const PRODUCTS = [
  {id:1,title:'AquaShine Car Shampoo 1L',price:24.99,cat:'shampoo',rating:4.6,img:'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80',sku:'AS-SH-001',desc:'High-foaming car shampoo that removes dirt while protecting waxed surfaces.'},
  {id:2,title:'Premium Car Wax 300ml',price:29.50,cat:'wax',rating:4.8,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPcZT-_Qa15R51aY6Dx0HJkvk1bGCn3Nk91A&s?auto=format&fit=crop&w=900&q=80',sku:'AS-WX-002',desc:'Long-lasting synthetic wax for deep gloss and protection.'},
  {id:3,title:'Microfiber Towel (3-pack)',price:12.00,cat:'accessory',rating:4.4,img:'https://kamranenterprises.com.pk/cdn/shop/files/IMG_6205_1050x700.jpg?v=1758023939?auto=format&fit=crop&w=900&q=80',sku:'AS-TW-003',desc:'Soft, lint-free towels for drying and interior use.'},
  {id:4,title:'Interior Cleaner Spray 500ml',price:14.75,cat:'detailer',rating:4.2,img:'https://static-01.daraz.pk/p/de6e9cf011ee467927f6dde266a66df2.jpg?auto=format&fit=crop&w=900&q=80',sku:'AS-IC-004',desc:'Effective interior cleaner for dashboards, plastics and upholstery.'},
  {id:5,title:'Wheel & Tire Cleaner 1L',price:19.99,cat:'detailer',rating:4.5,img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',sku:'AS-WT-005',desc:'Removes brake dust and road grime safely from wheels and tires.'},
  {id:6,title:'Quick Detailer Spray 500ml',price:10.25,cat:'wax',rating:4.0,img:'https://glossfuel.com/cdn/shop/files/quick-detailer-spray-500ml-bottle-1.jpg?v=1691684706&width=2500?auto=format&fit=crop&w=900&q=80',sku:'AS-QD-006',desc:'Instant gloss spray for waterless touch-ups and show-ready finish.'},
  {id:7,title:'Ceramic Coating Kit (Starter)',price:89.99,cat:'detailer',rating:4.7,img:'https://autojin.pk/cdn/shop/files/1_f9e95271-1cda-401b-bfc7-e19457988be1.jpg?v=1721802217?auto=format&fit=crop&w=900&q=80',sku:'AS-CC-007',desc:'Beginner-friendly ceramic coating kit for durable hydrophobic protection.'}
];

// Helpers
function qs(sel,root=document){return root.querySelector(sel)}
function qsa(sel,root=document){return [...root.querySelectorAll(sel)]}

// Cart storage
function loadCart(){try{return JSON.parse(localStorage.getItem('cart')||'[]')}catch(e){return []}}
function saveCart(cart){localStorage.setItem('cart',JSON.stringify(cart)); updateCartBadges();}
function updateCartBadges(){const count = loadCart().reduce((s,i)=>s+i.qty,0); qsa('#cartCount,#cartCountShop,#cartCountProd,#cartCountCart,#cartCountContact,#cartCountServices').forEach(el=>{if(el) el.textContent=count})}

// Toast
function showToast(msg,timeout=2200){const container = document.getElementById('toast') || (()=>{const d=document.createElement('div');d.id='toast';document.body.appendChild(d);return d})(); const n=document.createElement('div');n.className='msg';n.textContent=msg;container.appendChild(n);setTimeout(()=>{n.style.opacity=0;setTimeout(()=>n.remove(),300)},timeout)}

// Initialize Home
function initHome(){
  updateCartBadges();
  document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());
  // featured
  const fg = qs('#featuredGrid'); if(fg){ PRODUCTS.slice(0,4).forEach(p=>{const card=document.createElement('div');card.className='product-card';card.innerHTML=`<a href='product.html?id=${p.id}'><img src='${p.img}' alt='${p.title}'></a><div class='product-title'>${p.title}</div><div class='price'>$${p.price.toFixed(2)}</div><button class='btn outline' onclick='addToCart(${p.id},1)'>Add to cart</button>`; fg.appendChild(card)})}
  // newsletter
  const nf = qs('#newsletterForm'); if(nf){ nf.addEventListener('submit', e=>{e.preventDefault(); showToast('Thanks — check your inbox for the coupon.'); nf.reset(); })}
  // theme toggle
  const tb = qs('#themeToggle'); if(tb) tb.addEventListener('click', ()=>{ toggleTheme(tb) })
  // scroll top
  const st = qs('#scrollTop'); if(st){ window.addEventListener('scroll', ()=>{ st.style.display = window.scrollY>300 ? 'inline-block':'none' }); st.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'})) }
}

// Shop page
function initShop(){
  updateCartBadges();
  document.getElementById('year2') && (document.getElementById('year2').textContent = new Date().getFullYear());
  const grid = qs('#productsGrid'); const count = qs('#resultsCount');
  const filters = {cat:'all',maxPrice:200,minRating:0,sort:'default',q:''};
  function render(){ let res = PRODUCTS.filter(p=> (filters.cat==='all' || p.cat===filters.cat) && p.price<=filters.maxPrice && p.rating>=filters.minRating && p.title.toLowerCase().includes(filters.q)); if(filters.sort==='price-asc') res=res.sort((a,b)=>a.price-b.price); if(filters.sort==='price-desc') res=res.sort((a,b)=>b.price-a.price); if(filters.sort==='rating-desc') res=res.sort((a,b)=>b.rating-b.rating); grid.innerHTML=''; res.forEach(p=>{ const card=document.createElement('div'); card.className='product-card'; card.innerHTML=`<div style='position:relative'><a href='product.html?id=${p.id}'><img src='${p.img}' alt='${p.title}'></a><button class='quick-btn' onclick='quickView(${p.id})'>Quick</button></div><div class='product-title'>${p.title}</div><div class='price'>$${p.price.toFixed(2)}</div><div><button class='btn primary' onclick='addToCart(${p.id},1)'>Add</button></div>`; grid.appendChild(card) }); count.textContent = `${res.length} product${res.length!==1?'s':''}` }
  qs('#filterCategory') && qs('#filterCategory').addEventListener('change', e=>{filters.cat=e.target.value; render()})
  qs('#filterPrice') && qs('#filterPrice').addEventListener('input', e=>{filters.maxPrice=+e.target.value; qs('#priceVal').textContent=e.target.value; render()})
  qs('#filterRating') && qs('#filterRating').addEventListener('change', e=>{filters.minRating=+e.target.value; render()})
  qs('#sortSelect') && qs('#sortSelect').addEventListener('change', e=>{filters.sort=e.target.value; render()})
  render();
}

// Product page
function initProduct(){
  updateCartBadges();
  document.getElementById('year3') && (document.getElementById('year3').textContent = new Date().getFullYear());
  const params = new URLSearchParams(location.search); const id = +params.get('id') || 1; const prod = PRODUCTS.find(p=>p.id===id) || PRODUCTS[0];
  qs('#prodTitle').textContent = prod.title; qs('#prodPrice').textContent = prod.price.toFixed(2); qs('#prodDesc').textContent = prod.desc; qs('#prodRating').textContent = `Rating: ${prod.rating}`; qs('#prodCat').textContent = prod.cat; qs('#prodSKU').textContent = prod.sku;
  qs('#mainImage').src = prod.img; const thumbs = qs('#thumbs'); if(thumbs){ [prod.img, prod.img+'?1', prod.img+'?2'].forEach(s=>{ const im=document.createElement('img'); im.src=s; im.alt='thumb'; im.addEventListener('click', ()=>qs('#mainImage').src=s); thumbs.appendChild(im) }) }
  qs('#addToCartBtn').addEventListener('click', ()=>{ const qty = Math.max(1, +qs('#prodQty').value||1); addToCart(prod.id, qty); })
}

// Cart page
function initCart(){
  updateCartBadges();
  document.getElementById('year4') && (document.getElementById('year4').textContent = new Date().getFullYear());
  const area = qs('#cartArea');
  function render(){ const cart = loadCart(); if(cart.length===0){ area.innerHTML = '<p>Your cart is empty. <a href="shop.html">Start shopping</a></p>'; return } area.innerHTML=''; let total=0; cart.forEach(item=>{ const p = PRODUCTS.find(x=>x.id===item.id); const row = document.createElement('div'); row.className='cart-item'; row.innerHTML = `<img src='${p.img}' alt='${p.title}'><div style='flex:1'><div><strong>${p.title}</strong></div><div>$${p.price.toFixed(2)}</div><div>Qty: <input type='number' min='1' value='${item.qty}' data-id='${item.id}' class='cart-qty'></div></div><div><button class='btn outline remove' data-id='${item.id}'>Remove</button></div>`; area.appendChild(row); total += p.price*item.qty }); const tot = document.createElement('div'); tot.className='cart-summary'; tot.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`; area.appendChild(tot); qsa('.cart-qty').forEach(input=>{input.addEventListener('change', e=>{ const id = +e.target.dataset.id; const val = Math.max(1, +e.target.value); const cart = loadCart(); const it = cart.find(x=>x.id===id); if(it){ it.qty = val; saveCart(cart); render() } })}); qsa('.remove').forEach(btn=>{btn.addEventListener('click', e=>{ const id = +e.target.dataset.id; let cart = loadCart(); cart = cart.filter(x=>x.id!==id); saveCart(cart); render(); showToast('Removed from cart') })}) }
  render();
  qs('#clearCartBtn') && qs('#clearCartBtn').addEventListener('click', ()=>{ localStorage.removeItem('cart'); render(); updateCartBadges(); showToast('Cart cleared') })
  qs('#checkoutBtn') && qs('#checkoutBtn').addEventListener('click', ()=>{ showToast('Checkout simulated — integrate payment gateway'); localStorage.removeItem('cart'); render(); updateCartBadges(); })
}

// Contact page
function initContact(){
  updateCartBadges();
  document.getElementById('year5') && (document.getElementById('year5').textContent = new Date().getFullYear());
  // Pre-fill service if query param exists
  const params = new URLSearchParams(location.search); const service = params.get('service') || params.get('book') || '';
  if(service && qs('#contactService')) qs('#contactService').value = decodeURIComponent(service);
  const form = qs('#contactForm'); if(form) form.addEventListener('submit', e=>{ e.preventDefault(); showToast('Message sent — we will contact you soon'); form.reset() })
}

// Services page init
function initServices(){ updateCartBadges(); document.getElementById('yearServices') && (document.getElementById('yearServices').textContent = new Date().getFullYear()) }

// Actions
function addToCart(id, qty=1){ let cart = loadCart(); const existing = cart.find(i=>i.id===id); if(existing){ existing.qty += qty } else { cart.push({id, qty}) } saveCart(cart); showToast('Added to cart'); }
function quickView(id){ const p = PRODUCTS.find(x=>x.id===id); showToast(p.title + ' — Quick view') }
function toggleTheme(btn){ const app = document.body; const current = app.getAttribute('data-theme') || 'light'; const next = current === 'light' ? 'dark' : 'light'; app.setAttribute('data-theme', next); btn.textContent = next === 'light' ? 'Dark' : 'Light' }

// Init global
document.addEventListener('DOMContentLoaded', ()=>{ updateCartBadges(); if(qs('#loader')) setTimeout(()=>qs('#loader').style.display='none',400) })
