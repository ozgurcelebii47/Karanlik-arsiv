const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();const DUR=+(TL.dur+.12).toFixed(2);window.DUR=DUR;
const GOLD='#e9bd62',RED='#ff4b35',BONE='#fff6e6';
const ws=TL.words,T=(w,k=0)=>ws.filter(o=>o.w.startsWith(w))[k].s;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);},out=(a,b,t)=>1-Math.pow(1-cl((t-a)/(b-a)),3),lerp=(a,b,u)=>a+(b-a)*u;
const back=(a,b,t)=>{const u=cl((t-a)/(b-a))-1;return 1+2.2*u*u*u+1.2*u*u;};
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
const IM={};await Promise.all('pasa siege hussar belgrad ferman skull mutes fallen army throne camp'.split(' ').map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r();};i.src=`tex/${n}.png`;})));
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
const k={kaf:T('kafatası')-.08,yuz:T('yüzyıllarca')-.08,adi:T('Adı')-.08,kara:T('Kara'),y83:T('1683')-.08,iki:T('İki')-.08,e12:T('12')-.08,osm:T('Osmanlı')-.08,dag:T('dağıldı'),pas:T('Paşa',1)-.08,a25:T('25')-.08,pad:T('padişahın')-.08,fer:T('fermanı'),pas3:T('Paşa',2)-.08,bog:T('boğuldu')-.05,bas:T('Başı')-.08,pad2:T('padişaha')-.08,ama:T('Ama')-.08,mez:T('mezarı')-.08,bir:T('bir',1)-.08,via:T('Viyana',2),sen:T('Sence')-.1,yor:T('Yorumlara')-.08};
const S=[
[0,(t,u)=>{cam('pasa',[1.15,.45,.22],[1.32,.45,.22],u,{sh:6,t});glow(130,560,600,t,.35);embers(t,30);shade();
  txt('KAFATASI',W/2,1130,170,GOLD,1,{s:lerp(1.3,1,out(0,.35,t))});txt('GERÇEKTEN ONUN MU?',W/2,1265,70,BONE,1);}],
[k.kaf,(t,u)=>{cam('skull',[1.7,.5,.4],[2.0,.5,.4],u,{sh:4,t});glow(540,700,600,t,.25,'150,180,255');shade();}],
[k.yuz,(t,u)=>{cam('skull',[1.05,.5,.42],[1.25,.5,.42],u);glow(540,700,700,t,.2,'150,180,255');shade();txt('YÜZYILLARCA',W/2,200,110,BONE,sm(k.yuz,k.yuz+.15,t),pop(k.yuz,t));}],
[k.adi,(t,u)=>{cam('pasa',[1.0,.5,.35],[1.12,.47,.3],u);glow(130,560,600,t,.35);embers(t,25);shade();txt('KARA MUSTAFA PAŞA',W/2,1215,120,GOLD,sm(k.kara-.1,k.kara+.05,t),pop(k.kara-.1,t));}],
[k.y83,(t,u)=>{cam('siege',[1.0,.5,.3],[1.2,.55,.2],u);glow(540,900,800,t,.3);embers(t,50);shade();txt('VİYANA · 1683',W/2,200,110,BONE,sm(k.y83,k.y83+.15,t),pop(k.y83,t));}],
[k.iki,(t,u)=>{cam('siege',[1.7,.45,.62],[2.0,.45,.62],u,{sh:12,t});glow(540,1000,700,t,.45);embers(t,80);shade();txt('2 AY KUŞATMA',W/2,200,110,GOLD,sm(k.iki,k.iki+.15,t),pop(k.iki,t));}],
[k.e12,(t,u)=>{cam('hussar',[1.05,.45,.4],[1.3,.4,.42],u,{sh:8,t});glow(800,250,700,t,.35);shade();txt('12 EYLÜL 1683',W/2,200,110,BONE,sm(k.e12,k.e12+.15,t),pop(k.e12,t));}],
[k.osm,(t,u)=>{cam('hussar',[1.6,.5,.7],[1.9,.5,.72],u,{sh:16,t});glow(540,1200,800,t,.3);embers(t,60);shade();txt('ORDU DAĞILDI',W/2,200,120,RED,sm(k.dag-.1,k.dag+.1,t),pop(k.dag-.1,t));}],
[k.pas,(t,u)=>{cam('belgrad',[1.0,.55,.3],[1.2,.6,.3],u);fog(t,1300,.15);shade();txt('BELGRAD',W/2,200,130,GOLD,sm(T('Belgrad')-.08,T('Belgrad')+.1,t),pop(T('Belgrad')-.08,t));}],
[k.a25,(t,u)=>{cam('camp',[1.3,.5,.4],[1.5,.5,.38],u,{f:'brightness(.7) saturate(.7)'});glow(540,700,600,t,.25);shade();txt('25 ARALIK 1683',W/2,200,110,BONE,sm(k.a25,k.a25+.15,t),pop(k.a25,t));}],
[k.pad,(t,u)=>{cam('ferman',[1.15,.45,.55],[1.35,.45,.6],u);glow(300,250,600,t,.4);shade();txt('FERMAN',W/2,200,130,GOLD,sm(k.fer-.1,k.fer+.1,t),pop(k.fer-.1,t));}],
[k.pas3,(t,u)=>{cam('ferman',[2.0,.85,.56],[2.3,.86,.56],u);glow(900,1000,500,t,.3,'255,60,40');shade();txt('İPEK KEMENT',W/2,200,120,RED,sm(T('ipek')-.08,T('ipek')+.1,t),pop(T('ipek')-.08,t));}],
[k.bog,(t,u)=>{cam('mutes',[1.05,.5,.3],[1.25,.5,.3],u,{sh:10,t,f:'saturate(1.2)'});glow(540,500,800,t,.25,'255,60,40');shade();txt('BOĞULDU',W/2,200,140,RED,sm(k.bog,k.bog+.1,t),pop(k.bog,t));}],
[k.bas,(t,u)=>{cam('throne',[1.0,.5,.42],[1.2,.5,.4],u);glow(540,400,800,t,.3);shade();txt('BAŞI EDİRNE’YE',W/2,200,110,GOLD,sm(k.bas,k.bas+.15,t),pop(k.bas,t));}],
[k.pad2,(t,u)=>{cam('throne',[1.7,.5,.3],[1.95,.5,.28],u);glow(540,400,700,t,.3);shade();}],
[k.ama,(t,u)=>{cam('belgrad',[1.5,.6,.3],[1.8,.6,.3],u,{sh:14,t});glow(600,600,800,t,.45);embers(t,90);shade();txt('1688 · BELGRAD DÜŞTÜ',W/2,200,100,RED,sm(T('düşünce')-.1,T('düşünce')+.1,t),pop(T('düşünce')-.1,t));}],
[k.mez,(t,u)=>{cam('fallen',[1.1,.4,.45],[1.35,.4,.45],u,{f:'brightness(.7) saturate(.6)'});glow(620,1050,500,t,.18,'150,180,255');shade();txt('MEZAR AÇILDI',W/2,200,120,BONE,sm(k.mez,k.mez+.15,t),pop(k.mez,t));}],
[k.bir,(t,u)=>{cam('skull',[1.25,.5,.4],[1.6,.5,.4],u);glow(540,700,600,t,.3,'150,180,255');shade();txt('VİYANA',W/2,1180,160,GOLD,sm(k.via-.08,k.via+.1,t),pop(k.via-.08,t));}],
[k.sen,(t,u)=>{cam('pasa',[1.3,.45,.22],[1.45,.45,.22],u);glow(130,560,600,t,.35);embers(t,30);shade();txt('GERÇEKTEN',W/2,1130,140,GOLD,sm(T('gerçekten')-.08,T('gerçekten')+.1,t),pop(T('gerçekten')-.08,t));txt('ONUN MUYDU?',W/2,1270,110,BONE,sm(T('onun')-.08,T('onun')+.1,t));}],
[k.yor,(t,u)=>{cam('skull',[1.6,.5,.4],[1.75,.5,.4],u);glow(540,700,600,t,.3,'150,180,255');shade();txt('GERÇEKTEN',W/2,1130,140,GOLD,1);txt('ONUN MUYDU?',W/2,1270,110,BONE,1);txt('YORUMLARA YAZ 👇',W/2,200,90,BONE,sm(k.yor,k.yor+.15,t),pop(k.yor,t));}],
];
const HL=/^(KAFATASI|KARA|MUSTAFA|PAŞA|VİYANA|BELGRAD|1683|12|25|DAĞILDI|FERMANI|BOĞULDU|EDİRNE|KEMENTLE)/;
const ch=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);if(/[,?:.]$/.test(o.w)||cur.length>=3||i==ws.length-1){ch.push(cur);cur=[];}});}
function caps(t){if(t<1.5||t>=k.sen-.05)return;let i=-1;ch.forEach((q,j)=>{if(t>=q[0].s-.05)i=j;});if(i<0)return;const q=ch[i],n=ch[i+1];if(t>q[q.length-1].e+.7&&(!n||t<n[0].s))return;
 const tk=q.map(o=>up(o.w.replace(/[,.:]+$/,'')));x.save();x.font='600 86px PS';const sp=24,wd=tk.map(s=>x.measureText(s).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(tk.length-1),f=Math.min(1,900/tot)*lerp(.85,1,back(q[0].s-.05,q[0].s+.12,t));x.translate(W/2,1430);x.scale(f,f);let X=-tot/2;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';
 tk.forEach((s,j)=>{const on=t>=q[j].s-.03;x.lineWidth=20;x.strokeStyle='rgba(8,4,3,.95)';x.strokeText(s,X,0);x.fillStyle=HL.test(s)&&on?GOLD:on?'#fff':'rgba(255,255,255,.6)';x.fillText(s,X,0);X+=wd[j]+sp;});x.restore();}
const cuts=[k.kaf,k.dag,k.bog,k.ama,k.bir];
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);let i=0;S.forEach((s,j)=>{if(t>=s[0])i=j;});const e=i<S.length-1?S[i+1][0]:DUR;S[i][1](t,cl((t-S[i][0])/(e-S[i][0])));
 cuts.forEach(q=>flash(q,t));caps(t);
 x.save();x.globalAlpha=.75;x.font='500 26px PM';x.textAlign='center';x.fillStyle='#e9bd62';x.letterSpacing='7px';x.shadowColor='#000';x.shadowBlur=12;x.fillText('KARANLIK ARŞİV',W/2,1545);x.restore();};
window.render(0);window.READY=true;
