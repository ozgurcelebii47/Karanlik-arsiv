// TIMES
const tMez=T('mezarı'),tBul=T('bulunamadı'),tYil=T('1453'),tKon=T('Konstantinos'),tSur=T('surlarda'),tSon=T('Sonra'),tGor=T('göremedi'),tAya=T('Ayasofya'),tKan=T('kanıtlanamadı'),tRiv=T('Rivayete'),tMer=T('mermere'),tBir=T('bir'),tGeri=T('geri'),tPeki=T('Peki'),tNe=T('ne'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: BİZANS|İMPARATORUNUN|MEZARI|BULUNAMADI|1453|29|MAYIS|KONSTANTİNOS|SURLARDA|GÖREMEDİ|AYASOFYA'DA|KANITLANAMADI|MERMERE|DÖNECEK|İMPARATORA
// IMGS: [['sur','tex/sur.jpg'],['ayasofya','tex/ayasofya.jpg'],['abdullah','tex/abdullah.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS,t=0){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 const k=1.25-.25*sm(0,.35,t);x.save();x.translate(W/2,290);x.scale(k,k);text(big,0,0,fitSize(big,190,900),GOLD,'PS',600,'center',a,4);x.restore();text(smallS,W/2,440,fitSize(smallS,62),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
const U=(a,b,t)=>clamp((t-a)/(b-a));
function sA(t){bg('sur');plate('sur',1.35+.3*sm(0,2.0,t),370,330,830,COL);vignette();hook(1,'1453','İMPARATOR NEREDE?',t);}
function sA2(t){bg('abdullah');plate('abdullah',1.2+.2*U(tMez,tYil,t),510,300,830,'sepia(.5) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('SON BİZANS İMPARATORU',sm(tMez-.1,tMez+.2,t),290,64);stamp('MEZAR YOK',1050,sm(tBul-.1,tBul+.2,t),120);}
function sB(t){bg('sur');plate('sur',1.0+.15*U(tYil,tKon,t),500,350,830,COL);vignette();shade(.85);sub('İSTANBUL DÜŞÜYOR',sm(tYil-.1,tYil+.2,t),290,64);gw('29 MAYIS 1453',440,140,sm(tYil,tYil+.3,t));}
function sC(t){bg('sur');plate('sur',1.6+.25*U(tKon,tSur,t),380,300,830,COL);vignette();shade(.85);gw('XI. KONSTANTİNOS',330,120,sm(tKon-.1,tKon+.2,t));small('Son Bizans imparatoru · tahtta 1449–1453',sm(tKon+.3,tKon+.6,t),1300,36);}
function sD(t){bg('sur');plate('sur',2.0+.3*U(tSur,tSon,t),390,480,830,'sepia(.5) brightness(.66) contrast(1.2)');vignette();shade(.85);sub('SON SAVAŞ',sm(tSur-.1,tSur+.2,t),290,64);stamp('SURLARDA',1000,sm(tSur-.05,tSur+.2,t),120);}
function sE(t){bg('sur');plate('sur',1.3+.2*U(tSon,tAya,t),640,420,830,'grayscale(.8) brightness(.5) contrast(1.25)');vignette();shade(.88);sub('SONRA...',sm(tSon-.1,tSon+.2,t),290,70);gw('İZ YOK',470,170,sm(tGor-.15,tGor+.15,t),RED);}
function sF(t){bg('ayasofya');plate('ayasofya',1.2+.3*U(tAya,tRiv,t),510,300,830,COL);vignette();shade(.85);gw('AYASOFYA?',330,140,sm(tAya-.1,tAya+.2,t));stamp('KANIT YOK',1050,sm(tKan-.1,tKan+.2,t),120);small('Mezarının yeri bugün hâlâ bilinmiyor',sm(tKan+.3,tKan+.6,t),1300,36);}
function sG(t){bg('abdullah');plate('abdullah',1.8+.3*U(tRiv,tBir,t),500,240,830,'grayscale(.7) sepia(.3) brightness(.6) contrast(1.25)');vignette();shade(.88);sub('RİVAYETE GÖRE',sm(tRiv-.1,tRiv+.2,t),290,64);gw('MERMERE DÖNÜŞTÜ',470,120,sm(tMer-.1,tMer+.2,t));small('Rum halk efsanesi: “Mermer İmparator”',sm(tMer+.3,tMer+.6,t),1300,36);}
function sG2(t){bg('sur');plate('sur',1.5+.25*U(tBir,tPeki,t),370,330,830,'grayscale(.6) sepia(.3) brightness(.62) contrast(1.2)');vignette();shade(.88);sub('BİR GÜN',sm(tBir-.1,tBir+.2,t),290,64);stamp('GERİ DÖNECEK',1000,sm(tGeri-.1,tGeri+.2,t),110);}
function sP(t){bg('ayasofya');plate('ayasofya',1.25+.15*U(tPeki,tCun,t),510,330,830,'grayscale(.85) brightness(.42) contrast(1.2)');vignette();shade(.85);gw('GERÇEKTE',330,120,sm(tPeki-.1,tPeki+.2,t));gw('NE OLDU?',490,150,sm(tNe-.1,tNe+.15,t),RED);}
function sZ(t){bg('sur');const u=sm(tCun-.1,DUR-.1,t);plate('sur',1.65-.3*u,370,330,830,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'1453','İMPARATOR NEREDE?',1);}
const SC=[[0,sA],[tMez-.12,sA2],[tYil-.12,sB],[tKon-.12,sC],[tSur-.12,sD],[tSon-.12,sE],[tAya-.12,sF],[tRiv-.12,sG],[tBir-.12,sG2],[tPeki-.12,sP],[tCun-.12,sZ]];
