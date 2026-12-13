const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W,H,DPR,S,VW,VH;
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;VH=W>H?450:640;S=H/VH;VW=W/S}
addEventListener('resize',resize);resize();
/* ---------- sound ---------- */
let AC;function snd(f,d=.12,t='sine',s=0,v=.12){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(40,f+s),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(n+d)}catch(e){}}
/* ---------- level ---------- */
const GY=380,L=6500,GOAL=6250;
const ground=[[0,900],[1020,1700],[2040,2700],[3300,4100],[4300,5000],[5260,6500]].map(([a,b])=>({x:a,y:GY,w:b-a,h:400}));
const anchors=[[1870,150],[4200,170],[5130,170]];
const plats=[[500,290,140],[720,230,140],[2300,210,120],[2480,150,120],[2860,200,120],[3040,140,120],[3220,200,100],[3750,290,120],[5500,290,140]].map(([x,y,w])=>({x,y,w}));
const hints=[[1870,70,0],[1320,130,1],[3000,70,2],[3650,130,1],[4200,80,0],[4700,130,1],[5130,80,0],[5750,170,1]];
const stars=[],st=(x,y)=>stars.push({x,y,got:0});
const arc=(a,b,y,h,n)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1):.5;st(a+(b-a)*t,y-Math.sin(t*Math.PI)*h)}};
for(let x=300;x<=800;x+=100)st(x,340);
arc(900,1020,320,70,3);
for(let x=1100;x<=1250;x+=75)st(x,340);
for(let x=1420;x<=1620;x+=100)st(x,340);
arc(1700,2040,260,120,7);
plats.forEach(p=>{if(p.y<260)st(p.x+p.w/2,p.y-34)});
arc(2700,3300,250,130,10);
for(let x=3350;x<=3550;x+=100)st(x,340);
for(let x=3800;x<=4050;x+=90)st(x,340);
arc(4100,4300,300,100,4);
for(let x=4400;x<=4600;x+=100)st(x,340);
arc(5000,5260,300,100,5);
for(let x=5320;x<=5450;x+=65)st(x,340);
for(let x=5850;x<=6100;x+=100)st(x,340);
/* ---------- heroes ---------- */
const HC=[{col:'#2ec4c6',dk:'#1a8e92',w:30,h:38,sp:4.4,jp:12.6},{col:'#ff9a2e',dk:'#d9701a',w:46,h:54,sp:3.7,jp:13.4},{col:'#cfd8ea',dk:'#8d9bb8',w:32,h:40,sp:4.4,jp:12.6}];
const circ=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill()};
const tri=(x,y,hw,len)=>{ctx.beginPath();ctx.moveTo(x-hw,y);ctx.lineTo(x+hw,y);ctx.lineTo(x,y+len);ctx.fill()};
const ell=(x,y,rx,ry)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,6.2832);ctx.fill()};
function drawHero(i,x,y,o={}){
 const c=HC[i],w=c.w,h=c.h,d=o.d||1,sc=o.sc||1;
 ctx.save();ctx.translate(x,y);ctx.scale(sc*(o.sx||1),sc*(o.sy||1));ctx.lineJoin='round';
 if(i==2&&o.fire){const f=10+Math.random()*10;ctx.fillStyle='#ffb52e';tri(-w*.22,0,w*.13,f+8);tri(w*.22,0,w*.13,f+8);ctx.fillStyle='#fff3a0';tri(-w*.22,0,w*.06,f);tri(w*.22,0,w*.06,f)}
 ctx.fillStyle=i==2?'#4fb3ff':c.dk;ell(-w*.22,-3,w*.2,5);ell(w*.22,-3,w*.2,5);
 if(i==1){ctx.fillStyle='#ffb44d';const fx=o.sm?d*(w/2+22):0;circ(-d*(w/2+7)*(o.sm?-1:1)*(o.sm?0:1)+(o.sm?-d*(w/2+7):0),-h*.38,11);circ(o.sm?fx:d*(w/2+7),-h*.4,o.sm?16:11)}
 ctx.fillStyle=c.col;ctx.strokeStyle=c.dk;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,-h/2,w/2+3,h/2-2,0,0,6.2832);ctx.fill();ctx.stroke();
 const ey=-h*.62,ex=w*.2,er=i==1?w*.15:w*.17;
 if(i==0){ctx.fillStyle='#ff6fae';ell(0,-h*.86,w*.44,4.5);circ(-w*.36,-h*.97,5);circ(w*.36,-h*.97,5);ctx.strokeStyle='#ff6fae';ctx.lineWidth=1.6;for(let k=0;k<6;k++){const a=k*1.0472;ctx.beginPath();ctx.moveTo(0,-h*.3);ctx.lineTo(Math.cos(a)*w*.32,-h*.3+Math.sin(a)*w*.32);ctx.stroke()}[w*.14,w*.26].forEach(r=>{ctx.beginPath();ctx.arc(0,-h*.3,r,0,6.2832);ctx.stroke()});ctx.fillStyle=c.col;circ(-(w/2+2),-h*.33,5.5);circ(w/2+2,-h*.33,5.5)}
 if(i==1){ctx.fillStyle='#ffd24a';ell(0,-h*.32,w*.3,h*.2);ctx.fillStyle=c.dk;circ(-5,-h-1,5);circ(3,-h-3,5);circ(9,-h,4)}
 if(i==2){ctx.fillStyle='#27396a';ell(0,ey,w*.44,h*.15);ctx.fillStyle='#7ff3ff';circ(-ex,ey,er*.7);circ(ex,ey,er*.7);ctx.fillStyle='#6df5ff';circ(0,-h*.32,5.5);ctx.strokeStyle='#8d9bb8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(0,-h-9);ctx.stroke();ctx.fillStyle='#ff5a7a';circ(0,-h-11,3.5);ctx.fillStyle='#4fb3ff';circ(-(w/2+1),-h*.55,4);circ(w/2+1,-h*.55,4)}
 else{[-1,1].forEach(s=>{ctx.fillStyle='#fff';circ(s*ex,ey,er);ctx.fillStyle='#222';circ(s*ex+d*er*.35,ey+1,er*.5);ctx.fillStyle='#fff';circ(s*ex+d*er*.35+1.5,ey-1,er*.17)})}
 if(i==1){ctx.strokeStyle='#5a2d0c';ctx.lineWidth=3;[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*(ex+er*1.1),ey-er*1.9);ctx.lineTo(s*(ex-er*.9),ey-er*1.1);ctx.stroke()})}
 ctx.strokeStyle='#4a2a2a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(d*2,-h*.45,w*.12,.2,2.94);ctx.stroke();
 ctx.restore()}
/* ---------- state ---------- */
let p,hero,safe,cam,crates,pets,parts,win,winT,shake,tick=0,jumpBuf=0,powerEdge=0;
function mkCrates(){crates=[];pets=[];[[1320,3,'🐱'],[3650,3,'🐶'],[4700,3,'🐰'],[5750,2,'🐻']].forEach(([x,n,e])=>{for(let i=0;i<n;i++)crates.push({x:x-28,y:GY-56*(i+1),w:56,h:56,pet:i==0?e:null})})}
function reset(){p={x:120,y:GY,vx:0,vy:0,dir:1,g:true,sx:1,sy:1,coy:0,swing:null,sm:0};hero=0;safe={x:120,y:GY};cam={x:0,y:0};parts=[];win=0;winT=0;shake=0;stars.forEach(s=>s.got=0);mkCrates()}
function spawn(n,x,y,o){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=(o.s||3)*(.3+Math.random());parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(o.up||0),l:o.l||40,m:o.l||40,c:o.c[i%o.c.length],t:o.t||'c',z:o.z||4,g:o.g==null?.15:o.g})}}
/* ---------- input ---------- */
const K={},T={},down=n=>K[n]||T[n];
const km={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j',x:'p',z:'p',Shift:'p'};
function setHero(n){if(n==hero||win)return;detach(0);hero=n;spawn(12,p.x,p.y-20,{c:['#ffe14a','#fff','#ff6fae'],l:30,s:3.5});snd(520+n*160,.22,'triangle',300)}
function press(id){if(id[0]=='h'){setHero(+id[1]);return}T[id]=1;if(id=='j')jumpBuf=8;if(id=='p')powerEdge=1}
addEventListener('keydown',e=>{const k=e.key.length==1?e.key.toLowerCase():e.key;if(win&&winT>120){reset();return}if(k>='1'&&k<='3'){setHero(+k-1);return}const m=km[k];if(!m)return;e.preventDefault();if(!K[m]){if(m=='j')jumpBuf=8;if(m=='p')powerEdge=1}K[m]=1});
addEventListener('keyup',e=>{const k=e.key.length==1?e.key.toLowerCase():e.key;if(km[k])K[km[k]]=0});
function ui(){const m=Math.min(W,H),s=Math.max(60,Math.min(104,m*.17)),R=Math.max(26,Math.min(40,m*.075)),pd=12,y=H-pd-s*.7;
 return[{id:'l',x:pd+s*.7,y,r:s*.62},{id:'r',x:pd+s*2.1,y,r:s*.62},{id:'j',x:W-pd-s*.7,y,r:s*.68},{id:'p',x:W-pd-s*2.25,y:y-s*.1,r:s*.72},...[0,1,2].map(i=>({id:'h'+i,x:pd+R+i*(R*2+10),y:pd+R,r:R}))]}
const ptr=new Map();
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(win&&winT>120){reset();return}const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 const b=ui().find(b=>Math.hypot(b.x-x,b.y-y)<=b.r*1.15);if(b){ptr.set(e.pointerId,b.id);try{cv.setPointerCapture(e.pointerId)}catch(_){}press(b.id)}});
const rel=e=>{const id=ptr.get(e.pointerId);if(id){T[id]=0;ptr.delete(e.pointerId)}};
cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
addEventListener('blur',()=>{for(const k in K)K[k]=0;for(const k in T)T[k]=0});
/* ---------- powers & physics ---------- */
function attach(){const hc=HC[0],hy=p.y-hc.h*.7;let b=null,bd=1e9;
 anchors.forEach(a=>{const dx=a[0]-p.x,dy=a[1]-hy,d=Math.hypot(dx,dy);if(dy<-50&&Math.abs(dx)<420&&dx*p.dir>-140&&d<bd){bd=d;b=a}});
 if(b){p.swing={ax:b[0],ay:b[1],len:bd,dir:Math.sign(b[0]-p.x)||p.dir,t:0};p.vx+=p.swing.dir*2;p.g=false;snd(700,.2,'sine',500,.1);spawn(6,b[0],b[1],{c:['#ff6fae','#fff'],l:25,s:2})}else snd(250,.1,'sine',-60,.05)}
function detach(b){if(p.swing){p.swing=null;if(b){p.vy-=1.5;p.vx*=1.08}}}
function swingStep(dt){const hc=HC[0],s=p.swing;s.t+=dt;let hx=p.x,hy=p.y-hc.h*.7;
 p.vy+=.5*dt;p.vx+=s.dir*.2*dt+((down('r')?1:0)-(down('l')?1:0))*.1*dt;hx+=p.vx*dt;hy+=p.vy*dt;
 const dx=hx-s.ax,dy=hy-s.ay,d=Math.hypot(dx,dy);
 if(d>s.len){const nx=dx/d,ny=dy/d;hx=s.ax+nx*s.len;hy=s.ay+ny*s.len;const vn=p.vx*nx+p.vy*ny;if(vn>0){p.vx-=vn*nx;p.vy-=vn*ny}}
 p.x=hx;p.y=hy+hc.h*.7;const ox=p.x-s.ax;
 if(s.t>20&&((Math.abs(ox)>s.len*.5&&Math.sign(ox)==s.dir&&p.vy<.5)||s.t>260))detach(1)}
function breakCrate(c){c.dead=true;spawn(9,c.x+28,c.y+28,{c:['#c98a4b','#a56a31','#e0a866'],l:40,s:4,up:2,g:.3,z:5});snd(140,.25,'sawtooth',-70,.18);
 if(c.pet){pets.push({e:c.pet,x:c.x+28,y:c.y+40,vy:-9,by:GY});spawn(10,c.x+28,c.y,{c:['x'],t:'h',l:60,s:2,up:3,g:.02,z:6});setTimeout(()=>{snd(660,.15,'triangle',300);setTimeout(()=>snd(880,.2,'triangle',300),130)},120)}}
function smash(){const hc=HC[1];p.sm=16;shake=10;const cx=p.x+p.dir*50,cy=p.y-25;
 crates.forEach(c=>{if(c.dead)return;const nx=Math.max(c.x,Math.min(cx,c.x+c.w)),ny=Math.max(c.y,Math.min(cy,c.y+c.h));if(Math.hypot(nx-cx,ny-cy)<115)breakCrate(c)});
 spawn(14,cx,p.y-4,{c:['#fff','#ffe9a8','#ffb44d'],l:25,s:4,g:.05,z:5});snd(90,.3,'sawtooth',-30,.25)}
const ov=(x,y,w,h,s)=>x<s.x+s.w&&x+w>s.x&&y<s.y+s.h&&y+h>s.y;
function move(dt,hc){const w=hc.w,h=hc.h,SO=ground.concat(crates.filter(c=>!c.dead));
 p.x+=p.vx*dt;
 for(const s of SO)if(ov(p.x-w/2,p.y-h,w,h,s)){if(p.vx>0)p.x=s.x-w/2;else if(p.vx<0)p.x=s.x+s.w+w/2;p.vx=0}
 p.x=Math.max(w/2,Math.min(L-w/2,p.x));
 const py=p.y;p.y+=p.vy*dt;p.g=false;
 for(const s of SO)if(ov(p.x-w/2,p.y-h,w,h,s)){if(p.vy>=0){p.y=s.y;p.vy=0;p.g=true}else{p.y=s.y+s.h+h;p.vy=0}}
 if(p.vy>=0)for(const s of plats)if(py<=s.y+2&&p.y>=s.y&&p.x+w/2>s.x&&p.x-w/2<s.x+s.w){p.y=s.y;p.vy=0;p.g=true}}
function update(dt){
 const hc=HC[hero],ax=(down('r')?1:0)-(down('l')?1:0),pw=!!down('p');
 if(ax)p.dir=ax;
 if(powerEdge){powerEdge=0;if(hero==0&&!p.swing)attach();else if(hero==1)smash();else if(hero==2)snd(300,.15,'triangle',400,.08)}
 if(p.swing&&!pw)detach(1);
 p.coy=p.g?6:p.coy-dt;
 if(jumpBuf>0){jumpBuf-=dt;if(p.swing){detach(1);jumpBuf=0}else if(p.coy>0){p.vy=-hc.jp;p.g=false;p.coy=0;jumpBuf=0;p.sx=.8;p.sy=1.3;snd(440,.16,'square',360,.07)}}
 if(p.sm>0)p.sm-=dt;
 const wasG=p.g;
 if(p.swing)swingStep(dt);else{
  p.vx+=(ax*hc.sp-p.vx)*Math.min(1,.25*dt);
  if(hero==2&&pw){p.vy-=1.05*dt;if(p.vy<-6)p.vy=-6;if(Math.random()<.6)spawn(1,p.x,p.y+2,{s:1,c:['#ffb52e','#fff3a0'],l:18,up:-2,g:.1,z:5})}
  else p.vy=Math.min(hero==2?4.5:14,p.vy+(hero==2?.3:.6)*dt);
  move(dt,hc)}
 if(!wasG&&p.g&&!p.swing){p.sx=1.25;p.sy=.72;spawn(5,p.x,p.y,{s:1.5,c:['#fff','#e8ffe0'],l:20,g:.02});snd(180,.08,'sine',-60,.1)}
 p.sx+=(1-p.sx)*Math.min(1,.2*dt);p.sy+=(1-p.sy)*Math.min(1,.2*dt);
 if(p.g&&p.y==GY&&ground.some(g=>p.x>g.x+50&&p.x<g.x+g.w-50))safe={x:p.x,y:GY};
 let got=stars.filter(s=>s.got).length;
 stars.forEach(s=>{if(!s.got&&Math.hypot(s.x-p.x,s.y-(p.y-hc.h/2))<32){s.got=1;got++;spawn(8,s.x,s.y,{c:['#ffe14a','#fff','#ffb52e'],t:'s',l:30,s:3,g:.05,z:6});snd(700+(got%8)*70,.14,'triangle',250)}});
 pets.forEach(q=>{q.vy+=.5*dt;q.y+=q.vy*dt;if(q.y>=q.by){q.y=q.by;q.vy=-5-Math.random()*3}});
 if(p.y>760){p.x=safe.x;p.y=safe.y;p.vx=0;p.vy=0;p.swing=null;spawn(14,p.x,p.y-20,{c:['#bfeaff','#fff'],l:35,s:3,g:-.04,z:7});snd(260,.5,'sine',500,.1)}
 if(p.x>GOAL-100){win=1;winT=0;[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>snd(f,.3,'triangle',0,.14),i*140))}
 cam.x+=((p.x-VW*.4)-cam.x)*Math.min(1,.1*dt);cam.x=Math.max(0,Math.min(L-VW,cam.x));
 cam.y+=(Math.min(450-VH,p.y-VH*.6)-cam.y)*Math.min(1,.08*dt)}
/* ---------- draw ---------- */
const EM='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function star(x,y,r,f){ctx.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,rr=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fill()}
function draw(){
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);ctx.save();ctx.scale(S,S);
 const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#62c6ff');g.addColorStop(1,'#e6f8ff');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
 ctx.fillStyle='#fff4a0';circ(VW*.84,70+(VH-450)*.3,40);ctx.fillStyle='#ffe14a';circ(VW*.84,70+(VH-450)*.3,30);
 [[.15,'#b9eaa3',250,40,.004],[.3,'#8fd68a',300,32,.006]].forEach(([f,col,by,amp,k])=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,VH);for(let x=0;x<=VW+10;x+=10)ctx.lineTo(x,by+(VH-450)+Math.sin((x+cam.x*f)*k)*amp);ctx.lineTo(VW,VH);ctx.fill()});
 ctx.fillStyle='rgba(255,255,255,.92)';for(let i=0;i<7;i++){const T_=VW+300,x=(((i*260-cam.x*.25+tick*.15)%T_)+T_)%T_-150,y=40+(i*53%110)+(VH-450)*.2;circ(x,y,22);circ(x+26,y-8,28);circ(x+55,y,22);ell(x+27,y+8,48,16)}
 ctx.translate(-cam.x+(shake>.5?(Math.random()-.5)*shake:0),-cam.y+(shake>.5?(Math.random()-.5)*shake:0));
 const vx0=cam.x-120,vx1=cam.x+VW+120;
 ground.forEach(s=>{if(s.x+s.w<vx0||s.x>vx1)return;ctx.fillStyle='#9a6a45';ctx.fillRect(s.x,s.y,s.w,s.h);ctx.fillStyle='#62d35f';ctx.fillRect(s.x,s.y,s.w,16);ctx.fillStyle='#4fbf4f';for(let x=s.x;x<s.x+s.w;x+=24)circ(x+12,s.y+16,12);
  const c=['#ff6fae','#ffe14a','#fff','#a98bff'];for(let x=Math.max(s.x+30,Math.floor(vx0/70)*70);x<Math.min(s.x+s.w-20,vx1);x+=70){ctx.fillStyle=c[(x/70|0)%4];circ(x,s.y-5,5);ctx.fillStyle='#ffe14a';circ(x,s.y-5,2)}});
 plats.forEach(s=>{if(s.x+s.w<vx0||s.x>vx1)return;ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(s.x,s.y,s.w,16,8);ctx.fill();circ(s.x+s.w*.25,s.y,12);circ(s.x+s.w*.55,s.y-5,16);circ(s.x+s.w*.8,s.y,11)});
 crates.forEach(c=>{if(c.dead)return;ctx.fillStyle='#c98a4b';ctx.beginPath();ctx.roundRect(c.x,c.y,56,56,6);ctx.fill();ctx.strokeStyle='#8f5a26';ctx.lineWidth=4;ctx.stroke();ctx.beginPath();ctx.moveTo(c.x+6,c.y+6);ctx.lineTo(c.x+50,c.y+50);ctx.moveTo(c.x+50,c.y+6);ctx.lineTo(c.x+6,c.y+50);ctx.stroke();
  if(c.pet){ctx.fillStyle='#ffe9c4';ctx.beginPath();ctx.roundRect(c.x+14,c.y+14,28,28,6);ctx.fill();ctx.font='22px '+EM;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.pet,c.x+28,c.y+29+Math.sin(tick*.2)*2)}});
 anchors.forEach(a=>{ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a[0],a[1]-500);ctx.lineTo(a[0],a[1]);ctx.stroke();const k=1+Math.sin(tick*.1)*.08;ctx.fillStyle='rgba(255,111,174,.35)';circ(a[0],a[1],24*k);ctx.fillStyle='#ff6fae';circ(a[0],a[1],14);ctx.fillStyle='#fff';circ(a[0]-4,a[1]-4,4)});
 ctx.fillStyle='#ffe14a';stars.forEach(s=>{if(s.got||s.x<vx0||s.x>vx1)return;ctx.save();ctx.translate(s.x,s.y+Math.sin(tick*.08+s.x)*3);ctx.scale(Math.cos(tick*.06+s.x*.01)*.3+.8,1);ctx.fillStyle='#ffb52e';star(0,0,17);ctx.fillStyle='#ffe14a';star(0,0,14);ctx.restore()});
 hints.forEach(h=>{if(h[0]<vx0||h[0]>vx1)return;if(h[2]==1&&crates.every(c=>c.dead||Math.abs(c.x+28-h[0])>40))return;const y=h[1]+Math.sin(tick*.07+h[0])*6;ctx.fillStyle='rgba(255,255,255,.9)';circ(h[0],y,30);tri(h[0]-8,y+26,8,12);drawHero(h[2],h[0],y+19,{sc:.6})});
 ctx.font='96px '+EM;ctx.textAlign='center';ctx.textBaseline='bottom';ctx.fillText('🚀',GOAL,GY+8+Math.sin(tick*.1)*3);
 ctx.font='34px '+EM;pets.forEach(q=>ctx.fillText(q.e,q.x,q.y));
 if(p.swing){const hc=HC[0];ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p.swing.ax,p.swing.ay);ctx.lineTo(p.x,p.y-hc.h*.7);ctx.stroke()}
 drawHero(hero,p.x,p.y,{d:p.dir,sx:p.sx,sy:p.sy,fire:hero==2&&!!down('p'),sm:p.sm>0});
 parts.forEach(q=>{ctx.globalAlpha=Math.max(0,q.l/q.m);if(q.t=='h'){ctx.font=q.z*4+'px '+EM;ctx.fillText('💖',q.x,q.y)}else if(q.t=='s'){ctx.fillStyle=q.c;star(q.x,q.y,q.z)}else if(q.t=='k'){ctx.fillStyle=q.c;ctx.fillRect(q.x,q.y,q.z,q.z*.6)}else{ctx.fillStyle=q.c;circ(q.x,q.y,q.z)}});ctx.globalAlpha=1;
 ctx.restore();
 /* HUD */
 const B=ui(),m=Math.min(W,H),R=B[4].r;let need=-1;
 if(!win){const h=hints.find(h=>h[0]>p.x-100&&h[0]<p.x+450&&!(h[2]==1&&crates.every(c=>c.dead||Math.abs(c.x+28-h[0])>40)));if(h)need=h[2]}
 const pulse=id=>{ctx.strokeStyle='#ffe14a';ctx.lineWidth=6;const b=B.find(b=>b.id==id);ctx.beginPath();ctx.arc(b.x,b.y,b.r*(1.12+.12*Math.sin(tick*.2)),0,6.2832);ctx.stroke()};
 B.forEach(b=>{const i=b.id[0]=='h'?+b.id[1]:-1,on=T[b.id]||K[b.id];ctx.globalAlpha=i>=0&&i!=hero?.7:1;ctx.fillStyle=on?'rgba(255,255,255,.95)':'rgba(255,255,255,.72)';circ(b.x,b.y,b.r);
  if(i>=0){if(i==hero){ctx.strokeStyle='#ff6fae';ctx.lineWidth=5;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.2832);ctx.stroke()}drawHero(i,b.x,b.y+b.r*.72,{sc:b.r*1.45/HC[i].h})}
  else{ctx.fillStyle=b.id=='p'?['#2ec4c6','#ff9a2e','#4fb3ff'][hero]:'#7a62d6';const r=b.r;
   if(b.id=='l'||b.id=='r'){const s=b.id=='l'?-1:1;ctx.beginPath();ctx.moveTo(b.x+s*r*.4,b.y);ctx.lineTo(b.x-s*r*.3,b.y-r*.45);ctx.lineTo(b.x-s*r*.3,b.y+r*.45);ctx.fill()}
   else if(b.id=='j'){ctx.beginPath();ctx.moveTo(b.x,b.y-r*.45);ctx.lineTo(b.x-r*.45,b.y+r*.3);ctx.lineTo(b.x+r*.45,b.y+r*.3);ctx.fill()}
   else if(hero==0){ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=4;for(let k=0;k<6;k++){const a=k*1.0472;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+Math.cos(a)*r*.6,b.y+Math.sin(a)*r*.6);ctx.stroke()}[.3,.55].forEach(f=>{ctx.beginPath();ctx.arc(b.x,b.y,r*f,0,6.2832);ctx.stroke()})}
   else if(hero==1){ctx.beginPath();for(let k=0;k<16;k++){const a=k*.3927,rr=k%2?r*.3:r*.62;ctx.lineTo(b.x+Math.cos(a)*rr,b.y+Math.sin(a)*rr)}ctx.fill()}
   else{ctx.beginPath();ctx.moveTo(b.x,b.y-r*.6);ctx.quadraticCurveTo(b.x+r*.55,b.y+r*.1,b.x,b.y+r*.6);ctx.quadraticCurveTo(b.x-r*.55,b.y+r*.1,b.x,b.y-r*.6);ctx.fill()}}ctx.globalAlpha=1});
 if(need>=0){if(need!=hero)pulse('h'+need);else pulse('p')}else if(p.x<250&&tick<900)pulse('r');
 const sx=W-12-R,sy=12+R,got=stars.filter(s=>s.got).length/stars.length;
 ctx.fillStyle='rgba(255,255,255,.8)';circ(sx,sy,R);ctx.strokeStyle='#ffb52e';ctx.lineWidth=7;ctx.beginPath();ctx.arc(sx,sy,R-4,-1.5708,-1.5708+6.2832*got);ctx.stroke();ctx.fillStyle='#ffb52e';star(sx,sy,R*.5);
 if(win){const k=1+Math.sin(tick*.2)*.1;ctx.fillStyle='#ffe14a';ctx.save();ctx.translate(W/2,H*.4);ctx.scale(k,k);star(0,0,Math.min(W,H)*.22);ctx.fillStyle='#fff6b0';star(0,0,Math.min(W,H)*.15);ctx.restore()}}
/* ---------- loop ---------- */
reset();let last=performance.now();
function frame(now){const dt=Math.min(2.5,(now-last)/16.667);last=now;tick+=dt;
 if(!win)update(dt);else{winT+=dt;if(Math.random()<.5)spawn(2,cam.x+Math.random()*VW,cam.y-10,{c:['#ff6fae','#ffe14a','#2ec4c6','#ff9a2e','#a98bff'],t:'k',l:200,s:1.2,g:.06,z:8});if(winT%30<dt&&p.g)p.vy=-9;p.vy+=.5*dt;p.y=Math.min(GY,p.y+p.vy*dt);if(p.y>=GY)p.vy=0}
 shake*=Math.pow(.85,dt);
 parts.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;q.l-=dt});parts=parts.filter(q=>q.l>0);
 draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
