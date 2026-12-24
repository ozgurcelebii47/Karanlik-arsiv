const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('selim alemdar gate mustafa fallen mahmud mahmud_taht throne revolt army'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={kap:T('kapısını'),kur:T('kurtaracağı')-.08,olm:T('ölmüştü')-.05,adi:T('Adı')-.08,sel:T('Selim'),isy:T('Bir')-.08,sar:T('sarayda')-.08,tem:T('Temmuz')-.1,ale:T('Alemdar')-.08,tah:T('tahta')-.08,ice:T('İçeride')-.08,dor:T('Dördüncü'),ver:T('verdi'),s2:T('Selim',1)-.08,mah:T('Mahmud')-.05,old:T('öldürülsün')-.05,kapi:T('Kapı')-.08,yer:T('yerde')-.08,ama:T('Ama')-.08,kurt:T('kurtulmuştu')-.05,saat:T('Bir',1)-.08,iki:T('İkinci')-.08,sen:T('Sence')-.1,tar:T('tarih')-.08,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('selim',[1.08,.5,.3],[1.28,.5,.3],u,{sh:6,t});glow(120,300,700,t,.35);embers(t,30);shade();
  txt('ÇOK GEÇ',W/2,1130,170,GOLD,1,{s:lerp(1.25,1,out(0,.35,t))});txt('KURTARICI GEÇ Mİ KALDI?',W/2,1265,66,BONE,1);}],
[1.5,(t,u)=>{cam('gate',[1.15,.5,.3],[1.35,.5,.28],u,{sh:t>k.kap?30:12,t});glow(540,500,900,t,.4);embers(t,60);shade();}],
[k.kur,(t,u)=>{cam('selim',[1.6,.48,.27],[1.9,.47,.27],u,{f:`brightness(${lerp(1,.55,u)})`});glow(100,300,600,t,.25);shade();}],
[k.olm,(t,u)=>{cam('fallen',[1.0,.5,.45],[1.25,.48,.5],u);glow(620,1050,500,t,.18,'150,180,255');shade();}],
[k.adi,(t,u)=>{cam('selim',[1.12,.5,.32],[1.0,.5,.35],u);glow(120,300,700,t,.35);shade();txt('III. SELİM',W/2,1215,150,GOLD,sm(k.sel-.1,k.sel+.05,t),pop(k.sel-.1,t));}],
[k.isy,(t,u)=>{cam('revolt',[1.0,.5,.4],[1.25,.5,.38],u,{sh:8,t});glow(560,900,900,t,.3);embers(t,70);shade();}],
[k.sar,(t,u)=>{cam('throne',[1.2,.5,.42],[1.45,.5,.4],u,{f:'brightness(.5) saturate(.6)'});glow(540,700,600,t,.15,'150,180,255');shade();txt('HAPİS',W/2,200,120,BONE,sm(T('hapsedilmişti')-.1,T('hapsedilmişti')+.1,t),pop(T('hapsedilmişti')-.1,t));}],
[k.tem,(t,u)=>{cam('alemdar',[1.0,.5,.4],[1.15,.5,.38],u);glow(540,500,900,t,.3);embers(t,40);shade();txt('TEMMUZ 1808',W/2,200,120,BONE,sm(k.tem,k.tem+.15,t),pop(k.tem,t));}],
[k.ale,(t,u)=>{cam('alemdar',[1.7,.42,.3],[1.95,.42,.3],u,{sh:5,t});glow(300,400,600,t,.35);shade();txt('ALEMDAR',W/2,1180,150,GOLD,sm(k.ale,k.ale+.12,t),pop(k.ale,t));}],
[k.tah,(t,u)=>{cam('army',[1.5,.4,.36],[1.02,.5,.45],out(0,1,u),{sh:6,t});glow(890,300,700,t,.25);embers(t,30);shade();}],
[k.ice,(t,u)=>{cam('mustafa',[1.05,.5,.4],[1.2,.5,.36],u);glow(150,250,600,t,.35);shade();txt('IV. MUSTAFA',W/2,1215,140,RED,sm(k.dor-.05,k.dor+.1,t),pop(k.dor-.05,t));}],
[k.ver,(t,u)=>{cam('mustafa',[1.8,.42,.36],[2.1,.38,.37],u,{sh:6,t});glow(150,250,600,t,.3);shade();}],
[k.s2,(t,u)=>{cam('selim',[1.4,.5,.3],[1.55,.5,.3],u,{f:'brightness(.6) sepia(.6) hue-rotate(-30deg) saturate(2)'});shade();}],
[k.mah,(t,u)=>{cam('mahmud',[1.7,.55,.2],[1.9,.55,.2],u,{f:'brightness(.75)'});shade();}],
[k.old,(t,u)=>{cam('mustafa',[2.6,.5,.2],[2.9,.5,.2],u,{sh:14,t,f:'saturate(1.3)'});glow(540,400,800,t,.25,'255,60,40');shade();txt('ÖLDÜRÜLSÜN',W/2,200,130,RED,sm(k.old,k.old+.1,t),pop(k.old,t));}],
[k.kapi,(t,u)=>{cam('gate',[1.5,.52,.3],[1.8,.5,.28],u,{sh:34,t});glow(540,500,900,t,.5);embers(t,90);shade();}],
[k.yer,(t,u)=>{cam('fallen',[1.6,.44,.52],[1.9,.44,.52],u);glow(620,1050,500,t,.15,'150,180,255');shade();}],
[k.ama,(t,u)=>{cam('mahmud',[1.0,.5,.4],[1.2,.5,.35],u,{sh:8,t});glow(880,200,500,t,.25,'200,210,255');shade();txt('KAÇTI',W/2,200,130,GOLD,sm(T('kaçıp')-.05,T('kaçıp')+.1,t),pop(T('kaçıp')-.05,t));}],
[k.kurt,(t,u)=>{cam('mahmud',[1.9,.55,.22],[2.15,.55,.22],u,{sh:6,t});glow(880,200,500,t,.25,'200,210,255');shade();}],
[k.saat,(t,u)=>{cam('mahmud_taht',[1.0,.5,.42],[1.18,.5,.38],u);glow(540,400,800,t,.3);embers(t,30);shade();txt('1 SAAT SONRA',W/2,200,120,BONE,sm(k.saat,k.saat+.15,t),pop(k.saat,t));}],
[k.iki,(t,u)=>{cam('mahmud_taht',[1.8,.5,.2],[2.0,.5,.2],u);glow(540,300,700,t,.35);embers(t,40);shade();txt('II. MAHMUD',W/2,1215,150,GOLD,sm(k.iki,k.iki+.12,t),pop(k.iki,t));}],
[k.sen,(t,u)=>{cam('alemdar',[1.4,.45,.32],[1.65,.42,.3],u);glow(300,400,600,t,.3);shade();txt('ZAMANINDA',W/2,1150,130,GOLD,sm(T('zamanında')-.08,T('zamanında')+.1,t),pop(T('zamanında')-.08,t));txt('GELSEYDİ?',W/2,1290,110,BONE,sm(T('gelseydi')-.08,T('gelseydi')+.1,t));}],
[k.tar,(t,u)=>{cam('selim',[1.0,.5,.35],[1.15,.5,.32],u);glow(120,300,700,t,.35);embers(t,30);shade();txt('TARİH',W/2,1130,150,GOLD,1,pop(k.tar,t));txt('DEĞİŞİR MİYDİ?',W/2,1270,100,BONE,sm(T('değişir')-.08,T('değişir')+.1,t));}],
[k.yor,(t,u)=>{cam('selim',[1.15,.5,.32],[1.25,.5,.3],u);glow(120,300,700,t,.35);embers(t,30);shade();txt('TARİH',W/2,1130,150,GOLD,1);txt('DEĞİŞİR MİYDİ?',W/2,1270,100,BONE,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(SELİM|ALEMDAR|MUSTAFA|MAHMUD|1808|ÖLMÜŞTÜ|ÖLDÜRÜLSÜN|KAPI|KURTULMUŞTU|SAAT)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[1.5,k.olm,k.old,k.kapi,k.iki];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
