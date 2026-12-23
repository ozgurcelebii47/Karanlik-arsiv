const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('osman capture throne whisper army jan revolt davud cell street face cart tower'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={cap:T('yakaladı'),ad:T('Adı')-.1,gen:T('Genç'),seh:T('Şehirde')-.08,pad:T('Padişah')-.1,yen:T('yeniçerileri')-.1,may:T('Mayıs')-.1,ay:T('ayaklandı'),yc:T('yeniçeriler',1)-.05,g2:T('Genç',1)-.12,yari:T('yeniçeri',2)-.1,ama:T('Ama')-.08,bir:T('Bir')-.08,got:T('götürüldü')-.05,ve:T('Ve')-.08,old:T('öldürüldü')-.05,onu:T('Onu')-.08,dav:T('Davud'),sek:T('8')-.08,ve2:T('Ve',1)-.08,ida:T('idam'),sen:T('Sence')-.1,ada:T('adalet'),inti:T('intikam'),yor:T('Yorumlara')};
const S=[
[0,(t,u)=>{cam('capture',[1.12,.5,.33],[1.32,.5,.33],u,{sh:8,t});glow(540,300,900,t,.3);embers(t);shade();
  txt('17 YAŞINDA',W/2,1130,150,GOLD,1);txt('KENDİ ASKERLERİ NEDEN YAKALADI?',W/2,1255,60,BONE,1);}],
[1.5,(t,u)=>{cam('capture',[1.75,.5,.3],[2.05,.5,.29],u,{sh:t>k.cap?34:12,t});glow(540,300,900,t,.35);embers(t);shade();}],
[k.ad,(t,u)=>{cam('throne',[1.25,.5,.42],[1.05,.5,.42],u);const e=out(k.ad,k.ad+.45,t);glow(200,700,800,t,.25);cut('osman',lerp(1250,560,e),1960,1720*(1+.05*u),{r:.02*Math.sin(t*2)});shade();txt('GENÇ OSMAN',W/2,1215,140,GOLD,sm(k.gen-.05,k.gen+.1,t),pop(k.gen-.05,t));}],
[k.seh,(t,u)=>{cam('whisper',[1.1,.45,.38],[1.45,.42,.33],u);glow(170,220,700,t,.35);shade();}],
[k.pad,(t,u)=>{cam('army',[1.55,.4,.36],[1.02,.5,.45],out(0,1,u),{sh:6,t});glow(890,300,700,t,.25);embers(t,24);shade();txt('YENİ BİR ORDU',W/2,200,104,GOLD,sm(T('ordu')-.1,T('ordu')+.1,t),pop(T('ordu')-.1,t));}],
[k.yen,(t,u)=>{cam('revolt',[1.6,.5,.4],[1.75,.5,.4],u,{f:'blur(9px) brightness(.6)'});embers(t);cut('jan',560,1980,lerp(1740,1920,u),{r:.015*noise(t)});glow(260,330,700,t,.5);shade();}],
[k.may,(t,u)=>{cam('revolt',[1.0,.5,.4],[1.2,.5,.38],u,{sh:6,t});glow(560,900,900,t,.3);embers(t,70);shade();txt('MAYIS 1622',W/2,200,130,BONE,sm(k.may,k.may+.15,t),pop(k.may,t));}],
[k.yc,(t,u)=>{cam('revolt',[1.7,.6,.55],[2.0,.55,.5],u,{sh:t>k.ay?26:10,t});glow(560,700,900,t,.45);embers(t,90);shade();}],
[k.g2,(t,u)=>{cam('street',[1.05,.55,.35],[1.25,.6,.33],u);glow(150,900,300,t,.3);fog(t,1550,.12);shade();}],
[k.yari,(t,u)=>{cam('street',[1.9,.68,.27],[1.75,.82,.36],u,{sh:6,t});glow(750,100,500,t,.25);shade();}],
[k.ama,(t,u)=>{cam('face',[1.35,.38,.33],[1.12,.45,.36],out(0,.4,u),{sh:14,t});glow(980,500,900,t,.4);shade();}],
[k.bir,(t,u)=>{cam('cart',[1.0,.5,.4],[1.25,.5,.36],u,{sh:9,t:t*1.4});shade();}],
[k.got,(t,u)=>{cam('cart',[2.1,.48,.35],[2.3,.48,.35],u,{sh:6,t});shade();}],
[k.ve,(t,u)=>{cam('tower',[1.1,.6,.4],[1.35,.72,.3],u);fog(t,1250,.2);shade();}],
[k.old,(t,u)=>{cam('cell',[1.05,.55,.45],[1.3,.68,.6],u);glow(760,1150,600,t,.12,'150,180,255');shade();}],
[k.onu,(t,u)=>{cam('throne',[1.3,.5,.42],[1.45,.5,.4],u,{f:'brightness(.55) saturate(.7)'});cut('davud',lerp(-250,540,out(k.onu,k.onu+.45,t)),1980,lerp(1720,1840,u));shade();txt('DAVUD PAŞA',W/2,1215,140,RED,sm(k.dav-.05,k.dav+.1,t),pop(k.dav-.05,t));}],
[k.sek,(t,u)=>{cam('tower',[1.45,.72,.3],[1.15,.55,.5],u);fog(t,1250,.25);cut('davud',400,1990,lerp(1290,1360,u),{f:'brightness(.42) drop-shadow(0 0 30px #000)'});shade();txt('8 AY SONRA',W/2,200,130,GOLD,sm(k.sek,k.sek+.12,t),pop(k.sek,t));txt('AYNI YER',W/2,335,84,BONE,sm(T('aynı')-.05,T('aynı')+.1,t),pop(T('aynı')-.05,t));}],
[k.ve2,(t,u)=>{cam('cell',[1.35,.66,.58],[1.0,.5,.5],u);const d=sm(k.ida-.4,k.ida+.5,t);cut('davud',250,1990,1760,{a:.94*(1-d),f:'brightness(0) blur(7px)'});glow(760,1150,600,t,.12,'150,180,255');shade();}],
[k.sen,(t,u)=>{cam('revolt',[1.3,.5,.35],[1.5,.5,.35],u,{f:'blur(7px) brightness(.55) saturate(1.2)'});embers(t,60);const e=out(k.sen,k.sen+.5,t);
  cut('davud',lerp(-300,270,e),1970,1640,{r:-.01});cut('osman',lerp(1380,820,e),1970,1600,{r:.01});glow(540,900,700,t,.25);shade();
  txt('ADALET Mİ?',W/2,1130,128,GOLD,sm(k.ada-.05,k.ada+.1,t),pop(k.ada-.05,t));txt('İNTİKAM MI?',W/2,1275,128,RED,sm(k.inti-.05,k.inti+.1,t),pop(k.inti-.05,t));}],
];
const HL=/^(17|OSMAN|ORDU|YENİÇERİ|1622|YAKALADI|ÖLDÜRÜLDÜ|DAVUD|AYNI|İDAM|YEDİKULE|BULUNDU|YORUMLARA)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t>=k.ada-.05&&t<k.yor-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[1.5,k.yen,k.yc,k.ama];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
