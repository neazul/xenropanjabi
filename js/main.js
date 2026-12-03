/* Xenro — products, modal, menu, search, forms */
const IMG={"white": "assets/images/white.jpg", "green": "assets/images/green.jpg", "maroon": "assets/images/maroon.jpg", "black": "assets/images/black.jpg", "hero": "assets/images/hero.jpg", "folded": "assets/images/folded.jpg", "boutique": "assets/images/boutique.jpg", "detail": "assets/images/detail.jpg", "label": "assets/images/label.jpg", "btn": "assets/images/btn.jpg"};
const P=[{id:1,n:'Classic White Panjabi',p:1999,o:2499,d:20,i:'white',c:['Classic','Casual']},{id:2,n:'Royal Green Panjabi',p:2124,o:2499,d:15,i:'green',c:['Premium','Casual']},{id:3,n:'Elegant Maroon Panjabi',p:1874,o:2499,d:25,i:'maroon',c:['Festive','Eid Special']},{id:4,n:'Premium Black Panjabi',p:2249,o:2499,d:10,i:'black',c:['Premium','Festive','Eid Special']}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const tk=n=>'৳'+n.toLocaleString('en-US');let cart={},wish=new Set(),sel=null,q=new URLSearchParams(location.search).get('q')||'',cat=new URLSearchParams(location.search).get('cat')||'All',tt;
const ic=(n,x='')=>`<svg class="i" ${x}><use href="#${n}"/></svg>`;
function toast(m){const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}
function card(p){return `<article class="card" data-id="${p.id}"><div class="ph"><img src="${IMG[p.i]}" alt="${p.n}" loading="lazy"><span class="badge">-${p.d}%</span><button class="wl" aria-label="Add ${p.n} to wishlist" aria-pressed="${wish.has(p.id)}" data-w="${p.id}">${ic('heart')}</button><button class="qv" data-q="${p.id}">Quick View</button></div><div class="inf"><div><h3>${p.n}</h3><div class="pr">${tk(p.p)}<s>${tk(p.o)}</s></div></div><button class="add" aria-label="Add ${p.n} to cart" data-a="${p.id}">${ic('cart')}</button></div></article>`}
function render(){const g=$('#pg');if(g){const l=P.filter(p=>(cat==='All'||p.c.includes(cat))&&p.n.toLowerCase().includes(q));g.innerHTML=l.length?l.map(card).join(''):'<p style="grid-column:1/-1;text-align:center">No Panjabi found.</p>';
if(window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gsap.from('#pg .card',{y:30,opacity:0,stagger:.08,duration:.6,ease:'power2.out',clearProps:'all'})}
const na=$('#na'),bs=$('#bs');if(na){na.innerHTML=[...P].reverse().map(card).join('');bs.innerHTML=[P[3],P[0],P[2],P[1]].map(card).join('')}}
function open(el){$('#ov').classList.add('on');el.classList.add('on')}
function closeAll(){$$('.on:not(.toast)').forEach(e=>{if(e.id!=='sp')e.classList.remove('on')});$('#mm').setAttribute('aria-hidden','true')}
document.addEventListener('click',e=>{const t=e.target.closest('button,a,[data-f]');if(!t)return;
if(t.dataset.a){cart[t.dataset.a]=(cart[t.dataset.a]||0)+1;cartUI();toast('Added to cart')}
else if(t.dataset.w){const id=+t.dataset.w;wish.has(id)?wish.delete(id):wish.add(id);$$(`[data-w="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',wish.has(id)));cartUI();toast(wish.has(id)?'Saved to wishlist':'Removed from wishlist')}
else if(t.dataset.q){sel=P.find(p=>p.id==t.dataset.q);$('#mi').src=IMG[sel.i];$('#mi').alt=sel.n;$('#mn').textContent=sel.n;$('#mp').innerHTML=tk(sel.p)+'<s>'+tk(sel.o)+'</s>';open($('#md'));$('#md .x').focus()}
else if(t.id==='ma'){cart[sel.id]=(cart[sel.id]||0)+1;cartUI();closeAll();open($('#dr'))}
else if(t.dataset.pl){cart[t.dataset.pl]++;cartUI()}else if(t.dataset.m){if(--cart[t.dataset.m]<1)delete cart[t.dataset.m];cartUI()}else if(t.dataset.r){delete cart[t.dataset.r];cartUI()}
else if(t.id==='cb')open($('#dr'));else if(t.id==='wb')toast(wish.size+' item(s) in wishlist');
else if(t.id==='bg'){open($('#mm'));$('#mm').setAttribute('aria-hidden','false')}else if(t.id==='mx'||t.hasAttribute('data-close'))closeAll();
else if(t.id==='sb'){$('#sp').classList.toggle('on');$('#si').focus()}
else if(t.id==='co')toast('Checkout is a demo here');
else if(t.closest('#mz')&&t.tagName==='BUTTON'){$$('#mz button').forEach(b=>b.setAttribute('aria-pressed',b===t))}
else if(t.closest('.tabs')){$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b===t));cat=t.textContent;render()}
else if(t.dataset.f){cat=t.dataset.f;$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat));render()}
else if(t.closest('.mm')&&t.tagName==='A')closeAll()});
$('#ov').onclick=closeAll;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#si').oninput=e=>{q=e.target.value.toLowerCase();if(q&&!$('#pg')){location.href='shop.html?q='+encodeURIComponent(q);return}render()};
$('#nf').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Thanks for subscribing!')};
$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat));if(q)$('#si').value=q;
render();cartUI();
const CUR=location.pathname.split('/').pop()||'index.html';$$('nav a,.mm a').forEach(a=>a.classList.toggle('cur',a.getAttribute('href')===CUR));
$('#cf')&&($('#cf').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Message sent — we will reply soon')});
