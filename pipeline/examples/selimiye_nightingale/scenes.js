// TIMES
const tAdi=T('Adı'),tIlk=T('İlk'),tYen=T('Yeniçeriler'),t1808=T('1808'),tIki=T('İkinci'),tTas=T('taştan'),tKir=T('Kırım'),tHas=T('hastane'),t1854=T('1854'),tFlo=T('Florence'),tKal=T('Kaldığı'),tMuz=T('müze'),tPeki=T('Peki'),tNed=T('neden'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: SELİMİYE|SELİM|YENİÇERİLER|1808|MAHMUD|TAŞTAN|KIRIM|İNGİLİZLERE|HASTANE|1854|FLORENCE|NIGHTINGALE|KULE|MÜZE|NEDEN
// IMGS: [['sa','tex/sa.jpg'],['sb','tex/sb.jpg'],['sc','tex/sc.jpg'],['sd','tex/sd.jpg']]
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
const COL='sepia(.45) brightness(.8) contrast(1.15)';
function sA(t){bg('sa');plate('sa',1+.08*sm(0,tAdi,t),480,260,950,COL);vignette();hook(1-sm(2.9,3.4,t),'KULEDEKİ HEMŞİRE','BİR OSMANLI KIŞLASINDA?');}
function sB(t){bg('sd');const u=clamp((t-tAdi)/(tYen-tAdi));plate('sd',1.05+.15*u,560-60*u,250,950,COL);vignette();shade();const c=sm(tIlk-.1,tIlk+.2,t);
 sub('ADI',sm(tAdi-.1,tAdi+.2,t)*(1-c));gw('SELİMİYE',420,150,sm(tAdi+.2,tAdi+.5,t)*(1-c));sub('YENİ ORDUSU İÇİN',c);gw('III. SELİM',420,140,sm(tIlk+.4,tIlk+.7,t));}
function sC(t){darkBg('sa',.35);const u=clamp((t-tYen)/(tIki-tYen));plate('sa',1.2+.1*u,480,280,950,'sepia(.8) brightness(.45) contrast(1.3) hue-rotate(-15deg)');fire(t,sm(tYen,tYen+.8,t),1150);vignette();shade(.85);
 sub('YENİÇERİLER YAKTI',sm(tYen-.1,tYen+.25,t));gw('1808',430,180,sm(t1808-.1,t1808+.25,t));}
function blocks(t,k){if(k<=0)return;for(let r=0;r<6;r++)for(let c=0;c<9;c++){const id=r*9+c,a=clamp(k*60-(5-r)*9-rnd(id)*8);if(a<=0)continue;const X=c*124+(r%2?62:0)-30,Y=1400-r*64-(1-a)*120;const v=70+rnd(id)*35;x.save();x.globalAlpha=a;x.fillStyle=`rgb(${v+18},${v+8},${v-8})`;x.fillRect(X+3,Y,118,58);x.fillStyle='rgba(255,230,180,.08)';x.fillRect(X+3,Y,118,9);x.restore();}}
function sD(t){bg('sa');const u=clamp((t-tIki)/(tKir-tIki));plate('sa',1+.12*u,560,260,850,COL);vignette();shade();
 sub('II. MAHMUD',sm(tIki-.1,tIki+.25,t));gw('TAŞTAN YENİDEN',420,120,sm(tTas-.1,tTas+.25,t));}
function cross(X,Y,s,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';x.beginPath();x.arc(X,Y,s*1.25,0,7);x.fill();x.fillStyle=RED;x.fillRect(X-s*.28,Y-s*.9,s*.56,s*1.8);x.fillRect(X-s*.9,Y-s*.28,s*1.8,s*.56);x.restore();}
function sE(t){bg('sb');const u=clamp((t-tKir)/(t1854-tKir));plate('sb',1.05+.15*u,490,300,950,COL);vignette();shade();
 sub('KIRIM SAVAŞI',sm(tKir-.1,tKir+.25,t));gw('İNGİLİZ HASTANESİ',420,110,sm(tHas-.1,tHas+.25,t));cross(W/2,1200,90,sm(tHas,tHas+.4,t));}
function sF(t){bg('sc');const u=clamp((t-t1854)/(tKal-t1854));plate('sc',1.05+.3*u,620,560,960,'sepia(.5) brightness(.85) contrast(1.15)');vignette();shade(.85);
 sub('KASIM 1854',sm(t1854-.1,t1854+.25,t));gw('FLORENCE NIGHTINGALE',420,100,sm(tFlo-.1,tFlo+.25,t));
 text('The Illustrated London News, 1855',W/2,1420,30,'rgba(243,236,224,.7)','PS',500,'center',sm(t1854,t1854+.4,t));}
function sG(t){bg('sd');const u=clamp((t-tKal)/(tPeki-tKal));plate('sd',1.6+.25*u,560,190,950,COL);vignette();shade();
 sub('KALDIĞI KULE',sm(tKal-.1,tKal+.25,t));stamp('BUGÜN MÜZE',1250,sm(tMuz-.15,tMuz+.15,t),100);}
function sP(t){darkBg('sc',.6);vignette();sub('PEKİ, BİR OSMANLI KIŞLASINDA',sm(tPeki-.1,tPeki+.2,t),290,56);gw('NEDEN ONUN ADI?',430,120,sm(tNed-.15,tNed+.2,t));
 const a=sm(tPeki+.2,tPeki+.7,t);x.save();x.globalAlpha=a;x.translate(W/2,1000);const g=x.createRadialGradient(0,0,10,0,0,320);g.addColorStop(0,'rgba(255,200,110,.55)');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(-320,-320,640,640);
 x.strokeStyle=GOLD;x.lineWidth=6;x.fillStyle='#2a2016';x.beginPath();x.arc(0,-190,26,Math.PI,0);x.stroke();x.beginPath();x.moveTo(-80,-130);x.lineTo(80,-130);x.lineTo(40,-170);x.lineTo(-40,-170);x.closePath();x.fill();x.stroke();
 x.fillStyle='rgba(255,190,90,.35)';x.fillRect(-60,-130,120,220);x.strokeRect(-60,-130,120,220);[-20,20].forEach(X=>{x.beginPath();x.moveTo(X,-130);x.lineTo(X,90);x.stroke();});x.fillStyle='#2a2016';x.fillRect(-80,90,160,30);x.strokeRect(-80,90,160,30);
 x.fillStyle='#ffd27a';x.beginPath();x.ellipse(0,0+Math.sin(t*9)*3,16,34,0,0,7);x.fill();x.restore();}
function sZ(t){bg('sa');const u=sm(tCun-.1,DUR-.1,t);plate('sa',1.08-.08*u,480,260,950,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'KULEDEKİ HEMŞİRE','BİR OSMANLI KIŞLASINDA?');}
const SC=[[0,sA],[tAdi-.12,sB],[tYen-.12,sC],[tIki-.12,sD],[tKir-.12,sE],[t1854-.12,sF],[tKal-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
