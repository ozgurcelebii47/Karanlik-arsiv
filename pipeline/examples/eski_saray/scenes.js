// TIMES
const tFat=T('Fatih'),tFet=T('Fetihten'),tBey=T('Beyazıt'),t1455=T('1455'),tTop=T('Topkapı'),tEsk=T('Eski'),tOle=T('Ölen'),tPad=T('padişahların'),tKad=T('kadınları'),tOmu=T('ömürlerini'),tDef=T('defalarca'),tYan=T('yandı'),t1826=T('1826'),tSer=T('seraskerliğe'),tBug=T('Bugün'),tIst=T('İstanbul'),tPeki=T('Peki'),tNer=T('nereye'),tKay=T('kayboldu'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 1|FATİH|1455|ESKİ|1826|SERASKER|ÜNİVERSİTE|KAYBOLDU
// IMGS: [['sa','tex/sa.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 text(big,W/2,290,fitSize(big,140),GOLD,'PS',600,'center',a,4);text(smallS,W/2,420,fitSize(smallS,60),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const rnd=i=>{const v=Math.sin(i*91.7+3.1)*43758.5;return v-Math.floor(v);};
function fire(t,k,y0=1250){if(k<=0)return;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const ph=(t*.9+rnd(i))%1,X=80+rnd(i+7)*920+Math.sin(t*3+i)*20,Y=y0-ph*520,r=(1-ph)*70+10;const g=x.createRadialGradient(X,Y,1,X,Y,r);g.addColorStop(0,`rgba(255,200,90,${.35*k*(1-ph)})`);g.addColorStop(1,'rgba(200,60,20,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);}x.restore();
 const g=x.createLinearGradient(0,y0-600,0,y0+200);g.addColorStop(0,'rgba(255,90,30,0)');g.addColorStop(1,`rgba(255,90,30,${.35*k})`);x.fillStyle=g;x.fillRect(0,y0-600,W,800);}
const COL='sepia(.45) brightness(.78) contrast(1.15)';

function sA(t){bg('sa');plate('sa',1+.06*sm(0,tFet,t),300,330,950,COL);vignette();hook(1-sm(tFat+.2,tFat+.7,t),"FATİH'İN İLK SARAYI",'NEREYE KAYBOLDU?');
 gw('İLK SARAY',430,130,sm(tFat+.5,tFat+.9,t));}
function tl(t,t0){const y=1150,a=sm(t0,t0+.4,t);x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=6;x.beginPath();x.moveTo(170,y);x.lineTo(170+740*sm(t0,t0+1.2,t),y);x.stroke();x.restore();
 [['1453','FETİH',170,0],['1455','TAMAMLANDI',910,.8]].forEach(([yr,l,X,d])=>{const b=sm(t0+.1+d,t0+.4+d,t);if(b<=0)return;x.save();x.globalAlpha=b;x.fillStyle=GOLD;x.beginPath();x.arc(X,y,18,0,7);x.fill();x.restore();text(yr,X,y-80,64,'#f3ece0','PS',600,'center',b);text(l,X,y+80,42,GOLD,'PS',600,'center',b,3);});}
function sB(t){darkBg('sa',.6);vignette();sub('FETİHTEN SONRA',sm(tFet-.1,tFet+.2,t));gw('BEYAZIT',430,150,sm(tBey-.1,tBey+.25,t));tl(t,tBey+.4);}
function sC(t){bg('sa');const u=clamp((t-tTop)/(tOle-tTop));plate('sa',1.2+.1*u,500,420,950,COL);vignette();shade(.85);sub('TOPKAPI YAPILINCA',sm(tTop-.1,tTop+.2,t));gw('ESKİ SARAY',430,150,sm(tEsk-.1,tEsk+.25,t));small('Sarây-ı Atîk',sm(tEsk+.2,tEsk+.5,t));}
function sD(t){darkBg('sa',.62);vignette();sub('ÖLEN YA DA TAHTTAN İNEN',sm(tOle-.1,tOle+.25,t),290,58);gw('PADİŞAHLARIN',450,120,sm(tPad-.1,tPad+.2,t));gw('KADINLARI',600,130,sm(tKad-.1,tKad+.2,t),'#f3ece0');
 const a=sm(tOmu-.1,tOmu+.3,t);text('ÖMÜRLERİNİ',W/2,900,80,GOLD,'PS',600,'center',a,3);text('BURADA GEÇİRDİ',W/2,1010,80,GOLD,'PS',600,'center',a,3);small('valide sultanlar, cariyeler, şehzade anneleri',a,1180,36);}
function sE(t){const f=sm(tDef-.2,tDef+.6,t);bg('sa');plate('sa',1.15,500,380,950,`sepia(${.5+.4*f}) brightness(${.6-.1*f}) contrast(1.3) hue-rotate(${-20*f}deg) saturate(${1+f})`);fire(t,f,1400);vignette();shade(.9);
 gw('DEFALARCA',420,140,sm(tDef-.1,tDef+.2,t));stamp('YANDI',1000,sm(tYan-.1,tYan+.2,t),120);small('1540 · 1687 · 1715 · 1726 · 1793 · 1796',sm(tYan,tYan+.3,t),1440,38);}
function sF(t){bg('sa');const u=clamp((t-t1826)/(tBug-t1826));plate('sa',1.5+.15*u,290,300,950,'sepia(.6) brightness(.6) contrast(1.2)');vignette();shade(.9);
 gw('1826',420,160,sm(t1826-.1,t1826+.25,t));sub('YENİÇERİ OCAĞI KALDIRILINCA',sm(t1826+.2,t1826+.5,t),560,46);stamp('SERASKERLİK',1100,sm(tSer-.1,tSer+.2,t),100);small('ordunun başkomutanlığı',sm(tSer+.2,tSer+.5,t));}
function sG(t){bg('sa');const u=clamp((t-tBug)/(tPeki-tBug));plate('sa',1.3+.1*u,720,330,950,COL);vignette();shade(.88);sub('BUGÜN',sm(tBug-.1,tBug+.2,t));gw('İSTANBUL',430,140,sm(tIst-.1,tIst+.25,t));gw('ÜNİVERSİTESİ',570,120,sm(tIst+.4,tIst+.7,t));
 small('eski saray yapıları yıkıldı, yerine 1866 binası',sm(tIst+.7,tIst+1,t));}
function sP(t){darkBg('sa',.65);vignette();sub('PEKİ, SARAY',sm(tPeki-.1,tPeki+.2,t));gw('NEREYE',430,140,sm(tNer-.15,tNer+.2,t));gw('KAYBOLDU?',590,140,sm(tKay-.1,tKay+.2,t),RED);
 text('?',W/2,1080,520,RED,'PS',600,'center',.85*sm(tKay,tKay+.4,t));}
function sZ(t){bg('sa');const u=sm(tCun-.1,DUR-.1,t);plate('sa',1.06-.06*u,300,330,950,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),"FATİH'İN İLK SARAYI",'NEREYE KAYBOLDU?');}
const SC=[[0,sA],[tFet-.12,sB],[tTop-.12,sC],[tOle-.12,sD],[tDef-.6,sE],[t1826-.12,sF],[tBug-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
