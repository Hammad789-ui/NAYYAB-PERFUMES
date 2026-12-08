
// NAYAAB PERFUMES - simple frontend demo store
// All data is stored in this browser only. This is NOT secure real authentication.

const PRODUCTS = [{"id": "m1", "name": "Royal Oud", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 3500, "badge": "Best Seller"}, {"id": "m2", "name": "Black Intense", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 3850, "badge": ""}, {"id": "m3", "name": "Midnight King", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 4200, "badge": ""}, {"id": "m4", "name": "Golden Musk", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 4550, "badge": ""}, {"id": "m5", "name": "Desert Storm", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 4900, "badge": ""}, {"id": "m6", "name": "Ocean Breeze", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 5250, "badge": "Best Seller"}, {"id": "m7", "name": "Imperial Gold", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 3500, "badge": ""}, {"id": "m8", "name": "Silver Shadow", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 3850, "badge": ""}, {"id": "m9", "name": "Urban Legend", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 4200, "badge": ""}, {"id": "m10", "name": "Night Rider", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 4550, "badge": ""}, {"id": "m11", "name": "Aqua Fresh", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 4900, "badge": ""}, {"id": "m12", "name": "Dark Desire", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 5250, "badge": ""}, {"id": "m13", "name": "Arabian Nights", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 3500, "badge": "Best Seller"}, {"id": "m14", "name": "Blue Sapphire", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 3850, "badge": ""}, {"id": "m15", "name": "Velvet Woods", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 4200, "badge": ""}, {"id": "m16", "name": "King Legacy", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 4550, "badge": ""}, {"id": "m17", "name": "Platinum Edge", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 4900, "badge": "New Arrival"}, {"id": "m18", "name": "Amber Noir", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 5250, "badge": ""}, {"id": "m19", "name": "Royal Sultan", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 3500, "badge": ""}, {"id": "m20", "name": "Infinite Homme", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 3850, "badge": ""}, {"id": "m21", "name": "Mystic Leather", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 4200, "badge": ""}, {"id": "m22", "name": "Elite Gentleman", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Oud, Amber & Woods", "size": "100ml", "price": 4550, "badge": ""}, {"id": "m23", "name": "Oud Majesty", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Citrus, Musk & Cedar", "size": "100ml", "price": 4900, "badge": "New Arrival"}, {"id": "m24", "name": "Signature Man", "category": "men", "description": "A confident, long-lasting fragrance crafted for a memorable presence.", "notes": "Spice, Leather & Vetiver", "size": "100ml", "price": 5250, "badge": ""}, {"id": "w1", "name": "Rose Elegance", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 3700, "badge": "Best Seller"}, {"id": "w2", "name": "Velvet Bloom", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4000, "badge": ""}, {"id": "w3", "name": "Golden Rose", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 4300, "badge": ""}, {"id": "w4", "name": "Pink Paradise", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 4600, "badge": ""}, {"id": "w5", "name": "Diamond Touch", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4900, "badge": "Best Seller"}, {"id": "w6", "name": "Floral Dreams", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 5200, "badge": ""}, {"id": "w7", "name": "Royal Princess", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 3700, "badge": ""}, {"id": "w8", "name": "Crystal Beauty", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4000, "badge": ""}, {"id": "w9", "name": "Sweet Romance", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 4300, "badge": ""}, {"id": "w10", "name": "Blossom Queen", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 4600, "badge": ""}, {"id": "w11", "name": "Golden Aura", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4900, "badge": "Best Seller"}, {"id": "w12", "name": "Midnight Rose", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 5200, "badge": ""}, {"id": "w13", "name": "Elegant Lady", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 3700, "badge": ""}, {"id": "w14", "name": "Pearl Essence", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4000, "badge": ""}, {"id": "w15", "name": "Jasmine Whisper", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 4300, "badge": ""}, {"id": "w16", "name": "Velvet Kiss", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 4600, "badge": "New Arrival"}, {"id": "w17", "name": "Luxury Diva", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4900, "badge": ""}, {"id": "w18", "name": "Sweet Desire", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 5200, "badge": ""}, {"id": "w19", "name": "Arabian Princess", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 3700, "badge": ""}, {"id": "w20", "name": "Rose Majesty", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4000, "badge": ""}, {"id": "w21", "name": "Crystal Bloom", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 4300, "badge": ""}, {"id": "w22", "name": "Mystic Orchid", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Rose, Jasmine & Musk", "size": "100ml", "price": 4600, "badge": "New Arrival"}, {"id": "w23", "name": "Angel Touch", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Vanilla, Peony & Amber", "size": "100ml", "price": 4900, "badge": ""}, {"id": "w24", "name": "Signature Woman", "category": "women", "description": "An elegant signature scent with a beautiful, lasting trail.", "notes": "Floral, Citrus & Sandalwood", "size": "100ml", "price": 5200, "badge": ""}];
const IMAGE_URLS = [
 "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80",
 "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80",
 "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
 "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=80",
 "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=700&q=80"
];

function getAccounts(){ return JSON.parse(localStorage.getItem("nayaabAccounts") || "{}"); }
function getCurrentUser(){ return localStorage.getItem("nayaabCurrentUser"); }
function getCartKey(){ return "nayaabCart_" + getCurrentUser(); }
function getOrdersKey(){ return "nayaabOrders_" + getCurrentUser(); }
function getCart(){ return JSON.parse(localStorage.getItem(getCartKey()) || "[]"); }
function saveCart(cart){ localStorage.setItem(getCartKey(), JSON.stringify(cart)); }
function money(amount){ return "PKR " + Number(amount).toLocaleString("en-PK"); }
function productImage(product){ return IMAGE_URLS[PRODUCTS.findIndex(p=>p.id===product.id)%IMAGE_URLS.length]; }

function updateHeader(){
  const user = getCurrentUser();
  const slot = document.getElementById("userSlot");
  if(slot){
    if(user){
      const account = getAccounts()[user];
      slot.innerHTML = `<span class="nav-user">Hi, ${account ? account.name.split(" ")[0] : "Customer"}</span> <a href="#" onclick="logoutUser();return false">Logout</a>`;
    } else slot.innerHTML = `<a href="login.html">Login / Register</a>`;
  }
}
function logoutUser(){
  localStorage.removeItem("nayaabCurrentUser");
  alert("You have been logged out.");
  window.location.href="index.html";
}
function requireLogin(){
  if(!getCurrentUser()){
    alert("Please login or register before shopping.");
    window.location.href="login.html";
    return false;
  }
  return true;
}
function addToCart(id){
  if(!requireLogin()) return;
  const cart=getCart(), found=cart.find(item=>item.id===id);
  if(found) found.qty++;
  else cart.push({id:id,qty:1});
  saveCart(cart);
  alert("Product added to your cart!");
  updateCartCount();
}
function updateCartCount(){
  const el=document.getElementById("cartCount");
  if(el){ const count=getCart().reduce((sum,item)=>sum+item.qty,0); el.textContent=count; }
}
function productCard(p){
  const image=productImage(p);
  return `<article class="product-card">
    <div class="product-image"><img src="${image}" alt="${p.name} perfume" loading="lazy" onerror="this.src='https://placehold.co/600x700/171717/c9a44c?text=NAYAAB+PERFUME'">
    ${p.badge?`<span class="badge">${p.badge}</span>`:""}</div>
    <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
    <p class="notes">Notes: ${p.notes} · ${p.size}</p>
    <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="btn" onclick="addToCart('${p.id}')">Add to Cart</button></div></div></article>`;
}
function renderProducts(){
  const grid=document.getElementById("productGrid");
  if(!grid)return;
  const page=grid.dataset.page || "all";
  let list=PRODUCTS;
  if(page==="men") list=PRODUCTS.filter(p=>p.category==="men");
  if(page==="women") list=PRODUCTS.filter(p=>p.category==="women");
  if(page==="shop") list=PRODUCTS;
  if(page==="featured") list=PRODUCTS.filter(p=>p.badge).slice(0,8);
  const search=document.getElementById("searchProducts");
  const category=document.getElementById("categoryFilter");
  const price=document.getElementById("priceFilter");
  function draw(){
    let filtered=list;
    if(search && search.value.trim()) filtered=filtered.filter(p=>(p.name+" "+p.notes).toLowerCase().includes(search.value.toLowerCase()));
    if(category && category.value!=="all") filtered=filtered.filter(p=>p.category===category.value);
    if(price && price.value!=="all") filtered=filtered.filter(p=>p.price<=Number(price.value));
    if(page==="shop" && (!category || category.value==="all") && (!search || !search.value.trim()) && (!price || price.value==="all")) filtered=filtered.slice(0,15);
    grid.innerHTML=filtered.length?filtered.map(productCard).join(""):`<div class="empty"><h3>No perfumes found</h3><p>Try another search or filter.</p></div>`;
  }
  if(search) search.addEventListener("input",draw);
  if(category) category.addEventListener("change",draw);
  if(price) price.addEventListener("change",draw);
  draw();
}
function renderCart(){
  const area=document.getElementById("cartItems");
  if(!area)return;
  if(!requireLogin()){ area.innerHTML=""; return; }
  const cart=getCart();
  if(!cart.length){area.innerHTML='<div class="empty"><h3>Your cart is empty</h3><p>Discover your signature fragrance.</p><a class="btn" href="shop.html">Explore Shop</a></div>'; }
  else{
    area.innerHTML=cart.map(item=>{
      const p=PRODUCTS.find(x=>x.id===item.id); if(!p)return "";
      return `<div class="cart-item"><img src="${productImage(p)}" alt="${p.name}">
      <div><h3>${p.name}</h3><p>${money(p.price)} · ${p.size}</p><div class="qty">
      <button onclick="changeQty('${p.id}',-1)">−</button><span>${item.qty}</span><button onclick="changeQty('${p.id}',1)">+</button>
      <button onclick="removeFromCart('${p.id}')" title="Remove">×</button></div></div>
      <strong class="price">${money(p.price*item.qty)}</strong></div>`;
    }).join("");
  }
  updateSummary();
  renderOrders();
}
function changeQty(id,amount){
  let cart=getCart(), item=cart.find(x=>x.id===id); if(!item)return;
  item.qty+=amount; if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  saveCart(cart);renderCart();updateCartCount();
}
function removeFromCart(id){saveCart(getCart().filter(x=>x.id!==id));renderCart();updateCartCount();}
function calculateTotals(){
  const subtotal=getCart().reduce((sum,item)=>{const p=PRODUCTS.find(x=>x.id===item.id);return sum+(p?p.price*item.qty:0)},0);
  const delivery=subtotal===0?0:(subtotal>=8000?0:250);
  return {subtotal,delivery,total:subtotal+delivery};
}
function updateSummary(){
  const box=document.getElementById("cartSummary");if(!box)return;
  const t=calculateTotals();
  box.innerHTML=`<h3>Order Summary</h3><div class="summary-line"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
  <div class="summary-line"><span>Delivery</span><span>${t.delivery===0&&t.subtotal>0?"FREE":money(t.delivery)}</span></div>
  <div class="summary-line total"><span>Grand Total</span><span>${money(t.total)}</span></div>
  <p class="notice">Free delivery on orders of PKR 8,000 or more.</p>`;
}
function renderOrders(){
  const box=document.getElementById("ordersList");if(!box)return;
  const orders=JSON.parse(localStorage.getItem(getOrdersKey())||"[]");
  box.innerHTML=orders.length?orders.slice().reverse().map(o=>`<div class="order-card"><h3>Order ${o.id}</h3>
  <p>Date: ${o.date}</p><p>Total: <strong class="gold">${money(o.total)}</strong></p>
  <p>Status: <span class="order-status">${o.status}</span></p><p>Payment: ${o.payment}</p></div>`).join(""):'<p class="notice">You have not placed any orders yet.</p>';
}
function showCheckout(){
  if(!requireLogin())return;
  if(!getCart().length){alert("Your cart is empty.");return;}
  document.getElementById("checkoutPanel").classList.remove("hidden");
  document.getElementById("checkoutPanel").scrollIntoView({behavior:"smooth"});
}
function placeOrder(event){
  event.preventDefault();
  if(!requireLogin())return;
  const cart=getCart();if(!cart.length){alert("Your cart is empty.");return;}
  const name=document.getElementById("checkoutName").value.trim();
  const phone=document.getElementById("checkoutPhone").value.trim();
  const address=document.getElementById("checkoutAddress").value.trim();
  const city=document.getElementById("checkoutCity").value.trim();
  const payment=document.getElementById("paymentMethod").value;
  if(!name||!phone||!address||!city){showMessage("checkoutMessage","Please complete all delivery fields.","error");return;}
  const t=calculateTotals(), order={id:"NYP"+Date.now().toString().slice(-8),date:new Date().toLocaleString(),name,phone,address,city,payment,total:t.total,status:"Pending",items:cart};
  const orders=JSON.parse(localStorage.getItem(getOrdersKey())||"[]");orders.push(order);
  localStorage.setItem(getOrdersKey(),JSON.stringify(orders));saveCart([]);
  showMessage("checkoutMessage","Order placed successfully! Your demo order ID is "+order.id,"success");
  document.getElementById("checkoutForm").reset();document.getElementById("checkoutPanel").classList.add("hidden");
  renderCart();updateCartCount();
}
function showMessage(id,message,type){
  const el=document.getElementById(id);if(!el)return;
  el.textContent=message;el.className="form-message "+type;
}
function setupAuth(){
  const register=document.getElementById("registerForm");
  const login=document.getElementById("loginForm");
  if(register)register.addEventListener("submit",e=>{
    e.preventDefault();
    const name=document.getElementById("regName").value.trim(),email=document.getElementById("regEmail").value.trim().toLowerCase();
    const phone=document.getElementById("regPhone").value.trim(),pass=document.getElementById("regPassword").value,confirm=document.getElementById("regConfirm").value;
    if(!name||!email||!phone||!pass||!confirm){showMessage("authMessage","Please fill in every field.","error");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showMessage("authMessage","Please enter a valid email address.","error");return;}
    if(pass.length<6){showMessage("authMessage","Password must contain at least 6 characters.","error");return;}
    if(pass!==confirm){showMessage("authMessage","Passwords do not match.","error");return;}
    const accounts=getAccounts();if(accounts[email]){showMessage("authMessage","An account with this email already exists. Please login.","error");return;}
    accounts[email]={name,email,phone,password:pass};localStorage.setItem("nayaabAccounts",JSON.stringify(accounts));
    localStorage.setItem("nayaabCurrentUser",email);showMessage("authMessage","Registration successful! You are now logged in.","success");
    setTimeout(()=>window.location.href="shop.html",900);
  });
  if(login)login.addEventListener("submit",e=>{
    e.preventDefault();const email=document.getElementById("loginEmail").value.trim().toLowerCase(),pass=document.getElementById("loginPassword").value;
    const account=getAccounts()[email];
    if(!account||account.password!==pass){showMessage("authMessage","Incorrect email or password. Please try again.","error");return;}
    localStorage.setItem("nayaabCurrentUser",email);showMessage("authMessage","Login successful. Welcome back, "+account.name+"!","success");
    setTimeout(()=>window.location.href="shop.html",700);
  });
}
function setupContact(){
  const form=document.getElementById("contactForm");if(!form)return;
  form.addEventListener("submit",e=>{e.preventDefault();
    const name=document.getElementById("contactName").value.trim(),email=document.getElementById("contactEmail").value.trim(),subject=document.getElementById("contactSubject").value.trim(),message=document.getElementById("contactText").value.trim();
    if(!name||!email||!subject||!message||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showMessage("contactMessage","Please complete all fields with a valid email.","error");return;}
    showMessage("contactMessage","Thank you! Your demo message has been recorded on this page. Please email us directly for a real response.","success");form.reset();
  });
}
function setupMenu(){
  const toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
  if(toggle&&nav)toggle.addEventListener("click",()=>nav.classList.toggle("open"));
}
document.addEventListener("DOMContentLoaded",()=>{
  updateHeader();updateCartCount();setupMenu();setupAuth();setupContact();renderProducts();
  if(document.getElementById("cartItems"))renderCart();
  const checkout=document.getElementById("checkoutForm");if(checkout)checkout.addEventListener("submit",placeOrder);
  const account=getCurrentUser()&&getAccounts()[getCurrentUser()];
  const checkoutName=document.getElementById("checkoutName");if(account&&checkoutName)checkoutName.value=account.name;
});
