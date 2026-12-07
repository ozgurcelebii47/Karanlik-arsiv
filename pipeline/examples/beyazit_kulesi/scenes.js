// TIMES
const t1749=T('1749'),tAma=T('Ama'),t1826=T('1826'),tKun=T('kundakladı.'),tIki=T('İkinci'),t85=T('85'),tGun=T('Gündüz'),tGece=T('gece'),tKir=T('Kırmızı'),tBey=T('beyaz'),tYes=T('yeşil'),tPeki=T('Peki'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: BEYAZIT|1749|1826|1828|85|MAHMUD|YENİÇERİ|KIRMIZI|BEYAZ|YEŞİL|SEPETLER|FENERLER|ALARMIYDI
// IMGS: [['kule','tex/kule.jpg'],['tw','tex/tw.jpg']]
// BODY
const AF=[680,250];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('BEYAZIT KULESİ',W/2,290,110,GOLD,'PS',600,'center',a,3);text('YANGINI NASIL HABER VERİRDİ?',W/2,405,52,'#f3ece0','PS',600,'center',a,2);}
function sA(t){bg('kule');const z=1.25+0.12*sm(0,t1749,t);plate('kule',z,AF[0],AF[1],1000);vignette();hook(1-sm(2.4,3.1,t));}
// simple line tower: cx, base y, height, wooden?
function tower(cx,by,h,a,col,wood){x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=5;x.fillStyle='rgba(216,180,106,.10)';
 if(wood){const w=150;x.beginPath();x.moveTo(cx-w,by);x.lineTo(cx-w*.55,by-h*.78);x.lineTo(cx+w*.55,by-h*.78);x.lineTo(cx+w,by);x.closePath();x.fill();x.stroke();
  for(let i=1;i<6;i++){const y=by-h*.78*i/6,k=1-.45*i/6;x.beginPath();x.moveTo(cx-w*k,y);x.lineTo(cx+w*k,y);x.stroke();}
  x.beginPath();x.moveTo(cx-w,by);x.lineTo(cx+w*.55,by-h*.78);x.moveTo(cx+w,by);x.lineTo(cx-w*.55,by-h*.78);x.stroke();
  x.fillRect(cx-w*.7,by-h*.92,w*1.4,h*.14);x.strokeRect(cx-w*.7,by-h*.92,w*1.4,h*.14);
  x.beginPath();x.moveTo(cx-w*.8,by-h*.92);x.lineTo(cx,by-h);x.lineTo(cx+w*.8,by-h*.92);x.stroke();}
 else{const w=70;x.fillRect(cx-w,by-h*.62,2*w,h*.62);x.strokeRect(cx-w,by-h*.62,2*w,h*.62);
  x.fillRect(cx-w*1.2,by-h*.70,w*2.4,h*.08);x.strokeRect(cx-w*1.2,by-h*.70,w*2.4,h*.08);
  for(let i=0;i<3;i++){const y=by-h*(.70+.07*(i+1)),k=1-.15*i;x.fillRect(cx-w*k,y,2*w*k,h*.07);x.strokeRect(cx-w*k,y,2*w*k,h*.07);}
  x.beginPath();x.moveTo(cx,by-h*.91);x.lineTo(cx,by-h);x.stroke();}
 x.restore();}
function flames(cx,by,h,a,t){x.save();x.globalAlpha=a;for(let i=0;i<26;i++){const ph=i*1.7,X=cx-160+((i*67)%320),f=(Math.sin(t*9+ph)*.5+.5);
 const hh=(120+90*f)*(1+.6*Math.sin(i*2.3)),Y=by-((i*41)%Math.floor(h*.8));const g=x.createLinearGradient(0,Y,0,Y-hh);g.addColorStop(0,'rgba(224,83,61,.75)');g.addColorStop(.6,'rgba(216,140,60,.45)');g.addColorStop(1,'rgba(216,180,106,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(X-28,Y);x.quadraticCurveTo(X-10,Y-hh*.6,X+6*Math.sin(t*7+ph),Y-hh);x.quadraticCurveTo(X+14,Y-hh*.6,X+28,Y);x.fill();}x.restore();}
function sB(t){darkBg('kule');vignette();const u=sm(t1749-.05,t1749+.4,t);glowWord('1749',W/2,500,200,GOLD,u);
 tower(W/2,1380,700,sm(T('ahşap')-.2,T('ahşap')+.4,t),GOLD,true);text('AHŞAP GÖZETLEME KULESİ',W/2,640,40,'#e9dcc2','PS',600,'center',sm(T('gözetleme')-.1,T('gözetleme')+.3,t),4);}
function sC(t){darkBg('kule',.8);vignette();const f=sm(T('yandı.')-.6,T('yandı.')+.2,t);const sh=f*6*Math.sin(t*40);x.save();x.translate(sh,0);
 tower(W/2,1380,700,1-.5*f,GOLD,true);x.restore();flames(W/2,1380,700,f,t);glowWord('KULE DE YANDI',W/2,500,96,RED,sm(T('yandı.')-.15,T('yandı.')+.3,t));}
function sD(t){darkBg('kule',.84);vignette();flames(W/2,1500,600,.55,t);const u=sm(t1826-.05,t1826+.4,t);glowWord('1826',W/2,560,200,RED,u);
 text('YENİÇERİ YANLILARI',W/2,720,54,'#f3ece0','PS',600,'center',sm(T('Yeniçeri')-.1,T('Yeniçeri')+.3,t),5);
 glowWord('KUNDAK',W/2,960,130,RED,sm(tKun-.1,tKun+.3,t));}
function sE(t){bg('tw');const u=clamp((t-tIki)/(tGun-tIki));plate('tw',.8+.06*u,176,250,960);vignette();
 text('II. MAHMUD · 1828',W/2,250,58,GOLD,'PS',600,'center',sm(tIki-.1,tIki+.3,t),4);text('TAŞ KULE',W/2,330,44,'#e9dcc2','PS',600,'center',sm(T('taştan')-.1,T('taştan')+.3,t),6);
 const a=sm(t85-.1,t85+.3,t);x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=4;const y0=1420,y1=440+0*(1-a);x.beginPath();x.moveTo(860,y0);x.lineTo(860,y0-(y0-y1)*a);x.stroke();
 for(let i=0;i<=8;i++){const y=y0-(y0-y1)*i/8;if(y<y0-(y0-y1)*a)break;x.beginPath();x.moveTo(840,y);x.lineTo(880,y);x.stroke();}x.restore();
 glowWord('85 M',W/2+180,1300,120,GOLD,a);}
function topT(cx,cy,a,night,t,bas){x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=5;x.fillStyle=night?'rgba(20,16,12,.9)':'rgba(216,180,106,.15)';
 x.fillRect(cx-150,cy+200,300,600);x.strokeRect(cx-150,cy+200,300,600);x.fillRect(cx-185,cy+150,370,50);x.strokeRect(cx-185,cy+150,370,50);
 for(let i=0;i<3;i++){const w=140-i*20,y=cy+150-(i+1)*95;x.fillRect(cx-w,y,2*w,95);x.strokeRect(cx-w,y,2*w,95);}
 x.beginPath();x.moveTo(cx,cy-135);x.lineTo(cx,cy-260);x.stroke();x.restore();
 if(bas>0){x.save();x.globalAlpha=a*bas;x.strokeStyle='#cfc3ad';x.lineWidth=3;[-1,1].forEach(s=>{const X=cx+s*230,L=120+40*Math.sin(t*2+s);x.beginPath();x.moveTo(cx+s*120,cy+10);x.lineTo(X,cy+10);x.lineTo(X,cy+10+L);x.stroke();
  x.fillStyle='#8a6a3a';x.beginPath();x.ellipse(X,cy+40+L,38,30,0,0,7);x.fill();x.strokeStyle=GOLD;x.stroke();});x.restore();}}
function sF(t){const n=sm(tGece-.2,tGece+.5,t);x.fillStyle='#0b0907';x.fillRect(0,0,W,H);x.drawImage(blurred('kule'),0,0);x.fillStyle=`rgba(5,4,3,${.55+.35*n})`;x.fillRect(0,0,W,H);vignette();
 topT(W/2,700,1,n>.5,t,1-n);const l=sm(T('fenerler')-.1,T('fenerler')+.3,t);
 [[-260,RED],[0,'#f3ece0'],[260,'#5fbf6a']].forEach(([dx,c],i)=>{x.save();x.globalAlpha=l*(.75+.25*Math.sin(t*6+i));x.shadowColor=c;x.shadowBlur=60;x.fillStyle=c;x.beginPath();x.arc(W/2+dx,480,30,0,7);x.fill();x.restore();});
 text('GÜNDÜZ: SEPET',W/2,330,64,GOLD,'PS',600,'center',sm(tGun-.1,tGun+.3,t)*(1-n),5);text('GECE: RENKLİ FENER',W/2,330,64,GOLD,'PS',600,'center',n,5);}
function lamp(X,Y,c,a,lab,t){if(a<=0)return;x.save();x.globalAlpha=a;x.shadowColor=c;x.shadowBlur=90;x.fillStyle=c;x.beginPath();x.arc(X,Y,70+4*Math.sin(t*5),0,7);x.fill();x.restore();
 x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=4;x.strokeRect(X-60,Y-110,120,30);x.beginPath();x.moveTo(X,Y-110);x.lineTo(X,Y-160);x.stroke();x.restore();text(lab,X,Y+150,44,c,'PS',600,'center',a,3);}
function sG(t){darkBg('kule',.86);vignette();text('ATEŞ NEREDE?',W/2,400,66,'#e9dcc2','PS',600,'center',sm(tKir-.2,tKir+.2,t),6);
 lamp(220,900,RED,sm(tKir-.1,tKir+.3,t),'İSTANBUL',t);lamp(540,900,'#f3ece0',sm(tBey-.1,tBey+.3,t),'BEYOĞLU',t);lamp(860,900,'#5fbf6a',sm(tYes-.1,tYes+.3,t),'ANADOLU',t);}
function sH(t){bg('kule');const u=clamp((t-tPeki)/(tCun-tPeki));const R=plate('kule',1.5+.2*u,AF[0],AF[1]-40,1000,'sepia(.3) brightness(.35) contrast(1.3) hue-rotate(-10deg)');vignette();
 const a=sm(T('kırmızı')-.1,T('kırmızı')+.3,t);x.save();x.globalAlpha=a*(.8+.2*Math.sin(t*8));x.shadowColor=RED;x.shadowBlur=120;x.fillStyle=RED;x.beginPath();x.arc(W/2+(771-AF[0])*R.s,1000-(AF[1]-40-112)*R.s,40,0,7);x.fill();x.restore();
 glowWord('?',W/2,1150,220,GOLD,sm(T('nereye')-.1,T('nereye')+.3,t));}
function sI(t){bg('kule');const u=sm(tCun-.1,DUR-.15,t);const z=1.45-0.2*u;plate('kule',z,AF[0],AF[1],1000);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1749-.12,sB],[tAma-.12,sC],[t1826-.12,sD],[tIki-.12,sE],[tGun-.12,sF],[tKir-.12,sG],[tPeki-.12,sH],[tCun-.12,sI]];
