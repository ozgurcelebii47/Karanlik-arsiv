// TIMES
const tYer=T('Yer'),tUc=T('Üçüncü'),t17=T("1728'de"),tYaz=T('Yazının'),tKen=T('kendisi'),tEsk=T('Eskiden'),tSay=T('sayı'),tHar=T('Harflerin'),tYil=T('yılını'),tAma=T('Ama'),tDor=T('dört'),tEks=T('eksik'),tSey=T('Seyyid'),tBas=T('başa'),tAc=T('Aç.'),tBu=ws.filter(o=>o.w==='Bu')[1].s,tTam=T('tam'),tPeki=T('Peki'),tTut=T('tuttu'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: KURTARDI|TOPKAPI|AHMED|1728'DE|KENDİSİ|DÖRT|EKSİK|VEHBİ|AÇ|DÖRTTÜ
// IMGS: [['ac','tex/ac.jpg'],['ad','tex/ad.jpg'],['ap','tex/ap.jpg']]
// BODY
const TF=[1000,900];const COL='sepia(.5) brightness(.8) contrast(1.15)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,560);x.restore();
 text('TEK BİR KELİME',W/2,290,100,GOLD,'PS',600,'center',a,6);text('PADİŞAHI NASIL KURTARDI?',W/2,420,60,'#f3ece0','PS',600,'center',a,2);}
function shade(k=.75){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function tile(ch,num,X,Y,w,a,numA,col=GOLD){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(24,19,13,.95)';x.fillRect(X-w/2,Y-w*.62,w,w*1.24);x.strokeStyle='rgba(216,180,106,.65)';x.lineWidth=4;x.strokeRect(X-w/2,Y-w*.62,w,w*1.24);x.restore();
 x.save();x.globalAlpha=a;x.font=`${w*.52}px "Noto Naskh Arabic","DejaVu Sans",serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f3ece0';x.fillText(ch,X,Y-w*.18);x.restore();text(num,X,Y+w*.38,w*.3,col,'PS',600,'center',a*numA);}
function sA(t){bg('ac');plate('ac',1.04+.1*sm(0,tYer,t),TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.9,3.5,t));}
function sB(t){bg('ap');const u=clamp((t-tYer)/(tUc-tYer));plate('ap',1.02+.14*u,1000,760,1000,'sepia(.35) brightness(.72) contrast(1.15)');vignette();text('TOPKAPI SARAYI',W/2,290,70,'#f3ece0','PS',600,'center',sm(tYer-.1,tYer+.3,t),4);glowWord('KAPISININ ÖNÜ',W/2,420,108,GOLD,sm(tYer+.5,tYer+.9,t));}
function sC(t){bg('ac');const u=clamp((t-tUc)/(tYaz-tUc));plate('ac',1.35+.3*u,1000,1020,1000,COL);vignette();shade();text('III. AHMED',W/2,290,76,'#f3ece0','PS',600,'center',sm(tUc-.1,tUc+.3,t),6);glowWord('1728',W/2,430,180,GOLD,sm(t17-.05,t17+.35,t));}
function sD(t){bg('ad');const u=clamp((t-tYaz)/(tEsk-tYaz));plate('ad',1.1+.3*u,760,700,1000,COL);vignette();shade();text('SON DİZE',W/2,290,72,'#f3ece0','PS',600,'center',sm(tYaz-.1,tYaz+.3,t),8);glowWord('PADİŞAHTAN',W/2,420,124,GOLD,sm(tKen-.15,tKen+.25,t));}
const LT=[['ا','1'],['ب','2'],['ج','3'],['د','4'],['ى','10'],['ك','20'],['م','40'],['س','60'],['ق','100']];
function sE(t){darkBg('ad');vignette();text('HER HARF',W/2,290,72,'#f3ece0','PS',600,'center',sm(tEsk-.1,tEsk+.3,t),6);glowWord('BİR SAYI',W/2,420,134,GOLD,sm(tSay-.15,tSay+.2,t));
 LT.forEach((l,i)=>tile(l[0],l[1],250+(i%3)*290,690+Math.floor(i/3)*305,225,clamp((t-tEsk)*6-i*.45),sm(tSay-.1+i*.07,tSay+.2+i*.07,t)));}
function sF(t){darkBg('ad');vignette();const a=sm(tHar-.1,tHar+.3,t);text('HARFLERİN TOPLAMI',W/2,300,72,'#f3ece0','PS',600,'center',a,4);
 LT.slice(0,6).forEach((l,i)=>{const p=sm(tHar+.5+i*.1,tHar+1.5+i*.1,t);x.save();x.globalAlpha=a;tile(l[0],l[1],W/2+(i-2.5)*(175-15*p),600+p*30,135,clamp((t-tHar)*8-i*.5),1);x.restore();});
 text('=',W/2,900,120,'#f3ece0','PS',600,'center',sm(tHar+1.3,tHar+1.6,t));glowWord('YAPIM YILI',W/2,1080,130,GOLD,sm(tYil-.3,tYil+.1,t));pill('HİCRÎ 1141',W/2,1270,70,'#f3ece0',sm(tYil+.1,tYil+.5,t));}
function sG(t){darkBg('ac',.6);vignette();const a=sm(tAma-.1,tAma+.3,t);text('ANLATILANA GÖRE',W/2,300,62,'#f3ece0','PS',600,'center',a,5);
 text('GEREKEN',300,640,52,'#f3ece0','PS',600,'center',a,3);text('1141',300,770,150,GOLD,'PS',600,'center',a);text('ÇIKAN',780,640,52,'#f3ece0','PS',600,'center',a,3);const n=Math.round(900+237*sm(tAma,tDor,t));text(String(n),780,770,150,n===1137?RED:'#f3ece0','PS',600,'center',a);
 stamp('4 EKSİK',1120,sm(tDor-.1,tDor+.25,t),130);}
function sH(t){bg('ap');const u=clamp((t-tSey)/(tBu-tSey));plate('ap',1.9+.25*u,1330,880,1000,'sepia(.5) brightness(.5) contrast(1.2)');vignette();text('ŞAİR',W/2,280,60,'#f3ece0','PS',600,'center',sm(tSey-.1,tSey+.3,t),10);glowWord('SEYYİD VEHBİ',W/2,400,116,GOLD,sm(tSey,tSey+.4,t));
 const a=sm(tBas-.2,tBas+.2,t),b=sm(tAc-.12,tAc+.12,t);if(a>0){x.save();x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.9)';x.fillRect(50,800,980,420);x.strokeStyle=GOLD;x.lineWidth=3;x.strokeRect(50,800,980,420);x.restore();}
 text('BESMELEYLE İÇ SUYU',W/2,1110,78,'#f3ece0','PS',600,'center',a,2);x.save();x.setLineDash([16,12]);x.strokeStyle='rgba(216,180,106,.8)';x.lineWidth=4;x.globalAlpha=a*(1-b);x.strokeRect(W/2-130,845,260,170);x.restore();x.save();x.translate(W/2,930);x.scale(1.6-.6*b,1.6-.6*b);glowWord('AÇ',0,0,190,GOLD,b);x.restore();}
function sI(t){darkBg('ad');vignette();const a=sm(tBu-.1,tBu+.3,t);glowWord('"AÇ"',W/2,350,170,GOLD,a);tile('ا','1',260,850,300,a,sm(tBu+.3,tBu+.6,t));text('+',W/2,830,130,'#f3ece0','PS',600,'center',a);tile('چ','3',820,850,300,sm(tBu+.15,tBu+.45,t),sm(tBu+.55,tBu+.85,t));glowWord('= 4',W/2,1240,210,GOLD,sm(tTam-.1,tTam+.2,t));}
function sP(t){bg('ac');const u=clamp((t-tPeki)/(tCun-tPeki));plate('ac',1.6-.2*u,1000,1050,1000,'sepia(.5) brightness(.6) contrast(1.2)');vignette();shade();text('1137 + 4',W/2,290,100,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),4);glowWord('= 1141',W/2,430,160,GOLD,sm(tTut-.25,tTut+.1,t));}
function sZ(t){bg('ac');const u=sm(tCun-.1,DUR-.1,t);plate('ac',1.32-.28*u,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t));}
const SC=[[0,sA],[tYer-.12,sB],[tUc-.12,sC],[tYaz-.12,sD],[tEsk-.12,sE],[tHar-.12,sF],[tAma-.12,sG],[tSey-.12,sH],[tBu-.12,sI],[tPeki-.12,sP],[tCun-.12,sZ]];
