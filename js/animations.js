/* Xenro — GSAP + ScrollTrigger */
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion:reduce)').matches){gsap.registerPlugin(ScrollTrigger);gsap.config({nullTargetWarn:false});
const tl=gsap.timeline({defaults:{ease:'power3.out'}});tl.from('.hero-t>*',{y:40,opacity:0,duration:.8,stagger:.12}).from('.hero-i',{clipPath:'inset(0 0 0 100%)',duration:1.1,ease:'power4.inOut'},0).from('.hero-i img',{scale:1.25,duration:1.6},0);
gsap.to('.hero-i img',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.from('.tr',{y:24,opacity:0,stagger:.1,scrollTrigger:{trigger:'.trust',start:'top 90%'}});
$$('.sh,.about>div,.offer .wrap>div,.tg blockquote,.fc').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
gsap.from('.offer img',{scale:.92,opacity:0,duration:1,scrollTrigger:{trigger:'.offer',start:'top 70%'}});
$$('#na .card,#bs .card').forEach((c,i)=>gsap.from(c,{y:40,opacity:0,duration:.6,delay:(i%4)*.08,scrollTrigger:{trigger:c,start:'top 92%'}}));
gsap.to('.about img',{yPercent:-5,ease:'none',scrollTrigger:{trigger:'.about',scrub:true}})}
