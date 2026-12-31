const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('face blast alemdar mahmud_taht army jan revolt powder well'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
await document.fonts.load('600 80px PS');
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const noise=t=>Math.sin(t*9.1)*.5+Math.sin(t*17.3+1)*.3+Math.sin(t*31.7+2)*.2;
// cam: [zoom, focusX 0..1, focusY 0..1]
function cam(n,a,b,u,o={}){const im=IM[n],z=lerp(a[0],b[0],u),f=[lerp(a[1],b[1],u),lerp(a[2],b[2],u)];const s=Math.max(W/im.width,H/im.height)*z,w=im.width*s,h=im.height*s;
 let X=W/2-f[0]*w,Y=H*.42-f[1]*h;X=cl(X,W-w,0);Y=cl(Y,H-h,0);if(o.sh){X+=o.sh*noise(o.t*2.3);Y+=o.sh*noise(o.t*2.9+5);X=cl(X,W-w,0);Y=cl(Y,H-h,0);}
 x.save();if(o.f)x.filter=o.f;x.drawImage(im,X,Y,w,h);x.restore();}
function cut(n,X,Y,h,o={}){const im=IM[n],w=im.width*h/im.height;x.save();x.globalAlpha=o.a??1;x.translate(X,Y);x.rotate(o.r||0);if(o.f)x.filter=o.f;else x.filter='drop-shadow(0 0 45px rgba(0,0,0,.85))';x.drawImage(im,-w/2,-h,w,h);x.restore();}
function glow(X,Y,r,t,a=.35,col='255,140,50'){x.save();x.globalCompositeOperation='screen';const k=a*(.8+.2*noise(t));const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${k})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();}
function embers(t,n=46){x.save();x.globalCompositeOperation='screen';for(let i=0;i<n;i++){const sp=120+240*rnd(i+3),y=H-((t*sp+rnd(i)*H*1.2)%(H*1.2)),X=rnd(i+50)*W+60*Math.sin(t*(1+rnd(i+9))+i);const r=2+4*rnd(i+20);x.fillStyle=`rgba(255,${120+90*rnd(i+7)|0},50,${.35+.55*rnd(i+30)})`;x.beginPath();x.arc(X,y,r,0,7);x.fill();}x.restore();}
function fog(t,Y=1500,a=.22){x.save();for(let i=0;i<5;i++){const X=((i*330+t*(30+14*i))%1700)-300;const g=x.createRadialGradient(X,Y+40*i%90,0,X,Y,420);g.addColorStop(0,`rgba(190,180,170,${a})`);g.addColorStop(1,'rgba(190,180,170,0)');x.fillStyle=g;x.fillRect(0,Y-450,W,900);}x.restore();}
function shade(){let g=x.createLinearGradient(0,1080,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.45,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,.88)');x.fillStyle=g;x.fillRect(0,1080,W,H-1080);}
function txt(s,X,Y,sz,col,a=1,o={}){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(X,Y);x.rotate(o.r||0);x.scale(o.s||1,o.s||1);x.font=`600 ${sz}px PS`;const w=x.measureText(s).width,mx=o.max||960;if(w>mx)x.scale(mx/w,mx/w);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=sz*.2;x.strokeStyle='rgba(8,4,3,.95)';x.shadowColor='#000';x.shadowBlur=30;x.strokeText(s,0,0);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,0);x.restore();}
const pop=(at,t,d=.22)=>({s:lerp(.6,1,back(at,at+d,t))});
const flash=(at,t,col='255,190,120')=>{const a=.55*(1-cl((t-at)/.18));if(t>=at&&a>0){x.fillStyle=`rgba(${col},${a})`;x.fillRect(0,0,W,H);}};
const k={ken:T('kendisini')-.08,hav:T('havaya')-.05,adi:T('Adı')-.08,ale:T('Alemdar'),y08:T('1808')-.08,mah:T('Mahmud'),tah:T('tahta')-.05,yen:T('Yeniçerilerin')-.08,ord:T('ordu')-.08,dor:T('Dört')-.08,k15:T('15')-.08,gec:T('gecesi'),yc:T('yeniçeriler',1)-.08,bab:T('Babıali'),bas:T('bastı'),kon:T('konağını')-.08,kac:T('Kaçacak')-.08,kal:T('kalmamıştı'),pas:T('Paşa',1)-.08,cep:T('cephaneliği'),ate:T('ateşe'),yuz:T('Yüzlerce')-.08,onu:T('onunla'),ces:T('Cesedi')-.08,kuy:T('kuyuya'),sen:T('Sence')-.1,yni:T('yenilgi'),yok:T('yoksa')-.08,int:T('intikam'),yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('face',[1.15,.5,.28],[1.35,.5,.27],u,{sh:4,t});glow(250,500,500,t,.35);embers(t,28);shade();
  txt('SADRAZAM',W/2,1120,170,GOLD,1,{s:lerp(1.14,1,out(0,.35,t)),max:820});txt('NEDEN HAVAYA UÇTU?',W/2,1270,80,BONE,1);}],
[k.ken,(t,u)=>{cam('blast',[1.0,.55,.35],[1.1,.55,.33],u);glow(700,500,600,t,.4);embers(t,40);shade();txt('YENİÇERİLERLE',W/2,1150,120,BONE,sm(k.ken+.6,k.ken+.75,t),pop(k.ken+.6,t));}],
[k.hav,(t,u)=>{cam('blast',[1.35,.68,.25],[1.55,.68,.24],u,{sh:12,t});glow(700,400,600,t,.5);embers(t,50);shade();txt('YENİÇERİLERLE',W/2,1110,110,BONE,1);txt('HAVAYA UÇTU',W/2,1260,140,RED,sm(k.hav,k.hav+.12,t),pop(k.hav,t));}],
[k.adi,(t,u)=>{cam('alemdar',[1.2,.3,.3],[1.35,.3,.29],u);glow(300,700,500,t,.35);shade();txt('ALEMDAR',W/2,1110,160,GOLD,sm(k.ale-.05,k.ale+.1,t),pop(k.ale-.05,t));txt('MUSTAFA PAŞA',W/2,1260,110,BONE,sm(k.ale+.5,k.ale+.65,t),pop(k.ale+.5,t));}],
[k.y08,(t,u)=>{cam('mahmud_taht',[1.0,.5,.35],[1.12,.5,.33],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('1808',W/2,1110,170,BONE,sm(k.y08,k.y08+.15,t),pop(k.y08,t));txt('II. MAHMUD',W/2,1260,130,GOLD,sm(k.mah-.08,k.mah+.08,t),pop(k.mah-.08,t));}],
[k.tah,(t,u)=>{cam('mahmud_taht',[1.4,.5,.25],[1.6,.5,.24],u);glow(540,500,600,t,.4,'255,200,90');embers(t,20);shade();txt('II. MAHMUD',W/2,1110,120,GOLD,1);txt('TAHTA ÇIKARDI',W/2,1260,130,BONE,sm(k.tah,k.tah+.12,t),pop(k.tah,t));}],
[k.yen,(t,u)=>{cam('army',[1.0,.45,.35],[1.12,.45,.34],u);glow(800,400,600,t,.3);shade();txt('YENİ BİR ORDU',W/2,1150,130,GOLD,sm(k.yen+.9,k.yen+1.05,t),pop(k.yen+.9,t));}],
[k.ord,(t,u)=>{cam('army',[1.4,.4,.38],[1.6,.4,.37],u);glow(800,400,600,t,.35);shade();txt('YENİ BİR ORDU',W/2,1110,120,GOLD,1);txt('KURDU',W/2,1260,140,BONE,sm(k.ord+.3,k.ord+.42,t),pop(k.ord+.3,t));}],
[k.dor,(t,u)=>{cam('jan',[1.05,.5,.3],[1.2,.5,.29],u);glow(250,300,500,t,.4);shade();txt('4 AY SONRA',W/2,1150,150,BONE,sm(k.dor,k.dor+.12,t),pop(k.dor,t));}],
[k.k15,(t,u)=>{cam('jan',[1.4,.45,.25],[1.6,.45,.24],u,{sh:5,t});glow(250,300,500,t,.45);embers(t,24);shade();txt('15 KASIM',W/2,1110,150,GOLD,sm(k.k15,k.k15+.12,t),pop(k.k15,t));txt('GECESİ',W/2,1260,120,BONE,sm(k.gec-.08,k.gec+.08,t),pop(k.gec-.08,t));}],
[k.yc,(t,u)=>{cam('revolt',[1.0,.5,.4],[1.15,.5,.42],u);glow(540,700,700,t,.4);embers(t,36);shade();txt('BABIALİ',W/2,1110,160,GOLD,sm(k.bab-.08,k.bab+.08,t),pop(k.bab-.08,t));txt('BASILDI',W/2,1260,140,RED,sm(k.bas-.08,k.bas+.08,t),pop(k.bas-.08,t));}],
[k.kon,(t,u)=>{cam('revolt',[1.45,.5,.5],[1.65,.5,.5],u,{sh:6,t});glow(540,800,700,t,.45);embers(t,40);shade();txt('KONAK',W/2,1110,150,BONE,sm(k.kon,k.kon+.12,t),pop(k.kon,t));txt('KUŞATILDI',W/2,1260,140,RED,sm(k.kon+.5,k.kon+.62,t),pop(k.kon+.5,t));}],
[k.kac,(t,u)=>{cam('powder',[1.6,.85,.32],[1.8,.86,.32],u,{sh:8,t});glow(900,500,500,t,.35);shade();txt('KAÇACAK YER',W/2,1110,120,BONE,sm(k.kac,k.kac+.12,t),pop(k.kac,t));txt('YOK',W/2,1260,170,RED,sm(k.kal,k.kal+.12,t),pop(k.kal,t));}],
[k.pas,(t,u)=>{cam('powder',[1.2,.35,.3],[1.4,.33,.28],u);glow(130,250,500,t,.5);embers(t,30);shade();txt('CEPHANELİĞİ',W/2,1110,120,GOLD,sm(k.cep-.08,k.cep+.08,t),pop(k.cep-.08,t));txt('ATEŞE VERDİ',W/2,1260,140,RED,sm(k.ate-.08,k.ate+.08,t),pop(k.ate-.08,t));}],
[k.yuz,(t,u)=>{cam('blast',[1.2,.6,.4],[1.0,.6,.38],u,{sh:14,t});glow(700,400,700,t,.55);embers(t,60);shade();txt('YÜZLERCE ASİ',W/2,1110,120,BONE,sm(k.yuz,k.yuz+.12,t),pop(k.yuz,t));txt('ONUNLA ÖLDÜ',W/2,1260,130,RED,sm(k.onu,k.onu+.12,t),pop(k.onu,t));}],
[k.ces,(t,u)=>{cam('well',[1.4,.3,.55],[1.6,.3,.58],u,{f:'saturate(.8)'});glow(500,200,500,t,.25,'150,180,255');fog(t,1250,.15);shade();txt('CESEDİ',W/2,1110,140,BONE,sm(k.ces,k.ces+.12,t),pop(k.ces,t));txt('KUYUYA ATILDI',W/2,1260,120,GOLD,sm(k.kuy-.08,k.kuy+.08,t),pop(k.kuy-.08,t));}],
[k.sen,(t,u)=>{cam('face',[1.0,.5,.3],[1.12,.5,.29],u);glow(250,500,500,t,.35);embers(t,24);shade();txt('SENCE...',W/2,1110,120,BONE,sm(k.sen,k.sen+.12,t),pop(k.sen,t));txt('YENİLGİ Mİ?',W/2,1260,140,GOLD,sm(k.yni,k.yni+.12,t),pop(k.yni,t));}],
[k.yok,(t,u)=>{cam('powder',[1.0,.4,.32],[1.12,.4,.31],u);glow(130,250,500,t,.45);embers(t,30);shade();txt('YENİLGİ Mİ?',W/2,1110,120,GOLD,1);txt('SON İNTİKAM MI?',W/2,1260,120,RED,sm(k.int,k.int+.12,t),pop(k.int,t));}],
[k.yor,(t,u)=>{cam('powder',[1.12,.4,.31],[1.2,.4,.3],u);glow(130,250,500,t,.45);embers(t,30);shade();txt('YENİLGİ Mİ?',W/2,1110,120,GOLD,1);txt('SON İNTİKAM MI?',W/2,1260,120,RED,1);txt('YORUMLARA YAZ 👇',W/2,250,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(SADRAZAM|HAVAYA|ALEMDAR|1808|II\.|MAHMUD|ORDU|DÖRT|15|KASIM|BABIALİ|KUŞATTI|CEPHANELİĞİ|ATEŞE|YÜZLERCE|ÖLDÜ|KUYUYA)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.ken,k.yuz,k.ces];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
