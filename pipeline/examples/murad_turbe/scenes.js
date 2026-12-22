// TIMES
const tTur=T('türbede,'),t19=T('19'),tSeh=T('şehzade'),t1595=T('1595'),tMur=T('Murad'),tOld=T('öldü.'),tOgl=T('Oğlu'),tMeh=T('Mehmed'),tKan=T('kanun'),t4=T("4'ü"),tKuc=T('küçük'),tKar=T('kardeşi'),tOlu=T('öldürüldü.'),tHep=T('Hepsi'),tAya=T('Ayasofya'),tGom=T('gömüldü'),tUst=T('Üstlerindeki'),t1599=T('1599'),tBug=T('Bugün'),t50=T('50'),tPeki=T('Peki'),tNed=T('neden'),tOld2=T('öldürüldü?'),tCun=T('Çünkü');
// PLATE: W*1.15
// HL: 19|1595'TE|1599'DA|MURAD|MEHMED|AYASOFYA'NIN|50|KARDEŞİ
// IMGS: [['tur','tex/tur.jpg'],['kapi','tex/kapi.jpg'],['aya','tex/aya.jpg'],['m3','tex/m3.jpg']]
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
const COL='sepia(.4) brightness(.78) contrast(1.15)';
function sA(t){bg('tur');plate('tur',1.0+.05*sm(0,5,t),568,700,1000,COL);vignette();hook(1-sm(4.6,5.3,t),'19 ŞEHZADE, TEK TÜRBE','BU ÇOCUKLAR NEDEN ÖLDÜ?');}
function sB(t){bg('kapi');const u=clamp((t-t1595)/(tOgl-t1595));plate('kapi',1.1+.15*u,700,560,960,COL);vignette();shade(.85);gw('1595',330,170,sm(t1595-.1,t1595+.25,t));sub('III. MURAD',sm(tMur-.1,tMur+.2,t),480,76);
 stamp('PADİŞAH ÖLDÜ',1300,sm(tOld-.1,tOld+.25,t),96);small('III. Murad Türbesi girişi, Ayasofya',sm(tMur+.2,tMur+.5,t),1440,36);}
function sC(t){bg('m3');const u=clamp((t-tOgl)/(t4-tOgl));plate('m3',1.05+.15*u,500,480,1000,COL);vignette();shade(.85);sub('OĞLU',sm(tOgl-.1,tOgl+.2,t));gw('III. MEHMED',430,140,sm(tMeh-.1,tMeh+.25,t));
 stamp('KARDEŞ KATLİ',1250,sm(tKan-.1,tKan+.25,t),100);small('III. Mehmed Türbesi, Ayasofya',sm(tMeh+.3,tMeh+.6,t),1440,36);}
function sD(t){bg('tur');const u=clamp((t-t4)/(tHep-t4));plate('tur',1.35+.15*u,560,900,1000,'grayscale(.6) sepia(.35) brightness(.6) contrast(1.2)');vignette();shade(.85);sub('4 YETİŞKİN · 15 ÇOCUK',sm(t4-.1,t4+.2,t),290,64);gw('19 KARDEŞ',430,150,sm(tKar-.6,tKar-.2,t));
 stamp('ÖLDÜRÜLDÜ',1250,sm(tOlu-.1,tOlu+.25,t),110);}
function sE(t){bg('aya');const u=clamp((t-tHep)/(tUst-tHep));plate('aya',1.25+.2*u,500,330,960,'sepia(.2) brightness(.82) contrast(1.1)');vignette();shade(.85);sub('BABALARIYLA BİRLİKTE',sm(tHep-.1,tHep+.2,t));gw('AYASOFYA',430,150,sm(tAya-.1,tAya+.25,t));
 text('BAHÇESİNE GÖMÜLDÜLER',W/2,1330,fitSize('BAHÇESİNE GÖMÜLDÜLER',66,900),'#f3ece0','PS',600,'center',sm(tGom-.15,tGom+.2,t),2);}
function sF(t){bg('tur');const u=clamp((t-tUst)/(tPeki-tUst));plate('tur',1.1+.15*u,568,620,1000,COL);vignette();shade(.85);sub('ÜSTLERİNDEKİ TÜRBE',sm(tUst-.1,tUst+.2,t));gw('1599',430,170,sm(t1599-.1,t1599+.25,t));
 small('Dâvud Ağa başladı, Dalgıç Ahmed Ağa bitirdi',sm(t1599+.5,t1599+.8,t),560,36);stamp('50 SANDUKA',1300,sm(t50-.1,t50+.25,t),110);}
function sP(t){bg('tur');plate('tur',1.3,568,800,1000,'grayscale(1) brightness(.35) contrast(1.2)');vignette();sub('PEKİ, ŞEHZADELER',sm(tPeki-.1,tPeki+.2,t));gw('NEDEN ÖLDÜ?',450,150,sm(tNed-.1,tNed+.2,t),RED);text('?',W/2,1050,520,RED,'PS',600,'center',.85*sm(tOld2,tOld2+.4,t));}
function sZ(t){bg('tur');const u=sm(tCun-.1,DUR-.1,t);plate('tur',1.1-.1*u,568,700,1000,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'19 ŞEHZADE, TEK TÜRBE','BU ÇOCUKLAR NEDEN ÖLDÜ?');}
const SC=[[0,sA],[t1595-.12,sB],[tOgl-.12,sC],[t4-.12,sD],[tHep-.12,sE],[tUst-.12,sF],[tPeki-.12,sP],[tCun-.12,sZ]];
