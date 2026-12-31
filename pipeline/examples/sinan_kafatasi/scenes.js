// TIMES
const tKim=T('Kimse'),tYil=T('1935'),tYan=T('yanındaki'),tAc=T('açıldı'),tTar=T('Tarihçiler'),tOl=T('ölçtü'),tMez=T('mezarı'),tKap=T('kapattı'),tAn=T('Anlatılana'),tBir=T('birkaç'),tKaz=T('kazıda'),tYok=T('yoktu'),tAl=T('aldı')-.2,tBil=T('bilinmiyor'),tPeki=T('Peki'),tNer=T('nereye'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: SİNAN'IN|KAFATASI|KAFATASINI|1935'TE|SÜLEYMANİYE'NİN|TÜRBESİ|AÇILDI|ÖLÇTÜ|KAPATTI|KAZIDA|YOKTU|BİLİNMİYOR|BAŞI|NEREYE
// IMGS: [['cami','tex/cami.jpg'],['ic','tex/ic.jpg'],['yan','tex/yan.jpg'],['genel','tex/genel.jpg'],['hal','tex/hal.jpg']]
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
function sA(t){bg('cami');plate('cami',1.1+.2*sm(0,2.4,t),330,420,880,COL);vignette();hook(1,'SİNAN','KAFATASI NEREDE?',t);}
function sB(t){bg('genel');plate('genel',1.15+.2*U(tKim-.5,tYil,t),430,330,880,'grayscale(.4) sepia(.5) brightness(.65) contrast(1.2)');vignette();shade(.85);sub('KİMSE',sm(tKim-.3,tKim,t),290,90);stamp('BİLMİYOR',1180,sm(tKim+.3,tKim+.55,t),125);}
function sC(t){bg('yan');plate('yan',1.25+.2*U(tYil,tYan,t),500,380,880,COL);vignette();shade(.85);gw('1935',330,190,sm(tYil-.1,tYil+.2,t));small('Süleymaniye Camii · Mimar Sinan’ın eseri',sm(tYil+.6,tYil+.9,t),1330,36);}
function sC2(t){bg('cami');plate('cami',1.6+.25*U(tYan,tTar,t),200,700,880,COL);vignette();shade(.85);sub('YANINDAKİ TÜRBESİ',sm(tYan-.1,tYan+.2,t),290,66);stamp('AÇILDI',1180,sm(tAc-.1,tAc+.2,t),130);small('1 Ağustos 1935',sm(tAc+.3,tAc+.6,t),1330,36);}
function sD(t){bg('ic');plate('ic',1.3+.25*U(tTar,tMez,t),235,300,880,'grayscale(.4) sepia(.55) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('TARİHÇİLER',sm(tTar-.1,tTar+.2,t),290,70);gw('KAFATASINI ÖLÇTÜ',450,110,sm(tOl-.2,tOl+.1,t));}
function sE(t){bg('genel');plate('genel',1.6+.25*U(tMez,tAn,t),300,500,880,'grayscale(.6) sepia(.5) brightness(.6) contrast(1.2)');vignette();shade(.85);gw('MEZAR',330,170,sm(tMez-.1,tMez+.2,t));stamp('KAPATILDI',1180,sm(tKap-.1,tKap+.2,t),120);}
function sF(t){bg('hal');plate('hal',1.5+.25*U(tAn,tKaz,t),1000,330,880,'grayscale(.7) sepia(.4) brightness(.55) contrast(1.2)');vignette();shade(.85);sub('ANLATILANA GÖRE',sm(tAn-.1,tAn+.2,t),290,66);gw('BİRKAÇ YIL SONRA',450,110,sm(tBir-.1,tBir+.2,t));}
function sG(t){bg('ic');plate('ic',1.8+.3*U(tKaz,tAl,t),150,330,880,'grayscale(.7) sepia(.4) brightness(.5) contrast(1.25)');vignette();shade(.85);sub('YAPILAN KAZIDA',sm(tKaz-.2,tKaz+.1,t),290,66);stamp('KAFATASI YOK',1180,sm(tYok-.1,tYok+.2,t),110);}
function sH(t){bg('cami');plate('cami',1.9+.3*U(tAl,tPeki,t),400,300,880,'grayscale(.6) sepia(.5) brightness(.55) contrast(1.25)');vignette();shade(.85);gw('KİM ALDI?',330,160,sm(tAl-.1,tAl+.2,t));stamp('BİLİNMİYOR',1180,sm(tBil-.1,tBil+.2,t),120);}
function sP(t){bg('genel');plate('genel',1.4+.15*U(tPeki,tCun,t),400,280,880,'grayscale(.85) brightness(.45) contrast(1.2)');vignette();shade(.85);gw('USTANIN BAŞI',330,150,sm(tPeki-.1,tPeki+.2,t));gw('NEREYE GİTTİ?',490,120,sm(tNer-.2,tNer+.1,t),RED);}
function sZ(t){bg('cami');const u=sm(tCun-.1,DUR-.1,t);plate('cami',1.35-.25*u,330,420,880,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'SİNAN','KAFATASI NEREDE?',1);}
const SC=[[0,sA],[tKim-.5,sB],[tYil-.12,sC],[tYan-.12,sC2],[tTar-.12,sD],[tMez-.12,sE],[tAn-.12,sF],[tKaz-.12,sG],[tAl-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
