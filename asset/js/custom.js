// ── PAGE NAVIGATION ──
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.getElementById('nav-'+id).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  document.getElementById('navLinks').classList.remove('open');
  setTimeout(revealOnScroll,100);
}

// ── MOBILE MENU ──
function toggleMenu(){
  document.getElementById('navLinks').classList.toggle('open');
}

// ── SCROLL NAV ──
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',window.scrollY>20);
  revealOnScroll();
});

// ── SCROLL REVEAL ──
function revealOnScroll(){
  const els=document.querySelectorAll('.page.active .reveal,.page.active .reveal-left,.page.active .reveal-right');
  els.forEach(el=>{
    const rect=el.getBoundingClientRect();
    if(rect.top<window.innerHeight-80){el.classList.add('visible')}
  });
}
setTimeout(revealOnScroll,200);

// DRIVE FIGMA PORTFOLIO
const figmaHomepageIds=[
  '1vysNmJT_5zt2_t6AL51pX8-ySCBkeVzu','1S62XK6ZHXOTFmw7yk-Me_wnisKD-8P7N','1x2zUqiPi2-9NZPM5XMw2nNVarndq0vOd','1rqAtMZhjCwbfS6muSco6HG4MXeI6TR1B','1oWTe1jfPOc84tcb8S9RvJmxcVuZMfmVV',
  '1mnKP0_kQIM9rzj9kYALQtwuaX1TesAZV','1PVZxUWbrmTusNgjiQlyOy6eawg1Knpst','1yOR5GOgFnqIngyicUhhxgDebfOabYedy','1sNJir7JREp9ilJKIOKshOGJAVVkzT9ae','1SfpI567JFwzHRQXotkAltwNs7HIRpKkf',
  '1gOWS2kKAuDSrcgmZniRYJmYvKPsJMRwR','1gbgUyMh6X4YJ8nRWO6ZUAYMvn3GcvKtk','1NXxQ43OfaHvcqZIq5m38G8W_Z74B6SoY','1Im5pVES3JYfYrjSMnvaw5RKE2aoOJivh','1jDIfxnliOZTYvfD29o2p14c-rBBloENP',
  '1LIdBxdVoV7pbH_Ba5qrU2-PksJ5X3LKI','1FQmibGS7Z5n1JexZUqEvtPOLpqQgMbP3','1vIs8fsA6FXQ83Y3mS-Tvpa68pDrpQg6x','1HULkH9idQZY0GdX_9hXqfOO9yzMudGAg','1aWCZ0z9CafJYdyd4mraa5Bq71Bt1cNTc',
  '1GLZTfRPGuLhZT8X7lFdLFTff8KQzOkS4','1Qk3tRPbWiQXTtLxr0Jj-l2Vrubs6uym9','1ePSlX-PBEU5DmVYD46Mn50wpp2_ktT--','1XWTgS49gBJD9VAQnybg50gx6oe7pIuM6','1LXW0nTGXdfiMU80seKYpR-9Xbo5kF2Qz',
  '1phOA5af2zWwZV6u5WOeopP0v_5LAs7Oc','1jfTjGSxiP6VpCd5Bw8WXWDMG-sWEuWQW','1LezbM6oMW-xTIc2Iclc55ZJHTZwUixQ5','1ZJsdnqnng4K5tHLqxLyu9etzaIchrkp9','1iWlD9HqRzuMXYLOcxsBWDDzD2KKu2KXW',
  '1uGULiGvQZ2qrHtGnEd4XjBPf2doIetas','1DE3ABKjc4joX8lnvOgyy1lUvH3QJm5kh','1D7DxgBjMb_XgAGA7x5QC171qFQ3SBi9y','1cxaVlvVbCjigs-pBg7GBiD8p5J8O4muN','1khGPep8EO2fFpShBAboTwYiWOvFZwDit',
  '1coT13WsEDXvonTnVmJyQCvHG9KaYcs_M','14yVMja4X1spiFIjkrup_7hurKQZnmBj9','1DrO4YfCutuv2xOjZIgDJ_UX9mmEAwzDa','1MlhVHmYtnqbIL9RGeOuChfAX8UgYoKjP','1v8QmwVR80AZsMJMEraugCJeqhfCj4P9G',
  '1vsRJI0EoZwKoyWHVv2UtBemX8zBxnC3d','1WFNraLJLF5fzGPWmrsUiBdP42rWSL2FH','1zxgTSGHQ9zwbGBGSsun0rpAtR1IsAez7','15I0sErjiK1kvTC8m2l9Gx5-EOp9Bgdeq','1NgMCAPENzg45O0Z6loZddBRImFIUydaF',
  '12WKTt_Fy9TJ9KDUNY4tJqj9lKmoc8w7v','1RasVW2bvcBhtvl5oxtBPs5PNkHxWBl7d','1THi3j20EQomR_FnxwhJaygXXhCeoeyKQ','1VdrCTNsuy2Am0_lAcq0omESqY89ntxQW','1hyfnaW9Xcg3RzDePEpDdzLE0ZxTd70e-'
];

const figmaPostItems=[
  {name:'App.png',id:'10h0BvHnUr8T4TpdJ3QoMOj4zkIQciBP3'},
  {name:'Digital Marketing.png',id:'1dKMrOf-FEMj7lBtHlINr8XsT-5L--ZQz'},
  {name:'Grow Brand.png',id:'1TsBPAJUw05SLtGe5eD7EPLGwRn_iISk7'},
  {name:'HFT Color Logo.png',id:'1ZaDkt47ulJ4cNttnhtof8e_xA-HM_WbF'},
  {name:'Website Design.png',id:'1s9a7kgN6bsexcgH5hkt38Acn993Mt27I'}
];

const figmaDriveItems=[
  ...figmaHomepageIds.map((id,index)=>({name:`Homepage-${index+1}.png`,id,category:'homepage',label:'Homepage Design',tag:'Website UI'})),
  {name:'Landing Page Design Folder',id:'1djPEKe4G-PHF3_NxDYQKjHYl6CuxxFbw',category:'landing',label:'Landing Page Design',tag:'Drive Folder',folder:true},
  ...figmaPostItems.map(item=>({...item,category:'posts',label:'Posts',tag:'Social Creative'}))
];

function renderFigmaPortfolio(){
  const grid=document.getElementById('figmaGrid');
  if(!grid){return}
  grid.innerHTML=figmaDriveItems.map((item,index)=>{
    const href=item.folder?`https://drive.google.com/drive/folders/${item.id}`:`https://drive.google.com/file/d/${item.id}/view`;
    const media=item.folder
      ? '<div class="figma-folder-preview"><i class="bi bi-folder2-open"></i><span>Open Drive Folder</span></div>'
      : `<img src="https://drive.google.com/thumbnail?id=${item.id}&sz=w1200" alt="${item.name}" loading="lazy">`;
    return `<article class="figma-card reveal" data-category="${item.category}" style="transition-delay:${Math.min((index%6)*.04,.2)}s">
      <a class="figma-card-link" href="${href}" target="_blank" rel="noopener noreferrer">
        <div class="figma-preview figma-drive-preview">${media}</div>
        <div class="figma-info">
          <div class="port-tag">${item.tag}</div>
          <h3>${item.name.replace('.png','')}</h3>
          <p>${item.folder?'Drive folder is connected here. It is currently showing no public image files in the listing.':'Preview this portfolio design directly from your Google Drive file.'}</p>
          <div class="port-tags"><span class="ptag">${item.label}</span><span class="ptag">View Work</span></div>
        </div>
      </a>
    </article>`;
  }).join('');
}

renderFigmaPortfolio();

// ── CURSOR ──
const dot=document.getElementById('curDot');
const ring=document.getElementById('curRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  dot.style.left=mx+'px';dot.style.top=my+'px';
});
function animCursor(){
  rx+=(mx-rx)*.12;ry+=(my-ry)*.12;
  ring.style.left=rx+'px';ring.style.top=ry+'px';
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.svc-card,.port-card,.figma-card,.team-card,.testi-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hovered'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hovered'));
});

// ── CARD GLOW ──
function cardGlow(el,e){
  const r=el.getBoundingClientRect();
  const x=((e.clientX-r.left)/r.width)*100;
  const y=((e.clientY-r.top)/r.height)*100;
  el.style.setProperty('--mx',x+'%');
  el.style.setProperty('--my',y+'%');
}

// ── FILTER BUTTONS ──
document.querySelectorAll('.fbtn').forEach(btn=>{
  btn.addEventListener('click',function(){
    this.closest('.filter-row').querySelectorAll('.fbtn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    const filter=this.dataset.filter;
    if(filter){
      document.querySelectorAll('.figma-card').forEach(card=>{
        card.classList.toggle('is-hidden',filter!=='all'&&card.dataset.category!==filter);
      });
      setTimeout(revealOnScroll,50);
    }
  });
});

// ── FORM SUBMIT ──
function handleSubmit(btn){
  btn.innerHTML='<span>✓ Message Sent! We\'ll be in touch soon.</span>';
  btn.style.background='#009A5E';
  btn.disabled=true;
}

// ── TICKER DUPLICATE ──
(function(){
  const t=document.getElementById('ticker');
  if(t){t.innerHTML+=t.innerHTML}
})();

const homeOfferModalEl=document.getElementById('homeOfferModal');
let homeOfferModalShown=false;

function tryOpenHomeOfferModal(){
  if(homeOfferModalShown||!homeOfferModalEl||typeof bootstrap==='undefined'){return}
  const homePage=document.getElementById('page-home');
  if(!homePage||!homePage.classList.contains('active')){return}
  homeOfferModalShown=true;
  new bootstrap.Modal(homeOfferModalEl).show();
}

window.addEventListener('load',()=>{
  setTimeout(tryOpenHomeOfferModal,6000);
});
