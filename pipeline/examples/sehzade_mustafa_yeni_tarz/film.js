const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('mustafa suleyman camp sword mutes fallen rustem army revolt'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={orad:T('oradan')-.08,cik:T('çıkmadı')-.05,adi:T('Adı')-.08,mus:T('Mustafa'),kan:T('Kanuni')-.08,buy:T('büyük'),alti:T('Altı')-.08,iran:T('İran')-.08,kon:T('Konya'),bab:T('babasını')-.08,kil:T('Kılıcını')-.08,tes:T('teslim'),ice:T('içeri')-.08,yedi:T('Yedi')-.08,mus2:T('Mustafa',1)-.08,bog:T('boğuldu')-.05,ord:T('Orduda')-.08,ofk:T('öfke'),kan2:T('Kanuni',1)-.08,rus:T('Rüstem')-.08,gor:T('görevden'),ama:T('Ama')-.08,iki:T('iki'),rus2:T('Rüstem',1)-.08,yen:T('yeniden'),sen:T('Sence')-.1,ift:T('iftira'),bab2:T('babasının')-.08,kor:T('korkusu'),yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('mustafa',[1.1,.5,.28],[1.3,.5,.26],u,{sh:6,t});glow(100,300,700,t,.35);embers(t,30);shade();
  txt('ÇADIR',W/2,1130,190,GOLD,1,{s:lerp(1.3,1,out(0,.35,t))});txt('NEDEN ÇIKAMADI?',W/2,1270,72,BONE,1);}],
[k.orad,(t,u)=>{cam('camp',[1.1,.5,.42],[1.5,.5,.42],u,{sh:4,t});glow(540,800,700,t,.35);embers(t,40);shade();}],
[k.cik,(t,u)=>{cam('fallen',[1.0,.45,.5],[1.2,.42,.52],u);glow(300,400,500,t,.2);shade();}],
[k.adi,(t,u)=>{cam('mustafa',[1.15,.5,.3],[1.0,.5,.32],u);glow(100,300,700,t,.35);shade();txt('ŞEHZADE MUSTAFA',W/2,1215,130,GOLD,sm(k.mus-.1,k.mus+.05,t),pop(k.mus-.1,t));}],
[k.kan,(t,u)=>{cam('suleyman',[1.1,.5,.3],[1.3,.5,.28],u);glow(900,500,600,t,.3);shade();txt('KANUNİ',W/2,1180,150,GOLD,sm(k.kan,k.kan+.12,t),pop(k.kan,t));txt('BÜYÜK OĞLU',W/2,200,110,BONE,sm(k.buy-.05,k.buy+.1,t),pop(k.buy-.05,t));}],
[k.alti,(t,u)=>{cam('camp',[1.0,.5,.4],[1.15,.5,.42],u);glow(540,800,700,t,.3);embers(t,40);shade();txt('6 EKİM 1553',W/2,200,120,BONE,sm(k.alti,k.alti+.15,t),pop(k.alti,t));}],
[k.iran,(t,u)=>{cam('army',[1.0,.5,.45],[1.2,.5,.42],u,{sh:6,t});glow(890,300,700,t,.25);embers(t,30);shade();txt('İRAN SEFERİ',W/2,200,120,BONE,sm(k.iran,k.iran+.15,t),pop(k.iran,t));txt('KONYA EREĞLİSİ',W/2,1215,120,GOLD,sm(k.kon-.05,k.kon+.1,t),pop(k.kon-.05,t));}],
[k.bab,(t,u)=>{cam('suleyman',[1.6,.5,.22],[1.85,.5,.22],u,{f:'brightness(.85)'});glow(900,500,600,t,.25);shade();txt('BABASINA',W/2,200,120,BONE,sm(k.bab,k.bab+.15,t),pop(k.bab,t));}],
[k.kil,(t,u)=>{cam('sword',[1.05,.5,.4],[1.3,.5,.45],u);glow(400,600,600,t,.3);shade();txt('KILICINI VERDİ',W/2,200,110,GOLD,sm(k.tes-.05,k.tes+.1,t),pop(k.tes-.05,t));}],
[k.ice,(t,u)=>{cam('camp',[1.6,.5,.45],[2.3,.5,.46],u);glow(540,900,600,t,.4);shade();}],
[k.yedi,(t,u)=>{cam('mutes',[1.0,.5,.35],[1.25,.5,.33],u,{sh:5,t});glow(540,400,800,t,.25,'255,60,40');shade();txt('7 DİLSİZ CELLAT',W/2,200,110,RED,sm(k.yedi,k.yedi+.12,t),pop(k.yedi,t));}],
[k.mus2,(t,u)=>{cam('mustafa',[1.6,.5,.22],[1.8,.5,.22],u,{sh:10,t,f:'brightness(.6) sepia(.6) hue-rotate(-30deg) saturate(2)'});shade();}],
[k.bog,(t,u)=>{cam('fallen',[1.4,.42,.52],[1.65,.42,.52],u);glow(620,1050,500,t,.15,'150,180,255');shade();txt('BOĞULDU',W/2,200,140,RED,sm(k.bog,k.bog+.1,t),pop(k.bog,t));}],
[k.ord,(t,u)=>{cam('revolt',[1.0,.5,.4],[1.25,.5,.38],u,{sh:10,t});glow(560,900,900,t,.3);embers(t,70);shade();txt('ORDUDA ÖFKE',W/2,200,120,GOLD,sm(k.ofk-.1,k.ofk+.1,t),pop(k.ofk-.1,t));}],
[k.kan2,(t,u)=>{cam('suleyman',[1.3,.5,.26],[1.45,.5,.25],u);glow(900,500,600,t,.25);shade();}],
[k.rus,(t,u)=>{cam('rustem',[1.05,.5,.3],[1.2,.5,.28],u);glow(150,300,600,t,.3);shade();txt('RÜSTEM PAŞA',W/2,1180,130,GOLD,sm(k.rus+.05,k.rus+.2,t),pop(k.rus+.05,t));txt('GÖREVDEN ALINDI',W/2,200,105,RED,sm(k.gor-.05,k.gor+.1,t),pop(k.gor-.05,t));}],
[k.ama,(t,u)=>{cam('rustem',[1.5,.55,.25],[1.7,.55,.24],u,{sh:4,t});glow(150,300,600,t,.3);shade();txt('2 YIL SONRA',W/2,200,120,BONE,sm(k.iki-.05,k.iki+.1,t),pop(k.iki-.05,t));}],
[k.rus2,(t,u)=>{cam('rustem',[2.0,.55,.2],[2.25,.55,.2],u);glow(540,300,700,t,.35);embers(t,30);shade();txt('YENİDEN SADRAZAM',W/2,1215,115,GOLD,sm(k.yen-.05,k.yen+.1,t),pop(k.yen-.05,t));}],
[k.sen,(t,u)=>{cam('mustafa',[1.4,.5,.25],[1.6,.5,.24],u);glow(100,300,600,t,.3);shade();txt('İFTİRA MI?',W/2,1150,140,GOLD,sm(k.ift-.08,k.ift+.1,t),pop(k.ift-.08,t));}],
[k.bab2,(t,u)=>{cam('suleyman',[1.2,.5,.28],[1.35,.5,.27],u);glow(900,500,600,t,.3);shade();txt('İFTİRA MI?',W/2,1080,110,GOLD,1);txt('BABASININ KORKUSU MU?',W/2,1230,90,RED,sm(k.kor-.08,k.kor+.1,t),pop(k.kor-.08,t));}],
[k.yor,(t,u)=>{cam('suleyman',[1.35,.5,.27],[1.42,.5,.27],u);glow(900,500,600,t,.3);embers(t,30);shade();txt('İFTİRA MI?',W/2,1080,110,GOLD,1);txt('BABASININ KORKUSU MU?',W/2,1230,90,RED,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(MUSTAFA|ŞEHZADE|KANUNİ|SÜLEYMAN|1553|CELLAT|BOĞULDU|RÜSTEM|SADRAZAMDI|ÖFKE)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.orad,k.yedi,k.bog,k.rus];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
