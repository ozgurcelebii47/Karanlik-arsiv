// TIMES
const tBur=T('Burası'),tKar=T('Kariye'),tBiz=T('Bizans'),tKil=T('kiliseydi'),tMet=T('Metokhitis'),tMoz=T('mozaik'),tDuv=T('duvar'),t1321=T('1321'),tIki=T('İkinci'),tCev=T('çevrildi'),t1948=T('1948'),tAme=T('Amerikalı'),tTem=T('temizliğe'),tRes=T('ortaya')-.5,tCik=T('çıktı'),tPeki=T('Peki'),tKim=T('kim'),tKap=T('kapattı'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 1321|1948|KARİYE|BİZANS|METOKHİTİS|BAYEZİD|BEYAZ|KAPATTI?|MOZAİK
// IMGS: [['kar','tex/kar.jpg'],['moz','tex/moz.jpg'],['kub','tex/kub.jpg']]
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
const COL='sepia(.35) brightness(.8) contrast(1.15)';
function wash(p,k,t){if(k<=0)return;// whitewash covering plate from right, ragged edge
 const top=p.top,ph=p.ph,edge=W*(1-k);x.save();x.beginPath();x.rect(0,top,W,ph);x.clip();x.beginPath();x.moveTo(W,top);x.lineTo(edge,top);
 for(let y=top;y<=top+ph;y+=40){x.lineTo(edge+30*Math.sin(y*.05+3)+18*Math.sin(y*.13),y);}x.lineTo(W,top+ph);x.closePath();
 x.fillStyle='rgba(226,218,200,.93)';x.fill();x.restore();}
function sA(t){bg('moz');const p=plate('moz',1+.05*sm(0,tBur,t),480,380,920,COL);wash(p,.4,t);vignette();hook(1-sm(3.6,4.1,t),'BEYAZ BOYANIN ALTINDA','BU RESİMLERİ KİM SAKLADI?');}
function sB(t){bg('kar');const u=clamp((t-tBur)/(tMet-tBur));plate('kar',1.05+.15*u,500,330,950,'sepia(.15) brightness(.85) contrast(1.1)');vignette();shade(.85);sub('BURASI',sm(tBur-.1,tBur+.2,t));gw('KARİYE',430,160,sm(tKar-.1,tKar+.25,t));
 const a=sm(tBiz-.1,tBiz+.2,t);text('BİZANS DÖNEMİNDE KİLİSE',W/2,1330,66,'#f3ece0','PS',600,'center',a,2);small('Khora Kurtarıcı İsa Kilisesi',sm(tKil-.1,tKil+.2,t),1440,38);}
function sC(t){bg('kub');const u=clamp((t-tMet)/(tIki-tMet));plate('kub',1.0+.25*u,500,390,950,'sepia(.3) brightness(.8) contrast(1.25)');vignette();shade(.85);sub('THEODOROS METOKHİTİS',sm(tMet-.1,tMet+.2,t),290,56);
 gw('MOZAİK + FRESK',430,120,sm(tMoz-.1,tMoz+.25,t));stamp('1321',1330,sm(t1321-.1,t1321+.2,t),120);small('Bizans devlet adamı',sm(tMet+.2,tMet+.5,t),560,38);}
function sD(t){bg('kar');const u=clamp((t-tIki)/(t1948-tIki));plate('kar',1.4+.12*u,760,300,950,'grayscale(.6) sepia(.4) brightness(.7) contrast(1.2)');vignette();shade(.85);sub('II. BAYEZİD DÖNEMİ',sm(tIki-.1,tIki+.2,t));gw('CAMİYE ÇEVRİLDİ',430,120,sm(tCev-.15,tCev+.2,t));small('Atik Ali Paşa tarafından',sm(tCev+.2,tCev+.5,t),560,40);}
function sE(t){bg('moz');const u=clamp((t-t1948)/(tPeki-t1948));const p=plate('moz',1.05+.1*u,480,380,950,COL);wash(p,.7*(1-sm(tTem,tCik+.3,t)),t);vignette();shade(.85);
 gw('1948',420,170,sm(t1948-.1,t1948+.25,t));sub('AMERİKAN BİZANS ENSTİTÜSÜ',sm(tAme-.1,tAme+.2,t),560,54);small('Thomas Whittemore başkanlığında',sm(tAme+.3,tAme+.6,t),650,38);
 text('RESİMLER ORTAYA ÇIKTI',W/2,1350,64,GOLD,'PS',600,'center',sm(tRes-.1,tRes+.3,t),2);}
function sP(t){bg('kub');plate('kub',1.3,500,400,950,'grayscale(1) brightness(.35) contrast(1.2)');vignette();sub('PEKİ, RESİMLERİ',sm(tPeki-.1,tPeki+.2,t));gw('KİM KAPATTI?',450,150,sm(tKim-.1,tKim+.2,t),RED);text('?',W/2,1050,520,RED,'PS',600,'center',.85*sm(tKap,tKap+.4,t));}
function sZ(t){bg('moz');const u=sm(tCun-.1,DUR-.1,t);const p=plate('moz',1.05-.05*u,480,380,920,COL);wash(p,.4*u,t);vignette();hook(sm(DUR-1.2,DUR-.2,t),'BEYAZ BOYANIN ALTINDA','BU RESİMLERİ KİM SAKLADI?');}
const SC=[[0,sA],[tBur-.12,sB],[tMet-.12,sC],[tIki-.12,sD],[t1948-.12,sE],[tPeki-.12,sP],[tCun-.12,sZ]];
