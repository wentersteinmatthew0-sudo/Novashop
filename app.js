const products = [
 {name:"Lampe Halo",category:"Maison",price:39.90,emoji:"💡",tone:"#f7e9c9"},
 {name:"Sac Studio",category:"Mode",price:54.00,emoji:"👜",tone:"#f5dce7"},
 {name:"Casque Nova",category:"Tech",price:79.90,emoji:"🎧",tone:"#e1e4fa"},
 {name:"Carnet Créatif",category:"Loisirs",price:14.50,emoji:"📓",tone:"#e0f0e5"},
 {name:"Vase Onde",category:"Maison",price:28.00,emoji:"🏺",tone:"#f3e5d7"},
 {name:"Sneakers Urban",category:"Mode",price:69.00,emoji:"👟",tone:"#e9e4f8"},
 {name:"Enceinte Mini",category:"Tech",price:44.90,emoji:"🔊",tone:"#dcecf2"},
 {name:"Jeu de société",category:"Loisirs",price:24.90,emoji:"🎲",tone:"#f5e8ce"}
];
let category="Tous", cart=0;
const grid=document.querySelector("#products"), search=document.querySelector("#search");
function render(){
 const term=search.value.trim().toLowerCase();
 const shown=products.filter(p=>(category==="Tous"||p.category===category)&&p.name.toLowerCase().includes(term));
 grid.innerHTML=shown.map((p)=>`<article class="product"><div class="product-art" style="background:${p.tone}">${p.emoji}</div><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><div class="product-bottom"><strong>${p.price.toFixed(2).replace(".",",")} €</strong><button class="add" data-name="${p.name}">Ajouter</button></div></div></article>`).join("") || "<p>Aucun produit trouvé.</p>";
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");category=btn.dataset.category;render()}));
search.addEventListener("input",render);
grid.addEventListener("click",e=>{const btn=e.target.closest(".add");if(!btn)return;cart++;document.querySelector("#cartCount").textContent=cart;toast(btn.dataset.name+" ajouté au panier de démonstration.")});
document.querySelector("#cartButton").addEventListener("click",()=>toast("Panier de démonstration : "+cart+" article(s)."));
document.querySelector("#sellerForm").addEventListener("submit",e=>{e.preventDefault();toast("Merci ! Ceci est un formulaire de démonstration.");e.target.reset()});
let toastTimer;
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
