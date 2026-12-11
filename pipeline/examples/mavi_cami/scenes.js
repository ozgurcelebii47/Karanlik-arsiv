// TIMES
const tDeg=T('değil'),tBir=T('Birinci'),t1609=T('1609'),tMim=T('Mimarı'),tSed=T('Sedefkâr'),tIc=T('İçeride'),t20=T('20.000'),tIzn=T('İznik'),tMav=T('Mavi'),tYes=T('yeşil'),tBey=T('beyaz'),tOn=T('Onların'),tBoy=T('boyalı'),tOrj=T('orijinal'),tTur=T('Turistler'),tPeki=T('Peki'),tSul=T('Sultan'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: MAVİ|1609'DA|SEDEFKÂR|20.000'DEN|İZNİK|ORİJİNAL|SULTAN|AHMED
// IMGS: [['mc','tex/mc.jpg']]
// BODY
const TF=[500,360];const COL='saturate(1.05) brightness(.82) contrast(1.1)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('MAVİ CAMİ',W/2,290,130,GOLD,'PS',600,'center',a,6);text('ASIL ADI BU DEĞİL',W/2,410,58,'#f3ece0','PS',600,'center',a,2);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function box(p,l,tp,r,b,a,col,t){if(a<=0)return;const X=ix=>W/2+(ix-p.fx)*p.s,Y=iy=>p.cy+(iy-p.fy)*p.s;x.save();x.globalAlpha=a*(.8+.2*Math.sin(t*6));x.strokeStyle=col;x.lineWidth=6;x.setLineDash([16,12]);x.strokeRect(X(l),Y(tp),X(r)-X(l),Y(b)-Y(tp));x.restore();}
function sA(t){bg('mc');const z=1.0+0.1*sm(0,tBir,t);plate('mc',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.2,2.8,t));
 const s=sm(tDeg-.1,tDeg+.3,t)*sm(2.4,2.8,t);text('ASIL ADI DEĞİL',W/2,330,80,RED,'PS',600,'center',s,5);}
function sB(t){bg('mc');const u=clamp((t-tBir)/(tIc-tBir));plate('mc',1.1+.25*u,270,280,1000);vignette();
 glowWord('1609',W/2,350,190,GOLD,sm(t1609-.05,t1609+.4,t)*(1-sm(tMim-.3,tMim,t)));text('I. AHMED YAPTIRMAYA BAŞLADI',W/2,480,50,'#f3ece0','PS',600,'center',sm(tBir-.1,tBir+.3,t)*(1-sm(tMim-.3,tMim,t)),3);
 const m=sm(tMim-.1,tMim+.3,t);text('MİMARI',W/2,280,56,'#f3ece0','PS',600,'center',m,6);text('SEDEFKÂR',W/2,380,110,GOLD,'PS',600,'center',sm(tSed-.15,tSed+.25,t),6);text('MEHMED AĞA',W/2,480,64,'#f3ece0','PS',600,'center',sm(tSed,tSed+.4,t),5);}
function sC(t){bg('mc');const u=clamp((t-tIc)/(tOn-tIc));const p=plate('mc',1.5+.25*u,570,380,1000,COL);vignette();box(p,375,335,765,435,sm(tIzn-.2,tIzn+.3,t),GOLD,t);
 const k=1-sm(tMav-.3,tMav,t);glowWord('20.000+',W/2,380,170,GOLD,sm(t20-.05,t20+.35,t)*k);text('İZNİK ÇİNİSİ',W/2,530,70,'#f3ece0','PS',600,'center',sm(tIzn-.1,tIzn+.3,t)*k,6);
 pill('MAVİ',W/2,330,60,'#6fa8dc',sm(tMav-.1,tMav+.2,t));pill('YEŞİL',W/2-240,450,52,'#8fc77a',sm(tYes-.1,tYes+.2,t));pill('BEYAZ',W/2+240,450,52,'#f3ece0',sm(tBey-.1,tBey+.2,t));}
function sD(t){bg('mc');const u=clamp((t-tOn)/(tTur-tOn));const p=plate('mc',1.45+.2*u,330,160,1000,COL);vignette();
 text('ÇİNİLERİN ÜSTÜ',W/2,330,64,'#f3ece0','PS',600,'center',sm(tOn-.1,tOn+.3,t),5);text('BOYA',W/2,440,96,GOLD,'PS',600,'center',sm(tBoy-.15,tBoy+.25,t)*(1-sm(tOrj-.3,tOrj,t)),8);
 const g=sm(tOrj-.1,tOrj+.25,t);if(g>0){x.save();x.translate(W/2,490);x.rotate(-.1);x.scale(1.3-.3*g,1.3-.3*g);x.globalAlpha=g;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-440,-80,880,160);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-440,-80,880,160);x.restore();
  x.save();x.translate(W/2,490);x.rotate(-.1);text('ÇOĞU ORİJİNAL DEĞİL',0,0,64,RED,'PS',600,'center',g,3);x.restore();}}
function sE(t){bg('mc');const u=clamp((t-tTur)/(tCun-tTur));plate('mc',1.1+.15*u,TF[0],TF[1],1000,COL);vignette();
 const k=1-sm(tPeki-.3,tPeki,t);text('TURİSTLER DER Kİ:',W/2,330,56,'#f3ece0','PS',600,'center',sm(tTur-.1,tTur+.3,t)*k,5);text('MAVİ CAMİ',W/2,450,110,'#6fa8dc','PS',600,'center',sm(tTur+.3,tTur+.7,t)*k,6);
 text('ASIL ADI?',W/2,270,70,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),6);glowWord('SULTAN AHMED',W/2,375,104,GOLD,sm(tSul-.1,tSul+.3,t));text('CAMİİ',W/2,475,70,GOLD,'PS',600,'center',sm(tSul+.2,tSul+.6,t),10);}
function sG(t){bg('mc');const u=sm(tCun-.1,DUR-.15,t);const z=1.25-0.25*u;plate('mc',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tBir-.12,sB],[tIc-.12,sC],[tOn-.12,sD],[tTur-.12,sE],[tCun-.12,sG]];
