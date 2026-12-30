// TIMES
const tBuz=T('buzlukta'),tYil=T('1574'),tSel=T('Selim'),tHam=T('hamamda'),tKay=T('kayıp'),tAg=T('Ağır'),tOld=T('öldü'),tOg=T('Oğlu'),tFir=T('fırtınada'),tOl=T('Ölüm'),tIl=T('ilan'),tPeki=T('Peki'),tGiz=T('gizlendi'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: PADİŞAHIN|CESEDİ|ON|İKİ|BUZLUKTA|SAKLANDI|1574|SELİM|HAMAMDA|KAYIP|DÜŞTÜ|HUMMAYA|ÖLDÜ|MURAD|FIRTINADA|İLAN|GİZLENDİ
// IMGS: [['tur','tex/tur.jpg'],['aya','tex/aya.jpg'],['kapi','tex/kapi.jpg'],['saray','tex/saray.jpg']]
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
const COL='sepia(.45) brightness(.78) contrast(1.15)';
const U=(a,b,t)=>clamp((t-a)/(b-a));
function sA(t){bg('tur');plate('tur',1.15+.2*sm(0,2.4,t),760,700,860,COL);vignette();hook(1,'12 GÜN','BUZLUKTA MI SAKLANDI?',t);}
function sB(t){bg('kapi');plate('kapi',1.25+.2*U(tBuz,tYil,t),494,420,850,'grayscale(.4) sepia(.55) brightness(.6) contrast(1.2)');vignette();shade(.85);sub('BİR PADİŞAHIN CESEDİ',sm(tBuz-.4,tBuz-.1,t),290,64);stamp('BUZLUKTA',1080,sm(tBuz-.05,tBuz+.25,t),125);}
function sC(t){bg('saray');plate('saray',1.2+.2*U(tYil,tHam,t),480,380,850,COL);vignette();shade(.85);gw('1574',330,190,sm(tYil-.1,tYil+.2,t));gw('II. SELİM',480,120,sm(tSel-.15,tSel+.15,t),RED);small('Sarı Selim · Kanuni’nin oğlu',sm(tSel+.3,tSel+.6,t),1300,36);}
function sD(t){bg('kapi');plate('kapi',1.7+.3*U(tHam,tAg,t),494,470,850,'grayscale(.5) sepia(.6) brightness(.58) contrast(1.25)');vignette();shade(.85);sub('YENİ YAPTIRDIĞI HAMAMDA',sm(tHam-.4,tHam,t),290,62);stamp('KAYIP DÜŞTÜ',1080,sm(tKay-.1,tKay+.2,t),115);}
function sE(t){bg('tur');plate('tur',1.5+.25*U(tAg,tOg,t),700,560,860,'grayscale(.6) sepia(.5) brightness(.6) contrast(1.2)');vignette();shade(.85);gw('AĞIR HUMMA',330,140,sm(tAg-.1,tAg+.2,t));stamp('ÖLDÜ',1080,sm(tOld-.1,tOld+.2,t),130);}
function sF(t){bg('saray');plate('saray',1.5+.3*U(tOg,tOl,t),560,250,850,'grayscale(.4) sepia(.55) brightness(.62) contrast(1.25) hue-rotate(-10deg)');vignette();shade(.85);sub('OĞLU MURAD',sm(tOg-.1,tOg+.2,t),290,70);gw('FIRTINADA',450,140,sm(tFir-.15,tFir+.15,t),RED);small('Mudanya’dan gemiyle Sarayburnu’na',sm(tFir+.4,tFir+.7,t),1300,36);}
function sG(t){bg('kapi');plate('kapi',1.15+.2*U(tOl,tPeki,t),494,380,850,COL);vignette();shade(.85);sub('ANCAK O GELİNCE',sm(tOl-.1,tOl+.2,t),290,64);stamp('ÖLÜM İLAN EDİLDİ',1080,sm(tIl-.1,tIl+.2,t),95);small('22 Aralık 1574 · III. Murad tahtta',sm(tIl+.5,tIl+.8,t),1300,36);}
function sP(t){bg('aya');plate('aya',1.4+.15*U(tPeki,tCun,t),494,330,850,'grayscale(.85) brightness(.45) contrast(1.2)');vignette();shade(.85);gw('12 GÜN',330,170,sm(tPeki-.1,tPeki+.2,t));gw('NEDEN GİZLENDİ?',490,120,sm(tGiz-.3,tGiz,t),RED);}
function sZ(t){bg('tur');const u=sm(tCun-.1,DUR-.1,t);plate('tur',1.45-.3*u,760,700,860,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'12 GÜN','BUZLUKTA MI SAKLANDI?',1);}
const SC=[[0,sA],[tBuz-.5,sB],[tYil-.12,sC],[tHam-.5,sD],[tAg-.12,sE],[tOg-.12,sF],[tOl-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
