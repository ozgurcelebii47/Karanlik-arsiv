// TIMES
const tBu=T('Bu'),t1478=T("1478'de"),tFat=T('Fatih'),tUst=T('Üstteki'),tMal=T('mallar'),tAbd=T('Abdülaziz'),tYan=T('yandı'),tTer=T('teras'),t1950=T("1950'de"),tRes=T('resimlerden'),tGer=T('gerçekleşmedi'),tPeki=T('Peki'),tBos=T('boşluk'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: TOPKAPI|KÖŞK|KÖŞKTE|1478'DE|FATİH|ABDÜLAZİZ|YANDI|TERAS|1950'DE|GERÇEKLEŞMEDİ|BOŞLUK
// IMGS: [['bh','tex/bh.jpg']]
// BODY
const TF=[577,330];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('TOPKAPI',W/2,290,124,GOLD,'PS',600,'center',a,6);text('KAPININ ÜSTÜNDEKİ KÖŞK NEREDE?',W/2,410,50,'#f3ece0','PS',600,'center',a,2);}
function sA(t){bg('bh');const z=1.25+0.1*sm(0,tBu,t);plate('bh',z,TF[0],TF[1],1000);vignette();hook(1-sm(2.4,3.0,t));}
function sB(t){bg('bh');const u=clamp((t-tBu)/(tUst-tBu));plate('bh',1.0+.25*u,560,420,1000,'sepia(.6) brightness(.5) contrast(1.2)');vignette();
 glowWord('1478',W/2,400,190,GOLD,sm(t1478-.05,t1478+.4,t));text('FATİH SULTAN MEHMED',W/2,560,58,'#f3ece0','PS',600,'center',sm(tFat-.1,tFat+.3,t),4);
 text('BÂB-I HÜMÂYUN',W/2,1460,64,GOLD,'PS',600,'center',sm(tBu-.1,tBu+.3,t),6);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='5px';const w=x.measureText(s).width+50;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,5);}
// schematic gate: wall + portal block; kiosk on top (k: 0..1 opacity, burn 0..1), terrace railing r
function gate(k,burn,r,t){x.save();x.strokeStyle=GOLD;x.lineWidth=4;x.fillStyle='rgba(216,180,106,.10)';
 x.fillRect(60,940,960,360);x.strokeRect(60,940,960,360);
 x.fillStyle='rgba(20,16,12,.95)';x.fillRect(370,860,340,440);x.strokeRect(370,860,340,440);
 x.beginPath();x.moveTo(470,1300);x.lineTo(470,1110);x.quadraticCurveTo(470,1010,540,985);x.quadraticCurveTo(610,1010,610,1110);x.lineTo(610,1300);x.stroke();
 x.strokeStyle='rgba(243,236,224,.6)';x.lineWidth=3;x.beginPath();x.moveTo(20,1300);x.lineTo(1060,1300);x.stroke();
 if(k>0){const col=burn>0?`rgb(${216+(224-216)*burn|0},${180-(180-83)*burn|0},${106-(106-61)*burn|0})`:GOLD;x.globalAlpha=k;x.strokeStyle=col;x.lineWidth=5;x.fillStyle='rgba(20,16,12,.95)';
  x.fillRect(330,660,420,200);x.strokeRect(330,660,420,200);for(const i of [0,1,3,4]){x.strokeRect(355+i*80,705,50,90);}
  x.beginPath();x.moveTo(300,660);x.lineTo(540,540);x.lineTo(780,660);x.closePath();x.fill();x.stroke();
  if(burn>0){for(let i=0;i<9;i++){const fx=340+i*50,h=(60+50*Math.sin(t*9+i*1.7))*burn;x.globalAlpha=k*burn*.85;x.fillStyle=i%2?RED:'#f0a040';x.beginPath();x.moveTo(fx-24,860);x.quadraticCurveTo(fx-10,860-h*.6,fx,860-h*1.6);x.quadraticCurveTo(fx+10,860-h*.6,fx+24,860);x.fill();}}
  x.globalAlpha=1;}
 if(r>0){x.globalAlpha=r;x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.moveTo(60,940);x.lineTo(1020,940);x.stroke();
  for(let X=70;X<1020;X+=40){x.beginPath();x.moveTo(X,940);x.lineTo(X,905);x.stroke();}x.beginPath();x.moveTo(60,905);x.lineTo(1020,905);x.stroke();
  x.beginPath();x.moveTo(370,860);x.lineTo(710,860);x.stroke();for(let X=380;X<710;X+=34){x.beginPath();x.moveTo(X,860);x.lineTo(X,825);x.stroke();}x.beginPath();x.moveTo(370,825);x.lineTo(710,825);x.stroke();x.globalAlpha=1;}
 x.restore();}
function sC(t){darkBg('bh');vignette();const a=sm(tUst-.1,tUst+.4,t);gate(a,0,0,t);pill('KÖŞK',540,760,46,GOLD,a);
 text('İÇİNDE NE VARDI?',W/2,330,58,'#f3ece0','PS',600,'center',a*(1-sm(tMal-.3,tMal,t)),4);
 const m=sm(tMal-.15,tMal+.35,t);text('DEVLETİN EL KOYDUĞU',W/2,320,54,'#f3ece0','PS',600,'center',m,4);text('MALLAR',W/2,420,96,GOLD,'PS',600,'center',m,6);}
function sD(t){darkBg('bh');vignette();const b=sm(tYan-.4,tYan+.1,t),gone=sm(tYan+.3,tTer-.1,t),r=sm(tTer-.3,tTer+.3,t);
 gate(1-gone,b,r,t);pill('KÖŞK',540,760,46,b>.5?RED:GOLD,(1-gone));
 text('ABDÜLAZİZ DÖNEMİ',W/2,330,62,GOLD,'PS',600,'center',sm(tAbd-.1,tAbd+.3,t),4);
 glowWord('YANDI',W/2,450,120,RED,b*(1-r));pill('DÜZ TERAS',540,760,46,GOLD,r);}
function sE(t){bg('bh');const u=clamp((t-t1950)/(tPeki-t1950));plate('bh',1.15+.15*u,577,380,1000,'sepia(.8) brightness(.45) contrast(1.2)');vignette();
 glowWord('1950',W/2,420,190,GOLD,sm(t1950-.05,t1950+.4,t));text('ESKİ RESİMLERDEN YENİDEN YAPMA PLANI',W/2,580,40,'#f3ece0','PS',600,'center',sm(tRes-.2,tRes+.3,t),3);
 const g=sm(tGer-.1,tGer+.25,t);if(g>0){x.save();x.translate(W/2,1000);x.rotate(-.12);x.scale(1.3-.3*g,1.3-.3*g);x.globalAlpha=g;x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-380,-80,760,160);x.restore();
  x.save();x.translate(W/2,1000);x.rotate(-.12);text('GERÇEKLEŞMEDİ',0,0,84,RED,'PS',600,'center',g,4);x.restore();}}
function sF(t){bg('bh');const u=clamp((t-tPeki)/(tCun-tPeki));const p=plate('bh',1.5+.1*u,TF[0],250,1100);vignette();
 const X=ix=>W/2+(ix-p.fx)*p.s, Y=iy=>1100+(iy-p.fy)*p.s;const g=sm(tBos-.2,tBos+.4,t);
 if(g>0){x.save();x.globalAlpha=g*(.75+.2*Math.sin(t*6));x.strokeStyle=GOLD;x.lineWidth=6;x.setLineDash([16,12]);
  const l=X(410),r=X(725),b=Y(140),h=(r-l)*.35;x.strokeRect(l,b-h,r-l,h);x.beginPath();x.moveTo(l-30,b-h);x.lineTo((l+r)/2,b-h-h*.6);x.lineTo(r+30,b-h);x.stroke();x.restore();}
 text('KAPIYA BAKINCA',W/2,330,62,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),4);glowWord('?',W/2,(Y(140)-(X(725)-X(410))*.42),130,GOLD,g);}
function sG(t){bg('bh');const u=sm(tCun-.1,DUR-.15,t);const z=1.6-0.35*u;plate('bh',z,TF[0],TF[1],1000);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tBu-.12,sB],[tUst-.12,sC],[tAbd-.12,sD],[t1950-.12,sE],[tPeki-.12,sF],[tCun-.12,sG]];
