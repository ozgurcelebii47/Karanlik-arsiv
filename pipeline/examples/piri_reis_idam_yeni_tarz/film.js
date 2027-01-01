const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('piri harita fleet hurmuz portekiz divan'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={har:T('haritalarından')-.08,ami:T('amiral')-.08,old:T('öldürüldü'),adi:T('Adı')-.08,pir:T('Piri'),y52:T('1552')-.08,g30:T('30'),por:T('Portekizlilerin')-.08,hur:T('Hürmüz'),ada:T('Adanın')-.08,ic:T('iç')-.08,dus:T('düşmedi'),pk:T('Portekiz',1)-.08,kor:T('korktu')-.08,kus:T('kuşatmayı'),kal:T('kaldırdı'),don:T('Donanmayı')-.08,bas:T('Basra'),iki:T('iki')-.08,mis:T('Mısır'),alt:T('Altın')-.08,muc:T('mücevher'),kus2:T('kuşatmayı',1)-.08,soy:T('söylendi'),buy:T('Büyük')-.08,kah:T('Kahire'),old2:T('öldürüldü',1),but:T('Bütün')-.08,kon:T('kondu'),sen:T('Sence')-.1,hai:T('hain'),yok:T('yoksa')-.08,gun:T('günah'),yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('piri',[1.6,.56,.24],[1.8,.56,.23],u,{sh:3,t});glow(300,400,500,t,.3);embers(t,20);shade();
  txt('80',W/2,1100,260,GOLD,1,{s:lerp(1.25,1,out(0,.35,t))});txt('AMİRAL NEDEN ÖLDÜRÜLDÜ?',W/2,1290,78,BONE,1);}],
[k.har,(t,u)=>{cam('harita',[1.05,.5,.3],[1.2,.52,.3],u);glow(200,150,500,t,.35);shade();txt('DÜNYA HARİTASI',W/2,1150,120,GOLD,sm(k.har+.1,k.har+.25,t),pop(k.har+.1,t));}],
[k.ami,(t,u)=>{cam('piri',[1.9,.57,.2],[2.1,.57,.19],u,{sh:4,t});glow(300,400,500,t,.35);shade();txt('80 YAŞINDA',W/2,1110,140,BONE,1,pop(k.ami,t));txt('ÖLDÜRÜLDÜ',W/2,1260,150,RED,sm(k.old,k.old+.12,t),pop(k.old,t));}],
[k.adi,(t,u)=>{cam('piri',[1.5,.58,.3],[1.65,.58,.3],u);glow(300,400,500,t,.3);embers(t,20);shade();txt('PİRİ REİS',W/2,1180,170,GOLD,sm(k.pir-.05,k.pir+.1,t),pop(k.pir-.05,t));}],
[k.y52,(t,u)=>{cam('fleet',[1.0,.5,.3],[1.12,.52,.3],u);glow(900,200,500,t,.35,'255,200,90');shade();txt('1552',W/2,1110,170,BONE,sm(k.y52,k.y52+.12,t),pop(k.y52,t));txt('30 GEMİ',W/2,1260,140,GOLD,sm(k.g30-.05,k.g30+.08,t),pop(k.g30-.05,t));}],
[k.por,(t,u)=>{cam('fleet',[1.5,.7,.35],[1.7,.72,.34],u);glow(900,200,500,t,.35,'255,200,90');shade();txt('HEDEF',W/2,1110,120,BONE,1,pop(k.por,t));txt('HÜRMÜZ',W/2,1260,170,GOLD,sm(k.hur-.05,k.hur+.1,t),pop(k.hur-.05,t));}],
[k.ada,(t,u)=>{cam('hurmuz',[1.0,.5,.35],[1.12,.5,.34],u);glow(400,500,600,t,.45);embers(t,40);shade();txt('KUŞATMA',W/2,1150,150,RED,1,pop(k.ada,t));}],
[k.ic,(t,u)=>{cam('hurmuz',[1.6,.55,.18],[1.8,.55,.17],u,{sh:5,t});glow(500,300,600,t,.45);embers(t,40);shade();txt('İÇ KALE',W/2,1110,150,GOLD,1,pop(k.ic,t));txt('DÜŞMEDİ',W/2,1260,150,RED,sm(k.dus,k.dus+.12,t),pop(k.dus,t));}],
[k.pk,(t,u)=>{cam('portekiz',[1.0,.55,.3],[1.12,.55,.3],u);glow(540,400,600,t,.3,'255,80,60');fog(t,1100,.18);shade();txt('PORTEKİZ',W/2,1110,150,BONE,1,pop(k.pk,t));txt('DONANMASI',W/2,1260,130,RED,sm(k.pk+.45,k.pk+.6,t),pop(k.pk+.45,t));}],
[k.kor,(t,u)=>{cam('portekiz',[1.6,.6,.3],[1.85,.6,.3],u,{sh:8,t});glow(540,400,600,t,.35,'255,80,60');fog(t,1100,.2);shade();txt('KUŞATMA',W/2,1110,140,BONE,sm(k.kus,k.kus+.12,t),pop(k.kus,t));txt('KALDIRILDI',W/2,1260,140,RED,sm(k.kal,k.kal+.12,t),pop(k.kal,t));}],
[k.don,(t,u)=>{cam('fleet',[1.8,.82,.55],[2.0,.82,.56],u);glow(900,300,500,t,.3,'255,200,90');shade();txt('DONANMA',W/2,1110,140,BONE,1,pop(k.don,t));txt("BASRA'DA KALDI",W/2,1260,120,GOLD,sm(k.bas,k.bas+.12,t),pop(k.bas,t));}],
[k.iki,(t,u)=>{cam('fleet',[1.7,.35,.7],[1.9,.36,.72],u);glow(900,300,500,t,.3,'255,200,90');shade();txt('2 GEMİYLE',W/2,1110,150,GOLD,1,pop(k.iki,t));txt("MISIR'A",W/2,1260,150,BONE,sm(k.mis,k.mis+.12,t),pop(k.mis,t));}],
[k.alt,(t,u)=>{cam('divan',[1.9,.78,.55],[2.1,.78,.55],u);glow(800,1000,500,t,.45,'255,200,90');shade();txt('ALTIN',W/2,1110,170,GOLD,1,pop(k.alt,t));txt('MÜCEVHER',W/2,1260,140,BONE,sm(k.muc,k.muc+.12,t),pop(k.muc,t));}],
[k.kus2,(t,u)=>{cam('divan',[1.3,.55,.45],[1.45,.58,.45],u);glow(800,700,600,t,.35,'255,200,90');shade();txt('RÜŞVET',W/2,1110,170,RED,1,pop(k.kus2,t));txt('İDDİASI',W/2,1260,130,BONE,sm(k.soy,k.soy+.12,t),pop(k.soy,t));}],
[k.buy,(t,u)=>{cam('divan',[1.6,.66,.33],[1.8,.66,.32],u,{sh:4,t});glow(700,500,600,t,.35);shade();txt('KAHİRE',W/2,1110,150,GOLD,sm(k.kah-.05,k.kah+.1,t),pop(k.kah-.05,t));txt('ÖLDÜRÜLDÜ',W/2,1260,150,RED,sm(k.old2,k.old2+.12,t),pop(k.old2,t));}],
[k.but,(t,u)=>{cam('divan',[1.5,.35,.55],[1.7,.33,.56],u,{f:'saturate(.8)'});glow(300,900,500,t,.3);shade();txt('MALINA',W/2,1110,140,BONE,1,pop(k.but,t));txt('EL KONDU',W/2,1260,150,GOLD,sm(k.kon-.1,k.kon+.05,t),pop(k.kon-.1,t));}],
[k.sen,(t,u)=>{cam('piri',[1.6,.56,.24],[1.75,.56,.23],u);glow(300,400,500,t,.35);embers(t,20);shade();txt('SENCE...',W/2,1110,120,BONE,1,pop(k.sen,t));txt('HAİN Mİ?',W/2,1260,160,RED,sm(k.hai,k.hai+.12,t),pop(k.hai,t));}],
[k.yok,(t,u)=>{cam('piri',[1.75,.56,.23],[1.9,.56,.22],u);glow(300,400,500,t,.35);embers(t,20);shade();txt('HAİN Mİ?',W/2,1110,120,RED,1);txt('GÜNAH KEÇİSİ Mİ?',W/2,1260,120,GOLD,sm(k.gun,k.gun+.12,t),pop(k.gun,t));}],
[k.yor,(t,u)=>{cam('piri',[1.9,.56,.22],[1.95,.56,.22],u);glow(300,400,500,t,.35);embers(t,20);shade();txt('HAİN Mİ?',W/2,1110,120,RED,1);txt('GÜNAH KEÇİSİ Mİ?',W/2,1260,120,GOLD,1);txt('YORUMLARA YAZ 👇',W/2,250,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(80|HARİTALARINDAN|ÖLDÜRÜLDÜ|PİRİ|1552|30|HÜRMÜZ|İÇ|DÜŞMEDİ|PORTEKİZ|BASRA|MISIR|ALTIN|MÜCEVHER|KAHİRE)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.y52,k.ada,k.buy];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
