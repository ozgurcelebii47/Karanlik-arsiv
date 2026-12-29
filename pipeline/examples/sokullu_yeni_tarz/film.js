const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('sokullu dervis dagger divan tarikat throne whisper'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={ken:T('kendi')-.08,dil:T('dilekçeyle')-.08,old:T('öldürüldü'),adi:T('Adı')-.08,on:T('On')-.08,imp:T('imparatorluğu')-.08,y79:T('1579')-.08,iki:T('ikindi')-.08,bir:T('Bir')-.08,arz:T('arzuhal'),pas:T('paşaya')-.08,kag:T('Kâğıdı')-.08,han:T('hançeri')-.08,kal:T('kalbine')-.08,kat:T('Katil')-.08,tim:T('tımarı'),bos:T('Boşnaktı'),ama:T('Ama')-.08,tar:T('tarikatın')-.08,int:T('intikamı'),baz2:T('bazıları',1)-.08,pad:T('padişahı'),sen:T('Sence')-.1,tar2:T('tarikat',1)-.08,pad2:T('padişah',2)-.08,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('sokullu',[1.15,.45,.25],[1.32,.45,.24],u,{sh:4,t});glow(900,350,500,t,.35);embers(t,26);shade();
  txt('3 PADİŞAH',W/2,1130,190,GOLD,1,{s:lerp(1.35,1,out(0,.35,t)),max:700});txt('SADRAZAMI NASIL ÖLDÜ?',W/2,1275,66,BONE,1);}],
[k.ken,(t,u)=>{cam('divan',[1.0,.5,.35],[1.15,.5,.35],u);glow(540,500,700,t,.3,'255,200,90');shade();txt('KENDİ KONAĞINDA',W/2,200,105,GOLD,sm(k.ken,k.ken+.15,t),pop(k.ken,t));}],
[k.dil,(t,u)=>{cam('dagger',[1.15,.45,.55],[1.35,.45,.55],u);glow(400,800,600,t,.35);shade();txt('BİR DİLEKÇEYLE',W/2,200,110,BONE,sm(k.dil,k.dil+.15,t),pop(k.dil,t));txt('ÖLDÜRÜLDÜ',W/2,1180,160,RED,sm(k.old-.08,k.old+.08,t),pop(k.old-.08,t));}],
[k.adi,(t,u)=>{cam('sokullu',[1.0,.5,.3],[1.12,.48,.27],u);glow(900,400,600,t,.3);embers(t,20);shade();txt('SOKULLU',W/2,1130,150,GOLD,sm(k.adi+.2,k.adi+.35,t),pop(k.adi+.2,t));txt('MEHMED PAŞA',W/2,1275,100,BONE,sm(k.adi+.7,k.adi+.85,t));}],
[k.on,(t,u)=>{cam('throne',[1.0,.5,.35],[1.12,.5,.33],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('14 YIL',W/2,200,150,GOLD,sm(k.on,k.on+.15,t),pop(k.on,t));txt('SADRAZAM',W/2,1180,130,BONE,sm(k.on+.4,k.on+.55,t));}],
[k.imp,(t,u)=>{cam('throne',[1.5,.5,.42],[1.75,.5,.42],u);glow(540,700,600,t,.35,'255,200,90');shade();txt('14 YIL',W/2,200,150,GOLD,1);txt('KANUNİ · II. SELİM · III. MURAD',W/2,1180,64,BONE,sm(k.imp,k.imp+.2,t));}],
[k.y79,(t,u)=>{cam('divan',[1.15,.5,.3],[1.3,.5,.3],u);glow(540,400,700,t,.35,'255,200,90');shade();txt('1579',W/2,200,170,BONE,sm(k.y79,k.y79+.15,t),pop(k.y79,t));}],
[k.iki,(t,u)=>{cam('divan',[1.6,.5,.25],[1.85,.5,.25],u);glow(540,300,600,t,.4,'255,200,90');shade();txt('1579',W/2,200,170,BONE,1);txt('İKİNDİ DİVANI',W/2,1180,130,GOLD,sm(k.iki,k.iki+.15,t),pop(k.iki,t));}],
[k.bir,(t,u)=>{cam('dervis',[1.0,.5,.3],[1.15,.5,.28],u);glow(800,300,500,t,.3);fog(t,1400,.12);shade();txt('BİR DERVİŞ',W/2,200,130,BONE,sm(k.bir,k.bir+.15,t),pop(k.bir,t));txt('ELİNDE ARZUHAL',W/2,1180,120,GOLD,sm(k.arz-.08,k.arz+.08,t),pop(k.arz-.08,t));}],
[k.pas,(t,u)=>{cam('divan',[1.5,.45,.6],[1.8,.45,.55],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('PAŞAYA YAKLAŞTI',W/2,200,110,BONE,sm(k.pas,k.pas+.15,t),pop(k.pas,t));}],
[k.kag,(t,u)=>{cam('dervis',[1.6,.45,.4],[1.9,.45,.4],u);glow(540,800,500,t,.35);shade();txt('KÂĞIDI VERİR GİBİ...',W/2,200,100,BONE,sm(k.kag,k.kag+.15,t),pop(k.kag,t));}],
[k.han,(t,u)=>{cam('dagger',[1.5,.68,.35],[1.8,.68,.35],u,{sh:8,t});glow(800,600,600,t,.35,'255,60,40');shade();txt('HANÇER',W/2,1180,190,RED,sm(k.han,k.han+.1,t),pop(k.han,t));}],
[k.kal,(t,u)=>{cam('sokullu',[1.4,.42,.3],[1.65,.42,.3],u,{f:'saturate(.35) brightness(.7)',sh:3,t});glow(540,700,600,t,.3,'255,60,40');shade();txt('KALBİNE',W/2,200,150,RED,sm(k.kal,k.kal+.12,t),pop(k.kal,t));}],
[k.kat,(t,u)=>{cam('dervis',[1.9,.5,.2],[2.15,.5,.19],u,{f:'saturate(.5) brightness(.75)'});glow(540,400,500,t,.25,'150,180,255');shade();txt('KATİL',W/2,200,150,RED,sm(k.kat,k.kat+.12,t),pop(k.kat,t));txt('TIMARI AZALTILMIŞ',W/2,1130,100,BONE,sm(k.tim-.08,k.tim+.1,t),pop(k.tim-.08,t));txt('BİR BOŞNAK',W/2,1270,120,GOLD,sm(k.bos-.08,k.bos+.1,t),pop(k.bos-.08,t));}],
[k.ama,(t,u)=>{cam('whisper',[1.05,.5,.3],[1.2,.5,.3],u);glow(700,200,500,t,.3);shade();txt('AMA...',W/2,200,140,BONE,sm(k.ama,k.ama+.12,t),pop(k.ama,t));}],
[k.tar,(t,u)=>{cam('tarikat',[1.35,.75,.35],[1.5,.75,.33],u);glow(300,700,600,t,.35);embers(t,20);shade();txt('BİR TARİKATIN',W/2,200,120,BONE,sm(k.tar,k.tar+.15,t),pop(k.tar,t));txt('İNTİKAMI?',W/2,1180,160,RED,sm(k.int-.08,k.int+.1,t),pop(k.int-.08,t));}],
[k.baz2,(t,u)=>{cam('throne',[1.3,.5,.4],[1.5,.5,.4],u,{f:'saturate(.7) brightness(.8)'});glow(540,600,600,t,.3,'255,60,40');shade();txt('YOKSA...',W/2,200,130,BONE,sm(k.baz2,k.baz2+.12,t),pop(k.baz2,t));txt('PADİŞAH?',W/2,1180,170,GOLD,sm(k.pad-.08,k.pad+.1,t),pop(k.pad-.08,t));}],
[k.sen,(t,u)=>{cam('tarikat',[1.4,.66,.3],[1.6,.66,.3],u);glow(300,700,600,t,.3);shade();txt('SENCE KİM?',W/2,200,130,BONE,sm(k.sen,k.sen+.15,t),pop(k.sen,t));txt('TARİKAT MI?',W/2,1130,150,GOLD,sm(k.tar2,k.tar2+.1,t),pop(k.tar2,t));}],
[k.pad2,(t,u)=>{cam('throne',[1.1,.5,.38],[1.25,.5,.37],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('SENCE KİM?',W/2,200,130,BONE,1);txt('TARİKAT MI?',W/2,1130,150,GOLD,1);txt('PADİŞAH MI?',W/2,1290,140,RED,sm(k.pad2,k.pad2+.1,t),pop(k.pad2,t));}],
[k.yor,(t,u)=>{cam('throne',[1.25,.5,.37],[1.35,.5,.36],u);glow(540,500,600,t,.35,'255,200,90');shade();txt('TARİKAT MI?',W/2,1130,150,GOLD,1);txt('PADİŞAH MI?',W/2,1290,140,RED,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(ÜÇ|PADİŞAHA|SADRAZAMLIK|DİLEKÇEYLE|ÖLDÜRÜLDÜ|SOKULLU|MEHMED|PAŞA|ON|DÖRT|1579|İKİNDİ|DERVİŞ|ARZUHAL|HANÇERİ|KALBİNE|TIMARI|BOŞNAKTI|TARİKATIN|İNTİKAMI|PADİŞAHI)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.dil,k.y79,k.han,k.tar];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
