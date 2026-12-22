// TIMES
const t5=T('5'),t30=T('30'),t1876=T('1876'),tSul=T('Sultan'),tAbd=T('Abdülaziz'),tDar=T('darbeyle'),tInd=T('indirildi.'),tOrt=T('Ortaköy'),tFer=T('Feriye'),tGot=T('götürüldü'),t4=T('4'),tOda=T('odasında'),t19=T('19'),tInt=T('intihar'),tYaz=T('yazdı'),tYil=T('yıl')-.25,tYid=T('Yıldız'),tMit=T('Mithat'),tSuc=T('suçlu'),tPeki=T('Peki'),tNe=T('ne'),tOld=T('oldu'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 1876'DA|ABDÜLAZİZ|FERİYE|İNTİHAR|YILDIZ|MİTHAT|ÖLÜ|DARBEYLE
// IMGS: [['tur','tex/tur.jpg'],['ic','tex/ic.jpg'],['ort','tex/ort.jpg']]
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
function sA(t){bg('tur');plate('tur',1.05+.05*sm(0,5,t),430,420,980,COL);vignette();hook(1-sm(4.3,4.9,t),'5 GÜN SONRA ÖLÜ','İNTİHAR MI, CİNAYET Mİ?');}
function sB(t){bg('tur');const u=clamp((t-t30)/(tOrt-t30));plate('tur',1.15+.2*u,330,380,960,COL);vignette();shade(.85);sub('30 MAYIS',sm(t30-.1,t30+.2,t));gw('1876',430,170,sm(t1876-.1,t1876+.25,t));
 text('SULTAN ABDÜLAZİZ',W/2,1290,fitSize('SULTAN ABDÜLAZİZ',78),'#f3ece0','PS',600,'center',sm(tSul-.1,tSul+.2,t),2);stamp('TAHTTAN İNDİRİLDİ',1050,sm(tDar-.1,tDar+.25,t),84);small('Babası II. Mahmud ile aynı türbede yatıyor',sm(tAbd+.2,tAbd+.5,t),1420,36);}
function sC(t){bg('ort');const u=clamp((t-tOrt)/(t4-tOrt));plate('ort',1.05+.15*u,520,420,960,'sepia(.4) brightness(.8) contrast(1.15)');vignette();shade(.85);sub('ORTAKÖY',sm(tOrt-.1,tOrt+.2,t));gw('FERİYE SARAYI',430,130,sm(tFer-.1,tFer+.25,t));
 text('ESKİ PADİŞAH BURAYA NAKLEDİLDİ',W/2,1330,fitSize('ESKİ PADİŞAH BURAYA NAKLEDİLDİ',58),'#f3ece0','PS',600,'center',sm(tGot-.1,tGot+.25,t),2);}
function sD(t){bg('ic');const u=clamp((t-t4)/(t19-t4));plate('ic',1.15+.15*u,300,330,940,'grayscale(.5) sepia(.4) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('4 HAZİRAN 1876',sm(t4-.1,t4+.2,t),290,70);
 stamp('ÖLÜ BULUNDU',1100,sm(tOda+.3,tOda+.6,t),110);}
function sE(t){bg('ic');const u=clamp((t-t19)/(tYil-t19));plate('ic',1.1+.12*u,700,330,940,'grayscale(.4) sepia(.4) brightness(.6) contrast(1.2)');vignette();shade(.85);gw('19 DOKTOR',330,150,sm(t19-.1,t19+.25,t));sub('İMZALI RAPOR',sm(t19+.4,t19+.7,t),470,58);
 stamp('İNTİHAR',1100,sm(tInt-.1,tInt+.25,t),140);}
function sF(t){bg('tur');const u=clamp((t-tYil)/(tPeki-tYil));plate('tur',1.4+.12*u,560,520,960,'grayscale(.7) sepia(.3) brightness(.62) contrast(1.2)');vignette();shade(.85);sub('5 YIL SONRA · 1881',sm(tYil-.1,tYil+.2,t));gw('YILDIZ MAHKEMESİ',430,120,sm(tYid-.1,tYid+.25,t));
 text('MİTHAT PAŞA VE ARKADAŞLARI',W/2,1290,fitSize('MİTHAT PAŞA VE ARKADAŞLARI',64,900),'#f3ece0','PS',600,'center',sm(tMit-.1,tMit+.2,t),2);stamp('SUÇLU',1020,sm(tSuc-.1,tSuc+.25,t),120);small('Ölüm cezaları müebbede çevrildi, Taif’e sürüldüler',sm(tSuc+.4,tSuc+.7,t),1420,34);}
function sP(t){bg('ic');plate('ic',1.3,484,330,940,'grayscale(1) brightness(.35) contrast(1.2)');vignette();sub('PEKİ, GERÇEKTE',sm(tPeki-.1,tPeki+.2,t));gw('NE OLDU?',450,160,sm(tNe-.1,tNe+.2,t),RED);text('?',W/2,1050,520,RED,'PS',600,'center',.85*sm(tOld,tOld+.4,t));small('Tarihçiler hâlâ tartışıyor',sm(tOld+.2,tOld+.5,t),1440,38);}
function sZ(t){bg('tur');const u=sm(tCun-.1,DUR-.1,t);plate('tur',1.15-.1*u,430-100*(1-u),420-40*(1-u),980,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'5 GÜN SONRA ÖLÜ','İNTİHAR MI, CİNAYET Mİ?');}
const SC=[[0,sA],[t30-.12,sB],[tOrt-.12,sC],[t4-.12,sD],[t19-.12,sE],[tYil-.12,sF],[tPeki-.12,sP],[tCun-.12,sZ]];
