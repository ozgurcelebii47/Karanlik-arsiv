// TIMES
const tFet=T('Fetihten'),tFat=T('Fatih'),tTas=T('taştan'),tBed=T('bedesten'),tKir=T('Kiraları'),tAya=T("Ayasofya'ya"),tCev=T('Çevresine'),tSok=T('sokakların'),tKpn=T('kapandı'),tCrs=T('Çarşı'),tYan=T('yandı'),t1894=T("1894'te"),tDep=T('deprem'),tOna=T('Onarımı'),tDort=T('dört'),tBug=T('Bugün'),tAlt=T('altmıştan'),tPeki=T('Peki'),tBuy=T('büyüdü?'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: CAMİYE|BEDESTEN|AYASOFYA'YA|YANDI|1894'TE|DEPREM|ALTMIŞTAN|BÜYÜDÜ\?
// IMGS: [['kc','tex/kc.jpg']]
// BODY
const TF=[560,430];const COL='sepia(.6) brightness(.78) contrast(1.15)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('KAPALIÇARŞI',W/2,290,112,GOLD,'PS',600,'center',a,8);text('BİR CAMİ İÇİN Mİ KURULDU?',W/2,410,58,'#f3ece0','PS',600,'center',a,3);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function bedesten(cx,cy,u,col,a){if(a<=0)return;const bw=600,bh=340;x.save();x.globalAlpha=a;const hh=bh*ease(clamp(u));x.fillStyle=col;x.fillRect(cx-bw/2,cy-hh,bw,hh);
 x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=4;x.strokeRect(cx-bw/2,cy-hh,bw,hh);
 for(let i=0;i<5;i++){const d=clamp(u*6-1-i*.4);if(d<=0)continue;const X=cx-bw/2+60+i*120;x.beginPath();x.arc(X,cy-bh,52*d,Math.PI,0);x.fill();x.stroke();}
 x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.moveTo(cx-55,cy);x.lineTo(cx-55,cy-150*clamp(u));x.arc(cx,cy-150*clamp(u),55,Math.PI,0);x.lineTo(cx+55,cy);x.fill();x.restore();}
function sA(t){bg('kc');const z=1.08+0.08*sm(0,tFet,t);plate('kc',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.4,3.0,t));}
function sB(t){darkBg('kc');vignette();text('FETİHTEN HEMEN SONRA',W/2,300,58,'#f3ece0','PS',600,'center',sm(tFet-.1,tFet+.3,t),4);text('FATİH SULTAN MEHMED',W/2,560,50,'#f3ece0','PS',600,'center',sm(tFat-.1,tFat+.3,t),4);
 bedesten(W/2,1150,(t-tFet-.3)/2.4,'#8a7a62',1);pill('TAŞTAN BİR BEDESTEN',W/2,430,52,GOLD,sm(tBed-.1,tBed+.3,t));}
function coins(t,a){if(a<=0)return;for(let i=0;i<10;i++){const r=((t-tKir)*0.9+i/10)%1;if(t<tKir)continue;const X=220+r*640,Y=1000-Math.sin(r*Math.PI)*260;
 x.save();x.globalAlpha=a*Math.sin(r*Math.PI);x.fillStyle=GOLD;x.beginPath();x.ellipse(X,Y,30,30,0,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=3;x.stroke();x.restore();}}
function dome(cx,cy,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#b9a37a';x.beginPath();x.arc(cx,cy,120,Math.PI,0);x.fill();x.fillRect(cx-180,cy,360,150);
 [[-230],[230]].forEach(([d])=>{x.fillRect(cx+d-14,cy-260,28,410);x.beginPath();x.moveTo(cx+d-14,cy-260);x.lineTo(cx+d,cy-330);x.lineTo(cx+d+14,cy-260);x.fill();});x.restore();}
function sC(t){darkBg('kc');vignette();const a=sm(tKir-.1,tKir+.3,t);text('KİRALAR',W/2,300,66,'#f3ece0','PS',600,'center',a,6);glowWord('AYASOFYA',W/2,430,140,GOLD,sm(tAya-.1,tAya+.3,t));
 x.save();x.globalAlpha=a;x.fillStyle='#8a7a62';x.fillRect(110,1080,240,150);for(let i=0;i<3;i++){x.beginPath();x.arc(150+i*80,1080,34,Math.PI,0);x.fill();}x.restore();
 dome(800,1080,sm(tAya-.1,tAya+.3,t));coins(t,a);}
function sD(t){bg('kc');const u=clamp((t-tCev)/(tCrs-tCev));plate('kc',1.3+.35*u,650,470,1000,COL);vignette();
 text('DÜKKÂNLAR EKLENDİ',W/2,300,62,'#f3ece0','PS',600,'center',sm(tCev-.1,tCev+.3,t),4);pill('ÜSTÜ KAPANDI',W/2,430,60,GOLD,sm(tKpn-.15,tKpn+.25,t));}
function flames(t,a){if(a<=0)return;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const X=60+i*75+Math.sin(t*3+i)*12;const h=380+160*Math.sin(t*7+i*1.7);
 const g=x.createLinearGradient(0,1420,0,1420-h);g.addColorStop(0,`rgba(224,83,61,${.55*a})`);g.addColorStop(.6,`rgba(216,150,60,${.25*a})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;
 x.beginPath();x.moveTo(X-60,1420);x.quadraticCurveTo(X-30,1420-h*.6,X,1420-h);x.quadraticCurveTo(X+30,1420-h*.6,X+60,1420);x.fill();}x.restore();}
function sE(t){bg('kc');plate('kc',1.5,560,520,1000,'sepia(.8) brightness(.45) contrast(1.3)');vignette();const a=sm(tCrs-.1,tCrs+.3,t);flames(t,a);
 text('ÇARŞI',W/2,300,66,'#f3ece0','PS',600,'center',a,6);glowWord('DEFALARCA YANDI',W/2,430,100,RED,sm(tYan-.2,tYan+.2,t));}
function sF(t){bg('kc');const sh=Math.max(0,1-Math.abs(t-tDep-.3)*1.6);const j=sh*18*Math.sin(t*60);x.save();x.translate(j,j*.6);plate('kc',1.25,600,480,1000,COL);x.restore();vignette();
 glowWord('1894',W/2,330,180,GOLD,sm(t1894-.05,t1894+.35,t));stamp('DEPREM',1000,sm(tDep-.15,tDep+.2,t),100);
 pill('ONARIM ≈ 4 YIL',W/2,520,52,GOLD,sm(tOna-.1,tOna+.3,t));}
function maze(t,a){if(a<=0)return;x.save();x.globalAlpha=a*.85;x.strokeStyle=GOLD;x.lineWidth=6;x.lineCap='round';const r=new Array(60).fill(0).map((_,i)=>Math.abs(Math.sin(i*12.9898)*43758.5453)%1);
 const n=Math.floor(clamp((t-tBug)/1.8)*60);for(let i=0;i<n;i++){const gx=i%10,gy=Math.floor(i/10);const X=140+gx*89,Y=720+gy*110;x.beginPath();if(r[i]<.5){x.moveTo(X,Y);x.lineTo(X+89,Y);}else{x.moveTo(X,Y);x.lineTo(X,Y+110);}x.stroke();}x.restore();}
function sG(t){darkBg('kc');vignette();const a=sm(tBug-.1,tBug+.3,t);text('BUGÜN',W/2,300,62,'#f3ece0','PS',600,'center',a,6);glowWord('60+ SOKAK',W/2,440,150,GOLD,sm(tAlt-.1,tAlt+.3,t));maze(t,a);}
function sP(t){bg('kc');const u=clamp((t-tPeki)/(tCun-tPeki));plate('kc',1.2+.15*u,TF[0],TF[1],1000,COL);vignette();
 text('PEKİ NEDEN BU KADAR',W/2,300,66,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),4);glowWord('BÜYÜDÜ?',W/2,430,130,GOLD,sm(tBuy-.5,tBuy-.1,t));}
function sZ(t){bg('kc');const u=sm(tCun-.1,DUR-.15,t);const z=1.3-0.22*u;plate('kc',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tFet-.12,sB],[tKir-.12,sC],[tCev-.12,sD],[tCrs-.12,sE],[t1894-.12,sF],[tBug-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
