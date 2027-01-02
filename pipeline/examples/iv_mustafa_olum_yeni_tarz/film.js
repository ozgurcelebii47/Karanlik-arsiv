const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('selim alemdar gate mustafa fallen mahmud mahmud_taht revolt blast shroud kafes kusak'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={dor:T('Dört')-.08,old:T('öldürüldü')-.05,adi:T('Adı')-.08,mus:T('Dördüncü'),tem:T('Temmuz')-.1,ale:T('Alemdar')-.08,amc:T('amcası')-.08,kar:T('kardeşi',1)-.08,olm:T('öldürülmesine')-.05,izin:T('izin'),s2:T('Selim',1)-.08,ama:T('ama')-.08,yar:T('yaralı'),tah:T('tahta')-.08,kas:T('Kasım')-.1,isy:T('isyanda')-.05,asi:T('Asiler')-.08,yen:T('yeniden')-.08,ke:T('kardeşinin')-.08,bog:T('boğduruldu')-.05,yas:T('29')-.08,sen:T('Sence')-.1,sec:T('seçeneği')-.08,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('mustafa',[1.9,.5,.12],[2.15,.5,.12],u,{sh:6,t});glow(150,250,600,t,.35);embers(t,30);shade();
  txt('KARDEŞ',W/2,1130,190,GOLD,1,{s:lerp(1.3,1,out(0,.35,t))});txt('KİM KİMİ ÖLDÜRDÜ?',W/2,1265,70,BONE,1);}],
[1.5,(t,u)=>{cam('mahmud',[1.6,.55,.2],[1.85,.55,.2],u,{sh:8,t});glow(880,200,500,t,.25,'200,210,255');shade();}],
[k.dor,(t,u)=>{cam('kafes',[1.3,.38,.32],[1.55,.38,.3],u);glow(60,1000,500,t,.3);shade();txt('4 AY SONRA',W/2,200,120,BONE,sm(k.dor,k.dor+.15,t),pop(k.dor,t));}],
[k.old,(t,u)=>{cam('kusak',[1.15,.5,.5],[1.35,.5,.52],u,{sh:10,t});glow(900,400,600,t,.2);shade();txt('ÖLDÜRÜLDÜ',W/2,200,130,RED,sm(k.old,k.old+.1,t),pop(k.old,t));}],
[k.adi,(t,u)=>{cam('mustafa',[1.05,.5,.4],[1.2,.5,.36],u);glow(150,250,600,t,.35);shade();txt('IV. MUSTAFA',W/2,1215,140,RED,sm(k.mus-.05,k.mus+.1,t),pop(k.mus-.05,t));}],
[k.tem,(t,u)=>{cam('gate',[1.15,.5,.3],[1.35,.5,.28],u,{sh:14,t});glow(540,500,900,t,.4);embers(t,60);shade();txt('TEMMUZ 1808',W/2,200,120,BONE,sm(k.tem,k.tem+.15,t),pop(k.tem,t));}],
[k.ale,(t,u)=>{cam('alemdar',[1.7,.42,.3],[1.95,.42,.3],u,{sh:5,t});glow(300,400,600,t,.35);shade();txt('ALEMDAR',W/2,1180,150,GOLD,sm(k.ale,k.ale+.12,t),pop(k.ale,t));}],
[k.amc,(t,u)=>{cam('selim',[1.12,.5,.32],[1.3,.5,.3],u);glow(120,300,700,t,.35);shade();txt('AMCASI III. SELİM',W/2,1215,110,GOLD,sm(k.amc,k.amc+.12,t),pop(k.amc,t));}],
[k.kar,(t,u)=>{cam('mahmud',[1.0,.5,.4],[1.2,.5,.35],u);glow(880,200,500,t,.25,'200,210,255');shade();txt('KARDEŞİ MAHMUD',W/2,1215,110,GOLD,sm(k.kar,k.kar+.12,t),pop(k.kar,t));}],
[k.olm,(t,u)=>{cam('mustafa',[2.6,.5,.12],[2.9,.5,.12],u,{sh:14,t,f:'saturate(1.3)'});glow(540,400,800,t,.25,'255,60,40');shade();txt('İZİN VERDİ',W/2,200,130,RED,sm(k.izin-.05,k.izin+.1,t),pop(k.izin-.05,t));}],
[k.s2,(t,u)=>{cam('fallen',[1.0,.5,.45],[1.25,.48,.5],u);glow(620,1050,500,t,.18,'150,180,255');shade();}],
[k.ama,(t,u)=>{cam('mahmud',[1.9,.55,.2],[2.2,.55,.2],u,{sh:8,t});glow(880,200,500,t,.25,'200,210,255');shade();txt('YARALI KURTULDU',W/2,200,110,GOLD,sm(k.yar-.05,k.yar+.1,t),pop(k.yar-.05,t));}],
[k.tah,(t,u)=>{cam('mahmud_taht',[1.0,.5,.42],[1.18,.5,.38],u);glow(540,400,800,t,.3);embers(t,30);shade();txt('II. MAHMUD',W/2,1215,150,GOLD,sm(k.tah,k.tah+.12,t),pop(k.tah,t));}],
[k.kas,(t,u)=>{const z=t<k.isy?[1.0,.5,.35]:[1.45,.62,.3];cam('blast',[z[0],z[1],z[2]],[z[0]+.15,z[1],z[2]],u,{sh:t<k.isy?10:24,t});glow(700,500,800,t,.4);embers(t,90);shade();txt('KASIM 1808',W/2,200,120,BONE,sm(k.kas,k.kas+.15,t),pop(k.kas,t));flash(k.isy,t);}],
[k.asi,(t,u)=>{cam('revolt',[1.0,.5,.4],[1.25,.5,.38],u,{sh:8,t});glow(560,900,900,t,.3);embers(t,70);shade();txt('ASİLER',W/2,200,130,RED,sm(k.asi,k.asi+.12,t),pop(k.asi,t));}],
[k.yen,(t,u)=>{cam('kafes',[2.0,.37,.28],[2.3,.37,.28],u);glow(60,1000,500,t,.3);shade();txt('YENİDEN TAHTA?',W/2,200,110,GOLD,sm(k.yen,k.yen+.12,t),pop(k.yen,t));}],
[k.ke,(t,u)=>{cam('mahmud_taht',[2.0,.5,.14],[2.25,.5,.14],u,{f:'brightness(.85)'});glow(540,300,700,t,.3);shade();txt('KARDEŞİNİN EMRİYLE',W/2,200,100,BONE,sm(k.ke,k.ke+.12,t),pop(k.ke,t));}],
[k.bog,(t,u)=>{cam('kusak',[1.7,.58,.6],[2.0,.6,.62],u,{sh:12,t});glow(900,400,600,t,.2);shade();txt('BOĞDURULDU',W/2,200,130,RED,sm(k.bog,k.bog+.1,t),pop(k.bog,t));}],
[k.yas,(t,u)=>{cam('shroud',[1.0,.5,.4],[1.2,.55,.4],u);glow(700,700,600,t,.2,'150,180,255');shade();txt('29 YAŞINDA',W/2,200,130,BONE,sm(k.yas,k.yas+.12,t),pop(k.yas,t));}],
[k.sen,(t,u)=>{cam('mahmud_taht',[1.1,.5,.38],[1.3,.5,.34],u);glow(540,400,800,t,.3);embers(t,30);shade();txt('MAHMUD',W/2,1130,150,GOLD,sm(k.sen,k.sen+.12,t),pop(k.sen,t));}],
[k.sec,(t,u)=>{cam('mahmud_taht',[1.9,.5,.15],[2.1,.5,.15],u);glow(540,300,700,t,.3);shade();txt('BAŞKA SEÇENEĞİ',W/2,1130,120,GOLD,1,pop(k.sec,t));txt('VAR MIYDI?',W/2,1270,110,BONE,sm(T('var')-.08,T('var')+.1,t));}],
[k.yor,(t,u)=>{cam('mahmud_taht',[2.1,.5,.15],[2.2,.5,.15],u);glow(540,300,700,t,.3);shade();txt('BAŞKA SEÇENEĞİ',W/2,1130,120,GOLD,1);txt('VAR MIYDI?',W/2,1270,110,BONE,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(SELİM|ALEMDAR|MUSTAFA|MAHMUD|1808|ÖLDÜRÜLDÜ|BOĞDURULDU|KARDEŞİNİ|KARDEŞİ|29|ÖLDÜ)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[1.5,k.old,k.olm,k.kas,k.bog];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
