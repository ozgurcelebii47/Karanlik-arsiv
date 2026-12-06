// TIMES
const t66=T('66'),t1597=T("1597'de"),t1603=T("1603'te"),tOld=T('öldü.'),tSaf2=ws.filter(o=>o.w==='Safiye')[1].s,tBir=T('bırakıldı.'),tYar=T('Yarım'),tSonra=T('Sonra'),t1660=T('1660'),tTur=T('Turhan'),t1665=T("1665'te"),tPeki=T('Peki,');
// PLATE: W*1.0
// HL: YENİ|CAMİ|66|1597|1603|1660|1665|SAFİYE|TURHAN|HALİÇ
// IMGS: [['yc','tex/yc.jpg']]
// BODY

const YF=[230,330];
function hook(a){hookT(a,'YENİ CAMİ','BİTMESİ 66 YIL SÜRDÜ');}
function sA(t){bg('yc');const z=1.05+0.1*sm(0,t1597,t);plate('yc',z,YF[0]+80,YF[1]+40);vignette();hook(1-sm(2.4,3.1,t));
 const a=sm(t66-.05,t66+.3,t)*(1-sm(t1597-.4,t1597,t));glowWord('66 YIL',W/2,1420,120,GOLD,a);}
const Y0=1597,Y1=1665,TX0=140,TX1=940,TY=1180;const yx=y=>TX0+(y-Y0)/(Y1-Y0)*(TX1-TX0);
function timeline(t,upto,redFrom,a){x.save();x.globalAlpha=a;x.fillStyle='rgba(216,180,106,.25)';x.fillRect(TX0,TY-2,TX1-TX0,4);
 x.fillStyle=GOLD;x.fillRect(TX0,TY-3,yx(Math.min(upto,redFrom||upto))-TX0,6);if(redFrom&&upto>redFrom){x.fillStyle=RED;x.fillRect(yx(redFrom),TY-3,yx(upto)-yx(redFrom),6);}
 [[1597,GOLD],[1603,RED],[1660,RED],[1665,GOLD]].forEach(([y,c])=>{if(y>upto+.01)return;x.fillStyle=c;x.beginPath();x.arc(yx(y),TY,10,0,7);x.fill();x.restore();text(String(y),yx(y),TY+(y===1603||y===1665?52:-52),30,c,'PM',500,'center',a,2);x.save();x.globalAlpha=a;});x.restore();}
function sB(t){darkBg('yc');vignette();const u=sm(t1597,t1597+.5,t),k=1+.05*(t-t1597);x.save();x.translate(W/2,820);x.scale(k,k);glowWord('1597',0,0,230,GOLD,u);x.restore();
 text('SAFİYE SULTAN · TEMEL ATILIYOR',W/2,990,34,'#cfc3ad','PM',500,'center',u*.9,4);timeline(t,1597,0,u);}
function sC(t){darkBg('yc');vignette();const p=sm(t1603,t1603+.8,t);timeline(t,1597+6*p,0,1);
 const a=sm(tOld-.05,tOld+.3,t);glowWord('III. MEHMED ÖLDÜ',W/2,860,90,RED,a);}
function sD(t){bg('yc');const u=clamp((t-tSaf2)/(tYar-tSaf2));const g=sm(tBir-.2,tBir+.5,t);plate('yc',1.2+.1*u,YF[0]+120,YF[1]+200,900,`sepia(${.55-.4*g}) saturate(${1-.8*g}) brightness(${.7-.25*g}) contrast(1.2)`);vignette();
 text('ESKİ SARAY’A SÜRGÜN',W/2,1420,48,'#e9dcc2','PS',600,'center',sm(T('Saray\'a')-.05,T('Saray\'a')+.3,t),4);glowWord('DURDU',W/2,880,150,RED,g);}
function sE(t){bg('yc');const u=clamp((t-tYar)/(tSonra-tYar));plate('yc',1.6+.15*u,YF[0]+200,560,900,'grayscale(.85) brightness(.42) contrast(1.3)');vignette();
 x.fillStyle='rgba(20,18,16,.35)';x.fillRect(0,0,W,H);const p=sm(tYar+.3,tSonra-.3,t);timeline(t,1603+57*p,1603,1);text('YARIM ASIR TERK',W/2,1330,52,RED,'PS',600,'center',sm(T('yüzyıldan')-.1,T('yüzyıldan')+.3,t),4);}
function sF(t){bg('yc');const s=sm(T('yangını')-.3,T('yangını')+.4,t);plate('yc',1.3,YF[0]+120,YF[1]+260,900,'sepia(.7) brightness(.5) contrast(1.3)');
 x.save();x.globalCompositeOperation='screen';const f=.6+.4*Math.sin(t*23)*Math.sin(t*7);const g=x.createLinearGradient(0,1400,0,400);g.addColorStop(0,`rgba(255,110,30,${.55*s*f})`);g.addColorStop(1,'rgba(255,80,20,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
 for(let i=0;i<40;i++){const p=((t*.5+i*.071)%1);x.save();x.globalAlpha=s*(1-p);x.fillStyle=i%3?'#ffb060':'#ff6a2a';x.beginPath();x.arc((i*137)%W+Math.sin(p*9+i)*20,1400-p*900,2+i%3,0,7);x.fill();x.restore();}
 vignette();glowWord('1660',W/2,1420,120,RED,sm(t1660-.05,t1660+.3,t));}
function sG(t){bg('yc');const u=clamp((t-tTur)/(t1665-tTur));plate('yc',1.15-.08*u,YF[0]+60,YF[1]+60,900,'sepia(.45) brightness(.78) contrast(1.15)');vignette();
 const a=sm(tTur-.05,tTur+.3,t);text('TURHAN SULTAN',W/2,1410,60,GOLD,'PS',600,'center',a,5);}
function sH(t){darkBg('yc');vignette();const p=sm(t1665,t1665+.6,t);timeline(t,1660+5*p,0,1);
 glowWord('1665',W/2,820,220,GOLD,sm(t1665-.05,t1665+.3,t));text('İLK NAMAZ',W/2,990,40,'#e9dcc2','PS',600,'center',sm(T('namaz')-.1,T('namaz')+.3,t),6);}
function sI(t){bg('yc');const u=sm(tPeki-.1,DUR-.15,t);const z=1.25-0.2*u;plate('yc',z,YF[0]+80,YF[1]+40+120*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1597-.12,sB],[t1603-.12,sC],[tSaf2-.12,sD],[tYar-.12,sE],[tSonra-.12,sF],[tTur-.12,sG],[t1665-.12,sH],[tPeki-.12,sI]];
