// TIMES
const Tn=(w,k)=>ws.filter(o=>o.w.startsWith(w))[k].s;const tInd=T('indirdi'),t1730=T('1730'),tYen=T('Yeniçeri'),tBey=T('Beyazıt'),tBas=T('başlattı'),tBir=Tn('Bir',1),tSad=T('sadrazamın'),tCes=T('cesedi'),tKap=T('kapısına'),tUc=T('Üçüncü'),tBir2=T('bıraktı'),tIki=T('İki'),tDav=T('davet'),tDol=T('dolaplarda'),tAdm=T('adamlar'),tOld=T('öldürdü'),tPeki=T('Peki'),tTel=T('tellak'),tGuc=T('güçlendi'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: TELLAĞI|PADİŞAHI|1730|PATRONA|BEYAZIT'TA|SADRAZAMIN|AHMED|ÖLDÜRDÜ.|TELLAK
// IMGS: [['kapi','tex/kapi.jpg'],['cesme','tex/cesme.jpg'],['beyazit','tex/beyazit.jpg']]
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
const s2=tInd-.4;
function sA(t){bg('kapi');plate('kapi',1.0+.12*sm(0,2.4,t),570,450,960,COL);vignette();hook(1,'TELLAK','PADİŞAHI NASIL İNDİRDİ?');}
function sA2(t){bg('kapi');plate('kapi',1.35+.15*U(s2,t1730,t),570,520,960,'sepia(.5) brightness(.62) contrast(1.2)');vignette();shade(.85);stamp('TAHTTAN İNDİRDİ',1000,sm(tInd-.1,tInd+.2,t),100);}
function sB(t){bg('cesme');plate('cesme',1.0+.12*U(t1730,tYen,t),335,250,960,COL);vignette();shade(.85);gw('1730',380,210,sm(t1730-.12,t1730+.2,t));small('Lâle Devri’nin son yılı · III. Ahmed Çeşmesi',sm(t1730+.2,t1730+.5,t),1420,36);}
function sC(t){bg('beyazit');plate('beyazit',1.0+.1*U(tYen,tBey,t),345,260,960,COL);vignette();shade(.85);sub('YENİÇERİ',sm(tYen-.1,tYen+.2,t));gw('PATRONA HALİL',430,130,sm(T('Patrona')-.05,T('Patrona')+.25,t));small('Arnavut asıllı · seyyar satıcı ve hamam tellağı',sm(T('Halil')+.1,T('Halil')+.4,t),1420,36);}
function sD(t){bg('beyazit');plate('beyazit',1.5+.25*U(tBey,tBir,t),420,300,960,'sepia(.5) brightness(.66) contrast(1.2)');vignette();shade(.85);sub('BEYAZIT · 25 EYLÜL',sm(tBey-.1,tBey+.2,t),290,64);stamp('İSYAN',1000,sm(tBas-.15,tBas+.15,t),140);}
function sE(t){bg('kapi');plate('kapi',1.1+.15*U(tBir,tCes,t),570,450,960,COL);vignette();shade(.85);sub('BİR HAFTA İÇİNDE',sm(tBir-.1,tBir+.2,t));gw('SADRAZAM',440,160,sm(tSad-.1,tSad+.2,t));}
function sF(t){bg('kapi');plate('kapi',1.6+.25*U(tCes,tUc,t),570,560,960,'grayscale(.5) sepia(.4) brightness(.55) contrast(1.22)');vignette();shade(.88);stamp('CESEDİ KAPIDA',1000,sm(tKap-.1,tKap+.2,t),100);small('Nevşehirli İbrahim Paşa · Bâb-ı Hümâyun, 1 Ekim gecesi',sm(tCes,tCes+.3,t),1420,36);}
function sG(t){bg('cesme');plate('cesme',1.45+.2*U(tUc,tIki,t),335,230,960,'sepia(.5) brightness(.66) contrast(1.2)');vignette();shade(.85);gw('III. AHMED',400,150,sm(tUc-.1,tUc+.2,t));stamp('TAHTI BIRAKTI',1000,sm(tBir2-.1,tBir2+.2,t),100);}
function sH(t){bg('kapi');plate('kapi',1.25+.2*U(tIki,tDol,t),570,480,960,'grayscale(.7) brightness(.45) contrast(1.25)');vignette();shade(.85);sub('İKİ AY SONRA',sm(tIki-.1,tIki+.2,t),290,70);gw('SARAYA DAVET',440,130,sm(tDav-.1,tDav+.2,t));}
function sI(t){bg('kapi');plate('kapi',2.0+.3*U(tDol,tAdm,t),570,590,960,'grayscale(.9) brightness(.34) contrast(1.3)');vignette();stamp('PUSU',1000,sm(tDol-.05,tDol+.25,t),150);small('Dolaplara saklanmış 32 silahlı adam · 25 Kasım 1730',sm(tDol+.2,tDol+.5,t),1420,36);}
function sJ(t){bg('kapi');plate('kapi',2.5+.2*U(tAdm,tPeki,t),570,600,960,'grayscale(1) brightness(.28) contrast(1.35)');vignette();stamp('ÖLDÜRÜLDÜ',1000,sm(tOld-.1,tOld+.2,t),130);}
function sP(t){bg('beyazit');plate('beyazit',1.2+.12*U(tPeki,tGuc,t),345,240,960,'grayscale(.85) brightness(.42) contrast(1.2)');vignette();shade(.85);gw('BİR TELLAK',330,140,sm(tTel-.1,tTel+.2,t));}
function sP2(t){bg('beyazit');plate('beyazit',1.6+.15*U(tGuc,tCun,t),400,280,960,'grayscale(.9) brightness(.38) contrast(1.2)');vignette();shade(.85);gw('BİR TELLAK',330,140,1);gw('NASIL?',520,150,sm(tGuc-.1,tGuc+.15,t),RED);text('?',W/2,1080,420,RED,'PS',600,'center',.75*sm(tGuc,tGuc+.4,t));}
function sZ(t){bg('kapi');const u=sm(tCun-.1,DUR-.1,t);plate('kapi',1.12-.12*u,570,450,960,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'TELLAK','PADİŞAHI NASIL İNDİRDİ?');}
const SC=[[0,sA],[s2,sA2],[t1730-.12,sB],[tYen-.12,sC],[tBey-.12,sD],[tBir-.12,sE],[tCes-.12,sF],[tUc-.12,sG],[tIki-.12,sH],[tDol-.12,sI],[tAdm-.12,sJ],[tPeki-.12,sP],[tGuc-.12,sP2],[tCun-.12,sZ]];
