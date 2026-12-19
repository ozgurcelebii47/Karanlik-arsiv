// TIMES
const tAdi=T('Adı'),tCir=T('Çırağan'),tSul=T('Sultan'),tAbd=T('Abdülaziz'),tTah=T('Tahttan'),t28=T('28'),tKap=T('kapalı'),tDah=T('Daha'),tMec=T('meclisine'),t19=T('19'),tOgl=T('öğle'),tYan=T('yangın'),tAnl=T('Anlatılana'),tKal=T('kalorifer'),tEvr=T('Evraklar'),tKut=T('kütüphane'),tKol=T('koleksiyonlar'),tYnd=ws.filter(o=>o.w.startsWith('yandı'))[0].s,tGer=T('Geriye'),tDuv=T('duvarlar'),tPeki=T('Peki'),tNas=T('nasıl'),tHiz=T('hızlı'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 5|ÇIRAĞAN|1871'DE|28|1910'DA|YANGIN|KALORİFER|DUVARLAR
// IMGS: [['ca','tex/ca.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,small){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text(big,W/2,290,fitSize(big,140),GOLD,'PS',600,'center',a,4);text(small,W/2,420,fitSize(small,60),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const rnd=i=>{const v=Math.sin(i*91.7+3.1)*43758.5;return v-Math.floor(v);};
function fire(t,k,y0=1250){if(k<=0)return;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const ph=(t*.9+rnd(i))%1,X=80+rnd(i+7)*920+Math.sin(t*3+i)*20,Y=y0-ph*520,r=(1-ph)*70+10;const g=x.createRadialGradient(X,Y,1,X,Y,r);g.addColorStop(0,`rgba(255,200,90,${.35*k*(1-ph)})`);g.addColorStop(1,'rgba(200,60,20,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);}x.restore();
 const g=x.createLinearGradient(0,y0-600,0,y0+200);g.addColorStop(0,'rgba(255,90,30,0)');g.addColorStop(1,`rgba(255,90,30,${.35*k})`);x.fillStyle=g;x.fillRect(0,y0-600,W,800);}

const COL='sepia(.45) brightness(.78) contrast(1.15)';
function bars(a){if(a<=0)return;x.save();x.globalAlpha=a;for(let i=0;i<7;i++){const X=90+i*150;const g=x.createLinearGradient(X-14,0,X+14,0);g.addColorStop(0,'#0a0806');g.addColorStop(.5,'#3a3128');g.addColorStop(1,'#0a0806');x.fillStyle=g;x.fillRect(X-14,330,28,1160);}x.fillStyle='#1a1510';x.fillRect(0,330,W,26);x.fillRect(0,1464,W,26);x.restore();}
function sA(t){bg('ca');plate('ca',1+.06*sm(0,tAdi,t),560,420,950,COL);vignette();hook(1-sm(2.9,3.4,t),'5 SAATTE KÜL OLDU','BU SARAY NASIL YANDI?');}
function sB(t){bg('ca');const u=clamp((t-tAdi)/(tSul-tAdi));plate('ca',1.15+.1*u,330,360,950,COL);vignette();shade(.85);sub('ADI',sm(tAdi-.1,tAdi+.2,t));gw('ÇIRAĞAN SARAYI',430,130,sm(tCir-.1,tCir+.25,t));}
function tline(t,t0){const y=1050,a=sm(t0,t0+.5,t);x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=6;x.beginPath();x.moveTo(140,y);x.lineTo(140+800*sm(t0,t0+1.4,t),y);x.stroke();x.restore();
 [['1863','İNŞAAT',140,0],['1871','BİTTİ',940,.9]].forEach(([yr,l,X,d])=>{const b=sm(t0+.2+d,t0+.5+d,t);if(b<=0)return;x.save();x.globalAlpha=b;x.fillStyle=GOLD;x.beginPath();x.arc(X,y,18,0,7);x.fill();x.restore();text(yr,X,y-80,64,'#f3ece0','PS',600,'center',b);text(l,X,y+80,46,GOLD,'PS',600,'center',b,3);});}
function sC(t){darkBg('ca',.6);vignette();sub('SULTAN',sm(tSul-.1,tSul+.2,t));gw('ABDÜLAZİZ',430,140,sm(tAbd-.1,tAbd+.25,t));tline(t,tSul+.3);}
function sD(t){bg('ca');const u=clamp((t-tTah)/(tDah-tTah));plate('ca',1.5+.2*u,790,520,950,'sepia(.6) brightness(.55) contrast(1.25)');vignette();bars(sm(tKap-.2,tKap+.3,t));shade(.9);
 sub('TAHTTAN İNDİRİLEN V. MURAD',sm(tTah-.1,tTah+.25,t));gw('28 YIL',430,150,sm(t28-.1,t28+.25,t));stamp('KAPALI',1150,sm(tKap-.1,tKap+.2,t),110);}
function sE(t){bg('ca');const u=clamp((t-tDah)/(t19-tDah));plate('ca',1.25+.1*u,250,330,950,'sepia(.5) brightness(.7) contrast(1.15)');vignette();shade(.85);
 sub('DAHA SONRA',sm(tDah-.1,tDah+.25,t));gw('MECLİS-İ MEBUSAN',430,120,sm(tMec-.15,tMec+.2,t));text('Osmanlı parlamentosu',W/2,1440,34,'rgba(243,236,224,.75)','PS',500,'center',sm(tMec,tMec+.3,t));}
function sF(t){const f=sm(tYan-.2,tYan+.8,t);bg('ca');plate('ca',1.1+.05*clamp((t-t19)/3),480,380,950,`sepia(${.5+.4*f}) brightness(${.55-.1*f}) contrast(1.3) hue-rotate(${-20*f}deg) saturate(${1+f})`);fire(t,f,1400);vignette();shade(.9);
 gw('19 OCAK 1910',400,120,sm(t19-.1,t19+.25,t));sub('ÖĞLE ÜZERİ',sm(tOgl-.1,tOgl+.2,t),520,60);stamp('YANGIN',1000,sm(tYan-.1,tYan+.2,t),120);}
function flue(a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#2a1f16';x.fillRect(470,700,140,520);x.strokeStyle=GOLD;x.lineWidth=5;x.strokeRect(470,700,140,520);x.restore();}
function sG(t){bg('ca');plate('ca',1.3,400,330,950,'sepia(.9) brightness(.45) contrast(1.35) hue-rotate(-20deg) saturate(1.8)');fire(t,1,1450);vignette();shade(.9);
 sub('ANLATILANA GÖRE',sm(tAnl-.1,tAnl+.25,t));gw('KALORİFER BACASI',430,120,sm(tKal-.15,tKal+.2,t));text('kaynaklarda elektrik kontağı da geçer',W/2,1440,32,'rgba(243,236,224,.7)','PS',500,'center',sm(tKal+.3,tKal+.6,t));}
function clock(t,a){if(a<=0)return;const cx=W/2,cy=1230,r=140,k=clamp((t-tEvr)/(tGer-tEvr));x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.35)';x.lineWidth=14;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.strokeStyle=RED;x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+2*Math.PI*k);x.stroke();x.restore();text(Math.max(1,Math.ceil(5*k))+' SAAT',cx,cy,64,'#f3ece0','PS',600,'center',a);}
function sH(t){darkBg('ca',.55);fire(t,.9,1500);vignette();
 [['EVRAKLAR',tEvr],['KÜTÜPHANE',tKut],['KOLEKSİYONLAR',tKol]].forEach(([s,t0],i)=>{const a=sm(t0-.1,t0+.2,t);text(s,W/2,420+i*140,fitSize(s,100,900),i==2?GOLD:'#f3ece0','PS',600,'center',a,3);});
 stamp('YANDI',900,sm(tYnd-.1,tYnd+.2,t),100);clock(t,sm(tKol,tKol+.3,t));}
function sI(t){bg('ca');const u=clamp((t-tGer)/(tPeki-tGer));plate('ca',1.2+.15*u,560,520,950,'grayscale(1) brightness(.52) contrast(1.3)');vignette();shade(.9);
 sub('GERİYE KALAN',sm(tGer-.1,tGer+.25,t));gw('DIŞ DUVARLAR',430,140,sm(tDuv-.1,tDuv+.25,t));text('fotoğraf: yangından önce',W/2,1440,32,'rgba(243,236,224,.7)','PS',500,'center',sm(tDuv,tDuv+.3,t));}
function sP(t){darkBg('ca',.65);vignette();sub('PEKİ, BİR SARAY',sm(tPeki-.1,tPeki+.2,t));gw('NASIL BU KADAR',430,120,sm(tNas-.15,tNas+.2,t));gw('HIZLI YANDI?',590,130,sm(tHiz-.1,tHiz+.2,t),RED);
 text('?',W/2,1080,520,RED,'PS',600,'center',.85*sm(tHiz,tHiz+.4,t));}
function sZ(t){bg('ca');const u=sm(tCun-.1,DUR-.1,t);plate('ca',1.06-.06*u,560,420,950,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'5 SAATTE KÜL OLDU','BU SARAY NASIL YANDI?');}
const SC=[[0,sA],[tAdi-.12,sB],[tSul-.12,sC],[tTah-.12,sD],[tDah-.12,sE],[t19-.12,sF],[tAnl-.12,sG],[tEvr-.12,sH],[tGer-.12,sI],[tPeki-.12,sP],[tCun-.12,sZ]];
