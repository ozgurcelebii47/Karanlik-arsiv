// TIMES
const tBes=T('beşinci'),t1845=T("1845'te"),tVal=T('Valide'),tHal=T("Haliç'e"),tTah=T('Tahtadan'),tAdi=T('Adına'),tIlk=T('İlk'),tUcr=T('ücretsizdi'),tPara=T('para'),tKop3=T('kez')-.75,tSon=T('Sonuncusu'),t1992=T("1992'de"),tYan=T('yandı'),tBug=T('Bugünkü'),t1994=T("1994'te"),tPeki=T('Peki'),tYap=T('yapıldı?'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: 1845'TE|1992'DE|1994'TE|BEŞİNCİ|ÜCRETSİZDİ,?|YANDI
// IMGS: [['gk','tex/gk.jpg']]
// BODY
const TF=[400,420];const COL='saturate(.95) brightness(.8) contrast(1.1)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('GALATA KÖPRÜSÜ',W/2,290,92,GOLD,'PS',600,'center',a,4);text('ASLINDA KAÇINCI KÖPRÜ?',W/2,410,56,'#f3ece0','PS',600,'center',a,2);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function sA(t){bg('gk');const z=1.1+0.1*sm(0,t1845,t);plate('gk',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.3,2.9,t));
 glowWord('5.',W/2,1200,220,GOLD,sm(tBes-.05,tBes+.3,t)*(1-sm(2.6,3.0,t)));}
function sB(t){bg('gk');const u=clamp((t-t1845)/(tTah-t1845));const p=plate('gk',1.25+.25*u,300,330,1000);vignette();
 glowWord('1845',W/2,330,190,GOLD,sm(t1845-.05,t1845+.4,t));text('BEZMİÂLEM VALİDE SULTAN',W/2,480,54,'#f3ece0','PS',600,'center',sm(tVal-.1,tVal+.3,t),3);
 pill('HALİÇ',W/2,1350,56,GOLD,sm(tHal-.1,tHal+.3,t));}
function planks(a,t,t0){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(80,140,170,.22)';x.fillRect(0,1150,W,200);
 for(let i=0;i<14;i++){const r=clamp((t-t0)*4-i*.25);if(r<=0)continue;const X=40+i*72;x.fillStyle=i%2?'#8a6a3a':'#a07c45';x.globalAlpha=a*r;x.fillRect(X,1060-20*(1-r),64,90);x.strokeStyle='#3b2a14';x.lineWidth=3;x.strokeRect(X,1060-20*(1-r),64,90);}
 x.globalAlpha=a;x.fillStyle='#3b2a14';for(let i=0;i<5;i++){x.fillRect(80+i*220,1150,120,60);}x.restore();}
function sC(t){darkBg('gk');vignette();const a=sm(tTah-.1,tTah+.3,t),b=sm(tAdi-.1,tAdi+.3,t);
 text('İLK KÖPRÜ',W/2,300,62,'#f3ece0','PS',600,'center',a*(1-b),5);glowWord('TAHTADAN',W/2,420,110,GOLD,a*(1-b));
 text('ADI',W/2,300,62,'#f3ece0','PS',600,'center',b,5);glowWord('YENİ KÖPRÜ',W/2,420,110,GOLD,b);text('CİSR-İ CEDÎD',W/2,540,48,'#f3ece0','PS',600,'center',b*.9,6);
 planks(a,t,tTah);}
function sD(t){bg('gk');const u=clamp((t-tIlk)/(tKop3-tIlk));plate('gk',1.5+.2*u,420,560,1000,'sepia(.5) brightness(.55) contrast(1.15)');vignette();
 const a=sm(tIlk-.1,tIlk+.3,t);text('İLK 3 GÜN',W/2,300,66,'#f3ece0','PS',600,'center',a,6);glowWord('ÜCRETSİZ',W/2,420,120,GOLD,sm(tUcr-.1,tUcr+.3,t));
 stamp('MÜRÜRİYE',1000,sm(tPara-.15,tPara+.2,t),80);text('GEÇİŞ PARASI',W/2,1180,50,'#f3ece0','PS',600,'center',sm(tPara,tPara+.3,t),5);}
const YRS=['1845','1863','1875','1912','1994'];
function line(t,n,hl,a){if(a<=0)return;x.save();x.globalAlpha=a;const X0=170,X1=910,Y=1000;x.strokeStyle='rgba(216,180,106,.5)';x.lineWidth=4;x.beginPath();x.moveTo(X0,Y);x.lineTo(X1,Y);x.stroke();x.restore();
 for(let i=0;i<5;i++){const v=n[i];if(v<=0)continue;const X=X0+i*(X1-X0)/4;x.save();x.globalAlpha=a*v;x.fillStyle=i===hl?GOLD:'#f3ece0';x.beginPath();x.arc(X,1000,i===hl?26:18,0,7);x.fill();x.restore();
  text(YRS[i],X,i%2?1110:890,48,i===hl?GOLD:'#f3ece0','PS',600,'center',a*v,2);text((i+1)+'.',X,i%2?890:1110,40,'rgba(243,236,224,.7)','PS',600,'center',a*v,2);}}
function sE(t){darkBg('gk');vignette();const a=sm(tKop3-.1,tKop3+.3,t);text('ÜÇ KEZ',W/2,300,66,'#f3ece0','PS',600,'center',a,6);glowWord('YENİDEN',W/2,420,120,GOLD,a);
 const d=tSon-tKop3;line(t,[1,sm(tKop3+.3,tKop3+.6,t),sm(tKop3+.3+d*.25,tKop3+.6+d*.25,t),sm(tKop3+.3+d*.5,tKop3+.6+d*.5,t),0],-1,a);}
function sF(t){bg('gk');const u=clamp((t-tSon)/(tBug-tSon));plate('gk',1.2+.2*u,500,350,1000,'sepia(.9) saturate(1.6) hue-rotate(-20deg) brightness(.45) contrast(1.3)');vignette();
 x.save();x.globalAlpha=.35*sm(t1992,tYan,t);x.fillStyle=RED;x.fillRect(0,0,W,H);x.restore();
 text('1912 KÖPRÜSÜ',W/2,300,62,'#f3ece0','PS',600,'center',sm(tSon-.1,tSon+.3,t),5);glowWord('1992',W/2,430,190,GOLD,sm(t1992-.05,t1992+.35,t));stamp('YANDI',1000,sm(tYan-.15,tYan+.2,t),96);}
function sG(t){darkBg('gk');vignette();const a=sm(tBug-.1,tBug+.3,t);text('BUGÜNKÜ KÖPRÜ',W/2,300,62,'#f3ece0','PS',600,'center',a,5);glowWord('1994',W/2,430,170,GOLD,sm(t1994-.05,t1994+.35,t));
 line(t,[1,1,1,1,sm(t1994,t1994+.4,t)],4,1);pill('5. KÖPRÜ',W/2,1300,56,GOLD,sm(t1994+.3,t1994+.7,t));}
function sP(t){bg('gk');const u=clamp((t-tPeki)/(tCun-tPeki));plate('gk',1.25+.15*u,TF[0],TF[1],1000,COL);vignette();
 text('NEDEN HEP',W/2,300,66,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),5);glowWord('YENİDEN YAPILDI?',W/2,420,96,GOLD,sm(tYap-.6,tYap-.2,t));}
function sZ(t){bg('gk');const u=sm(tCun-.1,DUR-.15,t);const z=1.35-0.25*u;plate('gk',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1845-.12,sB],[tTah-.12,sC],[tIlk-.12,sD],[tKop3-.12,sE],[tSon-.12,sF],[tBug-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
