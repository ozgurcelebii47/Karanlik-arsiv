// TIMES
const tGiz=T('gizlendi.'),tAdi=T('Adı'),tIki=T('İkinci'),tYil=T('1839'),tAgi=T('ağır'),tHav=T('Hava'),tCam=T('Çamlıca'),tDor=T('Dört'),tNiz=T('Nizip'),t28=T('28'),tOld=T('öldü,'),tAma=T('ama'),t30=T('30'),tSak=T('saklandı'),tPeki=T('Peki'),tNed=T('neden'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: MAHMUD|1839|ÇAMLICA'YA|NİZİP'TE|YENİLMİŞTİ|HAZİRAN'DA|HAZİRAN'A|ÖLDÜ|SAKLANDI|GİZLENDİ|28|30|NEDEN|İKİ
// IMGS: [['tur','tex/tur.jpg'],['ic','tex/ic.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS,t=0){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 const k=1.25-.25*sm(0,.35,t);x.save();x.translate(W/2,290);x.scale(k,k);text(big,0,0,fitSize(big,190,700),GOLD,'PS',600,'center',a,4);x.restore();text(smallS,W/2,440,fitSize(smallS,62),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)',DARK='grayscale(.5) sepia(.5) brightness(.6) contrast(1.2)';
const U=(a,b,t)=>clamp((t-a)/(b-a));
function sA(t){bg('tur');plate('tur',1.1+.2*sm(0,2.2,t),330,300,880,COL);vignette();hook(1,'2 GÜN','ÖLÜMÜ NEDEN GİZLENDİ?',t);}
function sB(t){bg('ic');plate('ic',1.5+.25*U(tGiz-.3,tAdi,t),260,320,880,DARK);vignette();shade(.85);sub('BİR PADİŞAHIN ÖLÜMÜ',1,290,66);stamp('GİZLENDİ',1180,sm(tGiz-.1,tGiz+.2,t),130);}
function sC(t){bg('tur');plate('tur',1.6+.3*U(tAdi,tYil,t),300,160,880,COL);vignette();shade(.85);gw('II. MAHMUD',330,170,sm(tIki-.1,tIki+.2,t));small('II. Mahmud Türbesi · Divanyolu, İstanbul',sm(tIki+.4,tIki+.7,t),1330,36);}
function sD(t){bg('ic');plate('ic',1.2+.2*U(tYil,tAgi,t),480,330,880,COL);vignette();shade(.85);gw('1839',330,200,sm(tYil-.1,tYil+.2,t));sub('YAZ',sm(tYil+.3,tYil+.6,t),470,70);}
function sD2(t){bg('ic');plate('ic',1.9+.3*U(tAgi,tHav,t),300,470,880,DARK);vignette();shade(.85);gw('1839',330,200,1);stamp('AĞIR HASTA',1180,sm(tAgi-.1,tAgi+.2,t),115);}
function sE(t){bg('tur');plate('tur',1.7+.3*U(tHav,tDor,t),360,470,880,COL);vignette();shade(.85);sub('HAVA DEĞİŞİMİ İÇİN',sm(tHav-.1,tHav+.2,t),290,66);gw('ÇAMLICA',450,150,sm(tCam-.2,tCam+.1,t));}
function sF(t){bg('ic');plate('ic',1.8+.3*U(tDor,t28,t),170,300,880,DARK);vignette();shade(.85);gw('4 GÜN ÖNCE',330,150,sm(tDor-.1,tDor+.2,t));stamp('NİZİP YENİLGİSİ',1180,sm(tNiz-.1,tNiz+.2,t),100);small('24 Haziran 1839',sm(tNiz+.4,tNiz+.7,t),1330,36);}
function sG(t){bg('tur');plate('tur',1.3+.25*U(t28,tAma,t),420,380,880,'grayscale(.85) brightness(.5) contrast(1.2)');vignette();shade(.85);gw('28 HAZİRAN',330,160,sm(t28-.1,t28+.2,t));stamp('ÖLDÜ',1180,sm(tOld-.1,tOld+.2,t),140);}
function sH(t){bg('ic');plate('ic',1.6+.3*U(tAma,tSak,t),680,320,880,COL);vignette();shade(.85);sub('HABER',sm(tAma,tAma+.3,t),290,70);gw('30 HAZİRAN',450,150,sm(t30-.1,t30+.2,t));}
function sH2(t){bg('ic');plate('ic',2.2+.3*U(tSak,tPeki,t),640,110,880,DARK);vignette();shade(.85);gw('30 HAZİRAN',330,150,1);stamp('SAKLANDI',1180,sm(tSak-.1,tSak+.2,t),130);}
function sP(t){bg('tur');plate('tur',1.4+.15*U(tPeki,tCun,t),330,300,880,'grayscale(.85) brightness(.45) contrast(1.2)');vignette();shade(.85);gw('BU ÖLÜM',330,150,sm(tPeki-.1,tPeki+.2,t));gw('NEDEN GİZLENDİ?',490,110,sm(tNed-.2,tNed+.1,t),RED);}
function sZ(t){bg('tur');const u=sm(tCun-.1,DUR-.1,t);plate('tur',1.35-.25*u,330,300,880,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'2 GÜN','ÖLÜMÜ NEDEN GİZLENDİ?',1);}
const SC=[[0,sA],[tGiz-.3,sB],[tAdi-.12,sC],[tYil-.12,sD],[tAgi-.12,sD2],[tHav-.12,sE],[tDor-.12,sF],[t28-.12,sG],[tAma-.12,sH],[tSak-.12,sH2],[tPeki-.12,sP],[tCun-.12,sZ]];
