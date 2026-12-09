// TIMES
const tFet=T('Fetihten'),tKoy=T('koydu.'),tEvl=T('Evliya'),tOsm=T('Osman'),tDol=T('dolduruldu'),tBah=T('bahçeye'),t1842=T("1842"),tAbd=T('Abdülmecid'),tMim=T('Mimarları'),tSar=T('Saray'),t1856=T('1856'),t110=T('110'),tPeki=T('Peki'),tDolma=T('Dolma'),tYani=T('yani'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: DOLMABAHÇE|DOLMA|BAHÇE|BAHÇESİ|DENİZDİ|KOYDU|KOY|DOLDURULDU|DOLDURULMUŞ|XVII|OSMAN|1842'DE|1856'DA|ABDÜLMECİD|BALYANLARDI|110
// IMGS: [['db','tex/db.jpg']]
// BODY
const TF=[690,225];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('DOLMABAHÇE',W/2,290,118,GOLD,'PS',600,'center',a,4);text('BU SARAY DENİZİN ÜSTÜNDE Mİ?',W/2,410,54,'#f3ece0','PS',600,'center',a,2);}
function sA(t){bg('db');const z=1.55+0.1*sm(0,tFet,t);plate('db',z,TF[0],TF[1],900);vignette();hook(1-sm(2.4,3.0,t));}
// schematic shore: land top-left, Bosphorus water bottom-right, small bay notch; fill 0..1
const BAY=[[300,980],[380,1080],[520,1150],[680,1140],[800,1060],[860,980]];
function shore(a,fill,lab){x.save();x.globalAlpha=a;x.fillStyle='rgba(40,70,80,.35)';x.fillRect(0,640,W,820);
 x.fillStyle='rgba(216,180,106,.10)';x.beginPath();x.moveTo(0,640);x.lineTo(W,640);x.lineTo(W,980);x.lineTo(860,980);BAY.slice().reverse().forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(0,980);x.closePath();x.fill();
 x.strokeStyle=GOLD;x.lineWidth=5;x.beginPath();x.moveTo(0,980);BAY.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(W,980);x.stroke();
 if(fill>0){x.save();x.beginPath();x.moveTo(300,980);BAY.forEach(p=>x.lineTo(p[0],p[1]));x.closePath();x.clip();const yT=1150-(170)*fill;x.fillStyle='rgba(216,180,106,.35)';x.fillRect(250,yT,700,300);
  x.strokeStyle='rgba(216,180,106,.7)';x.lineWidth=2;for(let i=-10;i<40;i++){x.beginPath();x.moveTo(250+i*24,yT);x.lineTo(250+i*24+120,yT+200);x.stroke();}x.restore();}
 x.globalAlpha=a*.7;x.strokeStyle='#9fc3c9';x.lineWidth=2;for(let i=0;i<5;i++){const yy=1250+i*40;x.beginPath();for(let X=100;X<1000;X+=10)x.lineTo(X,yy+6*Math.sin(X/40+i));x.stroke();}
 x.restore();text('BOĞAZ',W/2,1400,46,'#9fc3c9','PS',600,'center',a,10);text(lab,580,1050,52,fill>.5?GOLD:'#f3ece0','PS',600,'center',a,6);}
function sB(t){darkBg('db');vignette();const a=sm(tFet-.1,tFet+.4,t);text('FETİHTEN ÖNCE',W/2,470,72,GOLD,'PS',600,'center',a,5);shore(a,0,'KOY');}
function sC(t){darkBg('db');vignette();const o=sm(tOsm-.2,tOsm+.3,t);text("EVLİYA ÇELEBİ'YE GÖRE",W/2,400,52,'#f3ece0','PS',600,'center',sm(tEvl-.1,tEvl+.3,t),3);
 text('II. OSMAN',W/2,500,86,GOLD,'PS',600,'center',o,4);text('1618–1622',W/2,580,44,'#f3ece0','PS',600,'center',o,6);
 const f=sm(tDol-.3,tBah,t);shore(1,f,f>.5?'DOLDURULDU':'KOY');}
function sD(t){bg('db');const u=clamp((t-t1842)/(tSar-t1842));plate('db',1.35+.25*u,560+120*u,225,980,'sepia(.6) brightness(.55) contrast(1.2)');vignette();
 glowWord('1842',W/2,470,190,GOLD,sm(t1842-.05,t1842+.4,t));text('ABDÜLMECİD',W/2,640,64,'#f3ece0','PS',600,'center',sm(tAbd-.1,tAbd+.3,t)*(1-sm(tMim-.3,tMim,t)),6);
 text('YENİ SARAY',W/2,1400,56,GOLD,'PS',600,'center',sm(T('saray')-.2,T('saray')+.2,t)*(1-sm(tMim-.3,tMim,t)),6);
 text('MİMARLAR',W/2,600,44,'#f3ece0','PS',600,'center',sm(tMim-.1,tMim+.3,t),8);text('BALYANLAR',W/2,680,80,GOLD,'PS',600,'center',sm(tMim-.1,tMim+.3,t),5);}
function sE(t){bg('db');const u=clamp((t-tSar)/(tPeki-tSar));plate('db',1.9+.3*u,700,225,900);vignette();
 glowWord('1856',W/2,460,190,GOLD,sm(t1856-.05,t1856+.4,t));text('AÇILDI',W/2,620,58,'#f3ece0','PS',600,'center',sm(T('açıldı')-.2,T('açıldı')+.2,t),8);
 const c=sm(t110-.1,t110+1.2,t);if(t>t110-.15){x.fillStyle=`rgba(5,4,3,${.5*sm(t110-.15,t110+.2,t)})`;x.fillRect(0,1260,W,280);
  glowWord(Math.round(110000*c).toLocaleString('tr-TR')+' m²',W/2,1400,120,GOLD,sm(t110-.15,t110+.2,t));}}
function sF(t){darkBg('db',.8);vignette();const a=sm(tPeki-.1,tPeki+.3,t),d=sm(tDolma-.15,tDolma+.3,t),y=sm(tYani-.1,tYani+.4,t);
 text('ADI NEREDEN GELİYOR?',W/2,520,60,'#f3ece0','PS',600,'center',a,3);glowWord('?',W/2,860,240,GOLD,a*(1-d));
 glowWord('DOLMA',W/2,800,150,GOLD,d);glowWord('BAHÇE',W/2,960,150,GOLD,d);text('= DOLDURULMUŞ BAHÇE',W/2,1160,62,'#f3ece0','PS',600,'center',y,4);}
function sG(t){bg('db');const u=sm(tCun-.1,DUR-.15,t);const z=1.9-0.35*u;plate('db',z,TF[0],TF[1],900);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tFet-.12,sB],[tEvl-.12,sC],[t1842-.12,sD],[tSar-.12,sE],[tPeki-.12,sF],[tCun-.12,sG]];
