// TIMES
const tAdi=T('Adı'),tIri=T('İrini'),tTop=T('Topkapı'),tYan=T('yanında'),tA2=ws.filter(o=>o.w==='Ayasofya')[0].s,tCev=T('çevrildi'),tIse=ws.filter(o=>o.w==='Aya')[1].s,tSil=T('silahların'),tDep=T('depo'),tIci=T('İçine'),tGan=T('ganimetleri'),t46=T("1846'da"),tSer=T('sergiye'),tEsk=T('Eski'),tEse=T('eserler'),tIst=T("İstanbul'un"),tMuz=T('müzeleri'),tPeki=T('Peki'),tMin=T('minaresi'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: ÇEVRİLMEDİ|İRİNİ|DEPO|GANİMETLERİ|1846'DA|MÜZELERİ|MİNARESİ
// IMGS: [['ai','tex/ai.jpg']]
// BODY
const TF=[500,390];const COL='sepia(.55) brightness(.82) contrast(1.15)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,560);x.restore();
 text('AYA İRİNİ',W/2,290,104,GOLD,'PS',600,'center',a,8);text('NEDEN CAMİ YAPILMADI?',W/2,410,58,'#f3ece0','PS',600,'center',a,3);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function church(cx,cy,a,col,mins){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=4;
 x.fillRect(cx-160,cy-170,320,170);x.strokeRect(cx-160,cy-170,320,170);x.fillRect(cx-90,cy-250,180,80);x.strokeRect(cx-90,cy-250,180,80);
 x.beginPath();x.arc(cx,cy-250,90,Math.PI,0);x.fill();x.stroke();x.fillStyle='rgba(0,0,0,.6)';for(let i=0;i<5;i++)x.fillRect(cx-74+i*34,cy-232,14,42);
 x.beginPath();x.moveTo(cx-34,cy);x.lineTo(cx-34,cy-70);x.arc(cx,cy-70,34,Math.PI,0);x.lineTo(cx+34,cy);x.fill();
 if(mins>0){x.fillStyle=GOLD;x.globalAlpha=a*Math.min(1,mins*3);const h=440*ease(clamp(mins));[-205,205].forEach(d=>{x.fillRect(cx+d-14,cy-h,28,h);x.fillRect(cx+d-22,cy-h*.72,44,12);x.beginPath();x.moveTo(cx+d-16,cy-h);x.lineTo(cx+d,cy-h-80*clamp(mins));x.lineTo(cx+d+16,cy-h);x.fill();});}
 x.restore();}
function sword(X,Y,r,L,a,col='#c9ccd1'){if(a<=0)return;x.save();x.translate(X,Y);x.rotate(r);x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.moveTo(-11,0);x.lineTo(-11,-L+40);x.lineTo(0,-L);x.lineTo(11,-L+40);x.lineTo(11,0);x.fill();x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.lineTo(0,-L+20);x.stroke();
 x.fillStyle=GOLD;x.fillRect(-48,0,96,16);x.fillRect(-9,16,18,70);x.beginPath();x.arc(0,96,15,0,7);x.fill();x.restore();}
function shield(X,Y,R,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#8a4a36';x.beginPath();x.arc(X,Y,R,0,7);x.fill();x.strokeStyle=GOLD;x.lineWidth=10;x.stroke();x.beginPath();x.arc(X,Y,R*.6,0,7);x.lineWidth=4;x.stroke();x.fillStyle=GOLD;x.beginPath();x.arc(X,Y,R*.2,0,7);x.fill();x.restore();}
function amphora(X,Y,k,a){if(a<=0)return;x.save();x.translate(X,Y);x.scale(k,k);x.globalAlpha=a;x.fillStyle='#b07a4c';x.beginPath();x.moveTo(-28,-190);x.lineTo(28,-190);x.lineTo(22,-140);x.bezierCurveTo(110,-100,80,40,24,90);x.lineTo(-24,90);x.bezierCurveTo(-80,40,-110,-100,-22,-140);x.closePath();x.fill();x.strokeStyle='#b07a4c';x.lineWidth=12;[1,-1].forEach(s=>{x.beginPath();x.moveTo(s*24,-175);x.quadraticCurveTo(s*95,-170,s*70,-80);x.stroke();});
 x.strokeStyle='rgba(20,12,8,.7)';x.lineWidth=7;x.beginPath();x.moveTo(-72,-50);x.lineTo(72,-50);x.moveTo(-76,-20);x.lineTo(76,-20);x.stroke();x.restore();}
function sA(t){bg('ai');const z=1.06+0.1*sm(0,tAdi,t);plate('ai',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.5,3.1,t));}
function sB(t){bg('ai');const u=clamp((t-tAdi)/(tTop-tAdi));plate('ai',1.75+.15*u,600,280,1000,COL);vignette();text('ADI',W/2,290,58,'#f3ece0','PS',600,'center',sm(tAdi-.1,tAdi+.3,t),8);glowWord('AYA İRİNİ',W/2,420,140,GOLD,sm(tIri-.35,tIri+.1,t));}
function sC(t){darkBg('ai');vignette();const a=sm(tTop-.1,tTop+.3,t);text('TOPKAPI SARAYI BAHÇESİ',W/2,310,60,'#f3ece0','PS',600,'center',a,3);
 x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=5;x.setLineDash([22,14]);x.strokeRect(70,700,480,600);x.restore();
 church(310,1130,a,'#b9a37a',0);text('AYA İRİNİ',310,1200,46,GOLD,'PS',600,'center',a,2);
 const T2=ws.find(o=>o.w.startsWith("Ayasofya'nın")).s,b=sm(T2-.1,T2+.4,t);church(770,1130,b,'#8f877b',0);text('AYASOFYA',770,1200,46,'#f3ece0','PS',600,'center',b,2);pill('YAN YANA',W/2,460,62,GOLD,sm(tYan-.15,tYan+.25,t));}
function sD(t){darkBg('ai');vignette();const a=sm(tA2-.1,tA2+.3,t);text('AYASOFYA',W/2,300,66,'#f3ece0','PS',600,'center',a,6);glowWord('CAMİ OLDU',W/2,430,130,GOLD,sm(tCev-.4,tCev,t));x.save();x.translate(W/2,1250);x.scale(1.3,1.3);church(0,0,a,'#8f877b',(t-tA2-.4)*1.1);x.restore();}
function sE(t){bg('ai');const u=clamp((t-tIse)/(tIci-tIse));plate('ai',1.25+.25*u,330,440,1000,'sepia(.7) brightness(.55) contrast(1.25)');vignette();text('AYA İRİNİ İSE',W/2,310,64,'#f3ece0','PS',600,'center',sm(tIse-.1,tIse+.3,t),4);
 const b=sm(tSil-.1,tSil+.4,t);sword(W/2-190,1230,.62,600,b);sword(W/2+190,1230,-.62,600,b);stamp('SİLAH DEPOSU',480,sm(tDep-.15,tDep+.2,t),84);}
function sF(t){darkBg('ai');vignette();const a=sm(tIci-.1,tIci+.3,t);text('İÇİ DOLDU',W/2,300,64,'#f3ece0','PS',600,'center',a,6);glowWord('SAVAŞ GANİMETİ',W/2,430,104,GOLD,sm(tGan-.4,tGan,t));
 for(let i=0;i<7;i++)sword(150+i*130,1330,(i%2?.07:-.07),430+60*(i%3),clamp((t-tIci)*4-i*.5));for(let i=0;i<4;i++)shield(210+i*220,1240,92,clamp((t-tIci-.6)*4-i*.6));}
function sG(t){bg('ai');const u=clamp((t-t46)/(tEsk-t46));plate('ai',1.5+.25*u,620,420,1000,COL);vignette();glowWord('1846',W/2,330,190,GOLD,sm(t46-.05,t46+.35,t));pill('DEPO → SERGİ',W/2,510,60,'#f3ece0',sm(tSer-.15,tSer+.25,t));}
function sH(t){darkBg('ai');vignette();const a=sm(tEsk-.1,tEsk+.3,t),b=sm(tEse-.5,tEse-.1,t);x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=5;x.strokeRect(80,560,440,760);x.globalAlpha=b;x.strokeRect(560,560,440,760);x.restore();
 sword(235,1120,.18,440,a);sword(365,1120,-.18,440,a);shield(300,1110,100,a);amphora(780,1080,1.7,b);text('SİLAHLAR',300,460,64,GOLD,'PS',600,'center',a,3);text('ESERLER',780,460,64,GOLD,'PS',600,'center',b,3);}
function sI(t){bg('ai');const u=clamp((t-tIst)/(tPeki-tIst));plate('ai',1.15+.2*u,480,380,1000,COL);vignette();text("İSTANBUL'UN",W/2,290,62,'#f3ece0','PS',600,'center',sm(tIst-.1,tIst+.3,t),5);glowWord('MÜZELERİ',W/2,420,140,GOLD,sm(tMuz-.1,tMuz+.3,t));}
function sP(t){bg('ai');const u=clamp((t-tPeki)/(tCun-tPeki));plate('ai',1.5-.2*u,520,300,1000,COL);vignette();text('PEKİ NEDEN',W/2,300,66,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),4);glowWord('MİNARESİ YOK?',W/2,430,116,GOLD,sm(tMin-.2,tMin+.2,t));}
function sZ(t){bg('ai');const u=sm(tCun-.1,DUR-.1,t);plate('ai',1.3-.24*u,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t));}
const SC=[[0,sA],[tAdi-.12,sB],[tTop-.12,sC],[tA2-.12,sD],[tIse-.12,sE],[tIci-.12,sF],[t46-.12,sG],[tEsk-.12,sH],[tIst-.12,sI],[tPeki-.12,sP],[tCun-.12,sZ]];
