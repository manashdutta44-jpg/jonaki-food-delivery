const cfg=window.JONAKI_CONFIG, products=window.JONAKI_PRODUCTS;
let cart=JSON.parse(localStorage.getItem("jonakiCart")||"{}");
const $=s=>document.querySelector(s), money=n=>"₹"+Number(n).toFixed(0);
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),3000)}
function save(){localStorage.setItem("jonakiCart",JSON.stringify(cart));renderCart()}
function renderProducts(){
 $("#productGrid").innerHTML=products.map(p=>`<article class="product"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'"><div class="product-body"><h3>${p.name}</h3><p>${p.description}</p><div class="product-foot"><span class="price">${p.price>0?money(p.price):"Price to be confirmed"}</span><button class="add" data-add="${p.id}">Add +</button></div></div></article>`).join("");
}
function renderCart(){
 const entries=Object.entries(cart).filter(([id,q])=>q>0);
 $("#cartCount").textContent=entries.reduce((a,[,q])=>a+q,0);
 $("#cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id===id);return `<div class="cart-row"><span>${p.name} × ${q}</span><span>${p.price>0?money(p.price*q):"Price to confirm"} <button type="button" data-remove="${id}">Remove</button></span></div>`}).join(""):'<p class="muted">Your cart is empty. Add something delicious!</p>';
 const total=entries.reduce((a,[id,q])=>a+(products.find(p=>p.id===id).price*q),0);$("#subtotal").textContent=money(total);
}
document.addEventListener("click",e=>{const a=e.target.closest("[data-add]"),r=e.target.closest("[data-remove]");if(a){cart[a.dataset.add]=(cart[a.dataset.add]||0)+1;save();toast("Added to your cart");}if(r){delete cart[r.dataset.remove];save();}});
$("#orderForm").addEventListener("submit",async e=>{
 e.preventDefault();const entries=Object.entries(cart).filter(([id,q])=>q>0);if(!entries.length){toast("Please add products to your cart.");return;}
 const f=new FormData(e.currentTarget), items=entries.map(([id,q])=>{const p=products.find(x=>x.id===id);return {id,name:p.name,quantity:q,unitPrice:p.price,lineTotal:p.price*q,pricePending:p.price===0}});
 const subtotal=items.reduce((s,x)=>s+x.lineTotal,0), hasPending=items.some(x=>x.pricePending);
 const order={createdAt:new Date().toISOString(),customer:{name:f.get("name"),phone:f.get("phone"),area:f.get("area"),address:f.get("address"),notes:f.get("notes")},items,subtotal,deliveryCharge:"₹20–₹40 (confirm by distance)",paymentMethod:"UPI only",status:"Awaiting bakery confirmation"};
 const lines=items.map(x=>`• ${x.name} × ${x.quantity} — ${x.pricePending?"price to confirm":money(x.lineTotal)}`).join("\n");
 const message=`NEW JONAKI FOOD DELIVERY ORDER\n\nCustomer: ${order.customer.name}\nPhone: ${order.customer.phone}\nArea: ${order.customer.area}\nAddress: ${order.customer.address}\n\nItems:\n${lines}\n\nSubtotal: ${hasPending?"To be confirmed":money(subtotal)}\nDelivery: ₹20–₹40 (confirm distance)\nPayment: UPI only — payment pending\nNotes: ${order.customer.notes||"None"}\n\nPlease confirm availability, final total and official UPI details.`;
 try{
   if(cfg.appsScriptUrl){const res=await fetch(cfg.appsScriptUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(order)});if(!res.ok)throw new Error("Order server error");}
   const wa=`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;
   window.open(wa,"_blank","noopener");
   toast("Order details prepared. Send the WhatsApp message to confirm.");
   cart={};save();e.currentTarget.reset();
 }catch(err){toast("Could not submit order. Please WhatsApp the bakery directly.");}
});
$("#contactLink").href=`https://wa.me/${cfg.whatsappNumber}`;
$("#year").textContent=new Date().getFullYear();renderProducts();renderCart();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").classList.remove("hidden")});
$("#installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").classList.add("hidden")});