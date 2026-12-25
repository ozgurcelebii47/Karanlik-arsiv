// TIMES
const tInd=T('indirildi'),tBog=T('boğuldu'),tAdi=T('Adı'),t8=T('8'),tYen=T('Yeniçeriler'),tBirl=T('birleşti'),tTah=T('tahta'),tAlti=T('altı'),tAnl=T('Anlatılana'),tFet=T('fetva'),tIki=T('İki'),tBiri=T('birini'),tMez=T('Mezarı'),tAya=T('Ayasofya'),tVaf=T('vaftizhanesi'),tPeki=T('Peki'),tDeli=T('deli'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: İBRAHİM|BOĞULDU.|BOĞULDU|1648|YENİÇERİLER|FETVA|ÖLDÜRÜN|AYASOFYA'NIN|DELİ
// IMGS: [['ayasofya_r','tex/ayasofya_r.jpg'],['ayasofya','tex/ayasofya.jpg'],['kapi','tex/kapi.jpg'],['saray','tex/saray.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text(big,W/2,290,fitSize(big,170,900),GOLD,'PS',600,'center',a,4);text(smallS,W/2,430,fitSize(smallS,62),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
const U=(a,b,t)=>clamp((t-a)/(b-a));

const s2=tInd-.35;
function sA(t){bg('ayasofya_r');plate('ayasofya_r',1.0+.14*sm(0,2.2,t),510,230,960,COL);vignette();hook(1,'10 GÜN','SONRA NEDEN BOĞULDU?');}
function sA2(t){bg('kapi');plate('kapi',1.3+.2*U(s2,tAdi,t),505,420,960,'sepia(.5) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('BİR PADİŞAH',sm(s2,s2+.25,t),290,70);stamp('TAHTTAN İNDİ',1000,sm(tInd-.1,tInd+.2,t)*(1-sm(tBog-.3,tBog-.1,t)),100);stamp('BOĞULDU',1000,sm(tBog-.1,tBog+.15,t),140);}
function sB(t){bg('saray');plate('saray',1.0+.12*U(tAdi,t8,t),480,330,960,COL);vignette();shade(.85);sub('ADI',sm(tAdi-.1,tAdi+.2,t),290,60);gw('SULTAN İBRAHİM',430,130,sm(T('Sultan')-.05,T('Sultan')+.25,t));small('Halk arasında “Deli İbrahim” · 1640–1648',sm(T('İbrahim')+.2,T('İbrahim')+.5,t),1420,36);}
function sC(t){bg('ayasofya');plate('ayasofya',1.0+.12*U(t8,tYen,t),590,200,960,COL);vignette();shade(.85);sub('8 AĞUSTOS',sm(t8-.1,t8+.2,t),290,70);gw('1648',440,210,sm(T('Ağustos')-.1,T('Ağustos')+.2,t));}
function sD(t){bg('kapi');plate('kapi',1.05+.15*U(tYen,tTah,t),505,400,960,COL);vignette();shade(.85);sub('YENİÇERİLER + ULEMA',sm(tYen-.1,tYen+.2,t),290,64);stamp('BİRLEŞTİ',1000,sm(tBirl-.15,tBirl+.15,t),130);small('Bâb-ı Hümâyun · Topkapı Sarayı kapısı',sm(tYen+.3,tYen+.6,t),1420,36);}
function sE(t){bg('saray');plate('saray',1.4+.2*U(tTah,tAnl,t),480,300,960,'sepia(.5) brightness(.66) contrast(1.2)');vignette();shade(.85);sub('TAHTA OĞLU ÇIKTI',sm(tTah-.1,tTah+.2,t),290,64);gw('6 YAŞINDA',440,150,sm(tAlti-.1,tAlti+.2,t));small('IV. Mehmed',sm(tAlti+.3,tAlti+.6,t),1420,40);}
function sF(t){bg('kapi');plate('kapi',1.6+.25*U(tAnl,tIki,t),505,440,960,'grayscale(.5) sepia(.4) brightness(.55) contrast(1.22)');vignette();shade(.88);sub('ANLATILANA GÖRE',sm(tAnl-.1,tAnl+.2,t),290,64);gw('TEK CÜMLELİK FETVA',440,110,sm(tFet-.1,tFet+.2,t));}
function sG(t){bg('kapi');plate('kapi',2.1+.3*U(tIki,tMez,t),505,470,960,'grayscale(.9) brightness(.34) contrast(1.3)');vignette();shade(.88);gw('“İKİ HALİFE VARSA”',330,100,sm(tIki-.1,tIki+.2,t));stamp('BİRİNİ ÖLDÜRÜN',1000,sm(tBiri-.1,tBiri+.2,t),100);small('18 Ağustos 1648 · tahttan indirildikten 10 gün sonra',sm(tBiri+.4,tBiri+.7,t),1420,34);}
function sH(t){bg('ayasofya');plate('ayasofya',1.15+.25*U(tMez,tPeki,t),590,220,960,COL);vignette();shade(.85);sub('MEZARI',sm(tMez-.1,tMez+.2,t),290,64);gw('AYASOFYA',430,150,sm(tAya-.1,tAya+.2,t));small('Eski vaftizhane · I. Mustafa da burada yatıyor',sm(tVaf-.1,tVaf+.2,t),1420,36);}
function sP(t){bg('ayasofya_r');plate('ayasofya_r',1.25+.15*U(tPeki,tCun,t),510,230,960,'grayscale(.85) brightness(.42) contrast(1.2)');vignette();shade(.85);gw('GERÇEKTEN',330,120,sm(tPeki-.1,tPeki+.2,t));gw('DELİ Mİ?',500,160,sm(tDeli-.1,tDeli+.15,t),RED);text('?',W/2,1080,420,RED,'PS',600,'center',.75*sm(tDeli,tDeli+.4,t));}
function sZ(t){bg('ayasofya_r');const u=sm(tCun-.1,DUR-.1,t);plate('ayasofya_r',1.14-.14*u,510,230,960,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'10 GÜN','SONRA NEDEN BOĞULDU?');}
const SC=[[0,sA],[s2,sA2],[tAdi-.12,sB],[t8-.12,sC],[tYen-.12,sD],[tTah-.12,sE],[tAnl-.12,sF],[tIki-.12,sG],[tMez-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
