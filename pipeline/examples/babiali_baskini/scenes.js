// TIMES
const t23=T('23'),tBal=T('Balkan'),tHuk=T('Hükümetin'),tEnv=T('Enver'),tSil=T('Silahlar'),tSad=T('Sadrazam'),tAma=T('Ama'),tPeki=T('Peki'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: BÂBIÂLİ|1913|23|EDİRNE|ENVER|TALAT|50|NAZIM|KÂMİL|İSTİFA|DÜŞTÜ
// IMGS: [['po','tex/porte.jpg']]
// BODY
const AF=[450,380];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('BÂBIÂLİ BASKINI',W/2,290,104,GOLD,'PS',600,'center',a,3);text('BİR HÜKÜMET NASIL DEVRİLDİ?',W/2,405,52,'#f3ece0','PS',600,'center',a,2);}
function sA(t){bg('po');const z=1.15+0.1*sm(0,t23,t);plate('po',z,AF[0],AF[1],1000);vignette();hook(1-sm(2.4,3.1,t));}
function sB(t){darkBg('po',.8);vignette();const a=sm(t23-.1,t23+.3,t);const X=W/2-220,Y=520,w=440,h=520;
 x.save();x.globalAlpha=a;x.fillStyle='#e9dcc2';x.fillRect(X,Y,w,h);x.fillStyle=RED;x.fillRect(X,Y,w,110);x.restore();
 text('OCAK',W/2,Y+58,58,'#f3ece0','PS',600,'center',sm(T('Ocak')-.1,T('Ocak')+.3,t),8);text('23',W/2,Y+290,230,'#1a120a','PS',600,'center',a,0);
 text('1913',W/2,Y+460,64,'#3a2a1a','PS',600,'center',sm(T('1913')-.05,T('1913')+.3,t),6);}
const EX=540,EY=900;
function edirne(t,a,col,ring){x.save();x.globalAlpha=a;
 if(ring>0){for(let i=0;i<3;i++){const r=150+i*90+8*Math.sin(t*3+i);x.save();x.globalAlpha=a*ring*(.7-i*.18);x.strokeStyle=RED;x.lineWidth=5;x.setLineDash([22,16]);x.lineDashOffset=-t*40*(i%2?1:-1);x.beginPath();x.arc(EX,EY,r,0,7);x.stroke();x.restore();}}
 x.fillStyle=col;x.shadowColor=col;x.shadowBlur=40;x.beginPath();x.arc(EX,EY,34,0,7);x.fill();x.restore();text('EDİRNE',EX,EY+90,60,col,'PS',600,'center',a,6);}
function sC(t){darkBg('po',.84);vignette();const a=sm(tBal-.1,tBal+.3,t);text('BALKAN SAVAŞI',W/2,420,72,GOLD,'PS',600,'center',a,5);
 const e=sm(T('Edirne')-.1,T('Edirne')+.3,t);edirne(t,e,GOLD,sm(T('kuşatmada.')-.2,T('kuşatmada.')+.4,t));text('KUŞATMADA',W/2,1300,56,RED,'PS',600,'center',sm(T('kuşatmada.')-.1,T('kuşatmada.')+.3,t),6);}
function sD(t){darkBg('po',.84);vignette();edirne(t,1,GOLD,1);const a=sm(T('bırakacağı')-.1,T('bırakacağı')+.3,t);
 x.save();x.globalAlpha=a;x.fillStyle='rgba(5,4,3,.6)';x.fillRect(0,0,W,H);x.restore();glowWord('TESLİM Mİ?',W/2,560,120,RED,a);text('BARIŞ MASASINDA',W/2,420,46,'#e9dcc2','PS',600,'center',sm(tHuk-.1,tHuk+.3,t),6);}
// ~50 raiders converge on the gate
const DOOR=[446,420];
function sE(t){bg('po');const u=clamp((t-tEnv)/(tSil-tEnv));const R=plate('po',1.25+.15*u,AF[0],AF[1]+20,1000,'sepia(.5) brightness(.55) contrast(1.25)');vignette();
 const dx=W/2+(DOOR[0]-AF[0])*R.s,dy=1000+(DOOR[1]-AF[1]-20)*R.s;const p=sm(T('kişiyle')-.3,T('dalıyor.')+.3,t);
 for(let i=0;i<50;i++){const an=(i*2.399)%(Math.PI),rr=420+((i*53)%260);const sx=dx+Math.cos(an+Math.PI)*rr*.9*(i%2?1:-1),sy=dy+300+Math.abs(Math.sin(an))*rr*.5;
  const k=clamp(p*1.4-(i%10)*.04);const X=sx+(dx-sx)*k,Y=sy+(dy+60-sy)*k;x.save();x.globalAlpha=sm(T('yaklaşık')-.2,T('yaklaşık')+.3,t)*(1-sm(T('dalıyor.'),T('dalıyor.')+.5,t)*.7);x.fillStyle=RED;x.beginPath();x.arc(X,Y,9,0,7);x.fill();x.restore();}
 text('ENVER · TALAT',W/2,300,74,GOLD,'PS',600,'center',sm(tEnv-.1,tEnv+.3,t),5);text('~50 KİŞİ',W/2,400,56,RED,'PS',600,'center',sm(T('50')-.1,T('50')+.3,t),5);}
function sF(t){bg('po');plate('po',1.6,AF[0],AF[1]+40,1000,'sepia(.4) brightness(.28) contrast(1.3)');x.fillStyle=`rgba(5,4,3,${.55*sm(T('Harbiye')-.2,T('Harbiye')+.3,t)})`;x.fillRect(0,0,W,H);const fl=Math.pow(Math.max(0,Math.sin((t-tSil)*17)),3)*(1-sm(T('patlıyor,')+.3,T('Harbiye'),t));x.fillStyle=`rgba(255,235,200,${fl*.45})`;x.fillRect(0,0,W,H);vignette();
 glowWord('NAZIM PAŞA',W/2,800,120,RED,sm(T('Nazım')-.1,T('Nazım')+.3,t));text('HARBİYE NAZIRI',W/2,640,48,'#e9dcc2','PS',600,'center',sm(T('Harbiye')-.1,T('Harbiye')+.3,t),6);
 text('VURULDU',W/2,960,64,'#f3ece0','PS',600,'center',sm(T('vuruluyor.')-.1,T('vuruluyor.')+.3,t),10);}
function sG(t){darkBg('po',.84);vignette();const a=sm(tSad-.1,tSad+.3,t);const X=W/2-260,Y=520,w=520,h=700;
 x.save();x.globalAlpha=a;x.fillStyle='#e9dcc2';x.translate(W/2,Y+h/2);x.rotate(-.04);x.translate(-W/2,-(Y+h/2));x.fillRect(X,Y,w,h);
 const wr=sm(T('mektubu')-.2,T('yazdırılıyor.')+.6,t);x.strokeStyle='#3a2a1a';x.lineWidth=4;for(let i=0;i<9;i++){const L=clamp(wr*9-i);if(L<=0)break;x.beginPath();for(let k=0;k<=40*L;k++){const xx=X+50+k*(w-100)/40,yy=Y+150+i*55+5*Math.sin(k*1.7+i);k?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();}
 x.restore();text('İSTİFA',W/2,Y+80,64,RED,'PS',600,'center',sm(T('istifa')-.1,T('istifa')+.3,t),8);text('SADRAZAM KÂMİL PAŞA',W/2,400,52,GOLD,'PS',600,'center',sm(T('Kâmil')-.1,T('Kâmil')+.3,t),4);}
function sH(t){darkBg('po',.86);vignette();const d=sm(T('düştü.')-.2,T('düştü.')+.3,t);edirne(t,1,d>.5?RED:GOLD,1-d);
 text('İKİ AY SONRA',W/2,420,60,'#e9dcc2','PS',600,'center',sm(T('iki')-.1,T('iki')+.3,t),6);glowWord('26 MART 1913',W/2,560,96,RED,d);}
function sI(t){bg('po');const u=clamp((t-tPeki)/(tCun-tPeki));plate('po',1.5+.15*u,AF[0],AF[1]+30,1000,'sepia(.6) brightness(.45) contrast(1.25)');vignette();
 glowWord('?',W/2,1150,240,GOLD,sm(T('kurtardı?')-.1,T('kurtardı?')+.3,t));}
function sJ(t){bg('po');const u=sm(tCun-.1,DUR-.15,t);const z=1.4-0.25*u;plate('po',z,AF[0],AF[1],1000);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t23-.12,sB],[tBal-.12,sC],[tHuk-.12,sD],[tEnv-.12,sE],[tSil-.12,sF],[tSad-.12,sG],[tAma-.12,sH],[tPeki-.12,sI],[tCun-.12,sJ]];
