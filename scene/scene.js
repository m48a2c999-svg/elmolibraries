(()=>{
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];R.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=Math.min(innerWidth,screen.width||9999)<=600;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mp=(x,a,b)=>cl((x-a)/(b-a)),es=x=>x*x*(3-2*x);
const vd=$('.hero3 video');vd.muted=true;const pr=vd.play();if(pr)pr.catch(()=>{R.classList.add('nov');const again=()=>{vd.play().then(()=>R.classList.remove('nov')).catch(()=>{})};addEventListener('touchstart',again,{once:true,passive:true})});
new IntersectionObserver(e=>{e[0].isIntersecting?vd.play().catch(()=>{}):vd.pause()}).observe(vd);
/* 연속 장면: 압축된 파일을 모두 받아 두고, 지금 필요한 앞뒤 몇 장만 펼친다 (휴대폰 메모리 보호) */
class Seq{
 constructor(c){Object.assign(this,{c,x:c.getContext('2d'),k:c.dataset.seq,n:+c.dataset.n,a:(c.dataset.ar||'16/9').split('/').reduce((p,q)=>p/q),f:c.dataset.focus.split(',').map(Number),b:[],m:new Map,q:new Set,p:0,go:0,w:0,h:0,cv:c.dataset.cov?$$(c.dataset.cov):[],crop:phone&&!c.dataset.full?(c.dataset.crop||'.30,.94').split(',').map(Number):[0,1]})}
 size(force){const r=this.c.parentNode.getBoundingClientRect();if(!r.width)return;if(!force&&this.w&&Math.abs(r.width-this.w)<2&&Math.abs(r.height-this.h)<(phone?130:2))return;this.w=r.width;this.h=r.height;const d=Math.min(devicePixelRatio||1,2);this.c.width=Math.round(r.width*d);this.c.height=Math.round(r.height*d);this.x.imageSmoothingQuality='high';this.last='';this.rect();this.draw()}
 rect(){const W=this.w,H=this.h,a=this.a,t=this.f.length>1?this.f[0]+(this.f[1]-this.f[0])*this.p:this.f[0];let w=W,h=W/a;if(h<H){h=H;w=H*a}let x=cl(W/2-w*t,W-w,0),y=(H-h)*(+this.c.dataset.fy||.5);const[c0,c1]=this.crop;if(c0||c1<1)x=cl(x,Math.min(W-w*c1,-w*c0),-w*c0);this.r=[x,y,w,h];this.cv.forEach(e=>{e.style.cssText+=`;left:${x}px;top:${y}px;width:${w}px;height:${h}px`})}
 start(){if(this.go)return;this.go=1;const o=[0,this.n-1];for(const s of[16,8,4,2,1])for(let i=0;i<this.n;i+=s)if(!o.includes(i))o.push(i);let j=0;const nx=async()=>{while(j<o.length){const i=o[j++];for(let t=0;t<3;t++)try{const r=await fetch(`scene/${phone?'m':'d'}/${this.k}_${String(i).padStart(3,'0')}.webp`);if(!r.ok)throw 0;this.b[i]=await r.blob();break}catch(e){await new Promise(r=>setTimeout(r,500*(t+1)))}this.need()}};for(let k=0;k<(phone?4:6);k++)nx()}
 need(){const i=Math.round(this.p*(this.n-1)),R_=phone?5:8,w=[];for(let d=0;d<=R_;d++){w.push(i+d);if(d)w.push(i-d)}let got=0;for(const k of w)if(this.m.has(k))got++;if(!got)for(let d=R_;d<this.n;d++){const k=this.b[i-d]?i-d:this.b[i+d]?i+d:-1;if(k>=0){w.push(k);break}}
  for(const k of w){if(!this.b[k]||this.m.has(k)||this.q.has(k)||this.q.size>3)continue;this.q.add(k);createImageBitmap(this.b[k]).then(m=>{this.q.delete(k);this.m.set(k,m);this.last='';this.draw();this.need()}).catch(()=>this.q.delete(k))}
  if(this.m.size>R_*2+6)for(const[k,m]of this.m)if(Math.abs(k-i)>R_+2){m.close();this.m.delete(k);if(this.m.size<=R_*2+4)break}}
 near(i){if(this.m.has(i))return i;let z=-1,d=1e9;for(const k of this.m.keys())if(Math.abs(k-i)<d){d=Math.abs(k-i);z=k}return z}
 put(k,al){const m=this.m.get(k),[x,y,w,h]=this.r,s=this.c.width/this.w,[a,b]=this.crop;this.x.globalAlpha=al;this.x.drawImage(m,(x+w*a)*s,y*s,w*(b-a)*s,h*s)}
 draw(mv){if(!this.w||!this.m.size)return;const q=this.p*(this.n-1),i=mv?Math.floor(q):Math.round(q),fr=mv?q-i:0,a=this.near(i),b=fr>.06&&this.m.has(i+1)&&a===i?i+1:-1,key=a+'|'+b+'|'+(b<0?0:fr.toFixed(2))+(this.f.length>1?this.p.toFixed(3):'');if(key===this.last)return;this.last=key;if(this.f.length>1)this.rect();this.x.globalAlpha=1;this.x.fillStyle='#fff';this.x.fillRect(0,0,this.c.width,this.c.height);this.put(a,1);if(b>=0)this.put(b,fr)}
 set(p,mv){this.p=cl(p);this.need();this.draw(mv)}
}
const S={};$$('canvas[data-seq]').forEach(c=>{const s=S[c.dataset.seq]=new Seq(c);s.size(1)});
const cvI=$$('[data-cimg]').map(e=>({e,w:0,h:0}));   // 정지 사진: 세로 화면에서 천천히 훑기
const pins=$$('[data-pin]').map(e=>({e,k:e.dataset.pin,t:0,p:0,cs:$$('[data-at]',e).map(c=>[c,...c.dataset.at.split(',').map(Number)])}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('canvas[data-seq]',e.target).forEach(c=>S[c.dataset.seq].start())}),{rootMargin:phone?'170% 0px':'220% 0px'});pins.forEach(o=>io.observe(o.e));
/* 과정 */
const P=$('.proc'),ph=$$('.ph5 button'),ln=$('.ph5 .ln'),L=Object.fromEntries($$('.proc [data-l]').map(e=>[e.dataset.l,e])),sv=$('.proc svg'),dl=$$('.proc svg [data-d]'),di=$$('.dr img'),dd=$$('.dr .dx,.dr .dy,.dr figcaption'),bs=$('.bstep'),bc=$$('.bstep .c'),bt=$$('.bstep .tk i');
const PH=[0,.15,.385,.52,.93],BT=[.02,.14,.26,.375,.49,.57,.665,.77,.86,.945];
ph.forEach((b,i)=>b.onclick=()=>{const r=P.getBoundingClientRect();scrollTo({top:scrollY+r.top-hh()+(PH[i]+(i?.03:.06))*(r.height-innerHeight+hh()),behavior:calm?'auto':'smooth'})});
let HH=0;function hh(){return HH||(HH=parseFloat(getComputedStyle(R).getPropertyValue('--hh')))}
dl.forEach(e=>{if(e.getTotalLength){const n=e.getTotalLength();e.style.strokeDasharray=n;e.dataset.n=n}});
const lay=$$('.con .fl'),ng=$('[data-night]'),rg=$('.tm input');let held=0;rg.addEventListener('input',()=>{held=1;ng.style.opacity=rg.value/100});
const tall=()=>innerWidth<=900&&innerWidth/innerHeight<1;
const act={
 proc(p,mv){
  let c=0;PH.forEach((x,i)=>{if(p>=x)c=i});ph.forEach((b,i)=>b.classList.toggle('on',i===c));const f=(c+mp(p,PH[c],PH[c+1]||1))/4;ln.style.transform=innerWidth<=900?`scaleX(${cl(f)})`:`scaleY(${cl(f)})`;
  const o=(k,v)=>{const e=L[k];e.style.opacity=v;e.style.visibility=v>.002?'visible':'hidden'};
  /* 1 실측 */const s=mp(p,.02,.125);dl.forEach((e,i)=>{const q=mp(s,i/dl.length*.72,i/dl.length*.72+.28);if(e.dataset.n)e.style.strokeDashoffset=e.dataset.n*(1-q);else e.style.opacity=q});sv.style.opacity=1-mp(p,.15,.18);
  /* 2 스케치, 도면 */const k=mp(p,.155,.255);o('sk',p<.15?0:1-es(mp(p,.268,.285)));L.sk.firstElementChild.style.opacity=es(mp(k,0,.3));L.sk.lastElementChild.style.clipPath=`inset(0 ${100-100*es(k)}% 0 0)`;
  o('dr',es(mp(p,.268,.285))*(1-es(mp(p,.385,.40))));const d=mp(p,.28,.35);di.forEach((m,i)=>m.style.clipPath=`inset(0 ${100-100*es(mp(d,i*.24,i*.24+.5))}% 0 0)`);dd.forEach(m=>m.style.opacity=mp(d,.6,1));
  /* 3 재료 */o('mt',es(mp(p,.385,.405))*(1-es(mp(p,.515,.53))));L.mt.firstElementChild.style.transform=`scale(${1.22-.2*mp(p,.385,.53)})`;
  /* 4 짜임, 조립 */o('jo',es(mp(p,.515,.53))*(1-es(mp(p,.615,.632))));if(p>.48&&p<.66)S.joint.set(mp(p,.535,.605),mv);
  const b=mp(p,.635,.925);S.build.set(p<.5?0:b,mv);const on=p>.632&&p<.93;bs.parentNode.classList.toggle('bon',on);if(on){let j=0;BT.forEach((x,i)=>{if(b>=x-.012)j=i});bc.forEach((e,i)=>e.classList.toggle('on',i===j));bt.forEach((e,i)=>e.classList.toggle('on',i<=j))}},
 con(p){const b=es(mp(p,.27,.40)),c=es(mp(p,.61,.74));lay[1].style.clipPath=`inset(0 0 0 ${100-100*b}%)`;lay[2].style.clipPath=`inset(${100-100*c}% 0 0 0)`;lay.forEach((l,i)=>{const k=mp(p,i*.33-.12,i*.33+.40);if(tall())l.style.objectPosition=`${[24,14,24][i]+k*[52,66,48][i]}% 50%`;else l.style.transform=`scale(${1.09-.09*k})`})},
 dn(p){if(tall())$$('.dn .fl').forEach(m=>m.style.objectPosition=`${66-44*p}% 50%`);if(held)return;const a=es(mp(p,.14,.84));ng.style.opacity=a;rg.value=a*100},
 door(p,mv){S.door.set(mp(p,.12,.82),mv)},
 walk(p,mv){S.walk2.set(mp(p,.04,.90),mv)}
};
const H_=()=>innerHeight;let vh=H_(),vw=innerWidth,tp=0;
function tick(t){const dt=Math.min(50,t-tp||16);tp=t;const g=calm?1:1-Math.exp(-dt/(phone?85:120)),h=hh();
 for(const o of pins){const b=o.e.getBoundingClientRect();if(b.top>vh*2.2||b.bottom<-vh*1.2){continue}o.t=cl((h-b.top)/(b.height-(vh-h)));const d=o.t-o.p;let mv=Math.abs(d)>.00035;o.p=mv?o.p+d*g:o.t;if(!mv&&o.z&&o.last===o.p)continue;o.z=!mv;o.last=o.p;act[o.k](o.p,mv);for(const[c,a,e]of o.cs)c.classList.toggle('on',o.p>=a&&o.p<e)}
 requestAnimationFrame(tick)}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{HH=0;if(innerWidth!==vw||Math.abs(innerHeight-vh)>130){vw=innerWidth;vh=innerHeight}Object.values(S).forEach(s=>s.size());pins.forEach(o=>o.z=0)},140)});
$$('.im').forEach(e=>new ResizeObserver(()=>$$('canvas[data-seq]',e).forEach(c=>S[c.dataset.seq].size())).observe(e));
requestAnimationFrame(tick);
/* 평면 */
const tb=$$('.sizes .tabs button'),pi=$$('.pv img');let ix=0,au=null;const pick=i=>{ix=i;tb.forEach((b,j)=>b.setAttribute('aria-selected',j===i));pi.forEach((m,j)=>m.classList.toggle('on',j===i))};tb.forEach((b,i)=>b.onclick=()=>{clearInterval(au);au=0;pick(i)});
new IntersectionObserver(e=>{if(e[0].isIntersecting&&au===null&&!calm)au=setInterval(()=>pick((ix+1)%3),4200)},{threshold:.4}).observe($('.pv'));
/* 글과 사진이 부드럽게 나타남 */
if(!calm){const q=$$('.cat h2,.cat .d,.man h2,.three>div,.quote,.chi h2,.chi figure,.kr h2,.ph,.cmp h2,.cmr,.wa h2,.wc,.pc,.cob h2,.col3>div,.ris h2,.rails h2,.sizes h2');const ri=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rvin');ri.unobserve(e.target)}}),{rootMargin:'0px 12% -6% 12%',threshold:.02});q.forEach(e=>{e.classList.add('rvx');ri.observe(e)})}
window.__S=S;
})();
