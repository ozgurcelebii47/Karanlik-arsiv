const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('sehzade shah jewels gold suleyman fallen camp army cell ferman'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={dus:T('düşmanın')-.08,adi:T('Adı')-.08,bay:T('Bayezid')-.1,y59:T('1559')-.08,sel:T("Selim'e")-.08,yen:T('yenildi'),dor:T('dört')-.08,iran:T("İran"),sah:T('Şah')-.08,bas:T('başına')-.08,ama:T('Ama')-.08,zin:T('zindana')-.08,cun:T('Çünkü')-.08,sat:T('satacaktı'),mil:T('MİLYON')-.38,y62:T('1562')-.08,sel2:T("Selim'in")-.08,bog:T('boğuldu')-.08,dor2:T('Dört')-.08,sah2:T('Şah',1)-.08,yar:T('yarısını')-.08,sen:T('Sence')-.1,kan:T('Kanuni',1)-.08,sah3:T('Şah',2)-.08,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('sehzade',[1.15,.45,.2],[1.32,.45,.19],u,{sh:4,t});glow(80,400,500,t,.35);embers(t,26);shade();
  txt('KAÇTI',W/2,1130,200,GOLD,1,{s:lerp(1.35,1,out(0,.35,t))});txt("KANUNİ'NİN OĞLU NEREYE?",W/2,1275,64,BONE,1);}],
[k.dus,(t,u)=>{cam('shah',[1.1,.5,.2],[1.3,.5,.19],u);glow(900,400,600,t,.3);shade();txt('DÜŞMANA SIĞINDI',W/2,200,110,RED,sm(k.dus,k.dus+.15,t),pop(k.dus,t));}],
[k.adi,(t,u)=>{cam('sehzade',[1.0,.5,.3],[1.12,.47,.25],u);glow(900,500,600,t,.3);embers(t,20);shade();txt('ŞEHZADE BAYEZİD',W/2,1180,115,GOLD,sm(k.bay,k.bay+.12,t),pop(k.bay,t));}],
[k.y59,(t,u)=>{cam('army',[1.05,.5,.3],[1.25,.5,.3],u,{sh:6,t});glow(540,300,700,t,.3);embers(t,40);shade();txt('1559 · KONYA',W/2,200,120,BONE,sm(k.y59,k.y59+.15,t),pop(k.y59,t));}],
[k.sel,(t,u)=>{cam('army',[1.6,.45,.4],[1.9,.45,.4],u,{sh:12,t});glow(540,900,800,t,.35);embers(t,60);shade();txt("AĞABEYİ SELİM'E",W/2,200,110,GOLD,sm(k.sel,k.sel+.15,t),pop(k.sel,t));txt('YENİLDİ',W/2,1180,170,RED,sm(k.yen-.08,k.yen+.08,t),pop(k.yen-.08,t));}],
[k.dor,(t,u)=>{cam('camp',[1.05,.5,.4],[1.22,.5,.42],u);glow(540,600,600,t,.3);fog(t,1400,.12);shade();txt('4 OĞLUYLA',W/2,200,120,BONE,sm(k.dor,k.dor+.15,t),pop(k.dor,t));txt("İRAN'A",W/2,1180,160,GOLD,sm(k.iran-.08,k.iran+.08,t),pop(k.iran-.08,t));}],
[k.sah,(t,u)=>{cam('shah',[1.0,.5,.3],[1.12,.5,.27],u);glow(150,500,600,t,.35);shade();txt('ŞAH TAHMASB',W/2,1180,130,GOLD,sm(k.sah,k.sah+.15,t),pop(k.sah,t));}],
[k.bas,(t,u)=>{cam('jewels',[1.0,.5,.4],[1.2,.5,.45],u);glow(540,400,700,t,.35,'255,200,90');embers(t,40);shade();txt('MÜCEVHER YAĞMURU',W/2,200,105,GOLD,sm(k.bas,k.bas+.15,t),pop(k.bas,t));}],
[k.ama,(t,u)=>{cam('jewels',[1.7,.5,.5],[1.95,.5,.55],u,{f:'saturate(.5) brightness(.75)'});glow(540,800,600,t,.2,'150,180,255');shade();txt('AMA...',W/2,200,130,BONE,sm(k.ama,k.ama+.12,t),pop(k.ama,t));}],
[k.zin,(t,u)=>{cam('cell',[1.05,.5,.4],[1.2,.5,.4],u);glow(800,400,500,t,.25,'150,180,255');fog(t,1400,.1);shade();txt('ZİNDAN',W/2,1180,170,RED,sm(k.zin,k.zin+.12,t),pop(k.zin,t));}],
[k.cun,(t,u)=>{cam('shah',[1.6,.5,.2],[1.85,.5,.19],u,{sh:3,t});glow(540,400,600,t,.3,'255,60,40');shade();txt('ŞAH ONU',W/2,200,120,BONE,sm(k.cun,k.cun+.15,t),pop(k.cun,t));txt('SATACAKTI',W/2,1180,160,RED,sm(k.sat-.08,k.sat+.08,t),pop(k.sat-.08,t));}],
[k.mil,(t,u)=>{cam('gold',[1.1,.45,.5],[1.3,.45,.5],u);glow(540,800,700,t,.4,'255,200,90');embers(t,30);shade();txt('1.200.000',W/2,200,150,GOLD,sm(k.mil,k.mil+.15,t),pop(k.mil,t));txt('ALTIN',W/2,340,110,BONE,sm(k.mil+.4,k.mil+.6,t));}],
[k.y62,(t,u)=>{cam('sehzade',[1.5,.45,.2],[1.75,.45,.2],u,{f:'saturate(.45) brightness(.75)'});glow(540,400,600,t,.2,'150,180,255');shade();txt('1562',W/2,200,150,BONE,sm(k.y62,k.y62+.15,t),pop(k.y62,t));}],
[k.sel2,(t,u)=>{cam('ferman',[1.05,.4,.45],[1.2,.4,.45],u);glow(300,600,600,t,.3);shade();txt('TESLİM EDİLDİ',W/2,200,120,GOLD,sm(k.sel2,k.sel2+.15,t),pop(k.sel2,t));}],
[k.bog,(t,u)=>{cam('ferman',[1.8,.78,.5],[2.1,.8,.5],u,{sh:3,t});glow(900,700,600,t,.3,'255,60,40');shade();txt('BOĞULDU',W/2,1180,170,RED,sm(k.bog,k.bog+.12,t),pop(k.bog,t));}],
[k.dor2,(t,u)=>{cam('fallen',[1.05,.4,.4],[1.2,.4,.42],u,{f:'saturate(.6) brightness(.8)'});glow(200,500,500,t,.3);shade();txt('4 OĞLU DA',W/2,200,130,RED,sm(k.dor2,k.dor2+.12,t),pop(k.dor2,t));}],
[k.sah2,(t,u)=>{cam('gold',[1.6,.3,.5],[1.85,.3,.5],u);glow(300,800,600,t,.35,'255,200,90');shade();txt('ŞAH İSE...',W/2,200,120,BONE,sm(k.sah2,k.sah2+.15,t),pop(k.sah2,t));}],
[k.yar,(t,u)=>{cam('gold',[1.9,.75,.52],[2.15,.75,.52],u,{f:'saturate(.7) brightness(.85)'});glow(800,800,600,t,.3,'255,200,90');shade();txt('ŞAH İSE...',W/2,200,120,BONE,1);txt('YARISINI BİLE',W/2,1130,120,GOLD,sm(k.yar,k.yar+.12,t),pop(k.yar,t));txt('ALAMADI',W/2,1270,130,RED,sm(T('alamadı')-.08,T('alamadı')+.1,t),pop(T('alamadı')-.08,t));}],
[k.sen,(t,u)=>{cam('suleyman',[1.05,.45,.25],[1.2,.45,.23],u);glow(900,500,600,t,.3);embers(t,24);shade();txt('SUÇLU KİM?',W/2,200,130,BONE,sm(k.sen,k.sen+.15,t),pop(k.sen,t));txt('KANUNİ Mİ?',W/2,1130,150,GOLD,sm(k.kan,k.kan+.1,t),pop(k.kan,t));}],
[k.sah3,(t,u)=>{cam('shah',[1.15,.5,.25],[1.3,.5,.23],u);glow(150,500,600,t,.3);shade();txt('SUÇLU KİM?',W/2,200,130,BONE,1);txt('KANUNİ Mİ?',W/2,1130,150,GOLD,1);txt('ŞAH MI?',W/2,1290,140,RED,sm(k.sah3,k.sah3+.1,t),pop(k.sah3,t));}],
[k.yor,(t,u)=>{cam('shah',[1.3,.5,.23],[1.4,.5,.22],u);glow(150,500,600,t,.3);shade();txt('KANUNİ Mİ?',W/2,1130,150,GOLD,1);txt('ŞAH MI?',W/2,1290,140,RED,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(KANUNİ|BAYEZİD|ŞEHZADE|SELİM|1559|1562|KONYA|İRAN|ŞAH|TAHMASB|MÜCEVHERLER|ZİNDANA|SATACAKTI|MİLYON|ALTINA|BOĞULDU|DÖRT|YARISINI)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.y59,k.zin,k.bog,k.mil];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
