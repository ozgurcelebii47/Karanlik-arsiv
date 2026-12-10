// TIMES
const t16=T('XVI.'),tKan=T('Kanuni'),tRus=T('Rüstem'),tMim=T('Mimar'),tTah=T('Tahtakale'),tSin=ws.find(o=>o.w==='Sinan').s,tTon=T('tonozlu'),tDep=T('depolar'),tCam=T('camiyi'),tYuk=T('yüksek'),tAsa=T('Aşağıdaki'),tKir=T('kirası'),tYuka=T('yukarıdaki'),tIc=T('İçeride'),t2300=T('2.300'),t80=T('80'),tPeki=T('Peki'),tCar=T('çarşıdan'),tGor=T('göremiyor'),tCun=T('Çünkü');
// PLATE: W*1.0
// HL: RÜSTEM|PAŞA|SİNAN|SİNAN'A|DÜKKÂNLARIN|DÜKKÂNLAR|TONOZLU|DEPOLAR|TERASA|KİRASI|İZNİK|2.300|80|XVI.|TAHTAKALE
// IMGS: [['rp','tex/rp.jpg']]
// BODY
const TF=[298,420];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('RÜSTEM PAŞA',W/2,290,118,GOLD,'PS',600,'center',a,4);text('BU CAMİ NEREDE DURUYOR?',W/2,410,58,'#f3ece0','PS',600,'center',a,2);}
function sA(t){bg('rp');const z=1.5+0.12*sm(0,t16,t);plate('rp',z,TF[0],TF[1],900);vignette();hook(1-sm(2.4,3.0,t));}
function sB(t){bg('rp');const u=clamp((t-t16)/(tSin-t16));plate('rp',1.05+.2*u,380,480,900,'sepia(.6) brightness(.45) contrast(1.2)');vignette();
 const a1=sm(t16-.05,t16+.35,t)*(1-sm(tMim-.3,tMim,t));glowWord('XVI. YÜZYIL',W/2,470,120,GOLD,a1);
 const a2=sm(tKan-.1,tKan+.3,t)*(1-sm(tMim-.3,tMim,t));text("KANUNİ'NİN DAMADI",W/2,640,54,'#f3ece0','PS',600,'center',a2,5);text('RÜSTEM PAŞA',W/2,740,96,GOLD,'PS',600,'center',sm(tRus-.1,tRus+.3,t)*(1-sm(tMim-.3,tMim,t)),4);
 const a3=sm(tMim-.1,tMim+.3,t);text('MİMAR',W/2,470,54,'#f3ece0','PS',600,'center',a3,8);glowWord('SİNAN',W/2,580,140,GOLD,a3);
 const a4=sm(tTah-.1,tTah+.3,t);text('TAHTAKALE ÇARŞISI',W/2,1330,62,GOLD,'PS',600,'center',a4,5);}
// cross-section: shops row on street, vaulted depots below ground, mosque on terrace
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='6px';const w=x.measureText(s).width+50;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,6);}
function arch(x0,y0,w,h){x.beginPath();x.moveTo(x0,y0+h);x.lineTo(x0,y0+w/2);x.arc(x0+w/2,y0+w/2,w/2,Math.PI,0);x.lineTo(x0+w,y0+h);}
function section(t,shops,depots,mosque,lift){x.save();
 const GY=1240; // street level
 x.strokeStyle='rgba(243,236,224,.6)';x.lineWidth=4;x.beginPath();x.moveTo(30,GY);x.lineTo(W-30,GY);x.stroke();
 text('SOKAK',100,GY+34,30,'rgba(243,236,224,.7)','PS',600,'center',1,6);
 if(depots>0){x.globalAlpha=depots;x.fillStyle='rgba(216,180,106,.10)';x.fillRect(170,GY,740,130);x.strokeStyle=GOLD;x.lineWidth=3;
  for(let i=0;i<5;i++){arch(190+i*144,GY+18,120,104);x.stroke();}x.globalAlpha=1;pill('DEPOLAR',W/2,GY+70,38,GOLD,depots);}
 const TY=GY-200; // terrace level
 if(shops>0){x.globalAlpha=shops;x.fillStyle='rgba(216,180,106,.16)';x.fillRect(170,TY,740,200);x.strokeStyle=GOLD;x.lineWidth=4;x.strokeRect(170,TY,740,200);
  for(let i=0;i<5;i++){arch(190+i*144,TY+40,120,160);x.stroke();}x.globalAlpha=1;pill('DÜKKÂNLAR',W/2,TY+120,44,'#f3ece0',shops);}
 if(mosque>0){const dy=(1-mosque)*-260;x.save();x.globalAlpha=mosque;x.translate(0,dy);x.strokeStyle=GOLD;x.lineWidth=5;x.fillStyle='rgba(20,16,12,.85)';
  x.beginPath();x.rect(300,TY-200,480,200);x.fill();x.stroke();
  x.beginPath();x.arc(540,TY-200,170,Math.PI,0);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(540,TY-370);x.lineTo(540,TY-420);x.stroke();
  x.beginPath();x.rect(820,TY-470,34,470);x.fill();x.stroke();x.beginPath();x.moveTo(816,TY-470);x.lineTo(837,TY-560);x.lineTo(858,TY-470);x.closePath();x.fill();x.stroke();
  for(let i=0;i<4;i++){arch(330+i*112,TY-160,70,120);x.stroke();}
  x.restore();pill('CAMİ',W/2,TY-270+dy,46,GOLD,mosque);}
 if(lift>0){x.globalAlpha=lift;x.strokeStyle=RED;x.lineWidth=4;x.setLineDash([14,10]);x.beginPath();x.moveTo(140,TY);x.lineTo(940,TY);x.stroke();x.setLineDash([]);x.globalAlpha=1;
  text('TERAS',1000,TY-34,36,RED,'PS',600,'center',lift,4);}
 x.restore();}
function sC(t){darkBg('rp');vignette();const s=sm(tTon-.2,tTon+.4,t),d=sm(tDep-.2,tDep+.4,t),m=sm(tCam-.1,tCam+.7,t),l=sm(tYuk-.1,tYuk+.4,t);
 text('SİNAN ÖNCE',W/2,330,60,'#f3ece0','PS',600,'center',sm(tSin-.1,tSin+.3,t)*(1-m),5);text('ALTTAN BAŞLADI',W/2,420,60,GOLD,'PS',600,'center',sm(tSin-.1,tSin+.3,t)*(1-m),5);
 section(t,s,d,m,l);}
function coin(X,Y,a){x.save();x.globalAlpha=a;x.fillStyle=GOLD;x.shadowColor='rgba(216,180,106,.8)';x.shadowBlur=20;x.beginPath();x.arc(X,Y,16,0,7);x.fill();x.restore();}
function sD(t){darkBg('rp');vignette();section(t,1,1,1,0);const a=sm(tKir-.2,tKir+.3,t);
 text('KİRA',W/2,300,96,GOLD,'PS',600,'center',sm(tAsa-.1,tAsa+.3,t),8);text('DÜKKÂNLARDAN → CAMİYE',W/2,400,50,'#f3ece0','PS',600,'center',sm(tYuka-.2,tYuka+.3,t),3);
 if(a>0){for(let i=0;i<6;i++){const ph=((t-tKir)*0.7+i/6)%1;const X=230+i*124;const Y=1140-ph*420;coin(X,Y,a*Math.sin(Math.PI*ph));}}}
function sE(t){bg('rp');const u=clamp((t-tIc)/(tPeki-tIc));plate('rp',1.5+.6*u,600+100*u,470,900,'sepia(.15) brightness(.75) contrast(1.15)');vignette();
 const c=sm(t2300-.1,t2300+1.0,t);if(t>t2300-.15){x.fillStyle=`rgba(5,4,3,${.55*sm(t2300-.15,t2300+.2,t)})`;x.fillRect(0,300,W,300);
  glowWord('~'+Math.round(2300*c).toLocaleString('tr-TR'),W/2,410,150,GOLD,sm(t2300-.15,t2300+.2,t));text('İZNİK ÇİNİSİ',W/2,530,54,'#f3ece0','PS',600,'center',sm(T('İznik')-.2,T('İznik')+.2,t),6);}
 const d=sm(t80-.1,t80+.3,t);if(d>0){x.fillStyle=`rgba(5,4,3,${.55*d})`;x.fillRect(0,1240,W,240);glowWord('~80 DESEN',W/2,1360,110,GOLD,d);}}
function viewer(a){x.save();x.globalAlpha=a;x.strokeStyle='#f3ece0';x.lineWidth=5;const X=70,GY=1240;x.beginPath();x.arc(X,GY-120,16,0,7);x.stroke();
 x.beginPath();x.moveTo(X,GY-104);x.lineTo(X,GY-50);x.moveTo(X,GY-50);x.lineTo(X-16,GY);x.moveTo(X,GY-50);x.lineTo(X+16,GY);x.moveTo(X-20,GY-86);x.lineTo(X+20,GY-86);x.stroke();
 x.strokeStyle=RED;x.lineWidth=3;x.setLineDash([12,10]);x.beginPath();x.moveTo(X+20,GY-122);x.lineTo(170,GY-150);x.stroke();x.setLineDash([]);
 x.font='600 70px PS';x.fillStyle=RED;x.textAlign='center';x.textBaseline='middle';x.fillText('✕',175,GY-150);x.restore();}
function sF(t){darkBg('rp');vignette();const a=sm(tPeki-.1,tPeki+.3,t);
 section(t,1,0,1,0);
 viewer(sm(tCar-.1,tCar+.3,t));
 text('ÇARŞIDAN BAKINCA',W/2,330,62,'#f3ece0','PS',600,'center',a,4);glowWord('?',W/2,470,170,GOLD,sm(tGor-.1,tGor+.3,t));}
function sG(t){bg('rp');const u=sm(tCun-.1,DUR-.15,t);const z=1.85-0.35*u;plate('rp',z,TF[0],TF[1],900);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t16-.12,sB],[tSin-.12,sC],[tAsa-.12,sD],[tIc-.12,sE],[tPeki-.12,sF],[tCun-.12,sG]];
