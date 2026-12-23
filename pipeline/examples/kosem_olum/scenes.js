// TIMES
const tKos=T('Kösem'),tIki=T('iki'),tAnn=T('annesiydi'),t1651=T('1651'),tKuc=T('küçük'),tZeh=T('zehirleteceği'),tEyl=T('İki'),tHar=T('Harem'),tDol=T('dolabın'),tBul=T('bulundu'),tRiv=T('Rivayete'),tBog=T('boğuldu'),tEmr=T('Emri'),tTur=T('Turhan'),tPeki=T('Peki'),tKim=T('kim'),tHak=T('haklıydı'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: KÖSEM|1651'DE|HAREM'DE|BOĞULDU|TURHAN|ZEHİRLETECEĞİ|ÖLDÜRÜLDÜ|HAKLIYDI
// IMGS: [['kapi','tex/kapi.jpg'],['saray','tex/saray.jpg'],['cami','tex/cami.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text(big,W/2,290,fitSize(big,140,900),GOLD,'PS',600,'center',a,4);text(smallS,W/2,420,fitSize(smallS,60),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
function sA(t){bg('kapi');plate('kapi',1.0+.08*sm(0,4,t),585,470,960,COL);vignette();hook(1-sm(2.7,3.1,t),'KÖSEM','KİM ÖLDÜRTTÜ?');stamp('SARAYINDA ÖLDÜRÜLDÜ',1080,sm(2.95,3.25,t),80);}
function sB(t){bg('saray');const u=clamp((t-tKos)/(t1651-tKos));plate('saray',1.05+.15*u,480,420,980,COL);vignette();shade(.85);sub('VÂLİDE SULTAN',sm(tKos-.1,tKos+.2,t));gw('KÖSEM SULTAN',430,130,sm(tKos,tKos+.3,t));
 text('2 PADİŞAHIN ANNESİ',W/2,1300,fitSize('2 PADİŞAHIN ANNESİ',74),'#f3ece0','PS',600,'center',sm(tIki-.1,tIki+.2,t),2);small('IV. Murad ve Sultan İbrahim',sm(tAnn-.1,tAnn+.2,t),1420,38);}
function sC(t){bg('saray');const u=clamp((t-t1651)/(tEyl-t1651));plate('saray',1.5+.25*u,780,330,960,'grayscale(.5) sepia(.4) brightness(.62) contrast(1.2)');vignette();shade(.85);gw('1651',380,190,sm(t1651-.1,t1651+.25,t));
 sub('TORUNU IV. MEHMED 9 YAŞINDAYDI',sm(tKuc-.1,tKuc+.2,t),520,54);stamp('ZEHİR PLANI',1100,sm(tZeh-.1,tZeh+.25,t),120);small('Plan ortaya çıktı',sm(tZeh+.4,tZeh+.7,t),1440,38);}
function sD(t){bg('kapi');const u=clamp((t-tEyl)/(tRiv-tEyl));plate('kapi',1.3+.45*u,575,520,960,'grayscale(.5) sepia(.4) brightness(.5) contrast(1.25)');vignette();shade(.88);sub('2 EYLÜL 1651 GECESİ',sm(tEyl-.1,tEyl+.2,t),290,66);gw('HAREM',440,170,sm(tHar-.1,tHar+.25,t));
 text('BİR DOLABIN ÜSTÜNDE SAKLANIYORDU',W/2,1300,fitSize('BİR DOLABIN ÜSTÜNDE SAKLANIYORDU',58),'#f3ece0','PS',600,'center',sm(tDol-.1,tDol+.25,t),2);stamp('BULUNDU',1080,sm(tBul-.1,tBul+.25,t),110);}
function sE(t){bg('kapi');const u=clamp((t-tRiv)/(tEmr-tRiv));plate('kapi',1.9+.2*u,575,560,960,'grayscale(.9) brightness(.34) contrast(1.3)');vignette();sub('RİVAYETE GÖRE',sm(tRiv-.1,tRiv+.2,t),330,66);stamp('BOĞULDU',960,sm(tBog-.1,tBog+.25,t),150);}
function sF(t){bg('saray');const u=clamp((t-tEmr)/(tPeki-tEmr));plate('saray',1.25+.15*u,250,380,980,'sepia(.5) brightness(.6) contrast(1.2)');vignette();shade(.85);sub('EMRİ VEREN',sm(tEmr-.1,tEmr+.2,t));gw('TURHAN SULTAN',430,130,sm(tTur-.1,tTur+.25,t));
 text('GELİNİ · IV. MEHMED’İN ANNESİ',W/2,1300,fitSize('GELİNİ · IV. MEHMED’İN ANNESİ',60),'#f3ece0','PS',600,'center',sm(tTur+.3,tTur+.6,t),2);}
function sP(t){bg('cami');const u=clamp((t-tPeki)/(tCun-tPeki));plate('cami',1.1+.12*u,500,300,960,'grayscale(.8) brightness(.45) contrast(1.2)');vignette();shade(.85);sub('PEKİ,',sm(tPeki-.1,tPeki+.2,t));gw('KİM HAKLIYDI?',440,140,sm(tKim-.1,tKim+.2,t),RED);
 small('Kösem, Sultanahmet’te eşi I. Ahmed’in yanında gömülü',sm(tKim+.3,tKim+.6,t),1420,32);}
function sZ(t){bg('kapi');const u=sm(tCun-.1,DUR-.1,t);plate('kapi',1.08-.08*u,585,470,960,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'KÖSEM','KİM ÖLDÜRTTÜ?');}
const SC=[[0,sA],[tKos-.12,sB],[t1651-.12,sC],[tEyl-.12,sD],[tRiv-.12,sE],[tEmr-.12,sF],[tPeki-.12,sP],[tCun-.12,sZ]];
