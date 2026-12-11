// TIMES
const tMin=T('minarelerini'),tPad=T('padişah'),tFat=T('Fatih'),tAhs=T('ahşap'),t1574=T('1574'),tKal=T('kaldırıldı'),tGun=T('Güneybatı'),tTug=T('tuğla'),tIht=T('ihtimalle'),tBay=T('Bayezid'),tSel=T('Selim'),tEkl=T('eklendi'),tKuz=T('Kuzey'),tMur=T('Murad'),tPeki=T('Peki'),tDor=T('dört'),tAyn=T('aynısı'),tCun=T('Çünkü');
// PLATE: W*1.02
// HL: AYASOFYA|FATİH|AHŞAPTI|1574|TUĞLA|BAYEZİD|SELİM|MURAD|DÖRT
// IMGS: [['as','tex/as.jpg']]
// BODY
const TF=[500,345];
const MN=[[100,105,450],[250,12,440],[660,215,285],[915,105,390]];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('AYASOFYA',W/2,290,130,GOLD,'PS',600,'center',a,6);text('4 MİNARE, KAÇ PADİŞAH?',W/2,410,58,'#f3ece0','PS',600,'center',a,2);}
function marks(p,a,t){if(a<=0)return;x.save();x.strokeStyle=GOLD;x.lineWidth=5;x.setLineDash([14,10]);
 MN.forEach(([mx,top,bot],i)=>{const aa=clamp(a*3-i*.6);if(aa<=0)return;x.globalAlpha=aa*(.75+.25*Math.sin(t*5+i));const X=W/2+(mx-p.fx)*p.s,Y1=p.cy+(top-p.fy)*p.s,Y2=p.cy+(bot-p.fy)*p.s;
  x.strokeRect(X-28,Y1-18,56,Y2-Y1+36);});x.restore();}
function sA(t){bg('as');const z=1.0+0.08*sm(0,tFat,t);const p=plate('as',z,TF[0],TF[1],1000);vignette();marks(p,sm(tMin-.1,tPad+.4,t)*(1-sm(tFat-.4,tFat,t)),t);hook(1-sm(2.2,2.8,t));
 text('AYNI PADİŞAH DEĞİL',W/2,330,70,GOLD,'PS',600,'center',sm(2.6,3.0,t),4);}
// minaret icon: X centre, B base y, h height, kind 0 wood,1 brick,2 stone
function minaret(X,B,h,kind,a,t){if(a<=0)return;x.save();x.globalAlpha=a;const w=46,col=kind==0?'#a8743f':kind==1?RED:GOLD;
 x.fillStyle='rgba(20,16,12,.95)';x.strokeStyle=col;x.lineWidth=4;
 x.fillRect(X-w/2-10,B-60,w+20,60);x.strokeRect(X-w/2-10,B-60,w+20,60);
 x.fillRect(X-w/2,B-h,w,h-60);x.strokeRect(X-w/2,B-h,w,h-60);
 if(kind==1){x.lineWidth=2;for(let Y=B-80;Y>B-h;Y-=22){x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X+w/2,Y);x.stroke();}x.lineWidth=4;}
 if(kind==0){x.lineWidth=2;for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(X+k*12,B-60);x.lineTo(X+k*12,B-h);x.stroke();}x.lineWidth=4;}
 const sy=B-h*.62;x.fillRect(X-w/2-14,sy-10,w+28,20);x.strokeRect(X-w/2-14,sy-10,w+28,20);
 x.beginPath();x.moveTo(X-w/2-4,B-h);x.lineTo(X,B-h-110);x.lineTo(X+w/2+4,B-h);x.closePath();x.fill();x.stroke();x.restore();}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function sB(t){darkBg('as');vignette();const a=sm(tFat-.1,tFat+.3,t);
 text('FATİH DÖNEMİ',W/2,330,74,GOLD,'PS',600,'center',a,5);text('İLK MİNARE',W/2,430,50,'#f3ece0','PS',600,'center',a,4);
 const gone=sm(tKal-.1,tKal+.5,t);minaret(W/2,1300,440,0,a*(1-.65*gone),t);pill('AHŞAP',W/2,1360,50,'#c8925a',sm(tAhs-.15,tAhs+.25,t));
 glowWord('1574',W/2,580,150,GOLD,sm(t1574-.05,t1574+.35,t));text('TAMİRİNDE',W/2,680,46,'#f3ece0','PS',600,'center',sm(t1574+.3,t1574+.7,t),4);
 if(gone>0){x.save();x.globalAlpha=gone;x.strokeStyle=RED;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(W/2-170,800);x.lineTo(W/2+170,1280);x.moveTo(W/2+170,800);x.lineTo(W/2-170,1280);x.stroke();x.restore();
  pill('KALDIRILDI',W/2,1460,54,RED,gone);}}
// row of the four standing minarets, built up one reign at a time
const RX=[170,410,670,910];
function row(t){const b=sm(tTug-.15,tTug+.3,t),s=sm(tSel-.15,tSel+.3,t),m=sm(tMur-.25,tMur+.2,t);
 minaret(RX[0],1250,470,1,b,t);pill('II. BAYEZİD',RX[0],1330,34,RED,b*sm(tBay-.15,tBay+.25,t));
 minaret(RX[1],1250,470,2,s,t);pill('II. SELİM',RX[1],1400,34,GOLD,s);
 minaret(RX[2],1250,470,2,m,t);minaret(RX[3],1250,470,2,m,t);pill('III. MURAD',(RX[2]+RX[3])/2,1330,34,GOLD,m);
 if(m>0){x.save();x.globalAlpha=m;x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.moveTo(RX[2],1290);x.lineTo(RX[2],1300);x.lineTo(RX[3],1300);x.lineTo(RX[3],1290);x.stroke();x.restore();}}
function sC(t){darkBg('as');vignette();row(t);
 const a=sm(tGun-.1,tGun+.3,t),k=1-sm(tSel-.3,tSel,t);text('GÜNEYBATIDAKİ',W/2,320,60,'#f3ece0','PS',600,'center',a*k,4);text('TUĞLA MİNARE',W/2,420,84,RED,'PS',600,'center',sm(tTug-.1,tTug+.3,t)*k,5);
 text('BÜYÜK İHTİMALLE',W/2,520,44,GOLD,'PS',600,'center',sm(tIht-.2,tIht+.2,t)*k,4);
 const s=sm(tSel-.1,tSel+.3,t)*(1-sm(tKuz-.3,tKuz,t));text('+1 MİNARE',W/2,380,96,GOLD,'PS',600,'center',s,5);
 const m=sm(tKuz-.1,tKuz+.3,t);text('KUZEYDE',W/2,320,60,'#f3ece0','PS',600,'center',m,4);text('+2 MİNARE',W/2,430,96,GOLD,'PS',600,'center',m,5);}
function sE(t){bg('as');const u=clamp((t-tPeki)/(tCun-tPeki));const p=plate('as',1.05+.12*u,TF[0],TF[1],1000);vignette();marks(p,sm(tDor-.2,tDor+.4,t),t);
 text('4 MİNARE',W/2,330,96,GOLD,'PS',600,'center',sm(tPeki-.1,tPeki+.3,t),6);text('NEDEN BİRBİRİNE BENZEMİYOR?',W/2,450,48,'#f3ece0','PS',600,'center',sm(tAyn-.4,tAyn,t),3);}
function sG(t){bg('as');const u=sm(tCun-.1,DUR-.15,t);const z=1.17-0.17*u;plate('as',z,TF[0],TF[1],1000);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tFat-.12,sB],[tGun-.12,sC],[tPeki-.12,sE],[tCun-.12,sG]];
