// TIMES
const tBu=T('camiyi')-.25,tSin=T('Sinan,'),tKan=T('Kanuni'),tMih=T('Mihrimah'),t1547=T('1547'),tMih2=T('Mihrimah,'),tGun=T('güneş'),tAy=T('ay'),tRiv=T('Rivayete'),tAsk=T('âşıktı'),t21=T('21'),tEdk=T('Edirnekapı'),tBat=T('batarken'),tBur=T('buradaki'),tDog=T('doğarmış'),tAma=T('Ama'),tBel=T('belge'),tPeki=T('Peki'),tEfs=T('efsane'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 1547|MİHRİMAH|SİNAN|GÜNEŞ|AY|21|EDİRNEKAPI'DAKİ|EFSANE|ÂŞIKTI
// IMGS: [['usk','tex/usk.jpg'],['edk','tex/edk.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text(big,W/2,290,fitSize(big,140),GOLD,'PS',600,'center',a,4);text(smallS,W/2,420,fitSize(smallS,60),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
const P=(p,px,py)=>[W/2+(px-p.fx)*p.s,p.cy+(py-p.fy)*p.s];
function sun(X,Y,r,a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createRadialGradient(X,Y,2,X,Y,r*3);g.addColorStop(0,'rgba(255,150,70,.9)');g.addColorStop(.3,'rgba(240,90,40,.45)');g.addColorStop(1,'rgba(200,40,20,0)');x.fillStyle=g;x.fillRect(X-r*3,Y-r*3,r*6,r*6);x.fillStyle='#ff8a4a';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.restore();}
function moon(X,Y,r,a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createRadialGradient(X,Y,2,X,Y,r*3);g.addColorStop(0,'rgba(240,235,210,.7)');g.addColorStop(1,'rgba(200,200,180,0)');x.fillStyle=g;x.fillRect(X-r*3,Y-r*3,r*6,r*6);x.fillStyle='#f1ead2';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle='rgba(20,16,12,.85)';x.beginPath();x.arc(X+r*.45,Y-r*.2,r*.85,0,7);x.fill();x.restore();}
function sA(t){bg('usk');plate('usk',1+.05*sm(0,tBu,t),470,330,920,COL);vignette();hook(1-sm(3.2,3.7,t),'BİR AŞKIN ŞİFRESİ?','SİNAN MİHRİMAH\'A ÂŞIK MIYDI?');}
function sB(t){bg('usk');const u=clamp((t-tBu)/(tMih2-tBu));plate('usk',1.1+.12*u,450,380,940,COL);vignette();shade(.85);sub('MİMAR SİNAN',sm(tSin-.3,tSin,t));gw('MİHRİMAH SULTAN',430,120,sm(tMih-.1,tMih+.25,t));small('Kanuni Sultan Süleyman\'ın kızı',sm(tKan-.1,tKan+.2,t),560,40);
 stamp('1547',1330,sm(t1547-.1,t1547+.2,t),120);small('Üsküdar Mihrimah Sultan Camii',sm(t1547+.2,t1547+.5,t),1460,36);}
function sC(t){darkBg('usk',.7);vignette();gw('MİHR Ü MÂH',430,150,sm(tMih2-.1,tMih2+.25,t));const a=sm(tGun-.1,tGun+.2,t),b=sm(tAy-.1,tAy+.2,t);
 sun(330,900,95,a);text('GÜNEŞ',330,1120,80,GOLD,'PS',600,'center',a,3);moon(750,900,95,b);text('AY',750,1120,80,'#f3ece0','PS',600,'center',b,3);small('Farsça: güneş ve ay',sm(tAy+.2,tAy+.5,t),1280,40);}
function sD(t){bg('usk');const u=clamp((t-tRiv)/(t21-tRiv));plate('usk',1.35+.1*u,330,250,900,'sepia(.6) brightness(.55) contrast(1.2)');vignette();shade(.85);sub('RİVAYETE GÖRE',sm(tRiv-.1,tRiv+.2,t));gw('SİNAN ONA ÂŞIKTI',430,120,sm(tAsk-.25,tAsk+.1,t),RED);small('anlatılan bir hikâye',sm(tAsk+.2,tAsk+.5,t),560,40);}
function sE(t){bg('edk');const u=clamp((t-t21)/(tBur-t21));const p=plate('edk',.78+.08*u,330,250,1010,'sepia(.5) brightness(.72) contrast(1.15)');
 const [mx,my]=P(p,105,70);const k=sm(tBat-.4,tBur,t);x.save();x.globalCompositeOperation='multiply';x.fillStyle=`rgba(255,140,80,${.35*sm(t21,tBat,t)})`;x.fillRect(0,0,W,H);x.restore();
 sun(mx,my-160+170*k,60,sm(tEdk-.3,tEdk,t));vignette();shade(.85);gw('21 MART',400,150,sm(t21-.1,t21+.25,t));sub('EDİRNEKAPI MİHRİMAH CAMİİ',sm(tEdk-.1,tEdk+.2,t),540,54);small('tek minare · 1566',sm(tEdk+.2,tEdk+.5,t),640,38);}
function sF(t){bg('usk');const u=clamp((t-tBur+.2)/(tAma-tBur));const p=plate('usk',1.0+.06*u,460,300,960,'sepia(.4) brightness(.45) contrast(1.2) hue-rotate(-10deg)');
 x.save();x.fillStyle='rgba(10,20,50,.35)';x.fillRect(0,0,W,H);x.restore();const [ax,ay]=P(p,315,180),[bx,by]=P(p,600,180);const k=sm(tBur-.1,tAma,t);moon((ax+bx)/2,ay+200-260*k,55,sm(tBur-.2,tBur+.2,t));
 vignette();shade(.85);sub('AY İSE',sm(tBur-.25,tBur,t));gw('ÜSKÜDAR\'DA',430,140,sm(tBur,tBur+.3,t));small('iki minarenin arasından doğarmış',sm(tDog-.1,tDog+.2,t),1340,40);}
function sG(t){bg('edk');plate('edk',.9,400,450,1000,'grayscale(1) brightness(.35) contrast(1.2)');vignette();vignette();sub('AMA',sm(tAma-.1,tAma+.2,t));stamp('BELGE YOK',900,sm(tBel-.1,tBel+.2,t),130);small('bu aşka dair tarihî bir kayıt bulunmuyor',sm(tBel+.2,tBel+.5,t),1150,40);}
function sP(t){bg('usk');plate('usk',1.5,450,250,950,'grayscale(1) brightness(.35) contrast(1.2)');vignette();sub('PEKİ, BU BİR',sm(tPeki-.1,tPeki+.2,t));gw('EFSANE Mİ?',450,150,sm(tEfs-.1,tEfs+.2,t),RED);text('?',W/2,1050,520,RED,'PS',600,'center',.85*sm(tEfs,tEfs+.4,t));}
function sZ(t){bg('usk');const u=sm(tCun-.1,DUR-.1,t);plate('usk',1.05-.05*u,470,330,920,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'BİR AŞKIN ŞİFRESİ?','SİNAN MİHRİMAH\'A ÂŞIK MIYDI?');}
const SC=[[0,sA],[tBu-.12,sB],[tMih2-.12,sC],[tRiv-.12,sD],[t21-.12,sE],[tBur-.3,sF],[tAma-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
