// TIMES
const tHip=T("Hipodrom'daki"),tX=T('X.'),tVII=T('VII.'),tYal=T('yaldızlı'),tGun=T('Güneş'),tIsil=T('ışıldıyordu.'),t1204=T("1204'te"),tHac=T('Haçlılar'),tLev=T('Levhaları'),tSok=T('söktüler'),tEr=T('erittiler.'),tBug=T('Bugün'),tDel=T('delikler'),tCivi=T('çivi'),tPeki=T('Peki');
// PLATE: W*1.12
// HL: ÖRME|SÜTUN|ALTIN|1204|HAÇLILAR|BRONZ|YALDIZLI|ERİTTİLER|ÇİVİ|LEVHALARI
// IMGS: [['obe','tex/obe.jpg']]
// BODY

const CF=[745,380];
function hook(a){hookT(a,'ÖRME SÜTUN','ALTIN KAPLAMASI NEREDE?');}
function sA(t){bg('obe');const z=2.3+0.15*sm(0,tHip,t);plate('obe',z,CF[0],CF[1]);vignette();hook(1-sm(2.6,3.3,t));}
function sB(t){bg('obe');const u=clamp((t-tHip)/(tX-tHip));const P=plate('obe',1.2+.3*u,560+90*u,380);vignette();
 const X=W/2+(CF[0]-P.fx)*P.s,Y=P.cy+(CF[1]-P.fy)*P.s;const a=sm(tHip+.1,tHip+.5,t);x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=4;x.shadowColor=GOLD;x.shadowBlur=16;x.beginPath();x.ellipse(X,Y,60,200*P.s/1.4,0,0,7);x.stroke();x.restore();
 text('HİPODROM · ÖRME SÜTUN',W/2,1360,42,'#e9dcc2','PS',600,'center',a,5);}
const COL={X:540,base:1430,H:900,w0:120,w1:96,rows:16};
function colShape(){x.beginPath();x.moveTo(COL.X-COL.w0/2,COL.base);x.lineTo(COL.X-COL.w1/2,COL.base-COL.H);x.lineTo(COL.X+COL.w1/2,COL.base-COL.H);x.lineTo(COL.X+COL.w0/2,COL.base);x.closePath();}
function column(cover,fall,melt,t){x.save();colShape();const g=x.createLinearGradient(COL.X-60,0,COL.X+60,0);g.addColorStop(0,'#2a2520');g.addColorStop(.5,'#5a5045');g.addColorStop(1,'#1d1915');x.fillStyle=g;x.fill();
 x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=2;for(let r=1;r<COL.rows;r++){const y=COL.base-r*COL.H/COL.rows;x.beginPath();x.moveTo(COL.X-70,y);x.lineTo(COL.X+70,y);x.stroke();}colShape();x.clip();
 for(let r=0;r<COL.rows;r++){const k=r/COL.rows;if(k>cover)continue;const y0=COL.base-(r+1)*COL.H/COL.rows;const drop=clamp(fall*1.6-(1-k)*.6)*0;const fr=clamp((fall-(r*.037))*3);if(fr>=1)continue;
  const dy=fr*fr*700, sh=.75+.25*Math.sin(t*3+r*.8);x.save();x.translate(0,dy);x.globalAlpha=1-fr;const gg=x.createLinearGradient(COL.X-60,0,COL.X+60,0);gg.addColorStop(0,`rgba(150,110,40,${1})`);gg.addColorStop(.5,`rgba(${235*sh|0},${195*sh|0},${110*sh|0},1)`);gg.addColorStop(1,'rgba(120,85,30,1)');
  x.fillStyle=gg;x.fillRect(COL.X-70,y0+2,140,COL.H/COL.rows-4);x.restore();}
 x.restore();}
function sC(t){darkBg('obe');vignette();const a=sm(tX,tX+.4,t);x.save();x.globalAlpha=a;column(sm(tYal-.1,tGun-.3,t),0,0,t);x.restore();
 text('X. YÜZYIL',W/2,380,52,GOLD,'PS',600,'center',a,5);text('İMPARATOR VII. KONSTANTİNOS',W/2,450,34,'#cfc3ad','PM',500,'center',sm(tVII,tVII+.3,t),4);
 text('YALDIZLI BRONZ',W/2,540,46,GOLD,'PS',600,'center',sm(tYal,tYal+.3,t),4);}
function sD(t){darkBg('obe',.78);const s=sm(tGun,tGun+.6,t);x.save();x.globalCompositeOperation='screen';for(let i=0;i<14;i++){const an=-Math.PI/2+(i-6.5)*.12+Math.sin(t*.7)*.02;x.globalAlpha=.10*s;x.fillStyle='#ffd88a';x.beginPath();x.moveTo(COL.X,COL.base-COL.H/2);x.lineTo(COL.X+Math.cos(an-.03)*1400,COL.base-COL.H/2+Math.sin(an-.03)*1400);x.lineTo(COL.X+Math.cos(an+.03)*1400,COL.base-COL.H/2+Math.sin(an+.03)*1400);x.fill();}x.restore();
 column(1,0,0,t);x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(COL.X,COL.base-COL.H/2,20,COL.X,COL.base-COL.H/2,600);g.addColorStop(0,`rgba(255,200,110,${.35*s})`);g.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();vignette();}
function sE(t){darkBg('obe',.8);vignette();const f=sm(tLev,tSok+.8,t);column(1,f,0,t);
 glowWord('1204',W/2,380,140,RED,sm(t1204-.05,t1204+.3,t));text('HAÇLILAR',W/2,500,44,RED,'PS',600,'center',sm(tHac-.05,tHac+.3,t),6);
 text('“ALTIN SANDILAR”',W/2,600,40,'#e9dcc2','PS',600,'center',sm(T('sanıp')-.2,T('sanıp')+.2,t),3);}
function sF(t){darkBg('obe',.82);vignette();column(0,1,0,t);const m=sm(tEr-.1,tEr+.5,t);
 x.save();x.globalAlpha=m;const g=x.createRadialGradient(W/2,1560,10,W/2,1560,320);g.addColorStop(0,'rgba(255,150,40,.9)');g.addColorStop(.5,'rgba(200,60,20,.5)');g.addColorStop(1,'rgba(200,60,20,0)');x.fillStyle=g;x.beginPath();x.ellipse(W/2,1560,320,60,0,0,7);x.fill();
 for(let i=0;i<10;i++){const p=((t*.9+i*.1)%1);x.fillStyle='#ff9a3a';x.beginPath();x.arc(W/2-120+i*26,1100+p*440,7,0,7);x.fill();}x.restore();glowWord('ERİTİLDİ',W/2,520,130,RED,m);}
function sG(t){bg('obe');const u=clamp((t-tBug)/(tPeki-tBug));const P=plate('obe',3.0+.4*u,CF[0],CF[1]+40-40*u,900,'sepia(.55) brightness(.62) contrast(1.3)');vignette();
 const d=sm(tDel-.1,tDel+.6,t);for(let i=0;i<14;i++){const X=W/2+((i%2?1:-1)*(6+((i*37)%16)))*P.s/2.2,Y=P.cy+(((i*53)%220)-110)*P.s/1.4;x.save();x.globalAlpha=d*sm(tDel+i*.05,tDel+i*.05+.2,t);x.strokeStyle=GOLD;x.lineWidth=3;x.shadowColor=GOLD;x.shadowBlur=12;x.beginPath();x.arc(X,Y,13,0,7);x.stroke();x.restore();}
 text('ÇİVİ İZLERİ',W/2,1410,56,GOLD,'PS',600,'center',sm(tCivi-.1,tCivi+.3,t),4);}
function sH(t){bg('obe');const u=sm(tPeki-.1,DUR-.15,t);const z=2.9-0.6*u;plate('obe',z,CF[0],CF[1]);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tHip-.12,sB],[tX-.12,sC],[tGun-.12,sD],[t1204-.12,sE],[tEr-.12,sF],[tBug-.12,sG],[tPeki-.12,sH]];
