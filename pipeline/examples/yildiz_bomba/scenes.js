// TIMES
const tBur=T('Burası'),tYil=ws.filter(o=>o.w==='Yıl')[0].s,tCam=T('Camii'),t05=T('1905'),tDis=T('Dışarıdaki'),t80=T('80'),tSul=T('Sultan'),tAyn=T('aynı'),t1=T('dakika')-.28,tBom=T('Bomba'),tKur=T('kuruldu'),tAma=T('Ama'),tDur=T('durdu'),tCem=T('Cemaleddin'),tKon=T('konuştu'),tVe=T('Ve'),tPat=T('patladı'),t26=T('26'),tPad=T('Padişah'),tYar=T('yara'),tPeki=T('Peki'),tNas=T('nasıl'),tCun=T('Çünkü');
// PLATE: W*1.9
// HL: SOHBET|KURTARDI|YILDIZ|HAMİDİYE|1905|80|PATLAYICI|ABDÜLHAMİD|42|DURDU|CEMALEDDİN|PATLADI|26|KURTULDU
// IMGS: [['ya','tex/ya.jpg'],['yb','tex/yb.jpg']]
// BODY
const COL='sepia(.5) brightness(.8) contrast(1.18)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text('BİR SOHBET',W/2,290,140,GOLD,'PS',600,'center',a,6);text('PADİŞAHI NASIL KURTARDI?',W/2,420,60,'#f3ece0','PS',600,'center',a,2);}
function shade(k=.75){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function sub(s,a,ls=4,Y=290,sz=66){text(s,W/2,Y,sz,'#f3ece0','PS',600,'center',a,ls);}
function sA(t){bg('ya');plate('ya',1+.1*sm(0,tBur,t),600,357,1000,COL);vignette();hook(1-sm(2.9,3.4,t));}
function sB(t){bg('yb');const u=clamp((t-tBur)/(tYil-tBur));plate('yb',.82+.1*u,340,440,1000,'sepia(.4) brightness(.72) contrast(1.15)');vignette();shade(.85);sub('YILDIZ',sm(tBur-.1,tBur+.3,t),14);glowWord('HAMİDİYE CAMİİ',W/2,420,106,GOLD,sm(tBur+.35,tBur+.75,t));}
function sC(t){bg('ya');const u=clamp((t-tYil)/(tDis-tYil));plate('ya',1.5+.15*u,380+80*u,480,1000,'sepia(.6) brightness(.6) contrast(1.2)');vignette();shade(.85);glowWord('1905',W/2,320,210,GOLD,sm(t05-.1,t05+.3,t));sub('21 TEMMUZ · CUMA',sm(t05+.35,t05+.75,t),4,480,62);}
// fayton
function coach(X,Y,k,glow,t){x.save();x.translate(X,Y);x.scale(k,k);
 if(glow>0){const g=x.createRadialGradient(0,-60,10,0,-60,430);g.addColorStop(0,`rgba(224,83,61,${glow*(.5+.14*Math.sin(t*9))})`);g.addColorStop(1,'rgba(224,83,61,0)');x.fillStyle=g;x.fillRect(-520,-520,1040,940);}
 x.strokeStyle='#a8946c';x.fillStyle='#17130f';x.lineWidth=7;x.lineJoin='round';
 x.beginPath();x.moveTo(-210,-120);x.lineTo(-190,40);x.quadraticCurveTo(-170,95,-90,95);x.lineTo(95,95);x.quadraticCurveTo(150,95,165,40);x.lineTo(250,40);x.lineTo(262,-50);x.lineTo(120,-50);x.lineTo(105,10);x.lineTo(-60,10);x.lineTo(-80,-120);x.closePath();x.fill();x.stroke();
 x.beginPath();x.moveTo(-215,-120);x.bezierCurveTo(-250,-330,-60,-390,70,-300);x.lineTo(-75,-115);x.closePath();x.fill();x.stroke();
 x.beginPath();x.moveTo(-215,-120);x.quadraticCurveTo(-150,-300,70,-300);x.moveTo(-160,-118);x.quadraticCurveTo(-110,-250,70,-300);x.stroke();
 x.beginPath();x.moveTo(255,60);x.lineTo(470,30);x.stroke();
 [[-140,130,125],[195,155,100]].forEach(([a,b,r])=>{x.lineWidth=12;x.beginPath();x.arc(a,b,r,0,7);x.stroke();x.lineWidth=5;for(let i=0;i<12;i++){x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(i*.5236)*r,b+Math.sin(i*.5236)*r);x.stroke();}x.fillStyle='#a8946c';x.beginPath();x.arc(a,b,17,0,7);x.fill();});
 if(glow>0){x.globalAlpha=glow;x.fillStyle=RED;x.fillRect(-50,-58,140,66);x.fillStyle='#0b0907';x.font='600 34px PS';x.textAlign='center';x.textBaseline='middle';x.fillText('80 KG',20,-24);}
 x.restore();}
function sD(t){darkBg('ya',.5);vignette();sub('FAYTONUN İÇİNDE',sm(tDis-.1,tDis+.3,t));glowWord('80 KİLO PATLAYICI',W/2,420,92,RED,sm(t80-.1,t80+.3,t));coach(W/2-30,1030,1.45,sm(t80-.1,t80+.4,t),t);}
// yol semasi
const DOOR=[230,690],CAR=[800,1240];const pt=k=>{const C=[760,760];return [(1-k)*(1-k)*DOOR[0]+2*k*(1-k)*C[0]+k*k*CAR[0],(1-k)*(1-k)*DOOR[1]+2*k*(1-k)*C[1]+k*k*CAR[1]];};
function walk(t,q,stop){x.save();x.fillStyle='#17130f';x.strokeStyle=GOLD;x.lineWidth=6;x.beginPath();x.moveTo(130,790);x.lineTo(130,660);x.quadraticCurveTo(130,590,200,560);x.quadraticCurveTo(270,590,270,660);x.lineTo(270,790);x.closePath();x.fill();x.stroke();x.restore();text('CAMİ',200,850,50,'#f3ece0','PS',600,'center',1,3);
 for(let i=0;i<15;i++){const k=.09+i*.052,p=pt(k),p2=pt(k+.02),an=Math.atan2(p2[1]-p[1],p2[0]-p[0]),on=k<=q,s=i%2?1:-1;x.save();x.translate(p[0]-Math.sin(an)*s*24,p[1]+Math.cos(an)*s*24);x.rotate(an);x.fillStyle=on?(stop?RED:GOLD):'rgba(216,180,106,.2)';x.beginPath();x.ellipse(6,0,20,10,0,0,7);x.fill();x.beginPath();x.ellipse(-24,0,9,8,0,0,7);x.fill();x.restore();}
 coach(790,1290,.62,.8,t);}
function sE(t){darkBg('ya',.62);vignette();sub('PADİŞAHIN YÜRÜYÜŞÜ',sm(tSul-.1,tSul+.3,t),3);glowWord('HEP AYNI SÜRE',W/2,420,112,GOLD,sm(tAyn-.25,tAyn+.15,t));walk(t,sm(tSul,t1-.1,t),0);}
function dial(t,a,f,col){const X=W/2,Y=980,R=330;x.save();x.globalAlpha=a;x.fillStyle='rgba(10,8,6,.85)';x.beginPath();x.arc(X,Y,R+50,0,7);x.fill();x.strokeStyle='#5c4c2e';x.lineWidth=10;x.stroke();for(let i=0;i<60;i++){const an=i*Math.PI/30;x.strokeStyle=i%5?'#6f5d3a':GOLD;x.lineWidth=i%5?4:9;x.beginPath();x.moveTo(X+Math.cos(an)*(R-(i%5?20:40)),Y+Math.sin(an)*(R-(i%5?20:40)));x.lineTo(X+Math.cos(an)*R,Y+Math.sin(an)*R);x.stroke();}
 x.strokeStyle=col;x.lineWidth=20;x.beginPath();x.arc(X,Y,R+22,-Math.PI/2,-Math.PI/2+Math.PI*2*f);x.stroke();x.restore();
 const left=Math.max(0,Math.round(102*f)),s=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');text(s,X,Y,210,col,'PS',600,'center',a,0);}
function sF(t){darkBg('ya',.6);vignette();const c=sm(tBom-.1,tBom+.25,t);sub('CAMİDEN ARABAYA',sm(t1-.1,t1+.2,t)*(1-c));glowWord('1 DK 42 SN',W/2,420,140,GOLD,sm(t1,t1+.4,t)*(1-c));sub('BOMBA BUNA GÖRE',c);glowWord('KURULDU',W/2,420,150,RED,sm(tKur-.15,tKur+.2,t));dial(t,1,t<tBom?sm(t1,t1+.8,t):1-.12*clamp((t-tBom)/(tAma-tBom)),c>.5?RED:GOLD);}
function stampB(s,Y,a,size){stamp(s,Y,a,size);}
function sG(t){darkBg('ya',.62);vignette();walk(t,.3*sm(tAma,tDur-.1,t)+.0,t>tDur-.05);sub('AMA O GÜN',sm(tAma-.1,tAma+.2,t));glowWord('PADİŞAH DURDU',W/2,420,112,GOLD,sm(tDur-.12,tDur+.2,t));}
function fig(X,Y,k,col){x.save();x.translate(X,Y);x.scale(k,1);x.fillStyle='#100d0a';x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.moveTo(-110,330);x.quadraticCurveTo(-120,40,-45,-10);x.lineTo(45,-10);x.quadraticCurveTo(120,40,110,330);x.closePath();x.fill();x.stroke();x.beginPath();x.arc(0,-70,58,0,7);x.fill();x.stroke();x.restore();}
function bubble(X,Y,a,d,t){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(243,236,224,.94)';x.beginPath();x.roundRect(X-130,Y-65,260,130,50);x.fill();x.beginPath();x.moveTo(X+d*20,Y+55);x.lineTo(X+d*75,Y+115);x.lineTo(X+d*80,Y+45);x.fill();x.fillStyle='#17130f';for(let i=0;i<3;i++){x.beginPath();x.arc(X-55+i*55,Y-10*Math.max(0,Math.sin(t*7-i)),14,0,7);x.fill();}x.restore();}
function sH(t){bg('yb');const u=clamp((t-tCem)/(tVe-tCem));plate('yb',1.5+.1*u,450,600,1000,'sepia(.5) brightness(.42) contrast(1.15) blur(3px)');vignette();shade(.85);sub('ŞEYHÜLİSLAM',sm(tCem-.1,tCem+.2,t),10);glowWord('CEMALEDDİN EFENDİ',W/2,420,90,GOLD,sm(tCem,tCem+.4,t));
 fig(330,1060,1,GOLD);x.save();x.fillStyle='#8f2f22';x.fillRect(290,905,80,52);x.restore();fig(750,1060,1,'#f3ece0');x.save();x.fillStyle='#f3ece0';x.beginPath();x.ellipse(750,945,70,32,0,0,7);x.fill();x.restore();
 const q=(t-tCem)%1.6;bubble(360,760,q<.8?1:.25,-1,t);bubble(720,740,q>=.8?1:.25,1,t);}
function sI(t){const k=sm(tPat-.05,tPat+.08,t),d=Math.max(0,t-tPat),sh=k*Math.exp(-d*4)*26;x.fillStyle='#0b0907';x.fillRect(0,0,W,H);x.save();x.translate(Math.sin(t*71)*sh,Math.cos(t*83)*sh);bg('ya');plate('ya',1.15,600,357,1000,'sepia(.6) brightness(.45) contrast(1.25)');x.restore();vignette();
 if(k<1)dialSmall(t,1-k);
 if(k>0){const R=300+900*(1-Math.exp(-d*3)),al=Math.exp(-d*1.1);const g=x.createRadialGradient(W/2,1080,10,W/2,1080,R);g.addColorStop(0,`rgba(255,236,190,${al})`);g.addColorStop(.35,`rgba(255,150,60,${.75*al})`);g.addColorStop(1,'rgba(160,40,20,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){const an=i*2.399,v=260+((i*97)%400),X=W/2+Math.cos(an)*v*d*1.5,Y=1080+Math.sin(an)*v*d*1.3+260*d*d;x.fillStyle=`rgba(255,${150+i%3*30},80,${Math.max(0,1-d*.75)})`;x.beginPath();x.arc(X,Y,5+i%4*2,0,7);x.fill();}}
 shade(.8);sub('O GELMEDEN',sm(tVe+.5,tVe+.9,t),6);glowWord('BOMBA PATLADI',W/2,420,112,RED,k);}
function dialSmall(t,a){const f=clamp((tPat-t)/6,0,.12);dial(t,a,f,RED);}
function sJ(t){darkBg('ya',.82);vignette();glowWord('26',W/2,340,240,'#f3ece0',sm(t26-.1,t26+.3,t));sub('İNSAN ÖLDÜ',sm(t26+.35,t26+.75,t),8,530,70);
 for(let i=0;i<26;i++){const r=i<21?Math.floor(i/7):3,c=i<21?i%7:i-21,n=i<21?7:5,X=W/2+(c-(n-1)/2)*125,Y=720+r*180,a=sm(t26+i*.035,t26+i*.035+.3,t),f=1+.1*Math.sin(t*8+i*1.7);x.save();x.globalAlpha=a;const g=x.createRadialGradient(X,Y,2,X,Y,72);g.addColorStop(0,'rgba(255,190,90,.5)');g.addColorStop(1,'rgba(255,170,70,0)');x.fillStyle=g;x.fillRect(X-72,Y-72,144,144);x.fillStyle='#ffd58a';x.beginPath();x.moveTo(X,Y-32*f);x.quadraticCurveTo(X+16,Y,X,Y+12);x.quadraticCurveTo(X-16,Y,X,Y-32*f);x.fill();x.fillStyle='#cdbf9f';x.fillRect(X-10,Y+14,20,58);x.restore();}}
function sK(t){bg('yb');const u=clamp((t-tPad)/(tPeki-tPad));plate('yb',.95+.1*u,330,470,1000,'sepia(.4) brightness(.6) contrast(1.15)');vignette();shade(.85);sub('PADİŞAH',sm(tPad-.1,tPad+.25,t),10);glowWord('YARA ALMADI',W/2,420,126,GOLD,sm(tYar-.1,tYar+.25,t));}
function sP(t){bg('ya');const u=clamp((t-tPeki)/(tCun-tPeki));plate('ya',1.7-.2*u,540,400,1000,'sepia(.6) brightness(.55) contrast(1.2)');vignette();shade(.85);sub('PEKİ',sm(tPeki-.1,tPeki+.2,t),12);glowWord('NASIL KURTULDU?',W/2,420,100,GOLD,sm(tNas-.1,tNas+.25,t));}
function sZ(t){bg('ya');const u=sm(tCun-.1,DUR-.1,t);plate('ya',1.25-.25*u,600,357,1000,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t));}
const SC=[[0,sA],[tBur-.12,sB],[tYil-.12,sC],[tDis-.12,sD],[tSul-.12,sE],[t1-.12,sF],[tAma-.12,sG],[tCem-.12,sH],[tVe-.12,sI],[t26-.12,sJ],[tPad-.12,sK],[tPeki-.12,sP],[tCun-.12,sZ]];
