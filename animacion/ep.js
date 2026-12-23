// Episodio 1 con los personajes articulados
const Ep=(R,ENV)=>{const{CH,X,kf,mix,ss,cl,out,back,golpe,corre,persona,letra,bola,INK,PALE,COB,CORAL,LIME,TEAL,W,Peloteo,ln,el,rr}=R,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const V=(k,t,t0)=>{const e=ENV[k],i=Math.floor((t-t0)*30);return i>=0&&i<e.length?e[i]*.95+.06:0};
const pes=(t,ts,w=.13)=>Math.max(0,...ts.map(b=>1-Math.abs(t-b)/w));
const res=(p,t,a=1)=>({...p,hy:p.hy+3*sin(t*3.4)*a,hx:p.hx+3*sin(t*1.7)*a,hA:[p.hA[0]+2*sin(t*2.1),p.hA[1]+3*sin(t*3.4+1)*a],hB:[p.hB[0]+2*sin(t*1.9),p.hB[1]+3*sin(t*3.4+.6)*a],tilt:p.tilt+1.6*sin(t*1.7)*a});
// pista de posturas: transiciones con un poco de anticipación
const seq=(t,k)=>{let p=k[0][1];for(let i=1;i<k.length;i++){const[a,q,d=.28]=k[i];if(t<a)break;const u=back((t-a)/d,1.4);p=u>=1?q:lim(p,q,u)}return p};
const lim=(a,b,u)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*u):a[k]+(b[k]-a[k])*u;return o};
const cam=(c,x,y,z)=>{c.translate(960,540);c.scale(z,z);c.translate(-x,-y)};
const bub=(c,s,x,y,tx,ty,u,z=54)=>{if(u<=0)return;const k=back(u);c.save();c.font=`600 ${z}px Outfit`;const w=c.measureText(s).width/2+44,h=z*.95;c.translate(tx,ty);c.scale(k,k);c.translate(-tx,-ty);const m=cl(tx,x-w+60,x+w-60);c.fillStyle=W;c.beginPath();c.moveTo(m-22,y+h-6);c.lineTo(tx,ty);c.lineTo(m+22,y+h-6);c.fill();rr(c,x-w,y-h,2*w,2*h,h,W);c.restore();letra(c,s,x,y+z*.34,z,INK,600,cl(u*3),'center')};
const lamp=(c,x,y,s=1)=>{c.save();c.translate(x,y);c.scale(s,s);ln(c,5,INK,[0,-1600],[0,-60]);el(c,0,24,46,24,'#FFF6C8');c.fillStyle=INK;c.beginPath();c.moveTo(-120,20);c.bezierCurveTo(-120,-70,-50,-70,0,-70);c.bezierCurveTo(50,-70,120,-70,120,20);c.fill();c.restore()};
const est=(c,x,y,t,s=1)=>{for(let i=0;i<4;i++){const a=t*5+i*PI/2,X0=x+cos(a)*105*s,Y0=y+sin(a)*26*s,q=(9+4*sin(a))*s;c.fillStyle=LIME;c.strokeStyle=INK;c.lineWidth=3*s;c.beginPath();for(let k=0;k<10;k++){const r=k%2?q*.55:q*1.5,b=k*PI/5+a*.4;c[k?'lineTo':'moveTo'](X0+cos(b)*r,Y0+sin(b)*r)}c.closePath();c.fill();c.stroke()}};
const fondo=(c,t,ex=0)=>{c.fillStyle=PALE;c.fillRect(0,0,1920,1080);cam(c,960,560,1+.01*t);c.save();c.translate(960,930);c.scale(1.5,1.5);c.translate(-960,-762);R.publico(c,t,0,ex,0,250,1700);c.restore();c.globalAlpha=.5;c.fillStyle=PALE;c.fillRect(-100,-150,2120,1080);c.globalAlpha=1;for(const x of[250,960,1670])ln(c,6,'#9FB0C8',[x,-50],[x,930]);c.fillStyle=COB;c.fillRect(-100,930,2200,500);ln(c,7,W,[-100,934],[2100,934])};
const flex=(t,n=9)=>({...X.brazos,hy:26*Math.abs(sin(t*n)),j:0});
function s0(c,t){c.fillStyle=PALE;c.fillRect(0,0,1920,1080);c.save();cam(c,960,560,1.04+.012*t);R.publico(c,t,0,kf(t,[[0,1],[1.6,.8],[2.6,.35],[4.6,.4],[5,1]]));R.vallas(c);c.fillStyle=COB;c.fillRect(-400,840,2800,460);c.restore();
 c.save();c.translate(0,-1100*(1-back(t/.6,1.1)));rr(c,230,70,1460,900,44,COB);letra(c,'Gran Torneo de Pádel',960,190,92,W,800,1,'center');letra(c,'Semifinales',960,256,46,LIME,400,1,'center');rr(c,275,290,660,630,32,'#1B33A6');rr(c,985,290,660,630,32,'#1B33A6');
 const h=ss((t-2.7)/.4);if(h){c.globalAlpha=h;c.strokeStyle=LIME;c.lineWidth=8;c.beginPath();c.roundRect(275,290,660,630,32);c.stroke();c.globalAlpha=1}
 const o=i=>t>.5+i*.13?back((t-.5-i*.13)/.35):0,A=(i,ch,x,d,p,f)=>o(i)&&persona(c,CH[ch],x,845,.88*o(i),d,p,{t,...f});
 const j=t-3.35;A(0,'R',430,1,seq(t,[[0,res(X.jarras,t)],[1.3,res(X.yo,t),.3],[3.2,{...X.brazos,j:Math.max(0,sin((t-3.3)*7.5))*46,fA:[30,0,0],fB:[-34,0,0]},.2]]),{lid:t<3.2?.24:0,brow:[4,-.35,14],boca:j>0?'risa':'pilla',look:[.6,0]});
 A(1,'G',780,-1,seq(t,[[0,res(X.idle,t)],[1.5,{...X.brazos,lean:-10,hA:[60,-104],hB:[-64,-100]},.9],[2.8,res(X.idle,t),.8],[4.3,res(X.hombros,t),.4]]),{lid:t>1.6&&t<2.8?1:.45,brow:[-2,-.05,0],boca:t>1.7&&t<2.8?'o':'recta',look:[.7,.1]});
 const gp=t*2.1%1.6;A(2,'S',1112,1,golpe(res(X.lista,t),'drive',gp-.7),{lid:.32,brow:[-6,0,8],boca:'recta',look:[.6,.05]});
 A(3,'P',1530,-1,corre(u=>-430*u,t,.88,-1,X.lista),{lid:.08,brow:[2,-.4,0],boca:'pilla',look:[.6,0],vx:180});
 for(const[x,n]of[[430,'Remate'],[780,'Globo'],[1112,'Stiga'],[1530,'Puma']])letra(c,n,x,902,42,W,600,1,'center');for(const x of[605,1315])letra(c,'contra',x,330,30,LIME,400,1,'center');
 letra(c,'Stiga y Puma: propuesta no oficial, sin relación con las marcas',960,953,21,W,400,.85,'center');c.restore()}
function s1(c,t){c.fillStyle=COB;c.fillRect(0,0,1920,1080);const px=u=>kf(u,[[0,2500],[.05,2440],[.85,1370],[1.0,1370]]),x=px(t),S=1.72;
 let p=corre(px,t,S,-1,seq(t,[[0,X.lista],[.86,{...X.lista,lean:-16,hy:44,fA:[70,0,-8]},.12],[1.05,res(X.yo,t),.32],[1.55,{...res(X.yo,t),hA:[22+10*Math.max(0,sin(t*14)),28]},.2],[2.0,{...res(X.brazos,t),hA:[96,-50],hB:[-96,-46],eA:1,rk:-60+20*sin(t*8)},.3],[2.95,{...res(X.jarras,t),lean:-10},.3]]));
 if(t<.95){for(let i=0;i<5;i++)ln(c,8,'rgba(255,255,255,.35)',[x+260+i*30,330+i*140],[x+520+i*50,330+i*140])}
 const g=t>3&&t<3.0+.55?(t-3)/.55:0;persona(c,CH.R,x,1015,S,-1,p,{t,sombra:'#000',look:[.45,.05],lid:Math.max(kf(t,[[1.4,0],[1.7,.24]]),pes(t,[1.15,2.7])),brow:[4,-.35,kf(t,[[1.4,0],[1.65,18]])],boca:t>2.95?'risa':'pilla',habla:V('r1',t,.85),vx:t<.85?600:0});
 if(g>0){const G=sin(g*PI)*40,X0=x-60,Y0=400;c.save();c.translate(X0,Y0);c.rotate(g);c.fillStyle=W;c.beginPath();c.moveTo(0,-G);for(const[a,b]of[[G,0],[0,G],[-G,0],[0,-G]])c.quadraticCurveTo(0,0,a,b);c.fill();c.restore()}
 let u=out((t-.75)/.5);letra(c,'Remate',150-60*(1-u),520,190,W,800,u);letra(c,'Nunca ha perdido.',158,620,62,W,400,out((t-1.9)/.4));letra(c,'Según ella.',158,700,62,LIME,600,out((t-3.05)/.3))}
function s2(c,t){c.fillStyle=LIME;c.fillRect(0,0,1920,1080);const px=u=>kf(u,[[-.6,-260],[1.9,560]]),pl=u=>u<1.75?-60+u*355:kf(u,[[1.75,561],[2,575]]);
 const p=corre(pl,t,1.75,1,seq(t,[[0,X.idle],[2.0,res(X.hombros,t),.5],[2.9,res(X.idle,t),.6]]),0);
 persona(c,CH.G,pl(t),1015,1.75,1,p,{t,look:[kf(t,[[1.3,.2],[1.8,.7]]),.12],lid:Math.max(.42,.42+.58*kf(t,[[.4,0],[.65,1],[.8,1],[1,0],[3.1,0],[3.3,1],[3.4,1],[3.6,0]])),brow:[-2,-.05,0],boca:t<3.1?'recta':'sonrisa',habla:V('g1',t,1)*.7});
 letra(c,'Globo',985,520,190,INK,800,ss((t-.7)/.7));letra(c,'No tiene prisa.',993,620,62,INK,400,ss((t-2)/.8))}
function sp(c,t){c.save();fondo(c,t);const y=1230,S=1.62;
 persona(c,CH.R,540,y,S,1,seq(t,[[0,res(X.jarras,t)],[.45,{...res(X.senala,t),rk:78+8*sin(t*16)},.25],[1.8,res(X.jarras,t),.3],[2.95,{...res(X.yo,t),lean:-14,hB:[-60,60]},.3]]),{t,look:[.75,0],lid:Math.max(.2,pes(t,[1.8])),brow:[3,-.35,14*kf(t,[[.3,0],[.6,1]])],boca:t>2.95?'risa':'pilla',habla:V('r2',t,.5)});
 persona(c,CH.G,1390,y,S,-1,seq(t,[[0,res(X.idle,t)],[.6,{...res(X.idle,t),lean:-7},.3],[1.9,res(X.hombros,t),.35],[2.9,res(X.idle,t),.5]]),{t,look:[.7,.1],lid:Math.max(.42,kf(t,[[1.5,.42],[1.68,1],[1.78,1],[1.95,.42]])),brow:[-2,-.05,0],boca:'recta',habla:V('g2',t,1.95)*.7});c.restore();
 if(t>.45&&t<1.85)bub(c,'¿Listo para perder?',560,120,590,225,(t-.45)/.22,60);if(t>1.9)bub(c,'Cuando quieras.',1360,120,1350,240,(t-1.9)/.22,60)}
const FY=918,s=.72,H=[{t:1,q:'R',x:470,k:'remate',arc:20},{t:1.85,q:'G',x:1420,k:'drive',arc:120},{t:2.6,q:'R',x:745,k:'drive',arc:50},{t:3.15,q:'G',x:1300,k:'drive',arc:80},{t:3.65,q:'R',x:560,k:'drive',arc:40},{t:4.2,q:'G',x:1390,k:'globo'}];
const PR=[[5.2,640],[5.7,640],[6.75,480],[8.45,480],[8.95,560],[20,560]];
const pel=new Peloteo(H,{ini:{R:360,G:1470},K:{R:PR,G:[[5.4,1420],[20,1420]]}});
const top=[480,R.coco(CH.R,X.lista,480,FY,s,1)[1]-128];const G0=H[5].p;
const SEG=[[4.2,G0,7.4,[300,FY-14],1350],[7.4,[300,FY-14],7.7,[92,690],30],[7.7,[92,690],8.45,top,170],[8.45,top,9.05,[800,FY-14],130],[9.05,[800,FY-14],9.45,[880,FY-14],46],[9.45,[880,FY-14],9.75,[905,FY-14],14],[9.75,[905,FY-14],12,[912,FY-14],0]];
const bp=t=>{if(t<1){const h=H[0].p,m=[560,FY-130];const u=cl((t-.35)/.65);return[m[0]+(h[0]-m[0])*u,m[1]+(h[1]-m[1])*u-4*150*u*(1-u)]}if(t<4.2)return pel.bola(t);for(const[a,p,b,q,h]of SEG)if(t<b){const u=(t-a)/(b-a);return[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-4*h*u*(1-u)]}return SEG[6][3]};
function s3(c,t){const b=bp(t);let cx,cy,z;c.fillStyle=PALE;c.fillRect(0,0,1920,1080);c.save();
 if(t<5.75){const k=ss((t-4.3)/.7),sg=ss(t/.6);cx=960+(b[0]-960)*(.2*sg*(1-k)+k);cy=560+(b[1]-560)*k;z=1+.13*sg*(1-k)+.25*k}else if(t<9.35){cx=kf(t,[[5.75,560],[6.9,470],[8.5,480],[9,560]]);cy=650;z=1.5+.04*(t-5.75)}else{const k=ss((t-9.35)/.5);cx=560+400*k;cy=650-110*k;z=1.64-.64*k}
 const q=t-8.45;if(q>0&&q<.25)cy+=sin(q*75)*9*(1-q/.25);if(t>8.98&&t<9.2)cy+=sin((t-8.98)*80)*7*(1-(t-8.98)/.22);cam(c,cx,cy,z);
 if(cy-540/z<900&&!(t>4.95&&t<5.75))R.publico(c,t,cl((b[0]-960)/480,-1,1),kf(t,[[0,.5],[.8,0],[8.45,0],[8.7,.25],[9.4,.3],[9.8,1],[10.8,.9]]),t<8?kf(t,[[4.3,0],[4.6,1],[7,1],[7.4,0]]):0);
 lamp(c,300,-260);lamp(c,1130,-480,1.25);lamp(c,1760,-240);R.pista(c,t>7.7?sin((t-7.7)*50)*14*Math.exp(-(t-7.7)*6):0);
 const bo=()=>{c.globalAlpha=.22*cl(1-(FY-b[1])/900);el(c,b[0],FY+3,18,5,INK);c.globalAlpha=1;if(t>1&&t<8.45)for(let k=6;k;k--)if(t-k*.014>1){c.globalAlpha=.32-.045*k;const m=bp(t-k*.014);el(c,m[0],m[1],17-k*1.6,17-k*1.6,LIME)}c.globalAlpha=1;bola(c,b[0],b[1],17,b[0]*.04)};
 const atras=t>5.75&&t<7.7;if(atras)bo();
 // Globo
 let g=pel.pose('G',t);if(t>5.4)g=seq(t,[[5.4,res(X.idle,t)],[9.8,res(X.hombros,t),.5]]);
 persona(c,CH.G,pel.px('G',t),FY,s,-1,g,{t,look:pel.mira('G',Math.min(t,5),b),lid:Math.max(.42,pes(t,[1.4,9.7],.2)),brow:[-2,-.05,0],boca:t>8.6?'sonrisa':'recta'});
 R.red(c);
 // Remate
 let p=pel.pose('R',t),f={look:[.8,0],lid:pes(t,[.5,2.2]),brow:[0,-.35,0],boca:H.some(h=>h.q==='R'&&t>h.t-.1&&t<h.t+.5)?'risa':'pilla'};const x=pel.px('R',t);if(t<7.4)f.look=pel.mira('R',t,b);
 if(t>4.5&&t<7.4){const m=corre(u=>pel.px('R',u),t,s,1,X.arriba);p=mix(p,{...m,hA:[52,-104+5*sin(t*13)],tilt:-14,lean:-10,fA:t>6.8?[32+0,Math.abs(sin((t-6.8)*10))*14,-14*Math.abs(sin((t-6.8)*10))]:m.fA},ss((t-4.5)/.3));f={look:[kf(t,[[7.15,.1],[7.35,-.9]]),kf(t,[[7.15,-.95],[7.35,.1]])],brow:[8,.15,0],boca:'pilla',habla:V('r3',t,5.85),lid:0}}
 else if(t>=7.4&&t<8.45){p=seq(t,[[0,X.arriba],[7.4,{...X.lista,lean:-10,tilt:-8,hA:[60,20],hB:[-70,20],rk:-60},.2],[7.8,{...X.lista,hy:30+4*sin(t*20),lean:-4,tilt:-10,hA:[74,10],hB:[-74,14],rk:-50},.2]]);f={look:[cl((b[0]-x)/200,-.9,.9),cl((b[1]-560)/160,-.95,.8)],brow:[14,.3,0],boca:'o'}}
 else if(t>=8.45){const u=t-8.45,m=corre(v=>pel.px('R',v),t,s,1,{...X.lista,hy:40,lean:14*sin(u*13),tilt:-18*cos(u*12),hA:[92,-20+40*sin(u*16)],hB:[-92,-10-40*sin(u*16)],rk:-70});p=t<8.9?m:seq(t,[[0,m],[8.86,{...X.suelo,hy:110,j:46},.12],[8.98,{...X.suelo,hB:[-84,84]},.1],[9.9,{...res(X.suelo,t,.4),hA:[26,-66],lean:-18},.35]]);f={look:[.35*cos(u*9),.35*sin(u*9)],lid:.3,brow:[-4,.35,0],boca:'onda',habla:V('r4',t,8.47),sq:1-.3*Math.exp(-u*8)*cos(u*24)}}
 persona(c,CH.R,x,FY,s,1,p,{t,...f,delante:t>9.9,vx:(pel.px('R',t+.02)-pel.px('R',t-.02))/.04});
 if(t>8.6){const h=R.coco(CH.R,p,x,FY,s,1);est(c,h[0],h[1]-86,t,.9)}
 if(!atras)bo();for(const h of H)R.brillo(c,h.p,t-h.t);R.brillo(c,top,t-8.45,INK,40);c.restore();
 if(t<4.35||t>9.6){rr(c,690,48,540,78,39,INK);el(c,732,87,13,13,CORAL);letra(c,'Remate',760,99,34,W);el(c,1188,87,13,13,TEAL);letra(c,'Globo',1160,99,34,W,600,1,'right');letra(c,'0',940,102,42,LIME,800,1,'right');ln(c,3,'rgba(255,255,255,.35)',[960,68],[960,106]);const k=1+.5*sin(cl((t-9.75)/.35)*PI);c.save();c.translate(1007,87);c.scale(k,k);letra(c,t>9.75?'15':'0',0,15,42,LIME,800,1,'center');c.restore()}
 if(t>5.85&&t<7.3)bub(c,'¡Es mía!',1370,190,1130,300,(t-5.85)/.22,70);if(t>8.47&&t<9.1)bub(c,'¡Ay!',1390,200,1130,330,(t-8.47)/.15,70)}
function s4(c,t){c.save();fondo(c,t,kf(t,[[5.9,0],[6.3,.6]]));const y=1230,S=1.62,up=kf(t,[[2.95,0],[3.2,1],[5.2,1],[5.5,0]]);
 persona(c,CH.R,540,y,S,1,seq(t,[[0,{...X.sacudir,hA:[24+16*sin(t*22),92]}],[.38,{...res(X.hombros,t),hA:[104,-40+22*sin(t*9)],lean:-6},.22],[1.6,res(X.jarras,t),.3],[2.95,{...res(X.idle,t),lean:-10,tilt:-10},.3],[3.5,{...res(X.arriba,t),hA:[64+12*sin(t*10),-98]},.25],[5.4,{...res(X.idle,t),lean:12,tilt:14,hA:[30,110],hB:[-14,112]},.5],[6.3,{...X.manocara,hA:[62,-50]},.3]]),{t,delante:t>6.3,look:[kf(t,[[.2,0],[.4,-.7],[1.4,-.7],[1.7,.8],[2.95,.8],[3.2,.1],[5.2,.1],[5.5,.8]]),-.95*up],lid:Math.max(kf(t,[[0,.35],[.3,.28],[1.7,.28],[2,0],[5.6,0],[6.2,.4]]),pes(t,[1.5,3,5.35])),brow:[kf(t,[[1.8,2],[2.2,12],[5.8,12],[6.2,0]]),kf(t,[[1.7,-.35],[2.2,.3]]),0],boca:t>3&&t<3.55?'o':t>6.1?'onda':'recta',habla:V('r5',t,.4)+V('r6',t,3.55)});
 persona(c,CH.G,1390,y,S,-1,seq(t,[[0,res(X.idle,t)],[1.65,{...res(X.idle,t),hA:[106,-64+6*sin(t*8)],lean:-4},.35],[2.9,res(X.idle,t),.4],[5.5,{...res(X.yo,t),lean:-2},.35]]),{t,look:[.7,.1],lid:Math.max(.42,.42+.58*kf(t,[[1.2,0],[1.4,1],[1.5,1],[1.7,0],[5,0],[5.15,1],[5.35,1],[5.5,0]])),brow:[-2,-.05,0],boca:t>6.45?'sonrisa':'recta',habla:.7*(V('g5',t,1.7)+V('g6',t,5.55))});c.restore();
 if(t>.35&&t<1.6)bub(c,'Ha sido el viento.',600,120,590,225,(t-.35)/.22,60);if(t>1.65&&t<3.45)bub(c,'Es pista cubierta.',1360,120,1350,240,(t-1.65)/.22,60);if(t>3.5&&t<5.45)bub(c,'Entonces, el aire acondicionado.',700,120,590,225,(t-3.5)/.22,60);if(t>5.5)bub(c,'Punto para mí.',1360,120,1350,240,(t-5.5)/.22,60)}
function s5(c,t){c.fillStyle=COB;c.fillRect(0,0,1920,1080);c.fillStyle='#1B33A6';c.fillRect(0,960,1920,120);letra(c,'Remate y Globo',130,420,100,W,800,out(t/.5));letra(c,'Episodio 1: ¡Es mía!',136,496,50,LIME,400,out((t-.3)/.5));
 let u=out((t-.7)/.5);c.save();c.globalAlpha=u*.85;c.strokeStyle=W;c.lineWidth=5;c.setLineDash([18,15]);c.beginPath();c.roundRect(136,590,650,170,28);c.stroke();c.restore();letra(c,'Tu marca o torneo aquí',461,692,48,W,600,u,'center');
 const S=1.2,px=v=>kf(v,[[0,2100],[.75,1130],[1,1130]]),e=t-2.75,sal=t>.9&&t<2.4?Math.abs(sin((t-.9)*6.3))*70:0;
 let p=corre(px,t,S,-1,seq(t,[[0,X.lista],[.8,{...res(X.brazos,t),j:0,hy:sal<14?26:0},.2],[2.4,res(X.jarras,t),.25],[2.78,{...X.lista,hy:44,lean:10*sin(e*12)*Math.exp(-e*2),tilt:-14*cos(e*11)*Math.exp(-e*2),hA:[80,-6],hB:[-80,0],rk:-60},.1],[3.7,{...res(X.idle,t),lean:12,tilt:14},.5]]));p={...p,j:sal};
 const hd=[1130,R.coco(CH.R,X.jarras,1130,1000,S,1)[1]-190],gx=v=>kf(v,[[0,1650],[2.9,1650],[3.6,1500]]);
 let g=corre(gx,t,S,-1,seq(t,[[0,res(X.idle,t)],[3.6,{...res(X.idle,t),hA:[104,-34+12*Math.max(0,sin(t*11))],lean:8},.4]]),0);
 persona(c,CH.R,px(t),1000,S,t<.8?-1:1,p,{t,sombra:'#000',look:[e<0?.4:.5,e<-.6?-.1:e<0?-.9:.1],lid:e<.05?pes(t,[1.2]):.35,brow:e<0?[4,-.35,14]:[-2,.35,0],boca:e<0?'risa':'onda',habla:V('r7',t,.9)+V('r8',t,2.78),sq:e>0?1-.28*Math.exp(-e*7)*cos(e*24):1,vx:t<.7?500:0});
 persona(c,CH.G,gx(t),1000,S,-1,g,{t,sombra:'#000',look:[e>.2?.7:.4,.1],lid:Math.max(.42,pes(t,[1.6],.25)),brow:[-2,-.05,0],boca:e<2.2?'recta':'sonrisa',habla:.7*V('g7',t,3.65)});
 if(e>0&&e<1.6)est(c,1130,hd[1]+34,t,1.3);
 if(e>-.55&&e<0)bola(c,1130,hd[1]-900*(1-((e+.55)/.55)**2),27,t*5);else if(e>=0){let Q=[[0,.75,1130,900,190,1],[.75,1.15,900,850,60,0],[1.15,99,850,846,0,0]];for(const[a,b,x0,x1,h,m]of Q)if(e>=a&&e<b){const v=b<9?(e-a)/(b-a):0,y0=m?hd[1]:972;bola(c,x0+(x1-x0)*v,y0+(972-y0)*v-4*h*v*(1-v),27,(x0+(x1-x0)*v)*.03)}}
 if(t>.85&&t<2.3)bub(c,'¡Quiero la revancha!',1290,120,1170,215,(t-.85)/.22,54);if(t>3.6)bub(c,'Cuando quieras, campeona.',1500,170,1510,275,(t-3.6)/.22,54)}
return[[s0,5.8],[s1,4.2],[s2,4],[sp,3.6],[s3,10.8],[s4,7.2],[s5,5.8]]};
if(typeof module!=='undefined')module.exports=Ep;
