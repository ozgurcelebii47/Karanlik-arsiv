// TIMES
const Tk=(w,k)=>ws.filter(o=>o.w.startsWith(w))[k].s;const tDort=T('dört'),tAdi=T('Adı'),tCem=T('Cem'),tTah=T('Tahtı'),tIki=T('İkinci'),tKay=T('kaybetti'),tOn=T('on'),tYak=T('yakın'),tAvr=T('Avrupa'),tBay2=Tk('Bayezid',1),tKirk=T('kırk'),tAlt=T('altın'),tBin=T('Bin'),tIta=T('İtalya'),tOld=T('öldü'),tRiv=T('rivayete'),tZeh=T('zehirlenmişti'),tPeki=T('Peki'),tNed=T('neden'),tDon2=Tk('dönemedi',1),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: CEM|SULTAN|BAYEZİD'E|BAYEZİD|ZEHİRLENMİŞTİ|DÖNEMEDİ|DÖRT|KIRK|CESEDİ|ÖLDÜ;|1495
// IMGS: [['giris','tex/giris.jpg'],['mihrap','tex/mihrap.jpg'],['muradiye','tex/muradiye.jpg']]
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
const s2=tDort-.3;
function sA(t){bg('giris');plate('giris',1.35+.25*sm(0,2.0,t),440,640,830,COL);vignette();hook(1,'4 YIL','CESET NEDEN DÖNMEDİ?',t);}
function sA2(t){bg('mihrap');plate('mihrap',1.2+.2*U(s2,tAdi,t),390,560,830,'sepia(.5) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('BİR ŞEHZADENİN CESEDİ',sm(s2,s2+.25,t),290,64);gw('4 YIL',470,190,sm(s2+.1,s2+.4,t));stamp('DÖNEMEDİ',1050,sm(T('dönemedi')-.1,T('dönemedi')+.2,t),120);}
function sB(t){bg('muradiye');plate('muradiye',1.0+.15*U(tAdi,tTah,t),560,300,830,COL);vignette();shade(.85);sub('ADI',sm(tAdi-.1,tAdi+.2,t),290,60);gw('CEM SULTAN',440,150,sm(tCem-.05,tCem+.25,t));small('Fatih Sultan Mehmed’in oğlu · 1459–1495',sm(tCem+.3,tCem+.6,t),1300,36);}
function sC(t){bg('giris');plate('giris',1.5+.2*U(tTah,tOn,t),390,680,830,COL);vignette();shade(.85);sub('TAHT KAVGASI',sm(tTah-.1,tTah+.2,t),290,64);gw('II. BAYEZİD',440,150,sm(tIki-.1,tIki+.2,t));stamp('KAYBETTİ',1050,sm(tKay-.1,tKay+.2,t),110);small('Ağabeyi · Yenişehir, 1481',sm(tKay+.3,tKay+.6,t),1300,36);}
function sD(t){bg('mihrap');plate('mihrap',1.6+.25*U(tOn-.2,tBay2,t),390,445,830,COL);vignette();shade(.85);sub('AVRUPA’DA REHİN',sm(tAvr-.15,tAvr+.15,t),290,64);gw('13 YILA YAKIN',440,140,sm(tOn-.1,tOn+.2,t));small('Rodos → Fransa → Roma',sm(tAvr+.2,tAvr+.5,t),1300,38);}
function sE(t){bg('muradiye');plate('muradiye',1.45+.2*U(tBay2,tBin,t),700,260,830,COL);vignette();shade(.85);sub('HER YIL',sm(tBay2+.4,tBay2+.7,t),290,64);gw('40.000 DUKA',440,150,sm(tKirk-.1,tKirk+.2,t));small('Bayezid, kardeşi tutulsun diye ödedi',sm(tAlt-.1,tAlt+.2,t),1300,36);}
function sF(t){bg('giris');plate('giris',1.9+.25*U(tBin,tRiv,t),520,740,830,'sepia(.5) brightness(.66) contrast(1.2)');vignette();shade(.85);sub('1495 · İTALYA',sm(tBin-.1,tBin+.2,t),290,70);stamp('ÖLDÜ',1000,sm(tOld-.1,tOld+.15,t),150);}
function sG(t){bg('mihrap');plate('mihrap',1.8+.3*U(tRiv,tPeki,t),300,560,830,'grayscale(.7) sepia(.3) brightness(.6) contrast(1.25)');vignette();shade(.88);sub('RİVAYETE GÖRE',sm(tRiv-.1,tRiv+.2,t),290,64);stamp('ZEHİR',1000,sm(tZeh-.1,tZeh+.2,t),160);small('Şüphe Papa VI. Alexander’a yöneldi · kanıt yok',sm(tZeh+.4,tZeh+.7,t),1300,34);}
function sP(t){bg('giris');plate('giris',1.25+.15*U(tPeki,tCun,t),390,600,830,'grayscale(.85) brightness(.42) contrast(1.2)');vignette();shade(.85);gw('NEDEN',330,130,sm(tPeki-.1,tPeki+.2,t));gw('DÖNEMEDİ?',490,150,sm(tDon2-.1,tDon2+.15,t),RED);small('Naaşı Bursa’ya ancak 1499’da getirildi · Muradiye',sm(tDon2+.2,tDon2+.5,t),1300,34);}
function sZ(t){bg('giris');const u=sm(tCun-.1,DUR-.1,t);plate('giris',1.6-.25*u,440,640,830,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'4 YIL','CESET NEDEN DÖNMEDİ?',1);}
const SC=[[0,sA],[s2,sA2],[tAdi-.12,sB],[tTah-.12,sC],[tOn-.3,sD],[tBay2-.12,sE],[tBin-.12,sF],[tRiv-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
