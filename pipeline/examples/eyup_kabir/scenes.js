// TIMES
const tIc=T('İçinde'),tEbu=T('Ebu'),tEns=T('el-Ensari'),t669=T('669'),tIst=T('İstanbul'),tHas=T('hastalandı'),tVas=T('Vasiyeti'),tUc=T('uç'),t1453=T('1453'),tFat=T('Fatih'),tAk1=T('Akşemseddin'),tAnl=T('Anlatılana'),tKer=T('kerametle'),tOra=T('Oraya'),tTur=T('türbe'),tPad=T('Padişahlar'),tKil=T('kılıç'),tPeki=T('Peki'),tNas=T('nasıl'),tBil=T('bildi'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 700|EBU|EYYUB|EL-ENSARİ|669'DA|1453'TE|AKŞEMSEDDİN|KERAMETLE|TÜRBE|KILIÇ
// IMGS: [['ea','tex/ea.jpg'],['eb','tex/eb.jpg']]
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

const COL='sepia(.55) brightness(.8) contrast(1.15)';
const CAP=(s,a)=>text(s,W/2,1440,30,'rgba(243,236,224,.7)','PS',500,'center',a);
function sA(t){bg('ea');plate('ea',1.15+.06*sm(0,tIc,t),560,520,950,COL);vignette();hook(1-sm(2.6,3.0,t),'700 YIL BEKLEYEN MEZAR','ONU KİM BULDU?');}
function sB(t){darkBg('ea',.6);vignette();sub('İÇİNDE YATAN',sm(tIc-.1,tIc+.2,t));gw('EBU EYYUB',700,150,sm(tEbu-.1,tEbu+.25,t));gw('EL-ENSARİ',880,130,sm(tEns-.1,tEns+.25,t));
 text('Hz. Peygamber’in sahabisi',W/2,1060,48,'#f3ece0','PS',500,'center',sm(tEns+.3,tEns+.6,t),2);}
function sC(t){x.fillStyle='#14110c';x.fillRect(0,0,W,H);const g0=x.createRadialGradient(W/2,950,100,W/2,950,900);g0.addColorStop(0,'#2a2318');g0.addColorStop(1,'#0e0b08');x.fillStyle=g0;x.fillRect(0,0,W,H);
 const A=[700,1340],B=[380,640];x.save();x.setLineDash([22,18]);x.strokeStyle=RED;x.lineWidth=7;const k=sm(t669,t669+1.4,t);x.beginPath();x.moveTo(...A);x.lineTo(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k);x.stroke();x.restore();
 [[A,'ŞAM (EMEVİLER)',GOLD,1],[B,'KONSTANTİNOPOLİS',RED,sm(tIst-.1,tIst+.3,t)]].forEach(([p,l,c,a])=>{x.save();x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.arc(p[0],p[1],22,0,7);x.fill();x.restore();text(l,p[0],p[1]+75,52,'#f3ece0','PS',600,'center',a,3);});
 text('şematik',W/2+380,560,30,'rgba(243,236,224,.6)','PS',500,'center',1);vignette();gw('669',300,130,sm(t669-.1,t669+.25,t));sub('KUŞATMADA HASTALANDI',sm(tHas-.1,tHas+.25,t),430,60);}
function walls(a,t){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#2a2219';const y=1000;x.fillRect(80,y,920,260);for(let i=0;i<12;i++)x.fillRect(80+i*80,y-50,48,50);[160,540,920].forEach(X=>{x.fillRect(X-60,y-160,120,160);for(let j=0;j<3;j++)x.fillRect(X-60+j*45,y-200,30,40);});x.strokeStyle='rgba(216,180,106,.5)';x.lineWidth=3;x.strokeRect(80,y,920,260);x.restore();}
function sD(t){darkBg('ea',.62);vignette();walls(sm(tVas,tVas+.5,t),t);const m=sm(tUc-.1,tUc+.3,t);if(m>0){x.save();x.globalAlpha=m;x.fillStyle=RED;x.beginPath();x.arc(W/2,1380,26,0,7);x.fill();x.strokeStyle=RED;x.lineWidth=4;for(let i=0;i<3;i++){const ph=((t-tUc)*.7+i/3)%1;x.globalAlpha=m*(1-ph);x.beginPath();x.arc(W/2,1380,26+ph*120,0,7);x.stroke();}x.restore();}
 sub('VASİYETİ ÜZERİNE',sm(tVas-.1,tVas+.25,t));gw('EN UÇ NOKTAYA',430,130,sm(tUc-.15,tUc+.2,t));}
function sE(t){darkBg('eb',.55);vignette();gw('1453',500,150,sm(t1453-.1,t1453+.25,t));sub('FATİH, KABRİ HOCASINA ARATTI',sm(tFat-.1,tFat+.25,t),680,56);gw('AKŞEMSEDDİN',900,130,sm(tAk1-.15,tAk1+.2,t));
 text('Fatih’in hocası',W/2,1030,46,'#f3ece0','PS',500,'center',sm(tAk1+.2,tAk1+.5,t),2);}
function rays(t,a){if(a<=0)return;x.save();x.globalCompositeOperation='lighter';x.translate(W/2-40,1020);for(let i=0;i<14;i++){x.rotate(Math.PI*2/14);const L=500+80*Math.sin(t*2+i);const g=x.createLinearGradient(0,0,L,0);g.addColorStop(0,`rgba(255,220,140,${.22*a})`);g.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(L,-26);x.lineTo(L,26);x.fill();}x.restore();}
function sF(t){bg('ea');const u=clamp((t-tAnl)/(tOra-tAnl));plate('ea',1.6+.25*u,560,560,950,'sepia(.6) brightness(.55) contrast(1.25)');vignette();rays(t,sm(tKer-.3,tKer+.4,t));shade(.9);
 sub('ANLATILANA GÖRE',sm(tAnl-.1,tAnl+.25,t));gw('BİR KERAMETLE',430,130,sm(tKer-.15,tKer+.2,t));CAP('rivayet',sm(tAnl,tAnl+.3,t));}
function sG(t){bg('ea');const u=clamp((t-tOra)/(tPad-tOra));plate('ea',1.1+.1*u,560,480,950,COL);vignette();shade(.85);
 sub('ORAYA',sm(tOra-.1,tOra+.25,t));gw('TÜRBE VE CAMİ',430,130,sm(tTur-.15,tTur+.2,t));CAP('Eyüp Sultan Türbesi · Abdullah Frères, 1880–93',sm(tOra,tOra+.3,t));}
function sword(a){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(W/2,1050);x.rotate(-.5);x.shadowColor='rgba(216,180,106,.7)';x.shadowBlur=40;const g=x.createLinearGradient(-330,0,330,0);g.addColorStop(0,'#8a7350');g.addColorStop(.5,'#f3e2b8');g.addColorStop(1,'#8a7350');x.fillStyle=g;
 x.beginPath();x.moveTo(-250,-14);x.quadraticCurveTo(100,-40,330,-60);x.quadraticCurveTo(120,0,-250,14);x.fill();x.fillStyle=GOLD;x.fillRect(-270,-50,22,100);x.fillRect(-380,-12,110,24);x.restore();}
function sH(t){bg('eb');const u=clamp((t-tPad)/(tPeki-tPad));plate('eb',1.1+.12*u,490,450,950,'sepia(.55) brightness(.6) contrast(1.2)');vignette();shade(.9);sword(sm(tKil-.1,tKil+.35,t)*.95);
 sub('PADİŞAHLAR',sm(tPad-.1,tPad+.25,t));gw('KILIÇ KUŞANMA',430,130,sm(tKil-.15,tKil+.2,t));CAP('Eyüp Camii içi · Abdullah Frères',sm(tPad,tPad+.3,t));}
function sP(t){darkBg('ea',.65);vignette();sub('PEKİ, AKŞEMSEDDİN',sm(tPeki-.1,tPeki+.2,t));gw('YERİ NASIL',430,130,sm(tNas-.15,tNas+.2,t));gw('BİLDİ?',590,130,sm(tBil-.1,tBil+.2,t),RED);
 text('?',W/2,1080,520,RED,'PS',600,'center',.85*sm(tBil,tBil+.4,t));}
function sZ(t){bg('ea');const u=sm(tCun-.1,DUR-.1,t);plate('ea',1.21-.06*u,560,520,950,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'700 YIL BEKLEYEN MEZAR','ONU KİM BULDU?');}
const SC=[[0,sA],[tIc-.12,sB],[t669-.12,sC],[tVas-.12,sD],[t1453-.12,sE],[tAnl-.12,sF],[tOra-.12,sG],[tPad-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
