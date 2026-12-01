/* =====================================================
   app.js  –  WEBSITE KA MAIN CODE (cart, pages, checkout)
   Normally isme kuch badalne ki zarurat nahi hai.
   Products -> products.js | Settings -> config.js | Text -> content.js
   ===================================================== */

/* ===== state ===== */
let cart={};try{cart=JSON.parse(localStorage.getItem("lc-cart")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("lc-cart",JSON.stringify(cart))}catch(e){}};
const $=s=>document.querySelector(s),money=n=>CONFIG.currency+n.toLocaleString("en-IN");
const P=id=>PRODUCTS.find(p=>p.id===id);
const lines=()=>Object.entries(cart).filter(([id])=>P(id)).map(([id,q])=>({p:P(id),q}));
const sub=()=>lines().reduce((s,l)=>s+l.p.price*l.q,0);
const ship=()=>{const s=sub();return !s||(CONFIG.freeShippingAbove&&s>=CONFIG.freeShippingAbove)?0:CONFIG.shipping};
const wa=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),1800)}
function add(id,q=1){if(P(id)&&P(id).soldout){toast("Sold out for now");return}cart[id]=(cart[id]||0)+q;save();upd();toast("Added to cart")}
function setQ(id,q){if(q<1)delete cart[id];else cart[id]=q;save();upd();if(["cart","checkout"].includes(cur()))render()}
function upd(){$("#count").textContent=lines().reduce((s,l)=>s+l.q,0)}
const go=r=>{location.hash=r};const cur=()=>(location.hash.slice(1)||"home");

/* ===== components ===== */
/* Emoji wala placeholder (jab photo na ho ya photo load na ho) */
const Ph=p=>`<div class="img" style="background:${p.bg}" role="img" aria-label="${p.name} placeholder"><span>${p.emoji}</span></div>`;
/* Agar image file nahi mili (galat naam / file missing) to placeholder dikha do */
function imgFail(el,id){const p=P(id);if(p)el.outerHTML=Ph(p)}
const Img=p=>p.image?`<img class="img" src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="300" onerror="imgFail(this,'${p.id}')">`:Ph(p);
const Card=p=>`<article class="card">${Img(p)}<div class="body"><h3>${p.name}</h3><div class="price">${money(p.price)}</div><p class="small" style="margin:0">${p.desc}</p><p class="small" style="margin:0"><b>Includes:</b> ${p.items.join(", ")}</p><div class="row"><button class="btn sm alt" onclick="detail('${p.id}')">Details</button>${p.soldout?'<button class="btn sm alt" disabled>Sold out</button>':`<button class="btn sm" onclick="add('${p.id}')">Add to Cart</button>`}</div></div></article>`;
function Totals(){const s=sub(),h=ship();return `<div class="tot"><span>Subtotal</span><span>${money(s)}</span></div><div class="tot"><span>Shipping</span><span>${h?money(h):(s?"Free":"–")}</span></div><div class="tot big"><span>Total</span><span>${money(s+h)}</span></div>`}
const Line=({p,q},edit=true)=>`<div class="line">${Img(p)}<div style="flex:1"><b>${p.name}</b><div class="small">${money(p.price)} each</div></div>${edit?`<div class="qty"><button aria-label="Decrease" onclick="setQ('${p.id}',${q-1})">−</button><output>${q}</output><button aria-label="Increase" onclick="setQ('${p.id}',${q+1})">+</button></div><button class="btn sm alt" aria-label="Remove ${p.name}" onclick="setQ('${p.id}',0)">✕</button>`:`<span>×${q} · ${money(p.price*q)}</span>`}</div>`;

/* ===== pages ===== */
const pages={
home:()=>`<section class="hero"><div class="wrap"><div><p class="tag">Create • Color • Play</p><h1>Little Hands, Big Creativity</h1><p>Paint Your Own DIY craft kits for kids. Each kit comes with a white craft shape, paints and brushes, so your little artist can start right away.</p><a class="btn" href="#shop">Shop Now</a></div>
<div class="dabs" aria-hidden="true"><div class="dab" style="inset:8% 30% 50% 6%;background:#fff;font-size:5rem;display:grid;place-items:center;border-radius:40% 60% 50% 50%">🦄</div><div class="dab" style="inset:44% 8% 8% 40%;background:#fff;display:grid;place-items:center;font-size:4.5rem;animation-delay:-1.5s;border-radius:55% 45% 60% 40%">🦖</div><div class="dab" style="width:56px;height:56px;left:6%;bottom:14%;background:var(--pink-d);animation-delay:-2s"></div><div class="dab" style="width:40px;height:40px;right:10%;top:8%;background:var(--blue-d);animation-delay:-.7s"></div></div></div></section>
<section class="page"><div class="wrap"><h2>Featured kits</h2><div class="grid">${PRODUCTS.slice(0,3).map(Card).join("")}</div><p style="margin-top:24px"><a class="btn alt" href="#shop">See all kits</a></p>
<h2 style="margin-top:56px">Why choose Little Craftland</h2><div class="why"><div><h3>Everything in the box</h3><p>Shape, paints and brushes included.</p></div><div><h3>Screen-free fun</h3><p>Hands-on painting for focus and imagination.</p></div><div><h3>Easy to gift</h3><p>Cute designs for birthdays and festivals.</p></div><div><h3>Small and made with care</h3><p>A new small business that loves kids’ crafts.</p></div></div></div></section>`,
shop:()=>`<section class="page"><div class="wrap"><h1>Shop paint kits</h1><p>Pick a design, paint it your way.</p><div class="grid">${PRODUCTS.map(Card).join("")}</div></div></section>`,
cart:()=>{const L=lines();return `<section class="page"><div class="wrap"><h1>Your cart</h1>${L.length?`<div class="split"><div class="panel">${L.map(l=>Line(l)).join("")}</div><div class="panel"><h3>Order total</h3>${Totals()}<p class="small">${CONFIG.freeShippingAbove?`Free shipping above ${money(CONFIG.freeShippingAbove)}.`:""}</p><button class="btn" onclick="go('checkout')">Proceed to Checkout</button></div></div>`:`<p>Your cart is empty. Start with a cute kit!</p><a class="btn" href="#shop">Browse kits</a>`}</div></section>`},
checkout:()=>{const L=lines();if(!L.length)return pages.cart();return `<section class="page"><div class="wrap"><h1>Checkout</h1><div class="split"><form class="panel" id="co" novalidate>
<label for="n">Full name *</label><input id="n" required autocomplete="name">
<div class="two"><div><label for="m">Mobile number *</label><input id="m" required inputmode="tel" pattern="[0-9+ ]{10,14}" autocomplete="tel"></div><div><label for="e">Email (optional)</label><input id="e" type="email" autocomplete="email"></div></div>
<label for="a">Full shipping address *</label><textarea id="a" rows="3" required autocomplete="street-address"></textarea>
<div class="two"><div><label for="c">City *</label><input id="c" required></div><div><label for="s">State *</label><input id="s" required></div><div><label for="z">PIN code *</label><input id="z" required inputmode="numeric" pattern="[0-9]{6}" maxlength="6"></div></div>
<fieldset style="border:0;padding:0;margin:16px 0 0"><legend style="font-weight:700">Payment method</legend>
<label style="font-weight:400"><input type="radio" name="pay" value="UPI" checked style="width:auto"> UPI (pay to our UPI ID, send screenshot on WhatsApp)</label>
<label style="font-weight:400"><input type="radio" name="pay" value="Razorpay" style="width:auto"> Card / UPI / Netbanking via Razorpay (coming soon)</label></fieldset>
<div class="note" id="payinfo"></div>
<button class="btn wa" type="submit">Send order on WhatsApp</button></form>
<div class="panel"><h3>Order summary</h3>${L.map(l=>Line(l,false)).join("")}${Totals()}</div></div></div></section>`},
about:()=>`<section class="page"><div class="wrap"><h1>About Little Craftland</h1><p>Little Craftland started with a simple idea: children are happiest when their hands are busy and their imagination is free. We make Paint Your Own craft kits that turn a plain white shape into something wonderfully personal.</p><p>Every unicorn can be rainbow, every dinosaur can be polka-dotted, and every snowman can wear whatever scarf your child dreams up. There is no right or wrong way to paint, and that is the whole point.</p><p>We are a small, new business, and we hope our kits bring screen-free play, proud little smiles and a few messy, happy afternoons to your home. <b>Create • Color • Play.</b></p><a class="btn" href="#shop">Meet the kits</a></div></section>`,
faq:()=>`<section class="page"><div class="wrap"><h1>Frequently asked questions</h1>${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p style="margin:10px 0 0">${a}</p></details>`).join("")}</div></section>`,
contact:()=>`<section class="page"><div class="wrap"><h1>Contact us</h1><div class="split"><form class="panel" id="cf"><label for="cn">Your name</label><input id="cn" required><label for="cm">Message</label><textarea id="cm" rows="4" required></textarea><p class="small">This opens WhatsApp with your message. There is no server, so nothing is stored.</p><button class="btn" type="submit">Send message</button></form>
<div class="panel"><h3>Chat with us</h3><p><a class="btn wa sm" href="${wa("Hi Little Craftland! I have a question.")}" target="_blank" rel="noopener">WhatsApp us</a></p><p><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram profile</a></p><p><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p><h3 style="margin-top:20px">Business enquiries</h3><p class="small">Bulk orders, party kits or gifting? Message us on WhatsApp with “Business enquiry” and your needs.</p></div></div></div></section>`
};

/* ===== router + events ===== */
function render(){let r=cur();if(!pages[r])r="home";$("#app").innerHTML=pages[r]();
 $("#nav").innerHTML=NAV.map(([k,l])=>`<a href="#${k}" ${k===r?'aria-current="page"':""}>${l}</a>`).join("");
 $("#nav").classList.remove("open");document.querySelector(".menu").setAttribute("aria-expanded","false");
 const titles={home:"Paint Your Own Kids’ Craft Kits",shop:"Shop Kits",cart:"Cart",checkout:"Checkout",about:"About",faq:"FAQ",contact:"Contact"};
 document.title="Little Craftland – "+titles[r];window.scrollTo(0,0);
 const co=$("#co");if(co){const pi=()=>{const v=co.pay.value;$("#payinfo").innerHTML=v==="UPI"?`<b>UPI:</b> pay to <b>${CONFIG.upiId}</b> after sending your order, then share the payment screenshot on WhatsApp so we can confirm.`:`<b>Razorpay is not switched on yet.</b> See the setup guide you were given; real payments need a Razorpay account and a small server. Until then, choose UPI.`};co.addEventListener("change",pi);pi();
  co.addEventListener("submit",e=>{e.preventDefault();if(!co.checkValidity()){co.reportValidity();return}
   if(co.pay.value==="Razorpay"){toast("Razorpay isn’t enabled yet. Please choose UPI.");return}
   const g=id=>$("#"+id).value.trim();
   const t=`New order from Little Craftland website\n\n${lines().map(l=>`${l.q} x ${l.p.name} (${money(l.p.price*l.q)})`).join("\n")}\n\nSubtotal: ${money(sub())}\nShipping: ${money(ship())}\nTotal: ${money(sub()+ship())}\nPayment: ${co.pay.value}\n\nName: ${g("n")}\nMobile: ${g("m")}\nEmail: ${g("e")||"-"}\nAddress: ${g("a")}, ${g("c")}, ${g("s")} ${g("z")}`;
   window.open(wa(t),"_blank","noopener")})}
 const cf=$("#cf");if(cf)cf.addEventListener("submit",e=>{e.preventDefault();window.open(wa(`Hi, I’m ${$("#cn").value}. ${$("#cm").value}`),"_blank","noopener")})}
function detail(id){const p=P(id);let q=1;const d=$("#dlg");
 d.innerHTML=`<button class="x" aria-label="Close" onclick="this.closest('dialog').close()">✕</button><div class="in pd">${Img(p)}<div><h2>${p.name}</h2><div class="price">${money(p.price)}</div><p>${p.desc}</p><p class="small">${p.age}</p><h3>What’s included</h3><ul class="tick">${p.items.map(i=>`<li>${i}</li>`).join("")}</ul><div class="qty" role="group" aria-label="Quantity"><button aria-label="Decrease" id="q-">−</button><output id="qv">1</output><button aria-label="Increase" id="q+">+</button></div><div class="row" style="margin-top:14px"><button class="btn" id="qa">Add to Cart</button><a class="btn wa" id="qw" target="_blank" rel="noopener">Order on WhatsApp</a></div></div></div>`;
 const sync=()=>{$("#qv").textContent=q;$("#qw").href=wa(`Hi Little Craftland! I’d like to order ${q} x ${p.name} (${money(p.price*q)}).`)};sync();
 $("#q-").onclick=()=>{q=Math.max(1,q-1);sync()};$("#q+").onclick=()=>{q++;sync()};$("#qa").onclick=()=>{add(id,q);d.close()};d.showModal()}
document.addEventListener("click",e=>{const a=e.target.closest("[data-pol]");if(a){e.preventDefault();const d=$("#dlg");d.innerHTML=`<button class="x" aria-label="Close" onclick="this.closest('dialog').close()">✕</button><div class="in"><p>${POLICIES[a.dataset.pol]}</p></div>`;d.showModal()}
 if(e.target.closest(".menu")){const n=$("#nav"),o=n.classList.toggle("open");e.target.setAttribute("aria-expanded",o)}
 if(e.target===$("#dlg"))$("#dlg").close()});
$("#fIg").href=CONFIG.instagram;$("#fWa").href=wa("Hi Little Craftland!");$("#yr").textContent=new Date().getFullYear();

/* ===== Google Sheet products (optional) ===== */
function csv(t){const rows=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){r.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);rows.push(r);r=[];f=""}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
async function loadSheet(){if(!CONFIG.sheetCsvUrl)return;
 try{const c=JSON.parse(localStorage.getItem("lc-products")||"null");if(c&&c.length){PRODUCTS=c;render()}}catch(e){}
 try{const res=await fetch(CONFIG.sheetCsvUrl);const rows=csv(await res.text());const h=rows[0].map(x=>x.trim().toLowerCase());
  const list=rows.slice(1).filter(r=>r.some(x=>x.trim())).map(r=>{const o={};h.forEach((k,i)=>o[k]=(r[i]||"").trim());
   return{id:o.id||(o.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"-"),name:o.name,price:Number(o.price)||0,emoji:o.emoji||"🎨",bg:o.bg||"#f7c5d5",image:o.image,desc:o.description,age:o.age,items:o.included?o.included.split("|").map(s=>s.trim()):[],soldout:/^(no|n|0|false)$/i.test(o.instock)}}).filter(p=>p.name);
  if(list.length){PRODUCTS=list;try{localStorage.setItem("lc-products",JSON.stringify(list))}catch(e){}upd();render()}}catch(e){}}
window.addEventListener("hashchange",render);upd();render();loadSheet();
