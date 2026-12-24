const products = [
  {id:1,name:"AI Product Photo Prompts",category:"AI Resources",description:"Create polished product visuals with a practical prompt collection.",price:5,visual:"visual-lilac",symbol:"✧",tag:"BESTSELLER",featured:true},
  {id:2,name:"Social Media Template Kit",category:"Templates",description:"A versatile set of layouts for a consistent social presence.",price:9,visual:"visual-peach",symbol:"▦",tag:"CREATOR FAVOURITE",featured:true},
  {id:3,name:"AI Video Ad Prompts",category:"AI Resources",description:"Creative concepts and prompts for scroll-stopping video ads.",price:7,visual:"visual-blue",symbol:"▷",tag:"NEW",featured:true},
  {id:4,name:"Reels Content Planner",category:"Business Tools",description:"Plan ideas, hooks and posting schedules in one simple system.",price:4,visual:"visual-green",symbol:"✎",tag:"EASY TO USE",featured:false},
  {id:5,name:"Premiere Pro Editing Assets",category:"Video Assets",description:"A starter collection of useful editing resources and assets.",price:12,visual:"visual-dark",symbol:"▶",tag:"FOR EDITORS",featured:false},
  {id:6,name:"Small Business Brand Kit",category:"Templates",description:"Helpful brand-building layouts for your next project.",price:8,visual:"visual-yellow",symbol:"◇",tag:"POPULAR",featured:false}
];
let activeFilter = "All";
let currency = "USD";
let cart = [];
const $ = id => document.getElementById(id);
const money = value => currency === "USD" ? `$${value.toFixed(2)}` : `Rs. ${Math.round(value*280).toLocaleString("en-PK")}`;
function renderProducts(){
  const q = $("searchInput").value.trim().toLowerCase();
  let list = products.filter(p => (activeFilter==="All" || p.category===activeFilter) && (p.name.toLowerCase().includes(q)||p.description.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
  const sort = $("sortSelect").value;
  if(sort==="low") list.sort((a,b)=>a.price-b.price);
  if(sort==="high") list.sort((a,b)=>b.price-a.price);
  if(sort==="featured") list.sort((a,b)=>Number(b.featured)-Number(a.featured));
  $("productGrid").innerHTML = list.map(p=>`<article class="product-card">
    <div class="product-visual ${p.visual}"><span class="visual-label">${p.tag}</span><div class="visual-art">${p.symbol}</div></div>
    <div class="product-info"><div class="product-meta"><span class="product-category">${p.category.toUpperCase()}</span><span class="product-rating">✦ Curated</span></div>
      <h3>${p.name}</h3><p>${p.description}</p>
      <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">+ Add to bag</button></div>
    </div></article>`).join("");
  $("emptyState").hidden = list.length>0;
}
function updateCart(){
  $("cartCount").textContent = cart.reduce((n,item)=>n+item.qty,0);
  $("cartItems").innerHTML = cart.length ? cart.map(item=>`<div class="cart-line"><div><b>${item.name}</b><small>${item.qty} × ${money(item.price)}</small></div><div><b>${money(item.price*item.qty)}</b><br><button data-remove="${item.id}">Remove</button></div></div>`).join("") : '<div class="empty-state">Your bag is empty.<br>Explore the store to find something useful.</div>';
  $("cartSubtotal").textContent = money(cart.reduce((n,item)=>n+item.price*item.qty,0));
}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function openCart(){ $("cartDrawer").classList.add("open");$("cartOverlay").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){ $("cartDrawer").classList.remove("open");$("cartOverlay").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");
  if(add){const p=products.find(x=>x.id===Number(add.dataset.add));const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});updateCart();showToast("Added to your bag");}
  const remove=e.target.closest("[data-remove]");
  if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));updateCart();}
  const cat=e.target.closest("[data-category]");
  if(cat){activeFilter=cat.dataset.category;setSelectedFilter(activeFilter);$("shop").scrollIntoView({behavior:"smooth"});renderProducts();}
  const filter=e.target.closest("[data-filter]");
  if(filter){activeFilter=filter.dataset.filter;setSelectedFilter(activeFilter);renderProducts();}
});
function setSelectedFilter(value){document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===value));}
$("searchInput").addEventListener("input",renderProducts);
$("sortSelect").addEventListener("change",renderProducts);
$("currencyToggle").addEventListener("click",()=>{currency=currency==="USD"?"PKR":"USD";$("currencyToggle").innerHTML=currency+" <span>⌄</span>";renderProducts();updateCart();});
$("openCart").addEventListener("click",openCart);
$("closeCart").addEventListener("click",closeCart);
$("cartOverlay").addEventListener("click",closeCart);
$("checkoutBtn").addEventListener("click",()=>showToast("Demo store: connect your checkout provider before accepting orders."));
$("showAllBtn").addEventListener("click",()=>{activeFilter="All";$("searchInput").value="";setSelectedFilter("All");renderProducts();});
$("menuToggle").addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.toggle("mobile-open");showToast("Use the page sections below to navigate.");});
document.querySelectorAll("[data-placeholder]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showToast(a.dataset.placeholder+" page needs to be added.");}));
$("year").textContent=new Date().getFullYear();
renderProducts();updateCart();
