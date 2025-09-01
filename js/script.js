
AOS.init({duration:900, once:true});
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn && menuBtn.addEventListener('click', ()=> navLinks.classList.toggle('open'));

const downloadBtn = document.getElementById('downloadBtn');
const mockup = document.getElementById('mockup');
const shape1 = document.getElementById('shape1');
const shape2 = document.getElementById('shape2');
const ctaImg = document.getElementById('ctaImg');

// pulse mockup slightly when cursor near Download button
if(downloadBtn && mockup){
  downloadBtn.addEventListener('mousemove', ()=>{
    mockup.style.transform = 'translateY(-8px) scale(1.02)';
    setTimeout(()=> mockup.style.transform = '', 250);
  });
  downloadBtn.addEventListener('mouseleave', ()=> mockup.style.transform = '');
}

// interactive floating shapes: follow cursor subtly
document.addEventListener('mousemove', (e)=>{
  const x = e.clientX;
  const y = e.clientY;
  const w = window.innerWidth;
  const h = window.innerHeight;
  // map to -20 .. 20
  const nx = (x/w - 0.5) * 40;
  const ny = (y/h - 0.5) * 40;
  if(shape1) shape1.style.transform = `translate(${nx*0.6}px, ${ny*0.6}px) rotate(${nx*0.2}deg)`;
  if(shape2) shape2.style.transform = `translate(${nx*0.3}px, ${ny*0.3}px) rotate(${ny*0.2}deg)`;
  if(ctaImg){
    ctaImg.style.transform = `translate(${nx*0.08}px, ${ny*0.08}px)`;
  }
});

// slight idle motion for shapes (in case mouse stops)
setInterval(()=>{
  document.querySelectorAll('.float-shape').forEach((el,i)=>{
    const rx = (Math.random()-0.5)*6;
    const ry = (Math.random()-0.5)*6;
    el.style.transform += ` translate(${rx}px, ${ry}px)`;
  });
}, 2500);

// smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const target = document.querySelector(a.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); navLinks.classList.remove('open'); }
  });
});
