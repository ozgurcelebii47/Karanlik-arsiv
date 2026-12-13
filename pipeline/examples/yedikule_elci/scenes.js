// TIMES
const tZin=T('zindanıydı'),tFat=T('Fatih'),t1458=T("1458'de"),tUc=T('üç'),tDort=T('Dört'),tYedi=T('yedi'),tOnce=T('Önce'),tAlt=T('altın'),tHaz2=T('Hazine'),tTop=T("Topkapı'ya"),tZnd=T('zindana'),tOsm=T("Osmanlı'yla"),tElc=T('elçisi'),tKap=T('kapatılırdı'),t1768=T("1768'de"),tRus=T('Rus'),tPeki=T('Peki'),tGel=T('geliyordu?'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: 1458'DE|1768'DE|ZİNDANA|ZİNDANIYDI|YEDİ|HAZİNEYDİ,?|RUS
// IMGS: [['yk','tex/yk.jpg']]
// BODY
const TF=[600,260];const COL='sepia(.6) brightness(.78) contrast(1.15)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('YEDİKULE',W/2,290,104,GOLD,'PS',600,'center',a,8);text('ELÇİLERİN ZİNDANI',W/2,410,60,'#f3ece0','PS',600,'center',a,3);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function tower(X,Y,h,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.fillRect(X-45,Y-h,90,h);for(let i=0;i<4;i++)x.fillRect(X-45+i*26,Y-h-22,16,22);x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=3;x.strokeRect(X-45,Y-h,90,h);x.restore();}
function towers(t,nOld,nNew,a){if(a<=0)return;x.save();x.globalAlpha=a*.6;x.fillStyle='#5a5148';x.fillRect(60,1080,960,90);x.restore();
 const xs=[130,265,400,540,680,815,950];const old=[0,2,4,6],nw=[1,3,5];
 old.forEach((k,i)=>tower(xs[k],1080,300,'#7d7468',a*clamp(nOld-i)));nw.forEach((k,i)=>{const v=clamp(nNew-i);tower(xs[k],1080,260*ease(v)+1,GOLD,a*Math.min(1,v*3));});}
function sA(t){bg('yk');const z=1.1+0.1*sm(0,tFat,t);plate('yk',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.4,3.0,t));}
function sB(t){darkBg('yk');vignette();text('FATİH SULTAN MEHMED',W/2,300,58,'#f3ece0','PS',600,'center',sm(tFat-.1,tFat+.3,t),4);glowWord('1458',W/2,430,180,GOLD,sm(t1458-.05,t1458+.35,t));
 towers(t,0,(t-tUc)*2.2,1);pill('3 YENİ KULE',W/2,1300,54,GOLD,sm(tUc,tUc+.4,t));}
function sC(t){darkBg('yk');vignette();const a=sm(tDort-.1,tDort+.3,t);text('4 ESKİ + 3 YENİ',W/2,300,66,'#f3ece0','PS',600,'center',a,5);glowWord('7 KULE',W/2,430,140,GOLD,sm(tYedi-.1,tYedi+.3,t));
 towers(t,(t-tDort)*5,3,1);}
function coins(t,a){if(a<=0)return;for(let i=0;i<16;i++){const r=clamp((t-tAlt)*5-i*.3);if(r<=0)continue;const col=i%3===2?'#c9ccd1':GOLD;const X=W/2+((i%4)-1.5)*150,Y=1250-Math.floor(i/4)*60-30*(1-r);
 x.save();x.globalAlpha=a*r;x.fillStyle=col;x.beginPath();x.ellipse(X,Y,62,22,0,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=3;x.stroke();x.restore();}}
function sD(t){darkBg('yk');vignette();const a=sm(tOnce-.1,tOnce+.3,t);text('ÖNCE',W/2,300,62,'#f3ece0','PS',600,'center',a,6);glowWord('HAZİNE',W/2,420,130,GOLD,a);
 text('ALTIN · GÜMÜŞ',W/2,560,56,'#f3ece0','PS',600,'center',sm(tAlt-.1,tAlt+.3,t),5);coins(t,1);}
function sE(t){bg('yk');const u=clamp((t-tHaz2)/(tOsm-tHaz2));plate('yk',1.2+.25*u,450,300,1000,'sepia(.7) brightness(.5) contrast(1.25)');vignette();
 const k=1-sm(tZnd-.3,tZnd,t);pill('HAZİNE → TOPKAPI SARAYI',W/2,330,48,GOLD,sm(tTop-.15,tTop+.25,t));text('16. YÜZYIL',W/2,440,44,'#f3ece0','PS',600,'center',sm(tTop,tTop+.3,t),6);
 stamp('ZİNDAN',1000,sm(tZnd-.15,tZnd+.2,t),100);}
function bars(a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#1a1612';for(let i=0;i<8;i++){const X=120+i*120;x.fillRect(X-12,620,24,900);}x.fillRect(80,640,920,26);x.fillRect(80,1480,920,26);x.restore();}
function sF(t){bg('yk');plate('yk',1.6,300,330,1050,'sepia(.6) brightness(.45) contrast(1.2)');vignette();const a=sm(tOsm-.1,tOsm+.3,t);
 text('SAVAŞA GİREN DEVLETİN',W/2,300,58,'#f3ece0','PS',600,'center',a,3);glowWord('ELÇİSİ',W/2,420,130,GOLD,sm(tElc-.1,tElc+.3,t));
 const b=sm(tKap-.2,tKap+.25,t);x.save();x.translate(0,-200*(1-b));bars(b);x.restore();}
function sG(t){bg('yk');const u=clamp((t-t1768)/(tPeki-t1768));plate('yk',1.3+.2*u,650,230,1000,COL);vignette();
 glowWord('1768',W/2,330,180,GOLD,sm(t1768-.05,t1768+.35,t));text('RUS ELÇİSİ OBRESKOV',W/2,480,56,'#f3ece0','PS',600,'center',sm(tRus-.1,tRus+.3,t),3);}
function sP(t){bg('yk');const u=clamp((t-tPeki)/(tCun-tPeki));plate('yk',1.25+.15*u,TF[0],TF[1],1000,COL);vignette();
 text('ELÇİYİ HAPSETMEK',W/2,300,66,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),4);glowWord('NE ANLAMA GELİYORDU?',W/2,420,72,GOLD,sm(tGel-.6,tGel-.2,t));}
function sZ(t){bg('yk');const u=sm(tCun-.1,DUR-.15,t);const z=1.35-0.25*u;plate('yk',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tFat-.12,sB],[tDort-.12,sC],[tOnce-.12,sD],[tHaz2-.12,sE],[tOsm-.12,sF],[t1768-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
