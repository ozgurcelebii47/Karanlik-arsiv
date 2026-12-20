// TIMES
const tBur=T('Burası'),tHip=T('Hipodrom'),t532=T('532'),tMav=T('Maviler'),tYes=T('Yeşiller'),tBir=T('birleşti'),tPar=T('Parolaları'),tNik=T('Nika'),tYen=T('yen.'),tSeh=T('Şehir'),tAya=T('Ayasofya'),tKul=T('kül'),tImp=T('İmparator'),tJus=T('Jüstinyen'),tKac=T('kaçmayı'),tAma=T('Ama'),tHuk=T('hükümdarlık'),tKef=T('kefendir'),tAsk=T('Askerler'),tKus=T('kuşattı'),tPeki=T('Peki'),tNas=T('nasıl'),tKat=T('katliama'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 1|30.000|HİPODROM|532|MAVİLER|YEŞİLLER|NİKA|AYASOFYA|JÜSTİNYEN|TEODORA|KATLİAMA
// IMGS: [['hi','tex/hi.jpg']]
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

function sA(t){bg('hi');plate('hi',1+.06*sm(0,tBur,t),480,380,950,COL);vignette();hook(1-sm(3.3,3.8,t),'BİR GÜNDE 30.000','BU MEYDANDA NE OLDU?');}
function sB(t){bg('hi');const u=clamp((t-tBur)/(t532-tBur));plate('hi',1.25+.1*u,360,330,950,COL);vignette();shade(.85);sub('BURASI',sm(tBur-.1,tBur+.2,t));gw('HİPODROM',430,150,sm(tHip-.1,tHip+.25,t));small('araba yarışlarının yapıldığı meydan',sm(tHip+.2,tHip+.5,t));}
function team(s,col,X,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.fillRect(X-160,820,320,300);x.strokeStyle='rgba(243,236,224,.6)';x.lineWidth=4;x.strokeRect(X-160,820,320,300);x.restore();text(s,X,970,fitSize(s,64,280),'#f3ece0','PS',600,'center',a,2);}
function sC(t){darkBg('hi',.62);vignette();gw('OCAK 532',420,150,sm(t532-.1,t532+.25,t));const m=sm(tBir-.1,tBir+.5,t);
 team('MAVİLER','rgba(40,80,160,.75)',290+90*m,sm(tMav-.1,tMav+.2,t));team('YEŞİLLER','rgba(40,130,70,.75)',790-90*m,sm(tYes-.1,tYes+.2,t));
 text('İMPARATORA KARŞI',W/2,1280,70,RED,'PS',600,'center',sm(tBir-.2,tBir+.2,t),3);small('yarış taraftarı gruplar',sm(tYes+.2,tYes+.5,t),640,40);}
function sD(t){darkBg('hi',.68);vignette();sub('PAROLALARI',sm(tPar-.1,tPar+.2,t));const a=sm(tNik-.1,tNik+.2,t);x.save();x.translate(W/2,800);const k=1.25-.25*a;x.scale(k,k);glowWord('NİKA!',0,0,300,RED,a);x.restore();
 text('“YEN!”',W/2,1150,120,GOLD,'PS',600,'center',sm(tYen-.15,tYen+.15,t),4);}
function sE(t){const f=sm(tSeh-.2,tSeh+.6,t);bg('hi');plate('hi',1.15,480,400,950,`sepia(${.5+.4*f}) brightness(${.6-.1*f}) contrast(1.3) hue-rotate(${-20*f}deg) saturate(${1+f})`);fire(t,f,1400);vignette();shade(.9);
 gw('ŞEHİR YANDI',420,130,sm(tSeh-.1,tSeh+.2,t));sub('ESKİ AYASOFYA',sm(tAya-.1,tAya+.2,t),570,64);stamp('KÜL OLDU',1050,sm(tKul-.1,tKul+.2,t),110);small('bugünkü Ayasofya bu yangından sonra yapıldı',sm(tKul+.3,tKul+.6,t));}
function boat(a,t){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(W/2+40*Math.sin(t*1.5),1120);x.fillStyle='#2a1f16';x.strokeStyle=GOLD;x.lineWidth=5;x.beginPath();x.moveTo(-200,0);x.lineTo(200,0);x.lineTo(150,70);x.lineTo(-150,70);x.closePath();x.fill();x.stroke();
 x.beginPath();x.moveTo(0,0);x.lineTo(0,-220);x.stroke();x.beginPath();x.moveTo(8,-210);x.lineTo(150,-30);x.lineTo(8,-30);x.closePath();x.fillStyle='rgba(216,180,106,.35)';x.fill();x.stroke();x.restore();}
function sF(t){darkBg('hi',.6);vignette();sub('İMPARATOR',sm(tImp-.1,tImp+.2,t));gw('JÜSTİNYEN',430,150,sm(tJus-.1,tJus+.25,t));const a=sm(tKac-.1,tKac+.3,t);boat(a,t);text('GEMİYLE KAÇMAYI DÜŞÜNDÜ',W/2,1300,60,'#f3ece0','PS',600,'center',a,2);}
function sG(t){x.fillStyle='#0b0907';x.fillRect(0,0,W,H);x.drawImage(blurred('hi'),0,0);x.fillStyle='rgba(40,8,40,.7)';x.fillRect(0,0,W,H);vignette();sub('AMA TEODORA',sm(tAma-.1,tAma+.2,t));
 const a=sm(tHuk-.1,tHuk+.3,t),b=sm(tKef-.2,tKef+.2,t);gw('“HÜKÜMDARLIK',760,110,a);gw('EN GÜZEL KEFENDİR”',900,100,b,'#f3ece0');small('Prokopios, Savaşlar I.24',b,1130,36);}
function sH(t){bg('hi');const u=clamp((t-tAsk)/(tPeki-tAsk));plate('hi',1.1+.15*u,480,420,950,'grayscale(1) brightness(.5) contrast(1.3)');vignette();shade(.9);
 sub('ASKERLER',sm(tAsk-.1,tAsk+.2,t));gw('MEYDANI KUŞATTI',430,120,sm(tKus-.2,tKus+.2,t));const k=sm(tKus,tKus+1,t);if(k>0){text(Math.round(30000*k).toLocaleString('tr-TR')+'+',W/2,1100,150,RED,'PS',600,'center',k,3);small("Prokopios'a göre o gün ölenler",k,1240,40);}}
function sP(t){darkBg('hi',.65);vignette();sub('PEKİ, BİR YARIŞ',sm(tPeki-.1,tPeki+.2,t));gw('NASIL',430,140,sm(tNas-.15,tNas+.2,t));gw('KATLİAMA DÖNDÜ?',590,120,sm(tKat-.1,tKat+.2,t),RED);
 text('?',W/2,1080,520,RED,'PS',600,'center',.85*sm(tKat,tKat+.4,t));}
function sZ(t){bg('hi');const u=sm(tCun-.1,DUR-.1,t);plate('hi',1.06-.06*u,480,380,950,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'BİR GÜNDE 30.000','BU MEYDANDA NE OLDU?');}
const SC=[[0,sA],[tBur-.12,sB],[t532-.12,sC],[tPar-.12,sD],[tSeh-.12,sE],[tImp-.12,sF],[tAma-.12,sG],[tAsk-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
