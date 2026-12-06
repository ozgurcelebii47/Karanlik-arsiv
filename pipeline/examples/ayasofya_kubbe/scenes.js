// TIMES
const t537=T("537"),t558=T("558"),tYik=T('yıkıldı.'),tYeni=T('Yeni'),t986=T("986"),tCok=T('çöküş.'),tOna=T('Onaran'),tTir=T('Tiridat.'),t1346=T('1346'),tKis=T('kısmı'),tGor=T('görünür'),tSonra=T('Sonra'),tPay=T('payandalar'),tPeki=T('Peki'),tCun=T('Çünkü');
// PLATE: W*1.25
// HL: AYASOFYA|537|558|986|1346|TİRİDAT|SİNAN|PAYANDALAR|ALTI|DEPREM
// IMGS: [['aya','tex/aya.jpg']]
// BODY
const AF=[516,250];
function hook(a){hookT(a,'AYASOFYA','KUBBESİ 3 KEZ ÇÖKTÜ');}
function sA(t){bg('aya');const z=1.15+0.1*sm(0,t537,t);plate('aya',z,AF[0],AF[1]+40);vignette();hook(1-sm(2.4,3.1,t));}
const YS=[537,558,986,1346],TX0=150,TX1=930,TY=1300;const yx=y=>TX0+(y-537)/(1346-537)*(TX1-TX0);
function tline(t,upto,a){x.save();x.globalAlpha=a;x.fillStyle='rgba(216,180,106,.25)';x.fillRect(TX0,TY-2,TX1-TX0,4);x.fillStyle=GOLD;x.fillRect(TX0,TY-3,yx(Math.min(upto,1346))-TX0,6);x.restore();
 YS.forEach((y,i)=>{if(y>upto+.01)return;x.save();x.globalAlpha=a;x.fillStyle=i?RED:GOLD;x.beginPath();x.arc(yx(y),TY,11,0,7);x.fill();x.restore();text(String(y),yx(y),TY+(i%2?54:-54),32,i?RED:GOLD,'PM',500,'center',a,2);});}
// dome diagram: 14 voussoir segments; fall(i) -> 0..1 drop progress
function dome(cx,cy,r,hk,a,fall,col){x.save();x.globalAlpha=a;x.fillStyle='rgba(216,180,106,.12)';x.strokeStyle=col||GOLD;x.lineWidth=4;
 x.fillRect(cx-r-40,cy,2*r+80,170);x.strokeRect(cx-r-40,cy,2*r+80,170);
 const n=14;for(let i=0;i<n;i++){const a0=Math.PI+i/n*Math.PI,a1=Math.PI+(i+1)/n*Math.PI;const f=fall?fall(i):0;const dy=f*f*520,rot=f*(i-6.5)*.08;
  if(f>=1)continue;x.save();x.globalAlpha=a*(1-f*.8);const mx=cx+Math.cos((a0+a1)/2)*r,my=cy+Math.sin((a0+a1)/2)*r*hk;x.translate(mx,my+dy);x.rotate(rot);x.translate(-mx,-my);
  x.beginPath();x.moveTo(cx+Math.cos(a0)*r,cy+Math.sin(a0)*r*hk);x.lineTo(cx+Math.cos(a1)*r,cy+Math.sin(a1)*r*hk);x.lineTo(cx+Math.cos(a1)*(r-34),cy+Math.sin(a1)*(r-34)*hk);x.lineTo(cx+Math.cos(a0)*(r-34),cy+Math.sin(a0)*(r-34)*hk);x.closePath();
  x.fillStyle='rgba(216,180,106,.35)';x.fill();x.stroke();x.restore();}
 x.restore();}
function sB(t){darkBg('aya');vignette();const u=sm(t537-.05,t537+.4,t);dome(W/2,980,300,.8,u,null);glowWord('537',W/2,560,190,GOLD,u);text('AÇILIŞ · JUSTINIANUS',W/2,690,34,'#cfc3ad','PM',500,'center',u*.9,4);tline(t,537,u);}
function sC(t){darkBg('aya');vignette();const sh=sm(t558,t558+.3,t)*(1-sm(tYik,tYik+.6,t));const j=sh*10*Math.sin(t*60);x.save();x.translate(j,0);
 const f=sm(tYik-.3,tYik+.9,t);dome(W/2,980,300,.8,1,i=>i>=8?clamp(f*1.4-(i-8)*.08):0);x.restore();
 const p=sm(t558,t558+.6,t);tline(t,537+21*p,1);glowWord('558',W/2,560,190,RED,sm(t558-.05,t558+.3,t));text('DOĞU TARAFI YIKILDI',W/2,690,40,RED,'PS',600,'center',sm(T('doğu')-.1,T('doğu')+.3,t),4);}
function sD(t){darkBg('aya');vignette();const u=sm(tYeni,T('kuruldu.'),t);
 x.save();x.setLineDash([12,10]);x.strokeStyle='rgba(216,180,106,.45)';x.lineWidth=3;x.beginPath();x.ellipse(W/2,980,300,300*.8,0,Math.PI,2*Math.PI);x.stroke();x.restore();
 dome(W/2,980,300,.8+.25*u,1,null);const a=sm(T('altı')-.1,T('altı')+.3,t);
 glowWord('+6 METRE',W/2,470,110,GOLD,a);text('YENİ KUBBE · 562',W/2,580,36,'#cfc3ad','PM',500,'center',sm(tYeni-.1,tYeni+.3,t),4);tline(t,558,1);}
function sE(t){bg('aya');const sh=sm(t986,t986+.2,t)*(1-sm(tCok+.2,tCok+.8,t));x.save();x.translate(sh*14*Math.sin(t*55),sh*8*Math.cos(t*47));
 plate('aya',1.4,AF[0],AF[1]+20,900,'grayscale(.8) brightness(.5) contrast(1.3)');x.restore();vignette();
 glowWord('986',W/2,1330,150,RED,sm(t986-.05,t986+.3,t));text('YİNE ÇÖKÜŞ',W/2,1450,48,RED,'PS',600,'center',sm(tCok-.1,tCok+.3,t),4);}
function sF(t){darkBg('aya',.78);vignette();dome(W/2,1000,300,1.05,.55,null,'rgba(216,180,106,.6)');
 const a=sm(tTir-.1,tTir+.3,t);glowWord('TİRİDAT',W/2,620,140,GOLD,a);text('ERMENİ MİMAR',W/2,480,42,'#e9dcc2','PS',600,'center',sm(T('Ermeni')-.1,T('Ermeni')+.3,t),6);tline(t,986,1);}
function sG(t){darkBg('aya');vignette();const f=sm(tKis-.2,tKis+.8,t);dome(W/2,1000,300,1.05,1,i=>(i>=9&&i<=11)?clamp(f*1.3-(i-9)*.1):0);
 const p=sm(t1346,t1346+.6,t);tline(t,986+360*p,1);glowWord('1346',W/2,450,170,RED,sm(t1346-.05,t1346+.3,t));
 glowWord('?',W/2,860,180,GOLD,sm(tGor-.05,tGor+.4,t));text('GÖRÜNÜR BİR SEBEP YOK',W/2,580,38,'#e9dcc2','PS',600,'center',sm(tGor,tGor+.3,t),4);}
function sH(t){bg('aya');const u=clamp((t-tSonra)/(tPeki-tSonra));plate('aya',1.25+.1*u,AF[0],AF[1]+150,900,'sepia(.5) brightness(.65) contrast(1.2)');vignette();
 text('MİMAR SİNAN',W/2,1360,70,GOLD,'PS',600,'center',sm(T('Mimar')-.1,T('Mimar')+.3,t),5);text('DEV PAYANDALAR',W/2,1450,44,'#e9dcc2','PS',600,'center',sm(tPay-.1,tPay+.3,t),5);}
function sI(t){darkBg('aya',.82);vignette();const a=sm(tPeki-.1,tPeki+.3,t);x.save();x.globalAlpha=a;x.strokeStyle=RED;x.lineWidth=4;x.shadowColor=RED;x.shadowBlur=14;x.beginPath();
 for(let X=60;X<=1020;X+=4){const k=X/1020;const amp=(k>.45&&k<.75?150*Math.exp(-Math.pow((k-.6)/.07,2)):12)*Math.sin(X*.21+t*14)*(.6+.4*Math.sin(X*.05));X===60?x.moveTo(X,1000+amp):x.lineTo(X,1000+amp);}x.stroke();x.restore();
 glowWord('SIRADAKİ DEPREM?',W/2,640,92,GOLD,sm(T('büyük')-.1,T('büyük')+.3,t));text('DAYANACAK MI?',W/2,1300,56,RED,'PS',600,'center',sm(T('dayanacak')-.1,T('dayanacak')+.3,t),5);}
function sJ(t){bg('aya');const u=sm(tCun-.1,DUR-.15,t);const z=1.35-0.2*u;plate('aya',z,AF[0],AF[1]+40+120*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t537-.12,sB],[t558-.12,sC],[tYeni-.12,sD],[t986-.12,sE],[tOna-.12,sF],[t1346-.12,sG],[tSonra-.12,sH],[tPeki-.12,sI],[tCun-.12,sJ]];
