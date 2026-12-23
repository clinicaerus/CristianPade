// Personajes articulados de «Remate y Globo». Se usa igual en la web y para grabar el episodio.
const Raq=(()=>{
const INK='#101A3A',PALE='#E3EAF2',COB='#2340C8',CORAL='#FF5240',LIME='#DDF247',TEAL='#17BFAE',W='#FFFFFF';
const CH={
 R:{f:'d',cara:CORAL,marco:INK,cinta:LIME,piel:'#FF8A78',cam:INK,det:LIME,pan:W,zap:LIME,leg:1,anc:1},
 G:{f:'r',cara:'#F6F8FB',marco:TEAL,cinta:null,piel:'#9BE0D9',cam:TEAL,det:W,pan:INK,zap:W,leg:.9,anc:1.2},
 S:{f:'r',cara:W,marco:'#0B2A5B',cinta:'#FFCF33',piel:'#C6DBF5',cam:'#0B2A5B',det:'#FFCF33',pan:'#FFCF33',zap:W,leg:1.1,anc:.92},
 P:{f:'d',cara:'#FF5FA2',marco:'#2A1030',cinta:W,piel:'#FF9CC6',cam:'#2A1030',det:'#FF5FA2',pan:W,zap:'#FF5FA2',leg:.94,anc:.95}};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=u=>(u=cl(u),u*u*(3-2*u)),out=u=>1-(1-cl(u))**3,back=(u,k=1.7)=>(u=cl(u)-1,u*u*((k+1)*u+k)+1),fr=x=>x-Math.floor(x),sin=Math.sin,cos=Math.cos,PI=Math.PI;
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],ss((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]};
const mix=(a,b,u)=>{if(u<=0)return a;if(u>=1)return b;if(typeof a==='number')return a+(b-a)*u;if(Array.isArray(a))return a.map((v,i)=>mix(v,b[i],u));const o={...a};for(const k in b)o[k]=k in a?mix(a[k],b[k],u):b[k];return o};
const mez=(h,q)=>{const n=[1,3,5].map(i=>parseInt(h.substr(i,2),16)),m=[1,3,5].map(i=>parseInt(q.substr(i,2),16));return(u)=>'rgb('+n.map((v,i)=>Math.round(v+(m[i]-v)*u))+')'},osc=(h,u=.2)=>mez(h,INK)(u);
// ---------- posturas: manos respecto al pecho (x hacia delante), pies respecto al suelo
const B={hx:0,hy:0,j:0,lean:0,tilt:0,rot:0,rk:-158,hA:[34,106],hB:[-30,108],eA:1,eB:1,fA:[24,0,0],fB:[-24,0,0]};
const po=o=>({...B,...o});
const X={
 idle:po({}),
 lista:po({hy:26,lean:12,hA:[70,34],hB:[60,44],rk:48,fA:[46,0,0],fB:[-40,0,0]}),
 jarras:po({hA:[40,86],eA:-1,hB:[-40,86],rk:-150,lean:-4,hy:4,fA:[34,0,0],fB:[-34,0,0]}),
 yo:po({hA:[22,28],eA:1,hB:[-44,84],rk:-150,lean:-9,tilt:-5,fA:[36,0,0],fB:[-34,0,0]}),
 senala:po({hA:[40,86],eA:-1,hB:[108,-8],rk:78,lean:15,hy:10,fA:[58,0,0],fB:[-40,0,0]}),
 arriba:po({hA:[52,-104],hB:[-40,78],rk:-140,lean:-12,tilt:-14,fA:[32,0,0],fB:[-38,0,0]}),
 hombros:po({hA:[92,44],eA:1,hB:[-84,48],eB:-1,rk:-70,tilt:7,hy:6}),
 brazos:po({hA:[82,-84],hB:[-88,-78],rk:-24,eB:-1,lean:-4}),
 manocara:po({hA:[30,-62],eA:1,hB:[-32,104],rk:165,lean:8,tilt:14}),
 suelo:po({hy:142,lean:-26,tilt:6,hA:[-44,96],hB:[-84,84],rk:-96,fA:[128,-6,-62],fB:[108,-2,-50]}),
 sacudir:po({hA:[24,92],hB:[-30,100],rk:165,lean:18,hy:12})};
const GOLPE={
 drive:[[-.42,{hB:[10,40],rk:20,lean:4,hy:26}],[-.17,{hB:[-104,6],hA:[88,-6],rk:-104,lean:-10,hy:34}],[0,{hB:[104,6],hA:[-10,60],rk:74,lean:16,hy:20}],[.14,{hB:[100,-52],hA:[-40,70],rk:22,lean:18,hy:14}],[.42,{hB:[60,44],hA:[70,34],rk:48,lean:12,hy:26}]],
 remate:[[-.5,{hB:[40,30],rk:20,lean:2,hy:52,j:0}],[-.2,{hB:[-62,-62],hA:[70,-92],rk:-130,lean:-20,hy:-4,j:80,fA:[30,34,20],fB:[-54,52,60]}],[0,{hB:[92,-80],hA:[34,-10],rk:34,lean:6,hy:-6,j:118,fA:[34,20,10],fB:[-60,40,60]}],[.13,{hB:[84,58],hA:[-24,64],rk:140,lean:30,hy:0,j:78,fA:[44,6,0],fB:[-54,30,50]}],[.3,{hB:[50,84],hA:[30,60],rk:150,lean:26,hy:52,j:0,fA:[50,0,0],fB:[-44,0,0]}],[.55,{hB:[60,44],hA:[70,34],rk:48,lean:12,hy:26,j:0}]],
 globo:[[-.5,{hB:[10,60],rk:120,lean:6,hy:24}],[-.18,{hB:[-46,108],hA:[60,30],rk:-160,lean:14,hy:56}],[0,{hB:[84,74],hA:[-10,70],rk:98,lean:14,hy:46}],[.18,{hB:[102,-62],hA:[-30,70],rk:24,lean:-6,hy:2}],[.7,{hB:[100,-58],hA:[-26,80],rk:26,lean:-6,hy:0}],[1.1,{hB:[-30,108],hA:[34,106],rk:200,lean:0,hy:0}]]};
function golpe(p,tipo,dt){const k=GOLPE[tipo],a=k[0][0],b=k[k.length-1][0];if(dt<a-.12||dt>b+.15)return p;return mix(p,{...p,...kf(dt,k)},Math.min(ss((dt-a+.12)/.12),ss((b+.15-dt)/.15)))}
// Correr sin que patinen los pies: la fase sale de la distancia recorrida
function corre(px,t,s,d,base,lento=1){const v=(px(t+.02)-px(t-.02))/.04/s,g=ss(Math.abs(v)/(lento?300:200)),S=lento?250:190,q=px(t)*d/s/S,a=lento?.42:.5,f=i=>{const u=fr(q+i*.5);if(u<a)return[(a/2-u)*S,0,0];const w=(u-a)/(1-a);return[(-a/2+a*ss(w))*S,sin(PI*w)*(lento?66:24),48*sin(PI*Math.min(1,w*1.5))*(1-w)-14*w]},m=sin(2*PI*q),n=Math.sign(v*d);
 return mix(base,{...base,hy:12+Math.abs(sin(2*PI*q))*-12,lean:lento?15*n:4*n,hA:lento?[26+62*m,46-26*Math.max(0,m)]:[20+42*m,98],hB:lento?[14-66*m,48-24*Math.max(0,-m)]:[-6-40*m,100],rk:lento?40-50*m:-158-24*m,fA:f(0),fB:f(1)},g)}
// ---------- esqueleto
const L1=80,L2=80,A1=64,A2=62;
function ik(a,b,l1,l2,e){let dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||1,m=(l1+l2)*.995;if(D>m){dx*=m/D;dy*=m/D;D=m;b=[a[0]+dx,a[1]+dy]}const h=Math.sqrt(Math.max(0,l1*l1-D*D/4))*e;return[[a[0]+dx/2-dy/D*h,a[1]+dy/2+dx/D*h],b]}
const gi=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
function hueso(ch,p){const le=ch.leg,r=p.lean*PI/180,H=[p.hx,-176*le+p.hy*le-p.j],at=(x,y)=>{const q=gi(x,y,r);return[H[0]+q[0],H[1]+q[1]]},C=at(0,-112),w=ch.anc,sA=at(24*w,-104),sB=at(-26*w,-104),hA=[C[0]+p.hA[0],C[1]+p.hA[1]],hB=[C[0]+p.hB[0],C[1]+p.hB[1]];
 const [eA,mA]=ik(sA,hA,A1,A2,p.eA),[eB,mB]=ik(sB,hB,A1,A2,p.eB),pA=[H[0]+11,H[1]],pB=[H[0]-11,H[1]],[kA,tA]=ik(pA,[p.hx+p.fA[0],-20-p.fA[1]-p.j],L1*le,L2*le,-1),[kB,tB]=ik(pB,[p.hx+p.fB[0],-20-p.fB[1]-p.j],L1*le,L2*le,-1),q=gi(0,-90,p.rk*PI/180);
 return{H,C,r,sA,sB,eA,eB,mA,mB,pA,pB,kA,kB,tA,tB,pala:[mB[0]+q[0],mB[1]+q[1]]}}
const pala=(ch,p,x,y,s,d)=>{const k=hueso(ch,p);return[x+k.pala[0]*s*d,y+k.pala[1]*s]};
const coco=(ch,p,x,y,s,d)=>{const k=hueso(ch,p),q=gi(0,-172,k.r+p.tilt*PI/180);return[x+(k.C[0]+q[0])*s*d,y+(k.C[1]+q[1])*s]};
function ln(c,w,h,...pt){c.strokeStyle=h;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pt.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
const el=(c,x,y,a,b,h)=>{c.fillStyle=h;c.beginPath();c.ellipse(x,y,Math.max(0,a),Math.max(0,b),0,0,2*PI);c.fill()};
const rr=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const me=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function cab(c,f,k=1){c.beginPath();if(f==='d'){c.moveTo(0,158*k);c.bezierCurveTo(62*k,158*k,146*k,62*k,146*k,-38*k);c.bezierCurveTo(146*k,-112*k,88*k,-152*k,0,-152*k);c.bezierCurveTo(-88*k,-152*k,-146*k,-112*k,-146*k,-38*k);c.bezierCurveTo(-146*k,62*k,-62*k,158*k,0,158*k)}else c.ellipse(0,0,146*k,152*k,0,0,2*PI);c.closePath()}
function cuello(c,h){c.fillStyle=h;c.beginPath();c.moveTo(-23,232);c.lineTo(-23,208);c.lineTo(-94,96);c.lineTo(94,96);c.lineTo(23,208);c.lineTo(23,232);c.closePath();c.moveTo(0,197);c.lineTo(33,149);c.quadraticCurveTo(0,165,-33,149);c.closePath();c.fill('evenodd')}
function cara(c,ch,f){const o={look:[.5,0],lid:0,brow:[0,0,0],boca:'pilla',habla:0,t:0,vx:0,...f},I=INK,d=ch.f==='d';
 if(ch.cinta){for(const i of[0,1]){const b=sin(o.t*7+i*1.3)*14,k=cl(o.vx/500,-1,1);c.strokeStyle=osc(ch.cinta,.1+.12*i);c.lineWidth=20;c.lineCap='round';c.beginPath();c.moveTo(-132,-78);c.quadraticCurveTo(-176-40*Math.max(0,k),-70+b*.4+i*20,-190-62*k-i*8,-16+i*34-70*Math.max(0,k)+b);c.stroke()}}
 c.save();c.translate(-9,3);cuello(c,osc(ch.marco,.55));cab(c,ch.f);c.fillStyle=osc(ch.marco,.55);c.fill();c.restore();
 cuello(c,ch.marco);cab(c,ch.f);c.fillStyle=ch.marco;c.fill();
 c.save();cab(c,ch.f,.885);c.fillStyle=ch.cara;c.fill();c.clip();const fx=18;
 c.fillStyle=osc(ch.cara,.17);for(let j=-5;j<6;j++)for(let i=-5;i<6;i++){const x=i*27+(j%2?13.5:0),y=j*25,w=d?(y>0?122-y*.95:116):Math.sqrt(Math.max(0,120*120-y*y));if(Math.abs(x)<w&&Math.abs(y)<122&&((x-fx)/108)**2+((y-6)/80)**2>1&&!(ch.cinta&&y<-52)){c.beginPath();c.arc(x,y,6,0,7);c.fill()}}
 if(ch.cinta){c.fillStyle=ch.cinta;c.beginPath();c.moveTo(-170,-100);c.quadraticCurveTo(0,-116,170,-100);c.lineTo(170,-66);c.quadraticCurveTo(0,-82,-170,-66);c.fill()}c.restore();
 for(const g of[-1,1]){const x=fx+g*38,y=-14;if(o.lid>.86){c.strokeStyle=I;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x-26,y+4);c.quadraticCurveTo(x,y+20,x+26,y+4);c.stroke()}else{const ly=o.lid>0?y-36+70*o.lid:y-60;c.save();c.beginPath();c.rect(x-40,ly,80,120);c.clip();el(c,x,y,30,34,W);c.beginPath();c.ellipse(x,y,30,34,0,0,2*PI);c.clip();el(c,x+o.look[0]*13,y+o.look[1]*16,15.5,15.5,I);el(c,x+o.look[0]*13+5,y+o.look[1]*16-6,5,5,W);c.restore();if(!d){c.strokeStyle=I;c.lineWidth=4;c.save();c.beginPath();c.rect(x-40,ly,80,120);c.clip();c.beginPath();c.ellipse(x,y,30,34,0,0,2*PI);c.stroke();c.restore()}if(o.lid>0){const w=30*Math.sqrt(Math.max(.1,1-((ly-y)/36)**2));ln(c,6,I,[x-w-2,ly],[x+w+2,ly])}}
  const by=y-46-o.brow[0]-(g>0?o.brow[2]:0),a=o.brow[1]*g;ln(c,10,I,[x-25,by+a*12],[x+25,by-a*12])}
 const x=fx+4,y=50;c.strokeStyle=I;c.lineWidth=8;c.lineCap=c.lineJoin='round';c.beginPath();
 if(o.habla>.05){const h=10+34*o.habla,w=25-5*o.habla;c.save();c.roundRect(x-w,y-h*.4,2*w,h,Math.min(w,h/2));c.fillStyle=I;c.fill();c.clip();el(c,x,y+h*.6,w*.8,h*.32,'#FF8E80');if(h>22){c.fillStyle=W;c.fillRect(x-w*.7,y-h*.4,w*1.4,6)}c.restore()}
 else if(o.boca==='pilla'){c.moveTo(x-24,y+3);c.quadraticCurveTo(x+8,y+15,x+32,y-13);c.stroke()}
 else if(o.boca==='risa'){c.moveTo(x-35,y-10);c.lineTo(x+35,y-10);c.quadraticCurveTo(x+29,y+28,x,y+28);c.quadraticCurveTo(x-29,y+28,x-35,y-10);c.closePath();c.fillStyle=W;c.fill();c.lineWidth=7;c.stroke();ln(c,4,I,[x-29,y+6],[x+29,y+6])}
 else if(o.boca==='recta'){c.moveTo(x-20,y);c.lineTo(x+20,y);c.stroke()}
 else if(o.boca==='sonrisa'){c.moveTo(x-23,y-4);c.quadraticCurveTo(x,y+15,x+23,y-4);c.stroke()}
 else if(o.boca==='o')el(c,x,y+2,13,17,I);
 else{c.moveTo(x-30,y);c.quadraticCurveTo(x-20,y-15,x-10,y);c.quadraticCurveTo(x,y+15,x+10,y);c.quadraticCurveTo(x+20,y-15,x+30,y);c.stroke()}}
function paleta(c,ch,m,a){c.save();c.translate(m[0],m[1]);c.rotate(a*PI/180);rr(c,-7,-34,14,50,5,ch.pan===INK?INK:'#33406B');c.fillStyle=ch.marco;c.beginPath();c.moveTo(-7,-30);c.lineTo(-26,-64);c.lineTo(26,-64);c.lineTo(7,-30);c.fill();c.beginPath();c.ellipse(0,-92,ch.f==='d'?37:40,42,0,0,2*PI);c.fill();c.beginPath();c.ellipse(0,-92,30,34,0,0,2*PI);c.fillStyle=ch.cara;c.fill();c.fillStyle=osc(ch.cara,.22);for(const[x,y]of[[0,-108],[-12,-100],[12,-100],[0,-92],[-14,-84],[14,-84],[0,-76]]){c.beginPath();c.arc(x,y,3.6,0,7);c.fill()}c.restore()}
function zapa(c,ch,t,a,o){c.save();c.translate(t[0],t[1]);c.rotate(a*PI/180);const z=o?osc(ch.zap,.18):ch.zap;c.fillStyle=z;c.beginPath();c.moveTo(-15,-10);c.lineTo(10,-12);c.quadraticCurveTo(20,0,38,4);c.quadraticCurveTo(46,10,42,16);c.lineTo(-17,16);c.quadraticCurveTo(-22,2,-15,-10);c.fill();ln(c,6,o?osc(INK,0):INK,[-15,17],[40,17]);ln(c,3.5,osc(ch.zap,.45),[8,-5],[17,1]);c.restore()}
function persona(c,ch,x,y,s,d,p,f={}){const k=hueso(ch,p),b=osc(ch.piel,.16);c.save();c.translate(x,y);c.scale(s*d,s);
 if(f.sombra!==0){const q=cl(1-p.j/320,.35);c.globalAlpha=.2;el(c,p.hx+(p.hy>90?26:4),2,(p.hy>90?120:78)*q,12*q,f.sombra||INK);c.globalAlpha=1}
 if(p.rot){c.translate(k.H[0],k.H[1]);c.rotate(p.rot*PI/180);c.translate(-k.H[0],-k.H[1])}
 const pier=(h,r,t,a,o)=>{const q=o?b:ch.piel;ln(c,27,q,h,r);ln(c,22,q,r,t);ln(c,24,o?'#CBD4E6':W,me(r,t,.78),t);zapa(c,ch,t,a,o);ln(c,39,o?osc(ch.pan,.2):ch.pan,h,me(h,r,.5))};
 const braz=(h,e,m,o)=>{const q=o?b:ch.piel;ln(c,21,q,h,e);ln(c,18,q,e,m);ln(c,29,o?osc(ch.cam,ch.cam===INK?0:.22):ch.cam,h,me(h,e,.5));el(c,m[0],m[1],13,13,q)};
 if(!f.delante)braz(k.sA,k.eA,k.mA,1);pier(k.pA,k.kA,k.tA,p.fA[2],1);pier(k.pB,k.kB,k.tB,p.fB[2],0);
 c.save();c.translate(k.H[0],k.H[1]);c.rotate(k.r);const w=ch.anc;
 rr(c,-29*w,-20,58*w,34,14,ch.pan);c.fillStyle=ch.cam;c.beginPath();c.moveTo(-40*w,-108);c.quadraticCurveTo(0,-126,40*w,-108);c.quadraticCurveTo(44*w,-54,31*w,-4);c.quadraticCurveTo(0,4,-31*w,-4);c.quadraticCurveTo(-44*w,-54,-40*w,-108);c.fill();
 c.save();c.clip();c.fillStyle=ch.det;c.beginPath();c.moveTo(-60,-54);c.lineTo(60,-84);c.lineTo(60,-68);c.lineTo(-60,-38);c.fill();c.restore();c.restore();
 c.save();c.translate(k.C[0],k.C[1]);c.rotate(k.r+p.tilt*PI/180);const q=f.sq||1;c.scale(.7/Math.sqrt(q),.7*q);c.translate(0,-246);
 rr(c,-20,190,40,64,8,ch.pan===INK?INK:W);for(const yy of[214,232])ln(c,4,'#9AA6C4',[-17,yy+6],[17,yy-6]);
 cara(c,ch,f);c.restore();
 if(f.pala!==0)paleta(c,ch,k.mB,p.rk);braz(k.sB,k.eB,k.mB,0);if(f.delante)braz(k.sA,k.eA,k.mA,1);c.restore()}
function bola(c,x,y,r=17,a=0){c.save();c.translate(x,y);c.rotate(a);el(c,0,0,r,r,'#C6E02A');el(c,-r*.08,-r*.08,r*.9,r*.9,LIME);c.strokeStyle=W;c.lineWidth=Math.max(2,r*.13);for(const g of[-1,1]){c.beginPath();c.moveTo(g*r*.62,-r*.75);c.quadraticCurveTo(0,0,g*r*.62,r*.75);c.stroke()}c.restore()}
// ---------- pista y grada
let sem=11;const az=()=>(sem=(sem*16807)%2147483647)/2147483647,uno=a=>a[Math.floor(az()*a.length)];
const GENTE=[];for(let f=0;f<6;f++)for(let x=-520;x<2500;x+=94)GENTE.push([x+(f%2?47:0)+az()*18-9,262+f*96,uno(['#8FA3CC','#A7B7D8','#7E93C2','#B9C5E0','#98A9D0','#8FA3CC','#A7B7D8','#FF8F82','#8ED9D0','#E9F58E']),uno(['#F3D3BD','#E2B596','#C68F6C','#8F6146','#F7DECB']),uno(['#2B3350','#5A4334','#8A6A48','#3B2C2A','#C9A56B']),az()*6.28,az()]);
function publico(c,t,lk=0,ex=0,up=0,x0=-600,x1=2600){c.fillStyle='#C3CFE6';c.fillRect(-2000,150,6000,712);let y0;
 for(const[x,y,ro,pi,pe,ph,q]of GENTE){if(y!==y0){c.fillStyle=((y-262)/96)%2?'#AFBEDC':'#BAC7E2';c.fillRect(-2000,y+36,6000,96);y0=y}if(x<x0||x>x1)continue;
  const Y=y-Math.abs(sin(t*(7+2*q)+ph))*22*ex-sin(t*1.6+ph)*2;if(ex>.15&&q>.35)for(const g of[-1,1]){const z=x+g*(33+6*sin(t*9+ph)),yy=Y+30-62*Math.min(1,ex*1.4);ln(c,11,ro,[x+g*24,Y+30],[z,yy]);el(c,z,yy-4,7,7,pi)}
  rr(c,x-33,Y+18,66,82,24,ro);el(c,x,Y-3,24,24,pe);const hx=x+lk*7,hy=Y+2-up*7;el(c,hx,hy+3.5,19,17.5,pi);for(const g of[-1,1])el(c,hx+lk*5+g*7,hy+1-up*4,2.6,2.6,INK);if(ex>.3||up>.5)el(c,hx+lk*5,hy+12-up*3,4,4,'#7A2F35')}}
function letra(c,s,x,y,z,h=INK,w=600,a=1,al='left'){if(a<=0)return;c.save();c.globalAlpha=a;c.font=`${w} ${z}px Outfit, "Trebuchet MS", sans-serif`;c.textAlign=al;c.fillStyle=h;c.fillText(s,x,y);c.restore()}
function vallas(c,m){for(let i=-2;i<8;i++){const x=75+i*295,k=((i%3)+3)%3;c.fillStyle=[INK,LIME,CORAL][k];c.fillRect(x,762,296,78);letra(c,['Gran Torneo',m||'Tu marca aquí','Pádel en vivo'][k],x+147,811,34,[W,INK,W][k],600,1,'center')}}
function pista(c,wob=0){c.fillStyle=COB;c.fillRect(-2000,840,6000,2400);vallas(c);c.fillStyle='rgba(240,245,252,.45)';c.fillRect(75,330,1770,510);
 for(let i=0;i<7;i++)ln(c,5,'#9FB0C8',[75+i*295,330],[75+i*295,840]);ln(c,7,'#9FB0C8',[75,330],[1845,330]);
 for(const[a,b]of[[200,330],[520,650],[1390,1520]]){c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.moveTo(a+90,340);c.lineTo(b+90,340);c.lineTo(b-60,836);c.lineTo(a-60,836);c.fill()}
 ln(c,5,W,[75,846],[1845,846]);ln(c,8,W,[-60,1010],[1980,1010]);
 for(const[x,g]of[[75,-1],[1845,1]]){const o=g<0?wob:0;c.beginPath();c.moveTo(x+o,330);c.lineTo(x+g*140+o,300);c.lineTo(x+g*140+o,1010);c.lineTo(x+o,846);c.closePath();c.fillStyle='rgba(255,255,255,.45)';c.fill();c.strokeStyle='#9FB0C8';c.lineWidth=5;c.stroke()}
 ln(c,6,W,[985,846],[925,1010])}
function red(c){c.fillStyle='rgba(16,26,58,.35)';c.beginPath();c.moveTo(985,725);c.lineTo(985,846);c.lineTo(925,1010);c.lineTo(925,862);c.fill();for(let k=1;k<6;k++){const u=k/6;ln(c,2,'rgba(16,26,58,.45)',[985-60*u,725+137*u],[985-60*u,846+164*u]);ln(c,2,'rgba(16,26,58,.45)',[985,725+121*u],[925,862+148*u])}ln(c,10,W,[985,725],[925,862]);ln(c,9,INK,[985,718],[985,846]);ln(c,11,INK,[925,855],[925,1012])}
const brillo=(c,p,dt,h=INK,r0=52)=>{const u=dt/.24;if(u<0||u>=1)return;for(let k=0;k<7;k++){const a=k/7*6.283+.3,r=r0+44*out(u),q=r+22*(1-u);ln(c,7*(1-u)+1,h,[p[0]+cos(a)*r,p[1]+sin(a)*r],[p[0]+cos(a)*q,p[1]+sin(a)*q])}};
// ---------- peloteo: la bola sale siempre de la pala real de cada jugador
class Peloteo{
 constructor(H,o={}){this.s=.72;this.y={R:918,G:918,...o.y};this.T=o.T;this.ch=o.ch||{R:CH.R,G:CH.G};this.H=o.T?[-1,0,1].flatMap(k=>H.map(h=>({...h,t:h.t+k*o.T}))):H;this.D={R:1,G:-1};this.ini=o.ini||{};
  this.K={};for(const q of['R','G']){const k=[];for(const h of this.H)if(h.q===q)k.push([h.t-.14,h.x],[h.t+.2,h.x]);if(o.K?.[q])k.push(...o.K[q]);if(this.ini[q]!==undefined)k.unshift([0,this.ini[q]]);this.K[q]=k}
  this.H.forEach(h=>h.p=pala(this.ch[h.q],this.pose(h.q,h.t),this.px(h.q,h.t),this.y[h.q],this.s,this.D[h.q]))}
 px(q,t){return kf(t,this.K[q])}
 pose(q,t){const b=mix(X.lista,{...X.lista,hy:34},.5+.5*sin(t*9+(q==='G'?2:0)));let p=corre(u=>this.px(q,u),t,this.s,this.D[q],q==='G'?mix(b,X.idle,.45):b,1);for(const h of this.H)if(h.q===q)p=golpe(p,h.k,t-h.t);return p}
 bola(t){const H=this.H;for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1];if(t>=a.t&&t<b.t){let u=(t-a.t)/(b.t-a.t),p=a.p,q=b.p,h=a.arc||60;if(a.bote){const m=[p[0]+(q[0]-p[0])*.72,this.y.R-12];if(u<.62){u/=.62;q=m}else{u=(u-.62)/.38;p=m;h=70}}return[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-4*h*u*(1-u)]}}return null}
 mira(q,t,b){const h=coco(this.ch[q],this.pose(q,t),this.px(q,t),this.y[q],this.s,this.D[q]),x=b[0]-h[0],y=b[1]-h[1],l=Math.hypot(x,y)||1;return[x/l*.85*this.D[q],y/l*.85]}}
// respiración y transiciones entre posturas
const lim=(a,b,u)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*u):a[k]+(b[k]-a[k])*u;return o};
const res=(p,t,a=1)=>({...p,hy:p.hy+3*sin(t*3.4)*a,hx:p.hx+3*sin(t*1.7)*a,hA:[p.hA[0]+2*sin(t*2.1),p.hA[1]+3*sin(t*3.4+1)*a],hB:[p.hB[0]+2*sin(t*1.9),p.hB[1]+3*sin(t*3.4+.6)*a],tilt:p.tilt+1.6*sin(t*1.7)*a});
const seq=(t,k)=>{let p=k[0][1];for(let i=1;i<k.length;i++){const[a,q,d=.28]=k[i];if(t<a)break;const u=back((t-a)/d,1.4);p=u>=1?q:lim(p,q,u)}return p};
return{res,seq,INK,PALE,COB,CORAL,LIME,TEAL,W,CH,X,GOLPE,cl,ss,out,back,fr,kf,mix,osc,golpe,corre,hueso,pala,coco,persona,bola,publico,vallas,pista,red,letra,brillo,Peloteo,ln,el,rr}})();
if(typeof module!=='undefined')module.exports=Raq;
