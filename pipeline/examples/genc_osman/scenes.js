// TIMES
const N=(w,k)=>ws.filter(o=>o.w.startsWith(w))[k].s;const tAdi=T('Adı'),t1621=T('1621'),tHot=T('Hotin'),tHac=T('Hacca'),tSoy=T('söylenti'),tPad=T('Padişah'),tYc=T('yeniçerileri'),t1622=T('1622'),tAyk=T('ayaklandı'),tGenc2=N('Genç',1),tYk2=N('Yedikule',1),tBoy=T('Böylesi'),tGor=T('görülmemişti'),tPeki=T('Peki'),tSoy2=N('söylenti',1),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 14|17'SİNDE|YEDİKULE'DE|GENÇ|OSMAN|1621'DE|HOTİN|HACCA|SÖYLENTİ|ANADOLU'DA|ORDU|YENİÇERİLERİ|YENİÇERİLER|1622|AYAKLANDI|GÖRÜLMEMİŞTİ
// IMGS: [['oa','tex/oa.jpg'],['ob','tex/ob.jpg'],['oc','tex/oc.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,small){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text(big,W/2,290,fitSize(big,140),GOLD,'PS',600,'center',a,4);text(small,W/2,420,fitSize(small,60),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const rnd=i=>{const v=Math.sin(i*91.7+3.1)*43758.5;return v-Math.floor(v);};
function fire(t,k,y0=1250){if(k<=0)return;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const ph=(t*.9+rnd(i))%1,X=80+rnd(i+7)*920+Math.sin(t*3+i)*20,Y=y0-ph*520,r=(1-ph)*70+10;const g=x.createRadialGradient(X,Y,1,X,Y,r);g.addColorStop(0,`rgba(255,200,90,${.35*k*(1-ph)})`);g.addColorStop(1,'rgba(200,60,20,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);}x.restore();
 const g=x.createLinearGradient(0,y0-600,0,y0+200);g.addColorStop(0,'rgba(255,90,30,0)');g.addColorStop(1,`rgba(255,90,30,${.35*k})`);x.fillStyle=g;x.fillRect(0,y0-600,W,800);}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
function sA(t){bg('ob');plate('ob',1+.08*sm(0,tAdi,t),520,330,950,COL);vignette();hook(1-sm(2.9,3.4,t),'14 YAŞINDA PADİŞAH','17\'SİNDE NEDEN ÖLDÜ?');}
function tline(t){const y=1050,a=sm(tAdi,tAdi+.5,t);x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=6;x.beginPath();x.moveTo(140,y);x.lineTo(140+800*sm(tAdi,tAdi+1.2,t),y);x.stroke();x.restore();
 [['1604','DOĞUM',140,0],['1618','TAHT',540,.3],['1622','ÖLÜM',940,.6]].forEach(([yr,l,X,d])=>{const b=sm(tAdi+.3+d,tAdi+.6+d,t);if(b<=0)return;x.save();x.globalAlpha=b;x.fillStyle=l==='ÖLÜM'?RED:GOLD;x.beginPath();x.arc(X,y,18,0,7);x.fill();x.restore();text(yr,X,y-80,64,'#f3ece0','PS',600,'center',b);text(l,X,y+80,46,l==='ÖLÜM'?RED:GOLD,'PS',600,'center',b,3);});}
function sB(t){darkBg('ob',.6);vignette();sub('ADI',sm(tAdi-.1,tAdi+.2,t));gw('GENÇ OSMAN',420,150,sm(tAdi+.2,tAdi+.5,t));tline(t);}
function sC(t){x.fillStyle='#14110c';x.fillRect(0,0,W,H);const g0=x.createRadialGradient(W/2,950,100,W/2,950,900);g0.addColorStop(0,'#2a2318');g0.addColorStop(1,'#0e0b08');x.fillStyle=g0;x.fillRect(0,0,W,H);
 const A=[640,1320],B=[400,700];x.save();x.setLineDash([22,18]);x.strokeStyle=RED;x.lineWidth=7;const k=sm(tHot-.2,tHot+.5,t),r=1-sm(tHot+.6,tHac-.2,t);const P=r>0?[A,B]:[B,A];x.beginPath();x.moveTo(...A);x.lineTo(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k);x.stroke();x.restore();
 [[A,'İSTANBUL',GOLD],[B,'HOTİN',RED]].forEach(([p,l,c],i)=>{const a=i?sm(tHot-.1,tHot+.3,t):1;x.save();x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.arc(p[0],p[1],22,0,7);x.fill();x.restore();text(l,p[0]+(i?0:0),p[1]+75,58,'#f3ece0','PS',600,'center',a,3);});
 text('şematik',W/2+380,1420,30,'rgba(243,236,224,.6)','PS',500,'center',1);vignette();sub('1621',sm(t1621-.1,t1621+.2,t),290,80);gw('HOTİN SEFERİ',430,130,sm(tHot-.1,tHot+.25,t));}
function sD(t){darkBg('oa',.55);const u=clamp((t-tHac)/(tPad-tHac));plate('oa',1.1+.1*u,500,330,950,COL);vignette();shade(.85);
 for(let i=0;i<4;i++){const ph=((t-tSoy)*.6+i/4)%1;if(t<tSoy)break;x.save();x.globalAlpha=(1-ph)*.8;x.strokeStyle=GOLD;x.lineWidth=5;x.beginPath();x.arc(W/2,950,60+ph*460,0,7);x.stroke();x.restore();}
 sub('HACCA HAZIRLANIRKEN',sm(tHac-.1,tHac+.25,t));gw('BİR SÖYLENTİ',430,130,sm(tSoy-.1,tSoy+.25,t));}
function sE(t){bg('oc');const u=clamp((t-tPad)/(t1622-tPad));plate('oc',1+.12*u,375,520,1000,'sepia(.5) brightness(.8) contrast(1.2)');vignette();shade(.9);const c=sm(tYc-.15,tYc+.15,t);
 sub('SÖYLENTİYE GÖRE',sm(tPad-.1,tPad+.25,t));gw('YENİ BİR ORDU',430,130,sm(tPad+.4,tPad+.7,t)*(1-c));gw('OCAK KALKACAK',430,130,c);
 text('Yeniçeri ağası, Alman gravürü, 1685',W/2,1440,30,'rgba(243,236,224,.7)','PS',500,'center',1);}
function sF(t){bg('oc');const u=clamp((t-t1622)/(tGenc2-t1622));plate('oc',1.35+.15*u,380,430,1000,'sepia(.9) brightness(.55) contrast(1.35) hue-rotate(-20deg) saturate(1.6)');vignette();shade(.9);
 sub('MAYIS 1622',sm(t1622-.1,t1622+.25,t));stamp('AYAKLANMA',1150,sm(tAyk-.15,tAyk+.15,t),110);}
function sG(t){bg('ob');const u=clamp((t-tGenc2)/(tBoy-tGenc2));plate('ob',1.3+.25*u,600,250,950,'sepia(.6) brightness(.6) contrast(1.25)');vignette();shade(.85);
 sub('TAHTTAN İNDİRİLDİ',sm(tGenc2-.1,tGenc2+.25,t));gw('YEDİKULE',430,150,sm(tYk2-.1,tYk2+.25,t));}
function sH(t){bg('ob');plate('ob',1.15,450,380,950,'sepia(.6) brightness(.42) contrast(1.2)');vignette();sub('OSMANLI TARİHİNDE',sm(tBoy-.1,tBoy+.25,t));gw('O GÜNE KADAR',430,120,sm(tBoy+.4,tBoy+.7,t));stamp('GÖRÜLMEMİŞ',1000,sm(tGor-.15,tGor+.15,t),110);}
function sP(t){darkBg('oc',.65);vignette();sub('PEKİ, ONU',sm(tPeki-.1,tPeki+.2,t));gw('BİR SÖYLENTİ Mİ',430,120,sm(tSoy2-.15,tSoy2+.2,t));gw('ÖLDÜRDÜ?',590,120,sm(tSoy2+.3,tSoy2+.6,t),RED);
 text('?',W/2,1080,520,RED,'PS',600,'center',.85*sm(tSoy2,tSoy2+.4,t));}
function sZ(t){bg('ob');const u=sm(tCun-.1,DUR-.1,t);plate('ob',1.08-.08*u,520,330,950,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'14 YAŞINDA PADİŞAH','17\'SİNDE NEDEN ÖLDÜ?');}
const SC=[[0,sA],[tAdi-.12,sB],[t1621-.12,sC],[tHac-.12,sD],[tPad-.12,sE],[t1622-.12,sF],[tGenc2-.12,sG],[tBoy-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
