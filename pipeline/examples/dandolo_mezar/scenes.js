// TIMES
const tMez=T('mezarı'),tYil=T('1204'),tUc=T('üç'),tBas=T('Başlarında'),tKor=T('kör'),tVen=T('Venedik'),tEnr=T('Enrico'),tBir=T('Bir'),tOld=T('öldü'),tAya=T("Ayasofya'ya"),tRiv=T('Rivayete'),tMez2=T('mezarı',1),tKem=T('kemikleri'),tPeki=T('Peki'),tYat=T('yatıyor'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: AYASOFYA'DA|İSTANBUL'U|YAĞMALAYAN|MEZARI|1204|HAÇLILAR|YAĞMALADI|DOKSAN|KÖR|VENEDİK|ENRICO|DANDOLO|ÖLDÜ|AYASOFYA'YA|GÖMÜLDÜ|KEMİKLERİ|KAYBOLDU|YATIYOR
// IMGS: [['aya','tex/aya.jpg'],['doge','tex/doge.jpg'],['ic','tex/ic.jpg'],['pc','tex/pc.jpg']]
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
function sA(t){bg('aya');plate('aya',1.3+.3*sm(0,2.4,t),490,230,830,COL);vignette();hook(1,'YAĞMACI',"AYASOFYA'DA MI YATIYOR?",t);}
function sB(t){bg('ic');plate('ic',1.15+.2*U(tMez,tYil,t),460,300,830,'grayscale(.3) sepia(.5) brightness(.7) contrast(1.2)');vignette();shade(.85);sub("İSTANBUL'U YAĞMALAYAN",sm(tMez-.3,tMez,t),290,64);stamp('BİR MEZAR',1080,sm(tMez-.05,tMez+.25,t),120);}
function sC(t){bg('aya');plate('aya',1.6+.3*U(tYil,tBas,t),460,260,830,'grayscale(.5) sepia(.6) brightness(.6) contrast(1.25) hue-rotate(-15deg)');vignette();shade(.85);gw('1204',330,190,sm(tYil-.1,tYil+.2,t));sub('HAÇLILAR İSTANBUL’DA',sm(tYil+.3,tYil+.6,t),470,60);stamp('3 GÜN YAĞMA',1080,sm(tUc-.1,tUc+.2,t),115);}
function sD(t){bg('doge');plate('doge',1.25+.2*U(tBas,tVen,t),700,250,830,COL);vignette();shade(.85);sub('BAŞLARINDA',sm(tBas-.1,tBas+.2,t),290,64);gw('90+ YAŞINDA',440,130,sm(tBas+.5,tBas+.8,t));stamp('NEREDEYSE KÖR',1090,sm(tKor-.1,tKor+.2,t),105);}
function sE(t){bg('doge');plate('doge',1.7+.25*U(tVen,tBir,t),660,240,830,COL);vignette();shade(.85);gw('VENEDİK DÜKÜ',330,120,sm(tVen-.1,tVen+.2,t));gw('ENRICO DANDOLO',480,110,sm(tEnr-.1,tEnr+.2,t),RED);small('Dördüncü Haçlı Seferi’nin önderlerinden',sm(tEnr+.3,tEnr+.6,t),1300,36);}
function sF(t){bg('ic');plate('ic',1.4+.25*U(tBir,tAya,t),300,330,830,'grayscale(.4) sepia(.5) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('BİR YIL SONRA · 1205',sm(tBir-.1,tBir+.2,t),290,64);stamp('ÖLDÜ',1080,sm(tOld-.1,tOld+.2,t),130);}
function sG(t){bg('pc');plate('pc',1.3+.25*U(tAya,tRiv,t),760,330,830,COL);vignette();shade(.85);gw("AYASOFYA'YA",330,130,sm(tAya-.1,tAya+.2,t));gw('GÖMÜLDÜ',480,130,sm(tAya+.5,tAya+.8,t),RED);small('Mezarı üst galeride sanılıyor',sm(tAya+.7,tAya+1,t),1300,36);}
function sH(t){bg('ic');plate('ic',1.8+.3*U(tRiv,tPeki,t),160,330,830,'grayscale(.85) brightness(.5) contrast(1.3)');vignette();shade(.88);sub('RİVAYETE GÖRE',sm(tRiv-.1,tRiv+.2,t),290,64);gw('MEZAR AÇILDI',450,120,sm(tMez2-.1,tMez2+.2,t));stamp('KEMİKLER KAYIP',1080,sm(tKem-.1,tKem+.2,t),105);}
function sP(t){bg('pc');plate('pc',1.5+.15*U(tPeki,tCun,t),500,300,830,'grayscale(.85) brightness(.42) contrast(1.2)');vignette();shade(.85);gw('BUGÜN ORADA',330,120,sm(tPeki-.1,tPeki+.2,t));gw('NE YATIYOR?',490,140,sm(tYat-.3,tYat,t),RED);}
function sZ(t){bg('aya');const u=sm(tCun-.1,DUR-.1,t);plate('aya',1.6-.3*u,490,230,830,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'YAĞMACI',"AYASOFYA'DA MI YATIYOR?",1);}
const SC=[[0,sA],[tMez-.12,sB],[tYil-.12,sC],[tBas-.12,sD],[tVen-.12,sE],[tBir-.12,sF],[tAya-.12,sG],[tRiv-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
