const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('murad kosem ibrahim shroud throne ferman mutes fallen deathbed'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={kar:T('Kardeşimi')-.08,old:T('öldürün'),adi:T('Adı')-.08,y40:T('1640')-.08,y27:T('27')-.08,has:T('hastaydı'),dah:T('Daha')-.08,ol2:T('öldürtmüştü')-.05,ger:T('Geriye')-.08,ibr:T('İbrahim')-.08,anl:T('Anlatılana')-.08,kos:T('Kösem'),emr:T('emrin')-.08,eng:T('engelledi')-.08,mur:T('Murad',1)-.08,ib2:T('İbrahim',1)-.08,ina:T('inanmadı'),oda:T('Odasından')-.08,aga:T('Ağabeyinin')-.08,tah:T('tahta')-.08,sen:T('Sence')-.1,ogl:T('oğlunu')-.08,imp:T('imparatorluğu')-.08,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('murad',[1.25,.36,.24],[1.45,.36,.23],u,{sh:4,t});glow(250,800,500,t,.35);embers(t,24);shade();
  txt('SON EMİR',W/2,1130,170,GOLD,1,{s:lerp(1.12,1,out(0,.35,t)),max:740});txt('KİM ÖLECEKTİ?',W/2,1275,80,BONE,1);}],
[k.kar,(t,u)=>{cam('ferman',[1.2,.5,.5],[1.4,.5,.5],u);glow(300,500,500,t,.35);shade();txt('"KARDEŞİMİ',W/2,1110,130,BONE,sm(k.kar,k.kar+.15,t),pop(k.kar,t));txt('ÖLDÜRÜN"',W/2,1260,160,RED,sm(k.old-.08,k.old+.08,t),pop(k.old-.08,t));}],
[k.adi,(t,u)=>{cam('murad',[1.0,.4,.3],[1.12,.38,.27],u);glow(250,800,500,t,.3);shade();txt('IV. MURAD',W/2,1150,160,GOLD,sm(k.adi+.25,k.adi+.4,t),pop(k.adi+.25,t));}],
[k.y40,(t,u)=>{cam('deathbed',[1.05,.45,.4],[1.2,.45,.4],u);glow(700,300,500,t,.3,'150,180,255');shade();txt('1640',W/2,1150,180,BONE,sm(k.y40,k.y40+.15,t),pop(k.y40,t));}],
[k.y27,(t,u)=>{cam('murad',[1.5,.34,.24],[1.75,.34,.23],u,{f:'saturate(.75)'});glow(250,800,500,t,.3);shade();txt('27 YAŞINDA',W/2,1110,130,GOLD,sm(k.y27,k.y27+.15,t),pop(k.y27,t));txt('AĞIR HASTA',W/2,1260,120,RED,sm(k.has-.08,k.has+.08,t),pop(k.has-.08,t));}],
[k.dah,(t,u)=>{cam('fallen',[1.1,.35,.5],[1.3,.35,.5],u);glow(500,600,600,t,.3,'255,60,40');shade();txt('DAHA ÖNCE',W/2,1110,110,BONE,sm(k.dah,k.dah+.15,t),pop(k.dah,t));txt('3 KARDEŞ',W/2,1260,160,RED,sm(k.dah+.35,k.dah+.5,t),pop(k.dah+.35,t));}],
[k.ol2,(t,u)=>{cam('mutes',[1.05,.5,.4],[1.2,.5,.4],u);glow(540,300,600,t,.25,'255,60,40');shade();txt('3 KARDEŞ',W/2,1110,130,RED,1);txt('ÖLDÜRTTÜ',W/2,1260,150,BONE,sm(k.ol2,k.ol2+.12,t),pop(k.ol2,t));}],
[k.ger,(t,u)=>{cam('throne',[1.0,.5,.35],[1.15,.5,.33],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('GERİYE',W/2,1110,110,BONE,sm(k.ger,k.ger+.15,t),pop(k.ger,t));txt('TEK ŞEHZADE',W/2,1260,140,GOLD,sm(k.ger+.6,k.ger+.75,t),pop(k.ger+.6,t));}],
[k.ibr,(t,u)=>{cam('ibrahim',[1.25,.42,.24],[1.45,.42,.23],u);glow(900,500,500,t,.35);shade();txt('İBRAHİM',W/2,1150,180,GOLD,sm(k.ibr,k.ibr+.12,t),pop(k.ibr,t));}],
[k.anl,(t,u)=>{cam('kosem',[1.0,.47,.2],[1.12,.47,.18],u);glow(300,500,500,t,.35);embers(t,16);shade();txt('ANLATILANA GÖRE',W/2,1110,90,BONE,sm(k.anl,k.anl+.15,t),pop(k.anl,t));txt('KÖSEM SULTAN',W/2,1260,130,GOLD,sm(k.kos-.08,k.kos+.08,t),pop(k.kos-.08,t));}],
[k.emr,(t,u)=>{cam('mutes',[1.4,.5,.35],[1.6,.5,.35],u,{f:'brightness(.8)'});glow(540,300,600,t,.25,'255,60,40');shade();txt('EMİR',W/2,1110,120,BONE,sm(k.emr,k.emr+.12,t),pop(k.emr,t));txt('CELLATLARA',W/2,1260,140,RED,sm(k.emr+.2,k.emr+.35,t),pop(k.emr+.2,t));}],
[k.eng,(t,u)=>{cam('kosem',[1.45,.5,.32],[1.7,.52,.33],u);glow(300,500,500,t,.35);shade();txt('ULAŞMADI',W/2,1150,160,GOLD,sm(k.eng,k.eng+.12,t),pop(k.eng,t));}],
[k.mur,(t,u)=>{cam('deathbed',[1.3,.4,.45],[1.5,.4,.45],u,{f:'saturate(.5) brightness(.75)'});glow(700,300,500,t,.25,'150,180,255');fog(t,1300,.12);shade();txt('MURAD ÖLDÜ',W/2,1150,150,BONE,sm(k.mur,k.mur+.15,t),pop(k.mur,t));}],
[k.ib2,(t,u)=>{cam('ibrahim',[1.0,.45,.3],[1.12,.45,.28],u);glow(900,500,500,t,.35);shade();txt('İBRAHİM',W/2,1110,110,GOLD,sm(k.ib2,k.ib2+.12,t),pop(k.ib2,t));txt('İNANMADI',W/2,1260,150,RED,sm(k.ina-.08,k.ina+.08,t),pop(k.ina-.08,t));}],
[k.oda,(t,u)=>{cam('ibrahim',[1.6,.6,.3],[1.85,.62,.3],u,{sh:6,t});glow(900,500,500,t,.4);shade();txt('ODASINDAN ÇIKMADI',W/2,1150,110,BONE,sm(k.oda,k.oda+.15,t),pop(k.oda,t));}],
[k.aga,(t,u)=>{cam('shroud',[1.05,.6,.4],[1.2,.62,.4],u);glow(800,400,500,t,.3);shade();txt('CESEDİ',W/2,1110,140,BONE,sm(k.aga+.4,k.aga+.55,t),pop(k.aga+.4,t));txt('GÖRÜNCE...',W/2,1260,120,GOLD,sm(k.aga+.9,k.aga+1.05,t),pop(k.aga+.9,t));}],
[k.tah,(t,u)=>{cam('throne',[1.3,.5,.4],[1.5,.5,.4],u);glow(540,600,600,t,.4,'255,200,90');embers(t,24);shade();txt('TAHTA OTURDU',W/2,1150,140,GOLD,sm(k.tah,k.tah+.15,t),pop(k.tah,t));}],
[k.sen,(t,u)=>{cam('kosem',[1.1,.47,.22],[1.25,.47,.21],u);glow(300,500,500,t,.35);shade();txt('SENCE KÖSEM...',W/2,1110,110,BONE,sm(k.sen,k.sen+.15,t),pop(k.sen,t));txt('OĞLUNU MU?',W/2,1260,140,GOLD,sm(k.ogl,k.ogl+.12,t),pop(k.ogl,t));}],
[k.imp,(t,u)=>{cam('throne',[1.1,.5,.38],[1.25,.5,.37],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('OĞLUNU MU?',W/2,1110,120,GOLD,1);txt('İMPARATORLUĞU MU?',W/2,1260,110,RED,sm(k.imp,k.imp+.12,t),pop(k.imp,t));}],
[k.yor,(t,u)=>{cam('throne',[1.25,.5,.37],[1.35,.5,.36],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('OĞLUNU MU?',W/2,1110,120,GOLD,1);txt('İMPARATORLUĞU MU?',W/2,1260,110,RED,1);txt('YORUMLARA YAZ 👇',W/2,250,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(SON|EMRİ|KARDEŞİMİ|ÖLDÜRÜN|DÖRDÜNCÜ|MURAD|1640|27|ÜÇ|KARDEŞİNİ|ÖLDÜRTMÜŞTÜ|ŞEHZADE|İBRAHİM|KÖSEM|CELLATLARA|ENGELLEDİ|ÖLDÜ|İNANMADI|CESEDİNİ|TAHTA)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.kar,k.y40,k.mur,k.tah];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
