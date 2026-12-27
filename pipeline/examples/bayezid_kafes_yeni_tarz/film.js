const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('bayezid timur battle cage litter deathbed army throne'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={huk:T('hükümdarın')-.08,adi:T('Adı')-.08,yil:T('Yıldırım'),t28:T('28')-.08,ank:T('Ankara')-.08,tim:T('Timur')-.08,esi:T('esir')-.08,riv:T('Rivayete')-.08,dem:T('demir')-.08,git:T('gittiği')-.08,yed:T('Yedi')-.08,m8:T('8')-.08,bay:T('Bayezid',1)-.08,aks:T('Akşehir')-.08,old:T('öldü',1),ama:T('Ama')-.08,ok:T('kafes,')-.08,iki:T('iki')-.08,kli:T('kafesli')-.08,sen:T('Sence')-.1,yok:T('yoksa')-.08,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('cage',[1.12,.35,.25],[1.3,.33,.24],u,{sh:5,t});glow(80,300,500,t,.35);embers(t,26);shade();
  txt('KAFES',W/2,1130,190,GOLD,1,{s:lerp(1.35,1,out(0,.35,t))});txt('PADİŞAH ORADA MI ÖLDÜ?',W/2,1270,66,BONE,1);}],
[k.huk,(t,u)=>{cam('cage',[1.7,.33,.24],[1.95,.33,.23],u,{sh:4,t});glow(80,300,500,t,.3);shade();txt('KAFES',W/2,1130,190,GOLD,1);txt('PADİŞAH ORADA MI ÖLDÜ?',W/2,1270,66,BONE,1);}],
[k.adi,(t,u)=>{cam('bayezid',[1.0,.5,.3],[1.15,.5,.28],u);glow(900,500,600,t,.3);embers(t,20);shade();txt('YILDIRIM BAYEZİD',W/2,1215,120,GOLD,sm(k.yil-.1,k.yil+.05,t),pop(k.yil-.1,t));}],
[k.t28,(t,u)=>{cam('battle',[1.05,.35,.22],[1.25,.35,.22],u,{sh:6,t});glow(540,300,700,t,.3);embers(t,40);shade();txt('28 TEMMUZ 1402',W/2,200,110,BONE,sm(k.t28,k.t28+.15,t),pop(k.t28,t));}],
[k.ank,(t,u)=>{cam('battle',[1.6,.3,.42],[1.9,.3,.42],u,{sh:14,t});glow(540,900,800,t,.35);embers(t,70);shade();txt('ANKARA SAVAŞI',W/2,200,110,GOLD,sm(k.ank,k.ank+.15,t),pop(k.ank,t));}],
[k.tim,(t,u)=>{cam('timur',[1.05,.45,.35],[1.25,.45,.33],u);glow(150,600,600,t,.35);shade();txt('TİMUR',W/2,200,140,GOLD,sm(k.tim,k.tim+.15,t),pop(k.tim,t));}],
[k.esi,(t,u)=>{cam('bayezid',[1.5,.5,.3],[1.75,.5,.3],u,{sh:8,t,f:'saturate(.5) brightness(.8)'});glow(540,500,700,t,.25,'255,60,40');shade();txt('ESİR DÜŞTÜ',W/2,200,130,RED,sm(k.esi,k.esi+.12,t),pop(k.esi,t));}],
[k.riv,(t,u)=>{cam('timur',[1.9,.47,.3],[2.2,.47,.3],u);glow(150,600,600,t,.3);shade();txt('RİVAYETE GÖRE',W/2,200,110,BONE,sm(k.riv,k.riv+.15,t),pop(k.riv,t));}],
[k.dem,(t,u)=>{cam('cage',[1.05,.4,.35],[1.25,.36,.3],u,{sh:6,t});glow(80,300,500,t,.35);embers(t,20);shade();txt('DEMİR KAFES',W/2,200,130,RED,sm(k.dem,k.dem+.12,t),pop(k.dem,t));}],
[k.git,(t,u)=>{cam('army',[1.05,.5,.35],[1.3,.5,.3],u,{sh:5,t});glow(700,300,700,t,.3);embers(t,30);shade();txt('GİTTİĞİ HER YERE',W/2,200,110,GOLD,sm(k.git,k.git+.15,t),pop(k.git,t));}],
[k.yed,(t,u)=>{cam('deathbed',[1.0,.5,.45],[1.15,.5,.45],u);glow(1000,800,500,t,.3);shade();txt('7 AY SONRA',W/2,200,120,BONE,sm(k.yed,k.yed+.15,t),pop(k.yed,t));}],
[k.m8,(t,u)=>{cam('deathbed',[1.5,.85,.3],[1.75,.85,.3],u);glow(900,800,500,t,.3);fog(t,1400,.12);shade();txt('8 MART 1403',W/2,200,120,BONE,sm(k.m8,k.m8+.15,t),pop(k.m8,t));}],
[k.bay,(t,u)=>{cam('cage',[1.4,.33,.3],[1.6,.33,.3],u,{f:'saturate(.4) brightness(.75)'});glow(540,500,600,t,.2,'150,180,255');shade();txt('ESARET ALTINDA',W/2,200,110,BONE,sm(k.bay,k.bay+.15,t),pop(k.bay,t));}],
[k.aks,(t,u)=>{cam('deathbed',[1.6,.55,.6],[1.9,.55,.62],u,{f:'brightness(.8)'});glow(1000,800,500,t,.3);shade();txt('AKŞEHİR',W/2,200,130,GOLD,sm(k.aks,k.aks+.15,t),pop(k.aks,t));txt('ÖLDÜ',W/2,1180,170,RED,sm(k.old-.08,k.old+.08,t),pop(k.old-.08,t));}],
[k.ama,(t,u)=>{cam('cage',[1.0,.45,.4],[1.12,.45,.4],u,{sh:4,t});glow(80,300,500,t,.3);shade();txt('AMA...',W/2,200,130,BONE,sm(k.ama,k.ama+.12,t),pop(k.ama,t));}],
[k.ok,(t,u)=>{cam('cage',[2.0,.2,.45],[2.3,.2,.45],u);glow(80,300,500,t,.3);shade();txt('O KAFES',W/2,200,130,GOLD,sm(k.ok,k.ok+.12,t),pop(k.ok,t));}],
[k.iki,(t,u)=>{cam('litter',[1.0,.5,.4],[1.15,.5,.42],u);glow(700,400,600,t,.3);embers(t,20);shade();txt('İKİ AT ARASINDA',W/2,200,110,BONE,sm(k.iki,k.iki+.15,t),pop(k.iki,t));}],
[k.kli,(t,u)=>{cam('litter',[1.9,.6,.4],[2.2,.6,.4],u);glow(700,800,600,t,.35);shade();txt('KAFESLİ SEDYE',W/2,1180,140,GOLD,sm(k.kli,k.kli+.12,t),pop(k.kli,t));}],
[k.sen,(t,u)=>{cam('bayezid',[1.2,.5,.3],[1.35,.5,.3],u);glow(900,500,600,t,.3);embers(t,24);shade();txt('GERÇEK Mİ?',W/2,1130,150,GOLD,sm(T('gerçek')-.08,T('gerçek')+.1,t),pop(T('gerçek')-.08,t));}],
[k.yok,(t,u)=>{cam('cage',[1.2,.35,.27],[1.35,.34,.26],u,{sh:4,t});glow(80,300,500,t,.3);shade();txt('GERÇEK Mİ?',W/2,1130,150,GOLD,1);txt('EFSANE Mİ?',W/2,1290,130,BONE,sm(T('efsane')-.08,T('efsane')+.1,t),pop(T('efsane')-.08,t));}],
[k.yor,(t,u)=>{cam('cage',[1.35,.34,.26],[1.45,.34,.26],u);glow(80,300,500,t,.3);shade();txt('GERÇEK Mİ?',W/2,1130,150,GOLD,1);txt('EFSANE Mİ?',W/2,1290,130,BONE,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(KAFES|PADİŞAH|YILDIRIM|BAYEZİD|1402|1403|28|8|ANKARA|TİMUR|ESİR|DEMİR|AKŞEHİR|ÖLDÜ|SEDYE)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.ank,k.dem,k.old-.08,k.iki];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
