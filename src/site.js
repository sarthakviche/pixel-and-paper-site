{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=v=>v.play().catch(()=>{});
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const dlg=$('#dlg');

/* films */
const F=[['showreel','Pixel & Paper','Showreel',16/9],['outreach','Ganesh Menon','LinkedIn outreach system',9/16],['explainer','Eximple','Product explainer',16/9],['tanmay','Tanmay Jain','Credit score, decoded',9/16],['korii','Korii Matcha','Dirty matcha',9/16],['life','Eximple','Life at Eximple',16/9],['meghana','Meghana K','How to become the intern',9/16],['thisisus','Eximple','This is us',16/9],['ganesh26','Ganesh Menon','What to do in 2026',9/16]].map(([id,c,t,ar])=>({id,c,t,ar}));

/* routes */
const views=['site','brand','current'].filter(n=>$('#v-'+n)),pages=['creators','startups'],spots=['work','cut','contact'];
let page='site';
const who=w=>{$$('#form .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w));const c=w==='creators';$('#f-q').textContent=c?'What’s in the footage?':'What are you building?';$('#c-h').innerHTML=c?'What have you <em>filmed?</em>':'What are you <em>building?</em>'};
const show=()=>{const h=location.hash.slice(1)||'site',v=views.includes(h)?h:'site';
  if(h==='site'||pages.includes(h))page=h;
  if(h==='work'||(h==='cut'&&page==='startups'))page='site';
  views.forEach(n=>$('#v-'+n).hidden=n!==v);
  $$('[data-on]').forEach(e=>e.hidden=!e.dataset.on.split(' ').includes(page));
  $$('.concept a').forEach(a=>a.dataset.v===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $$('.head nav a').forEach(a=>a.dataset.p===page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(pages.includes(page))who(page);
  const el=spots.includes(h)&&document.getElementById(h);
  if(el)el.scrollIntoView({behavior:calm?'auto':'smooth'});else scrollTo({top:0,behavior:'instant'})};
addEventListener('hashchange',()=>{if(!document.startViewTransition||calm||document.hidden||spots.includes(location.hash.slice(1)))return show();const vt=document.startViewTransition(show);[vt.ready,vt.finished].forEach(p=>p.catch(()=>{}))});

/* loops play only on screen */
const see=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?go(e.target):e.target.pause()),{threshold:.2});
$$('video[data-loop],#pair').forEach(v=>see.observe(v));

/* showreel grows into the screen */
const rw=$('#rw');
const grow=()=>{if(innerWidth<=640||calm){rw.style.transform='none';return}if(!rw.offsetParent)return;const top=rw.offsetTop+rw.offsetParent.offsetTop-scrollY;rw.style.transform=`scale(${.9+.1*clamp((innerHeight*.75-top)/(innerHeight*.6),0,1)})`};
addEventListener('scroll',grow,{passive:true});addEventListener('resize',grow);

/* curved ribbon of work */
{const rb=$('#ribbon'),list=[...F.slice(1),...F.slice(1)];
rb.innerHTML=list.map((f,i)=>`<button class="rc" type="button" data-f="${f.id}" tabindex="${i<8?0:-1}" ${i>7?'aria-hidden="true"':''}><video src="media/loop/${f.id}.mp4" poster="media/still/${f.id}.jpg" muted loop playsinline preload="none"></video><span><b>${f.c}</b>${f.t}</span></button>`).join('');
const cs=[...rb.children],n=cs.length;let rot=0,vel=0,last=0,over=false,on=false,drag=null,moved=0,raf=0,step=20,R=900,D=400;
const place=()=>{const span=n*step;cs.forEach((c,i)=>{let a=((i*step+rot)%span+span)%span;if(a>span/2)a-=span;const v=Math.abs(a)<56;if(v!==c._v){c._v=v;c.style.visibility=v?'visible':'hidden'}if(v)c.style.transform=`translateZ(${D}px) rotateY(${-a}deg) translateZ(${-R}px)`;const pl=v&&on&&!calm&&Math.abs(a)<step*1.45;if(pl!==c._p){c._p=pl;pl?go(c.firstChild):c.firstChild.pause()}})};
const size=()=>{const w=rb.clientWidth,s=w<700,cw=s?190:clamp(w*.25,240,400);rb.style.setProperty('--cw',cw+'px');R=s?620:clamp(w*.95,900,1500);step=2*Math.asin((cw+(s?14:22))/2/R)*180/Math.PI;D=s?430:R*.8;place()};
const tick=now=>{if(!on)return;const dt=Math.min(50,now-last||16.7);last=now;if(!drag){rot+=vel-(calm||over?0:.035*dt/16.7);vel*=Math.pow(.94,dt/16.7);place()}raf=requestAnimationFrame(tick)};
new IntersectionObserver(e=>{on=e[0].isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(tick);place()},{threshold:.05}).observe(rb);
rb.addEventListener('pointerdown',e=>{drag={x:e.clientX};moved=0;vel=0});
addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-drag.x)*.06;drag.x=e.clientX;rot+=d;vel=d;moved+=Math.abs(d);place()});
const up=()=>{drag=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
rb.addEventListener('click',e=>{if(moved>.6){e.stopPropagation();e.preventDefault()}},true);
rb.addEventListener('pointerenter',()=>{over=true});rb.addEventListener('pointerleave',()=>{over=false});
rb.addEventListener('dragstart',e=>e.preventDefault());
rb.addEventListener('focusin',e=>{const c=e.target.closest('.rc');if(c&&c.matches(':focus-visible')){rot=-cs.indexOf(c)*step;place()}});
new ResizeObserver(()=>rb.clientWidth&&size()).observe(rb)}

/* the paper edit */
const L=[[0,'I spent more than two lakh rupees and three months','Open on the number'],[2.7,'to crack a LinkedIn outreach system','Show it, don’t just say it'],[4.6,'that gets me more than 50% reply rate.','Stay on the face'],[6.9,'A successful campaign has four layers.','Count them on screen'],[9.2,'Layer one is your lead list.','Fill in the first one'],[11.1,'I only reach out to people who fit my ICP …','Push in and spell it out'],[15.9,'Reaching out to anyone else …','Cut away from the desk'],[19.9,'is a waste of money and your time.','Back to the face']];
$('#lines').innerHTML=L.map(([t,s,nt])=>`<li><button type="button" data-t="${t}"><span class="say"><span>${s}</span></span><span class="note">${nt}</span></button></li>`).join('');
const pair=$('#pair'),items=$$('#lines li');
const mark=()=>{const t=pair.currentTime;let k=0;L.forEach((l,i)=>{if(t>=l[0]-.05)k=i});items.forEach((e,i)=>e.classList.toggle('now',i===k))};
['timeupdate','seeked'].forEach(x=>pair.addEventListener(x,mark));
items[0].classList.add('now');
$('#lines').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pair.currentTime=+b.dataset.t+.05;go(pair)}});
$$('.reelbox .seg button').forEach(b=>b.onclick=()=>{$('#reel').dataset.cut=b.dataset.cut;$$('.reelbox .seg button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('#snd').onclick=()=>{pair.muted=!pair.muted;$('#snd').textContent=pair.muted?'Sound on':'Sound off';go(pair)};

/* play cursor */
const cur=$('#cur');
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;cur.classList.toggle('on',!dlg.open&&!!e.target.closest?.('.rc,.fan .film,.two .film'))},{passive:true});
addEventListener('scroll',()=>cur.classList.remove('on'),{passive:true});

/* player */
const pl=$('#pl'),pv=$('#pv'),strip=$('#strip'),ax=$('#amb').getContext('2d'),prev=$('#strip .prev');
let at=0,scr=false;
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const url=f=>`url(media/strip/${f.id}.jpg)`,pos=k=>`${k/23*100}% 0`;
const ic={play:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M6 3.5l11 6.5-11 6.5z"/></svg>',pause:'<svg viewBox="0 0 20 20"><path fill="currentColor" stroke="none" d="M5 3h4v14H5zM11 3h4v14h-4z"/></svg>',snd:'<svg viewBox="0 0 20 20"><path d="M3 8v4h3l4 4V4L6 8zM13 7.5c1.4 1.4 1.4 3.6 0 5M15.5 5c2.8 2.8 2.8 7.2 0 10"/></svg>',mute:'<svg viewBox="0 0 20 20"><path d="M3 8v4h3l4 4V4L6 8zM13 8l4 4M17 8l-4 4"/></svg>'};
const frames=()=>{const f=F[at],n=Math.max(4,Math.round(strip.clientWidth/(strip.clientHeight*f.ar)));$$('#strip .fr').forEach(b=>b.innerHTML=Array.from({length:n},(_,i)=>`<i style="background-image:${url(f)};background-position:${pos(Math.min(23,Math.floor((i+.5)/n*24)))}"></i>`).join(''))};
const ui=()=>{const d=pv.duration||0,p=d?pv.currentTime/d*100:0;strip.style.setProperty('--p',p+'%');strip.setAttribute('aria-valuenow',Math.round(p));strip.setAttribute('aria-valuetext',mmss(pv.currentTime));$('#p-now').textContent=mmss(pv.currentTime);$('#p-dur').textContent='of '+mmss(d)};
const state=()=>{$('#p-play').innerHTML=pv.paused?ic.play:ic.pause;$('#p-play').setAttribute('aria-label',pv.paused?'Play':'Pause');$('#p-mute').innerHTML=pv.muted?ic.mute:ic.snd;$('#p-mute').setAttribute('aria-label',pv.muted?'Unmute':'Mute')};
const load=i=>{at=(i+F.length)%F.length;const f=F[at];pv.style.setProperty('--ar',f.ar);pv.poster='media/still/'+f.id+'.jpg';pv.src='media/full/'+f.id+'.mp4';$('#p-rate').textContent='1×';$('#p-c').textContent=f.c;$('#p-t').textContent=f.t;prev.style.cssText='display:none';frames();ui();state();go(pv)};
const open=id=>{pair.pause();cur.classList.remove('on');dlg.showModal();load(F.findIndex(f=>f.id===id));strip.focus({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)open(b.dataset.f)});
const toggle=()=>pv.paused?go(pv):pv.pause(),skip=s=>{pv.currentTime=clamp(pv.currentTime+s,0,pv.duration||0);ui()},mute=()=>{pv.muted=!pv.muted};
const full=()=>document.fullscreenElement?document.exitFullscreen():pl.requestFullscreen?.().catch(()=>{});
if(!document.fullscreenEnabled)$('#p-full').hidden=true;
['play','pause','volumechange'].forEach(x=>pv.addEventListener(x,state));['timeupdate','loadedmetadata'].forEach(x=>pv.addEventListener(x,ui));pv.addEventListener('ended',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});dlg.close()});pv.onclick=toggle;
$('#p-play').onclick=toggle;$('#p-back').onclick=()=>skip(-5);$('#p-fwd').onclick=()=>skip(5);$('#p-mute').onclick=mute;$('#p-full').onclick=full;$('#p-prev').onclick=()=>load(at-1);$('#p-next').onclick=()=>load(at+1);$('#p-x').onclick=()=>dlg.close();
$('#p-rate').onclick=()=>{const r=[1,1.5,2],n=r[(r.indexOf(pv.playbackRate)+1)%3];pv.playbackRate=n;$('#p-rate').textContent=n+'×'};
dlg.addEventListener('keydown',e=>{const k=e.key;if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}else if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();skip(k==='ArrowLeft'?-5:5)}else if(k==='m'||k==='M')mute();else if((k==='f'||k==='F')&&document.fullscreenEnabled)full()});
dlg.addEventListener('close',()=>{pv.pause();pv.removeAttribute('src');pv.load();if(document.fullscreenElement)document.exitFullscreen()});
const seekAt=e=>{const r=strip.getBoundingClientRect(),p=clamp((e.clientX-r.left)/r.width,0,1),f=F[at],h=f.ar>1?84:130,w=h*f.ar;prev.style.cssText=`left:${clamp(p*r.width,w/2,r.width-w/2)}px;width:${w}px;height:${h}px;background-image:${url(f)};background-position:${pos(Math.min(23,Math.floor(p*24)))}`;prev.firstChild.textContent=mmss(p*(pv.duration||0));if(scr&&pv.duration){pv.currentTime=p*pv.duration;ui()}};
strip.addEventListener('pointerdown',e=>{scr=true;strip.classList.add('drag');strip.setPointerCapture(e.pointerId);seekAt(e)});
strip.addEventListener('pointermove',seekAt);
['pointerup','pointercancel'].forEach(x=>strip.addEventListener(x,()=>{scr=false;strip.classList.remove('drag')}));
new ResizeObserver(()=>dlg.open&&frames()).observe(strip);
setInterval(()=>{if(dlg.open&&pv.readyState>1){try{ax.filter='blur(3px) saturate(1.5)';ax.drawImage(pv,-4,-4,40,26)}catch{}ui()}},90);

/* contact */
$$('#form .seg button').forEach(b=>b.onclick=()=>who(b.dataset.w));
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,out=$('#f-out'),to=f.dataset.endpoint,b=f.querySelector('[type=submit]');
  if(!to){const m=`Hi Pixel & Paper, I’m ${$('#f-name').value.trim()} (${$('#form .seg [aria-pressed=true]').textContent.replace('I’m ','')}).\n\n${$('#f-msg').value.trim()||'I’d like to start a project.'}\n\nEmail: ${$('#f-mail').value.trim()}`;const w='https://wa.me/918788502618?text='+encodeURIComponent(m),a=document.createElement('a');window.open(w,'_blank','noopener');a.href='mailto:sarthakviche@gmail.com?subject='+encodeURIComponent('New project: '+$('#f-name').value.trim())+'&body='+encodeURIComponent(m);a.textContent='send it by email';out.replaceChildren('Press send in WhatsApp to reach us. No WhatsApp? You can ',a,' instead.');return}
  b.disabled=true;out.textContent='Sending…';
  try{const r=await fetch(to,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({type:$('#form .seg [aria-pressed=true]').textContent,name:$('#f-name').value,email:$('#f-mail').value,message:$('#f-msg').value})});if(!r.ok)throw 0;f.reset();out.textContent='Got it. We’ll reply by email.'}
  catch{out.textContent='That didn’t send. Please try again.'}
  b.disabled=false};
show();grow();
}
