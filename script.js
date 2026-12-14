const body=document.body;
const themeBtn=document.getElementById("themeBtn");
const menuBtn=document.getElementById("menuBtn");
const navLinks=document.getElementById("navLinks");
const typedText=document.getElementById("typedText");
const toTop=document.getElementById("toTop");
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Theme preference
let savedTheme="dark";
try{savedTheme=localStorage.getItem("omkar-portfolio-theme")||"dark"}catch(e){}
if(savedTheme==="light")body.classList.add("light-theme");
function updateTheme(){themeBtn.textContent=body.classList.contains("light-theme")?"☾":"☼"}
updateTheme();
themeBtn.addEventListener("click",()=>{
  body.classList.toggle("light-theme");
  try{localStorage.setItem("omkar-portfolio-theme",body.classList.contains("light-theme")?"light":"dark")}catch(e){}
  updateTheme();
});

// Mobile navigation
menuBtn.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");
  menuBtn.classList.toggle("active",open);
  menuBtn.setAttribute("aria-expanded",String(open));
  menuBtn.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  navLinks.classList.remove("open");menuBtn.classList.remove("active");
  menuBtn.setAttribute("aria-expanded","false");
}));
document.addEventListener("click",e=>{
  if(!navLinks.contains(e.target)&&!menuBtn.contains(e.target)){
    navLinks.classList.remove("open");menuBtn.classList.remove("active");
    menuBtn.setAttribute("aria-expanded","false");
  }
});

// Typing headline
const roles=["Front-end Developer","Creative Problem Solver","Continuous Learner"];
if(reducedMotion){typedText.textContent=roles[0]}else{
  let ri=0,ci=0,del=false;
  function type(){
    const word=roles[ri];typedText.textContent=word.slice(0,ci);
    if(!del&&ci<word.length){ci++;setTimeout(type,78)}
    else if(!del){del=true;setTimeout(type,1300)}
    else if(ci>0){ci--;setTimeout(type,35)}
    else{del=false;ri=(ri+1)%roles.length;setTimeout(type,280)}
  }type();
}

// Scroll reveal
const revealEls=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window&&!reducedMotion){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}
  }),{threshold:.12});
  revealEls.forEach(el=>observer.observe(el));
}else revealEls.forEach(el=>el.classList.add("visible"));

// 3D profile tilt
const stage=document.getElementById("heroStage");
const card=document.getElementById("profile3d");
if(stage&&card&&!reducedMotion&&window.matchMedia("(pointer:fine)").matches){
  stage.addEventListener("pointermove",e=>{
    const r=stage.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`rotateY(${x*18}deg) rotateX(${-y*14}deg) translateZ(8px)`;
  });
  stage.addEventListener("pointerleave",()=>card.style.transform="rotateY(0) rotateX(0)");
}

// Back-to-top
function handleScroll(){toTop.classList.toggle("show",window.scrollY>500)}
window.addEventListener("scroll",handleScroll,{passive:true});handleScroll();
toTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:reducedMotion?"auto":"smooth"}));

// Contact form opens the visitor's email app; no backend required.
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;
  const name=form.elements.name.value.trim(),email=form.elements.email.value.trim(),message=form.elements.message.value.trim();
  const subject=encodeURIComponent(`Portfolio enquiry from ${name}`);
  const bodyText=encodeURIComponent(`Hi Omkar,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
  document.getElementById("formNote").textContent="Opening your email app…";
  window.location.href=`mailto:gikwadomkar98@gmail.com?subject=${subject}&body=${bodyText}`;
});
document.getElementById("year").textContent=new Date().getFullYear();

// Lightweight animated star/particle canvas
const canvas=document.getElementById("particleCanvas"),ctx=canvas.getContext("2d");
let particles=[],w=0,h=0,dpr=1;
function resize(){
  dpr=Math.min(window.devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
  canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.min(85,Math.floor(w/16));
  particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.5+.3,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,a:Math.random()*.55+.15}));
}
function draw(){
  ctx.clearRect(0,0,w,h);
  const light=body.classList.contains("light-theme");
  particles.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=light?`rgba(77,91,125,${p.a*.45})`:`rgba(157,177,224,${p.a})`;ctx.fill();
  });
  if(!reducedMotion)requestAnimationFrame(draw);
}
window.addEventListener("resize",resize);resize();draw();
