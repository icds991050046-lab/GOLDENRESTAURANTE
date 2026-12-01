/*
  CONFIGURAÇÃO DO RESTAURANTE
  1. Troque whatsapp pelo número oficial com código do país e DDD, somente números.
     Exemplo: 5581999999999
  2. Atualize endereço e horários.
  3. Edite os produtos e preços na lista abaixo.
*/
const CONFIG = {
  whatsapp: "5581999999999",
  phoneDisplay: "(81) 99999-9999",
  address: "Adicione aqui o endereço do restaurante",
  hours: "Consulte nossos horários"
};

const products = [
  {id:1,name:"Calabresa",category:"pizzas",description:"Muçarela, calabresa fatiada, cebola e orégano.",price:39.90,image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=80",tag:"CLÁSSICA"},
  {id:2,name:"Margherita",category:"pizzas",description:"Muçarela, tomate fresco, manjericão e molho especial.",price:42.90,image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80",tag:"ESPECIAL"},
  {id:3,name:"Frango com Catupiry",category:"pizzas",description:"Frango temperado, Catupiry, muçarela e orégano.",price:46.90,image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",tag:"QUERIDINHA"},
  {id:4,name:"Quatro Queijos",category:"pizzas",description:"Uma combinação cremosa de queijos selecionados.",price:49.90,image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",tag:"GOURMET"},
  {id:5,name:"Sopa de Legumes",category:"sopas",description:"Legumes selecionados em um caldo leve e saboroso.",price:19.90,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",tag:"LEVINHA"},
  {id:6,name:"Caldo de Feijão",category:"sopas",description:"Feijão bem temperado, com aquele sabor caseiro.",price:21.90,image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",tag:"CASEIRO"},
  {id:7,name:"Canja de Galinha",category:"sopas",description:"Frango desfiado, arroz e temperos frescos.",price:22.90,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",tag:"CONFORTO"},
  {id:8,name:"Creme de Abóbora",category:"sopas",description:"Creme aveludado de abóbora com toque especial.",price:20.90,image:"https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=900&q=80",tag:"ESPECIAL"}
];

const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
let cart = [];
let activeCategory = "todos";

const menuGrid = document.getElementById("menuGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const toast = document.getElementById("toast");

function renderProducts(){
  const visible = products.filter(p => activeCategory === "todos" || p.category === activeCategory);
  menuGrid.innerHTML = visible.map(p => `
    <article class="menu-card">
      <div class="menu-photo" style="background-image:url('${p.image}')"><span class="menu-tag">${p.tag}</span></div>
      <div class="menu-info">
        <h3>${p.name}</h3><p>${p.description}</p>
        <div class="menu-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Adicionar ${p.name} ao carrinho">+</button>
        </div>
      </div>
    </article>`).join("");
  menuGrid.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click",()=>addToCart(Number(button.dataset.add))));
}

function addToCart(id){
  const product = products.find(p=>p.id===id);
  const found = cart.find(item=>item.id===id);
  if(found) found.quantity++; else cart.push({...product,quantity:1});
  renderCart(); showToast(`${product.name} adicionado ao pedido`);
}
function changeQuantity(id,delta){
  const item=cart.find(p=>p.id===id);
  if(!item)return;
  item.quantity+=delta;
  if(item.quantity<=0)cart=cart.filter(p=>p.id!==id);
  renderCart();
}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=money(total);
  const container=document.getElementById("cartItems");
  if(!cart.length){
    container.innerHTML='<div class="empty-cart"><span>🛒</span><p>Seu carrinho está vazio.</p><small>Adicione seus favoritos do cardápio.</small></div>';
    return;
  }
  container.innerHTML=cart.map(item=>`
    <div class="cart-line">
      <div><h4>${item.name}</h4><small>${money(item.price)} cada</small></div>
      <div class="cart-line-right"><strong>${money(item.price*item.quantity)}</strong>
        <div class="qty-control">
          <button data-change="${item.id}" data-delta="-1" aria-label="Diminuir">−</button>
          <span>${item.quantity}</span>
          <button data-change="${item.id}" data-delta="1" aria-label="Aumentar">+</button>
        </div>
      </div>
    </div>`).join("");
  container.querySelectorAll("[data-change]").forEach(btn=>btn.addEventListener("click",()=>changeQuantity(Number(btn.dataset.change),Number(btn.dataset.delta))));
}
function openCart(){
  cartDrawer.classList.add("open");cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeCart(){
  cartDrawer.classList.remove("open");cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");document.body.style.overflow="";
}
function showToast(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2300);
}
function whatsappUrl(message){
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}
function checkout(){
  if(!cart.length){showToast("Adicione pelo menos um produto ao pedido.");return;}
  const lines=cart.map(item=>`• ${item.quantity}x ${item.name} — ${money(item.price*item.quantity)}`).join("\n");
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const message=`Olá, Golden Restaurante! Gostaria de fazer um pedido:\n\n${lines}\n\n*Total: ${money(total)}*\n\nPor favor, confirmem a disponibilidade e as opções de entrega/retirada.`;
  window.open(whatsappUrl(message),"_blank","noopener");
}

document.querySelectorAll(".category-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab").forEach(t=>t.classList.remove("active"));
  tab.classList.add("active");activeCategory=tab.dataset.category;renderProducts();
}));
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
cartBackdrop.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",checkout);
document.getElementById("contactWhatsapp").href=whatsappUrl("Olá, Golden Restaurante! Gostaria de mais informações.");
document.getElementById("phoneDisplay").textContent=CONFIG.phoneDisplay;
document.getElementById("addressDisplay").textContent=CONFIG.address;
document.getElementById("hoursDisplay").textContent=CONFIG.hours;
document.getElementById("year").textContent=new Date().getFullYear();

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const opened=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));

renderProducts();
renderCart();
