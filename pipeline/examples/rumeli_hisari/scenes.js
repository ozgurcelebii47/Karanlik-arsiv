// TIMES
const tDort=T('dört'),t1452=T('1452'),tFat=T('Fatih'),tEn=T('en'),tUc=T('Üç'),tSar=T('Saruca'),tHal=T('Halil'),tZag=T('Zağanos'),tKal=T('Kalenin'),tBk=T('Boğazkesen'),tGor=T('Görevi'),tKar=T('Karadeniz'),tDur=T('durdurmaktı'),tRiv=T('Rivayete'),tIsim=T('isim'),tBir=T('Bir'),tKus=T('kuşatma'),tKap=T('kapanmıştı'),tPeki=T('Peki'),tYar=T('yardım'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: RUMELİHİSARI|DÖRT|1452|FATİH|SARUCA|HALİL|ZAĞANOS|BOĞAZKESEN'Dİ|RİVAYETE|KARADENİZ'DEN
// IMGS: [['rh','tex/rh.jpg']]
// BODY
const TF=[520,390];const COL='saturate(1.0) brightness(.8) contrast(1.1)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('RUMELİHİSARI',W/2,290,112,GOLD,'PS',600,'center',a,5);text('BU KALE 4 AYDA NASIL YÜKSELDİ?',W/2,410,48,'#f3ece0','PS',600,'center',a,2);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function sA(t){bg('rh');const z=1.15+0.1*sm(0,t1452,t);plate('rh',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.3,2.9,t));
 const s=sm(tDort-.1,tDort+.3,t);glowWord('4 AY',W/2,1000,190,GOLD,s);}
function sB(t){bg('rh');const u=clamp((t-t1452)/(tUc-t1452));const p=plate('rh',1.25+.3*u,520,370,1000);vignette();
 const k=1-sm(tEn-.3,tEn,t);glowWord('1452',W/2,350,190,GOLD,sm(t1452-.05,t1452+.4,t)*k);text('FATİH SULTAN MEHMED',W/2,500,58,'#f3ece0','PS',600,'center',sm(tFat-.1,tFat+.3,t)*k,4);
 const d=sm(tEn-.1,tEn+.4,t);text('BOĞAZ\'IN EN DAR YERİ',W/2,330,64,GOLD,'PS',600,'center',d,4);
 if(d>0){const Y=p.cy+(370-p.fy)*p.s;x.save();x.globalAlpha=d*(.8+.2*Math.sin(t*6));x.strokeStyle=GOLD;x.lineWidth=6;x.setLineDash([18,12]);x.beginPath();x.moveTo(60,Y-60);x.lineTo(1020,Y+40);x.stroke();x.restore();}}
// schematic: three towers joined by walls, on a slope by the water
const TW=[[300,760,'SARUCA PAŞA'],[540,1250,'HALİL PAŞA'],[800,820,'ZAĞANOS PAŞA']];
function towers(as,t){x.save();x.strokeStyle='rgba(216,180,106,.55)';x.lineWidth=5;x.beginPath();x.moveTo(TW[0][0],TW[0][1]);x.lineTo(TW[1][0],TW[1][1]);x.lineTo(TW[2][0],TW[2][1]);x.lineTo(TW[0][0],TW[0][1]);x.stroke();
 x.fillStyle='rgba(80,140,170,.18)';x.fillRect(0,1330,W,120);x.restore();text('BOĞAZ',W/2,1395,40,'rgba(150,190,210,.8)','PS',600,'center',1,10);
 TW.forEach(([X,Y,n],i)=>{const a=as[i];x.save();x.globalAlpha=.35+.65*a;x.fillStyle='rgba(20,16,12,.95)';x.strokeStyle=a>.5?GOLD:'rgba(216,180,106,.5)';x.lineWidth=6;x.beginPath();x.arc(X,Y,i==1?95:80,0,7);x.fill();x.stroke();x.restore();
  pill(n,X,Y+(i==1?-160:140),40,GOLD,a);});}
function sC(t){darkBg('rh');vignette();const a=sm(tUc-.1,tUc+.4,t);text('3 KULE · 3 VEZİR',W/2,330,74,'#f3ece0','PS',600,'center',a,4);
 towers([sm(tSar-.1,tSar+.3,t),sm(tHal-.1,tHal+.3,t),sm(tZag-.1,tZag+.3,t)],t);}
function ship(X,Y,s,col){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(-60,0);x.lineTo(60,0);x.lineTo(40,25);x.lineTo(-40,25);x.closePath();x.fill();x.beginPath();x.moveTo(0,-5);x.lineTo(0,-90);x.lineTo(45,-20);x.closePath();x.fill();x.restore();}
function sD(t){bg('rh');const u=clamp((t-tKal)/(tRiv-tKal));const p=plate('rh',1.1+.2*u,600,380,1000,COL);vignette();
 const k=1-sm(tGor-.3,tGor,t);text('İLK ADI',W/2,290,56,'#f3ece0','PS',600,'center',sm(tKal-.1,tKal+.3,t)*k,6);glowWord('BOĞAZKESEN',W/2,410,130,GOLD,sm(tBk-.1,tBk+.3,t)*k);
 const g=sm(tGor-.1,tGor+.3,t);text('KARADENİZ\'DEN GELEN GEMİLER',W/2,330,52,'#f3ece0','PS',600,'center',g,3);
 const sy=1000+(-120+260*clamp((t-tKar)/(tDur-tKar)))*1;const st=sm(tDur-.1,tDur+.3,t);
 if(g>0){x.save();x.globalAlpha=g;ship(W/2,Math.min(sy,1050),1.1,st>.5?RED:'#f3ece0');x.restore();}
 stamp('DUR!',760,st,90);}
function plan(a,t){if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=7;x.lineJoin='round';x.shadowColor='rgba(216,180,106,.6)';x.shadowBlur=25;
 const P=[[250,700],[420,640],[560,720],[700,660],[860,760],[820,980],[700,1120],[540,1260],[420,1150],[300,1040],[230,880]];x.beginPath();P.forEach(([X,Y],i)=>i?x.lineTo(X,Y):x.moveTo(X,Y));x.closePath();x.stroke();
 x.shadowBlur=0;x.fillStyle='rgba(20,16,12,.95)';[[250,700,70],[540,1260,90],[860,760,70]].forEach(([X,Y,r])=>{x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke();});x.restore();}
function sE(t){darkBg('rh');vignette();const a=sm(tRiv-.1,tRiv+.4,t);text('RİVAYETE GÖRE',W/2,300,70,GOLD,'PS',600,'center',a,6);
 text('YUKARIDAN BAKINCA',W/2,400,52,'#f3ece0','PS',600,'center',sm(tRiv+.6,tRiv+1,t),4);plan(sm(tRiv+.3,tRiv+1.2,t),t);
 glowWord('BİR İSİM?',W/2,960,96,'#f3ece0',sm(tIsim-.15,tIsim+.3,t)*(.85+.15*Math.sin(t*5)));}
function sF(t){bg('rh');const u=clamp((t-tBir)/(tCun-tBir));plate('rh',1.3+.2*u,500,385,1000,'sepia(.7) brightness(.55) contrast(1.2)');vignette();
 const k=1-sm(tPeki-.3,tPeki,t);text('1 YIL SONRA',W/2,300,60,'#f3ece0','PS',600,'center',sm(tBir-.1,tBir+.3,t)*k,5);glowWord('KUŞATMA',W/2,420,130,GOLD,sm(tKus-.1,tKus+.3,t)*k);
 stamp('BOĞAZ KAPALI',1000,sm(tKap-.1,tKap+.25,t)*k,74);
 const q=sm(tPeki-.1,tPeki+.3,t);text('ŞEHİR NEDEN',W/2,300,66,'#f3ece0','PS',600,'center',q,5);glowWord('YARDIM ALAMADI?',W/2,420,100,GOLD,sm(tYar-.1,tYar+.3,t));}
function sG(t){bg('rh');const u=sm(tCun-.1,DUR-.15,t);const z=1.45-0.3*u;plate('rh',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1452-.12,sB],[tUc-.12,sC],[tKal-.12,sD],[tRiv-.12,sE],[tBir-.12,sF],[tCun-.12,sG]];
