// TIMES
const tKop=T('köprüyü'),tVin=T('Vinci'),t1502=T('1502'),tBay=T('Bayezid'),tHal=T('Haliç'),tLeo2=T('padişaha')-.35,tMek=T('mektup'),tTek=T('Tek'),t240=T('240'),tTas=T('taş'),tAlt=T('Altından'),tYel=T('yelkenli'),tHic=T('Köprü'),tYap=T('yapılmadı'),tMkt=T('Mektubun'),t1952=T("1952'de"),tTop=T('Topkapı'),tBil=T('Bilim'),tMod=T('modelini'),tAyk=T('ayakta'),tPeki=T('Peki'),tOnm=T('önemli'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: LEONARDO|VİNCİ|1502|BAYEZİD|HALİÇ'E|240|TOPKAPI|1952'DE|AYAKTA|YAPILMADI
// IMGS: [['gk','tex/gk.jpg']]
// BODY
const TF=[560,300];const COL='saturate(1.0) brightness(.8) contrast(1.1)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('LEONARDO DA VİNCİ',W/2,290,92,GOLD,'PS',600,'center',a,4);text('HALİÇ\'E KÖPRÜ Mİ ÇİZDİ?',W/2,410,56,'#f3ece0','PS',600,'center',a,2);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function sA(t){bg('gk');const z=1.15+0.1*sm(0,t1502,t);plate('gk',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.3,2.9,t));}
function sB(t){bg('gk');const u=clamp((t-t1502)/(tLeo2-t1502));const p=plate('gk',1.3+.3*u,600,250,1000);vignette();
 glowWord('1502',W/2,350,190,GOLD,sm(t1502-.05,t1502+.4,t));text('SULTAN II. BAYEZİD',W/2,500,60,'#f3ece0','PS',600,'center',sm(tBay-.1,tBay+.3,t),4);
 const h=sm(tHal-.1,tHal+.3,t);pill('HALİÇ',W/2,p.cy+(300-p.fy)*p.s,56,GOLD,h);}
function letter(a,t){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(W/2,960);x.rotate(-.04);x.fillStyle='#d9c79e';x.fillRect(-300,-380,600,760);x.strokeStyle='#8a6a3a';x.lineWidth=4;x.strokeRect(-300,-380,600,760);
 x.strokeStyle='rgba(70,50,25,.7)';x.lineWidth=5;for(let i=0;i<13;i++){const L=380+((i*97)%140);const r=clamp((t-tLeo2-.3)*3-i*.3);x.beginPath();x.moveTo(240,-300+i*50);x.lineTo(240-L*r,-300+i*50);x.stroke();}
 x.restore();}
function sC(t){darkBg('gk');vignette();text('LEONARDO PADİŞAHA',W/2,300,62,'#f3ece0','PS',600,'center',sm(tLeo2-.1,tLeo2+.3,t),4);glowWord('MEKTUP YAZDI',W/2,410,100,GOLD,sm(tMek-.1,tMek+.3,t));letter(sm(tLeo2,tLeo2+.5,t),t);}
// single flattened stone arch across the water
function arch(a,stones,t){if(a<=0)return;x.save();x.globalAlpha=a;const L=70,R=1010,B=1250,Hh=330;
 x.fillStyle='rgba(80,140,170,.22)';x.fillRect(0,B,W,170);
 x.strokeStyle=GOLD;x.lineWidth=7;x.beginPath();x.moveTo(L,B);x.quadraticCurveTo(W/2,B-2*Hh,R,B);x.stroke();
 x.lineWidth=5;x.beginPath();x.moveTo(L-40,B-60);x.quadraticCurveTo(W/2,B-2*Hh-80,R+40,B-60);x.stroke();
 if(stones>0){x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=3;const n=24;for(let i=1;i<n;i++){if(i/n>stones)break;const u=i/n;const X1=(1-u)*(1-u)*L+2*(1-u)*u*W/2+u*u*R,Y1=(1-u)*(1-u)*B+2*(1-u)*u*(B-2*Hh)+u*u*B;
  const X2=(1-u)*(1-u)*(L-40)+2*(1-u)*u*W/2+u*u*(R+40),Y2=(1-u)*(1-u)*(B-60)+2*(1-u)*u*(B-2*Hh-80)+u*u*(B-60);x.beginPath();x.moveTo(X1,Y1);x.lineTo(X2,Y2);x.stroke();}}
 x.restore();}
function ship(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#f3ece0';x.beginPath();x.moveTo(-60,0);x.lineTo(60,0);x.lineTo(40,25);x.lineTo(-40,25);x.closePath();x.fill();x.beginPath();x.moveTo(0,-5);x.lineTo(0,-150);x.lineTo(70,-25);x.closePath();x.fill();x.beginPath();x.moveTo(-5,-5);x.lineTo(-5,-120);x.lineTo(-55,-25);x.closePath();x.fill();x.restore();}
function sD(t){darkBg('gk');vignette();const a=sm(tTek-.1,tTek+.4,t);text('TEK KEMER',W/2,300,62,'#f3ece0','PS',600,'center',a,6);
 glowWord('240 METRE',W/2,420,110,GOLD,sm(t240-.1,t240+.3,t));arch(a,sm(tTas-.1,tTas+.8,t),t);
 const d=sm(t240,t240+.4,t);if(d>0){x.save();x.globalAlpha=d;x.strokeStyle='#f3ece0';x.lineWidth=3;x.beginPath();x.moveTo(70,1460);x.lineTo(1010,1460);x.moveTo(70,1440);x.lineTo(70,1480);x.moveTo(1010,1440);x.lineTo(1010,1480);x.stroke();x.restore();}
 const s=clamp((t-tAlt)/(tHic-tAlt));if(t>tAlt-.2){x.save();x.globalAlpha=sm(tAlt-.2,tAlt+.2,t);ship(-100+1280*s,1285,1.2);x.restore();}
 pill('YELKENLİ GEÇEBİLİR',W/2,780,44,GOLD,sm(tYel-.1,tYel+.3,t));}
function sE(t){bg('gk');const u=clamp((t-tHic)/(tBil-tHic));plate('gk',1.15+.2*u,560,330,1000,'sepia(.7) brightness(.5) contrast(1.2)');vignette();
 const k=1-sm(tMkt-.3,tMkt,t);stamp('HİÇ YAPILMADI',1000,sm(tYap-.15,tYap+.2,t)*k,74);
 const m=sm(tMkt-.1,tMkt+.3,t);text('MEKTUBUN KOPYASI',W/2,300,58,'#f3ece0','PS',600,'center',m,4);glowWord('1952',W/2,430,180,GOLD,sm(t1952-.05,t1952+.35,t));
 pill('TOPKAPI SARAYI ARŞİVİ',W/2,1000,52,GOLD,sm(tTop-.1,tTop+.3,t));}
function sF(t){darkBg('gk');vignette();const a=sm(tBil-.1,tBil+.4,t);text('BİLİM İNSANLARI MODELİNİ KURDU',W/2,300,46,'#f3ece0','PS',600,'center',a,3);
 arch(a,sm(tMod-.2,tAyk,t),t);const g=sm(tAyk-.1,tAyk+.3,t);glowWord('AYAKTA KALDI',W/2,430,104,GOLD,g);pill('MIT · 2019',W/2,1350,40,'#f3ece0',sm(tMod,tMod+.4,t));}
function sP(t){bg('gk');const u=clamp((t-tPeki)/(tCun-tPeki));plate('gk',1.25+.15*u,TF[0],TF[1],1000,COL);vignette();
 text('BU MEKTUP NEDEN',W/2,300,66,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),5);glowWord('BU KADAR ÖNEMLİ?',W/2,420,96,GOLD,sm(tOnm-.15,tOnm+.25,t));}
function sG(t){bg('gk');const u=sm(tCun-.1,DUR-.15,t);const z=1.4-0.25*u;plate('gk',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1502-.12,sB],[tLeo2-.12,sC],[tTek-.12,sD],[tHic-.12,sE],[tBil-.12,sF],[tPeki-.12,sP],[tCun-.12,sG]];
