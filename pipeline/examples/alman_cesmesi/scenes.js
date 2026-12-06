// TIMES
const t1898=T('1898'),tAnl=T('Anlatılana'),tAlm=T("Almanya'da"),tBur=T('burada'),tBir=T('birleştirildi.'),tAlt=T('Altın'),tAbd=ws.filter(o=>o.w==='Abdülhamid')[0].s,tW=ws.find(o=>o.w==='W').s,tWil2=ws.filter(o=>o.w==="Wilhelm'in")[0].s,tAc=T('Açılış'),t27=T('27'),tWil3=ws.filter(o=>o.w==="Wilhelm'in")[1].s,tPeki=T('Peki'),tHed=T('hediye'),tImza=T('imza'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: ALMAN|ALMANYA|WİLHELM|ABDÜLHAMİD|1898|1901|27|W|ALTIN|TUĞRA|HEDİYE|İMZA
// IMGS: [['ac','tex/ac.jpg']]
// BODY
const AF=[660,330];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('ALMAN ÇEŞMESİ',W/2,290,104,GOLD,'PS',600,'center',a,3);text('İSTANBUL’DA YAPILMADI MI?',W/2,405,54,'#f3ece0','PS',600,'center',a,2);}
function sA(t){bg('ac');const z=1.15+0.1*sm(0,t1898,t);plate('ac',z,AF[0],AF[1]+40);vignette();hook(1-sm(2.4,3.1,t));}
function crown(X,Y,s,col,a){x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.moveTo(X-s,Y+s*.5);x.lineTo(X-s,Y-s*.3);x.lineTo(X-s*.5,Y+s*.1);x.lineTo(X,Y-s*.6);x.lineTo(X+s*.5,Y+s*.1);x.lineTo(X+s,Y-s*.3);x.lineTo(X+s,Y+s*.5);x.closePath();x.fill();x.restore();}
function sB(t){darkBg('ac');vignette();const u=sm(t1898-.05,t1898+.4,t),k=1+.04*(t-t1898);x.save();x.translate(W/2,760);x.scale(k,k);glowWord('1898',0,0,230,GOLD,u);x.restore();
 const a=sm(T('Alman')-.1,T('Alman')+.3,t);crown(W/2,560,60,GOLD,a);text('KAYZER II. WILHELM',W/2,960,60,'#f3ece0','PS',600,'center',a,4);
 const b=sm(T("Abdülhamid'i")-.1,T("Abdülhamid'i")+.3,t);text('II. ABDÜLHAMİD’İ ZİYARET',W/2,1060,40,'#cfc3ad','PM',500,'center',b,4);}
const GX=260,GY=640,IX=830,IY=1180;
function sC(t){darkBg('ac',.8);vignette();const a=sm(tAnl-.1,tAnl+.3,t);
 x.save();x.globalAlpha=a*.35;x.strokeStyle=GOLD;x.lineWidth=2;for(let i=0;i<7;i++){x.beginPath();x.moveTo(120,520+i*140);x.lineTo(960,520+i*140);x.stroke();}x.restore();
 const p=sm(tAlm,tBur,t);x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=5;x.setLineDash([16,12]);x.beginPath();x.moveTo(GX,GY);
 const cx=GX+(IX-GX)*.2,cy=GY+(IY-GY)*.9;for(let i=1;i<=40*p;i++){const u=i/40;const X=(1-u)*(1-u)*GX+2*(1-u)*u*cx+u*u*IX,Y=(1-u)*(1-u)*GY+2*(1-u)*u*cy+u*u*IY;x.lineTo(X,Y);}x.stroke();x.setLineDash([]);
 [[GX,GY,GOLD],[IX,IY,p>.98?RED:'rgba(224,83,61,.4)']].forEach(([X,Y,c])=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,16,0,7);x.fill();});x.restore();
 text('ALMANYA',GX,GY-60,52,GOLD,'PS',600,'center',a,4);text('İSTANBUL',IX,IY+64,52,'#f3ece0','PS',600,'center',a,4);
 for(let k=0;k<4;k++){const u=clamp(p*1.3-k*.1);if(u<=0||u>=1)continue;const X=(1-u)*(1-u)*GX+2*(1-u)*u*cx+u*u*IX,Y=(1-u)*(1-u)*GY+2*(1-u)*u*cy+u*u*IY;x.save();x.globalAlpha=a;x.fillStyle='#8a6a3a';x.strokeStyle=GOLD;x.lineWidth=3;x.fillRect(X-24,Y-24,48,48);x.strokeRect(X-24,Y-24,48,48);x.restore();}
 text('PARÇA PARÇA',W/2,1420,58,RED,'PS',600,'center',sm(T('parçalar')-.1,T('parçalar')+.3,t),5);}
function sD(t){bg('ac');const p=sm(tBur,tBir+.5,t);const z=1.12;const strips=5;const R=plate('ac',z,AF[0],AF[1]+60,900,'sepia(.2) brightness(.05)');
 for(let i=0;i<strips;i++){const off=(1-clamp(p*1.6-i*.15))*(i%2?1:-1)*700;x.save();x.beginPath();x.rect(0,R.top+i*R.ph/strips,W,R.ph/strips+1);x.clip();x.translate(off,0);plate('ac',z,AF[0],AF[1]+60);x.restore();}
 vignette();text('İSTANBUL’DA BİRLEŞTİRİLDİ',W/2,1420,50,GOLD,'PS',600,'center',sm(tBir-.1,tBir+.3,t),4);}
function tugra(X,Y,s,col){x.save();x.strokeStyle=col;x.lineWidth=s*.07;x.lineCap='round';[-.3,0,.3].forEach(o=>{x.beginPath();x.moveTo(X+o*s,Y+s*.35);x.lineTo(X+o*s,Y-s*.45);x.stroke();});
 x.beginPath();x.ellipse(X-s*.25,Y+s*.15,s*.45,s*.22,0,0,7);x.stroke();x.beginPath();x.moveTo(X-s*.1,Y+s*.3);x.quadraticCurveTo(X+s*.5,Y+s*.45,X+s*.55,Y);x.stroke();x.restore();}
function sE(t){darkBg('ac',.82);vignette();const a=sm(tAlt-.1,tAlt+.4,t);const CX=W/2,CY=840,RR=360;
 x.save();x.globalAlpha=a;for(let r=0;r<16;r++){const rad=RR*(r+.5)/16;const n=Math.max(6,Math.floor(rad/14));for(let k=0;k<n;k++){const an=k/n*Math.PI*2+r*.3+t*.05;const v=(Math.sin(k*12.9+r*7.1)*.5+.5);x.fillStyle=`hsl(${40+v*8},${55+v*20}%,${30+v*28}%)`;x.fillRect(CX+Math.cos(an)*rad-6,CY+Math.sin(an)*rad-6,11,11);}}
 x.strokeStyle=GOLD;x.lineWidth=4;x.beginPath();x.arc(CX,CY,RR+12,0,7);x.stroke();x.restore();
 const ta=sm(tAbd-.1,tAbd+.3,t),wa=sm(tW-.4,tW+.2,t);
 for(let i=0;i<8;i++){const an=i/8*Math.PI*2-Math.PI/2;const X=CX+Math.cos(an)*RR*.62,Y=CY+Math.sin(an)*RR*.62;const isT=i%2===0;const on=isT?ta:wa;
  x.save();x.globalAlpha=a;x.fillStyle='#1a120a';x.beginPath();x.arc(X,Y,62,0,7);x.fill();x.lineWidth=4;x.strokeStyle=on>0?(isT?GOLD:RED):'rgba(216,180,106,.4)';x.stroke();x.restore();
  if(on>0){x.save();x.globalAlpha=on*a;if(isT)tugra(X,Y,70,GOLD);else{crown(X,Y-34,20,'#f3ece0',1);x.restore();text('W',X,Y+12,56,'#f3ece0','PS',600,'center',on*a,0);x.save();}x.restore();}}
 text('4 TUĞRA',W/2,1300,50,GOLD,'PS',600,'center',ta*(1-wa*.0),4);text('4 TAÇLI W',W/2,1375,44,RED,'PS',600,'center',wa,4);}
function sF(t){darkBg('ac',.8);vignette();const a=sm(tAc-.1,tAc+.3,t);const X=W/2-220,Y=560,w=440,h=520;
 x.save();x.globalAlpha=a;x.fillStyle='#e9dcc2';x.fillRect(X,Y,w,h);x.fillStyle=RED;x.fillRect(X,Y,w,110);x.restore();
 text('OCAK',W/2,Y+58,58,'#f3ece0','PS',600,'center',a,8);const b=sm(t27-.05,t27+.3,t);text('27',W/2,Y+290,230,'#1a120a','PS',600,'center',b,0);text('1901',W/2,Y+460,64,'#3a2a1a','PS',600,'center',sm(T('1901')-.05,T('1901')+.3,t),6);
 const c=sm(tWil3-.1,tWil3+.3,t);glowWord('WILHELM’İN',W/2,1250,80,GOLD,c);glowWord('DOĞUM GÜNÜ',W/2,1350,80,GOLD,sm(T('doğum')-.1,T('doğum')+.3,t));}
function sG(t){bg('ac');const u=clamp((t-tPeki)/(tCun-tPeki));plate('ac',1.45+.15*u,AF[0]+20,AF[1]+300,900,'sepia(.6) brightness(.5) contrast(1.25)');vignette();
 const h=sm(tHed-.1,tHed+.3,t),m=sm(tImza-.1,tImza+.3,t);x.fillStyle=`rgba(4,3,2,${.35*h})`;x.fillRect(0,0,W,H);glowWord('HEDİYE?',W/2,760,130,GOLD,h*(1-.6*m));glowWord('İMZA?',W/2,1020,150,RED,m);}
function sH(t){bg('ac');const u=sm(tCun-.1,DUR-.15,t);const z=1.35-0.2*u;plate('ac',z,AF[0],AF[1]+40+120*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1898-.12,sB],[tAnl-.12,sC],[tBur-.12,sD],[tAlt-.12,sE],[tAc-.12,sF],[tPeki-.12,sG],[tCun-.12,sH]];
