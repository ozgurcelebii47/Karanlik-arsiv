// TIMES
const tPar=T('Pargalı'),tKan=T('Kanuni'),tSir=T('sırdaşıydı'),t12=T('12'),tSad=T('sadrazam'),tSer=T('serasker'),tUnv=T('unvanını'),t14=T('14'),t1536=T('1536'),tTop=T('Topkapı'),tSeb=T('Sebep'),tAci=T('açıklanmadı'),tPeki=T('Peki'),tHur=T('Hürrem'),tKen=T('kendi'),tHir=T('hırsı'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: İFTARA|BOĞULDU.|İBRAHİM|KANUNİ'NİN|12|SERASKER|1536|TOPKAPI'YA|HÜRREM|HIRSI
// IMGS: [['hipo','tex/hipo.jpg'],['kapi','tex/kapi.jpg'],['saray','tex/saray.jpg']]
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
const tBog=ws.find(o=>o.w.startsWith('boğuldu')).s;
function sA(t){bg('hipo');plate('hipo',1.0+.08*sm(0,4,t),560,400,960,COL);vignette();hook(1-sm(tBog-.5,tBog-.1,t),'İFTAR','DOST NEDEN BOĞULDU?');stamp('BOĞULDU',1080,sm(tBog-.1,tBog+.2,t),130);}
function sB(t){bg('saray');const u=clamp((t-tPar)/(t12-tPar));plate('saray',1.05+.15*u,480,420,980,COL);vignette();shade(.85);sub('PARGALI',sm(tPar-.1,tPar+.2,t));gw('İBRAHİM PAŞA',430,130,sm(tPar+.2,tPar+.5,t));
 text('KANUNİ’NİN GENÇLİK SIRDAŞI',W/2,1300,fitSize('KANUNİ’NİN GENÇLİK SIRDAŞI',66),'#f3ece0','PS',600,'center',sm(tKan-.1,tKan+.2,t),2);small('Manisa’da şehzade Süleyman’ın hizmetindeydi',sm(tSir,tSir+.3,t),1420,36);}
function sC(t){bg('hipo');const u=clamp((t-t12)/(tSer-t12));plate('hipo',1.5+.2*u,800,420,960,'sepia(.5) brightness(.68) contrast(1.18)');vignette();shade(.85);sub('SADRAZAM',sm(tSad-.1,tSad+.2,t),290,70);gw('12+ YIL',440,180,sm(t12-.1,t12+.25,t));
 small('1523–1536 · Sarayı Atmeydanı’ndaydı',sm(tSad+.3,tSad+.6,t),1420,36);}
function sD(t){bg('hipo');const u=clamp((t-tSer)/(t14-tSer));plate('hipo',1.45+.2*u,360,430,960,'grayscale(.4) sepia(.45) brightness(.6) contrast(1.2)');vignette();shade(.85);sub('UNVANI',sm(tSer-.1,tSer+.2,t));stamp('SERASKER SULTAN',1000,sm(tSer,tSer+.3,t),96);
 small('Irakeyn seferine bu unvanla çıktı',sm(tUnv,tUnv+.3,t),1420,36);}
function sE(t){bg('kapi');const u=clamp((t-t14)/(tSeb-t14));plate('kapi',1.15+.4*u,580,520,960,'grayscale(.5) sepia(.4) brightness(.55) contrast(1.22)');vignette();shade(.88);sub('14 MART',sm(t14-.1,t14+.2,t),290,70);gw('1536',440,190,sm(t1536-.1,t1536+.25,t));
 text('TOPKAPI’YA İFTARA ÇAĞRILDI',W/2,1300,fitSize('TOPKAPI’YA İFTARA ÇAĞRILDI',64),'#f3ece0','PS',600,'center',sm(tTop-.1,tTop+.25,t),2);}
function sF(t){bg('kapi');const u=clamp((t-tSeb)/(tPeki-tSeb));plate('kapi',1.8+.2*u,575,560,960,'grayscale(.9) brightness(.34) contrast(1.3)');vignette();sub('O GECE BOĞULDU',sm(tSeb-.1,tSeb+.2,t),330,64);stamp('SEBEP: YOK',960,sm(tAci-.1,tAci+.25,t),130);small('Hiçbir sebep gösterilmedi',sm(tAci+.3,tAci+.6,t),1440,38);}
function sP(t){bg('saray');const u=clamp((t-tPeki)/(tCun-tPeki));plate('saray',1.2+.12*u,480,420,960,'grayscale(.85) brightness(.4) contrast(1.2)');vignette();shade(.85);gw('HÜRREM Mİ?',330,140,sm(tHur-.1,tHur+.2,t));gw('HIRSI MI?',520,140,sm(tHir-.15,tHir+.15,t),RED);
 text('?',W/2,1080,460,RED,'PS',600,'center',.8*sm(tHir,tHir+.4,t));small('Tarihçiler hâlâ tartışıyor',sm(tKen,tKen+.3,t),1440,38);}
function sZ(t){bg('hipo');const u=sm(tCun-.1,DUR-.1,t);plate('hipo',1.08-.08*u,560,400,960,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'İFTAR','DOST NEDEN BOĞULDU?');}
const SC=[[0,sA],[tPar-.12,sB],[t12-.12,sC],[tSer-.12,sD],[t14-.12,sE],[tSeb-.12,sF],[tPeki-.12,sP],[tCun-.12,sZ]];
