// TIMES
const t1823=T("1823"),tYan=T('yangın,'),tIki=T('İkinci'),tMim=T('Mimarı'),tBar=T('barok.'),t1826=T('1826'),tBir=T('Birkaç'),tKal=T('kaldırdı.'),tVe=T('Ve'),tNus=T('Nusretiye,'),tZaf=ws.filter(o=>o.w==='zafer')[0].s,tPeki=T('Peki'),tPad=T('Padişahın'),tCun=T('Çünkü');
// PLATE: W*1.25
// HL: NUSRETİYE|ZAFER|ZAFERİ|1823'TE|1826|TOPHANE'DE|MAHMUD|KRİKOR|BALYAN'DI|BAROK|YENİÇERİ|ORDUSUNA|NUSRET
// IMGS: [['nu','tex/nu.jpg']]
// BODY
const TF=[720,330];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('NUSRETİYE',W/2,290,120,GOLD,'PS',600,'center',a,4);text('HANGİ ZAFERİN ADI?',W/2,410,58,'#f3ece0','PS',600,'center',a,3);}
function sA(t){bg('nu');const z=1.15+0.1*sm(0,t1823,t);plate('nu',z,TF[0],TF[1]);vignette();hook(1-sm(2.6,3.3,t));}
function flames(a,t,cy){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const X=40+i*40,h=180+120*Math.sin(i*1.7+t*7)+80*Math.sin(i*.9+t*11);
 const g=x.createLinearGradient(0,cy,0,cy-h);g.addColorStop(0,`rgba(224,83,61,${.55*a})`);g.addColorStop(.6,`rgba(216,140,60,${.25*a})`);g.addColorStop(1,'rgba(216,180,106,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(X-34,cy);x.quadraticCurveTo(X-10,cy-h*.5,X+4*Math.sin(t*9+i),cy-h);x.quadraticCurveTo(X+12,cy-h*.5,X+34,cy);x.fill();}x.restore();}
function sB(t){bg('nu');const u=clamp((t-t1823)/(tIki-t1823));plate('nu',1.3+.15*u,520,380,900,'sepia(.8) brightness(.45) contrast(1.3)');vignette();
 const f=sm(tYan-.4,tYan+.3,t);flames(f,t,1300);x.fillStyle=`rgba(224,83,61,${.12*f})`;x.fillRect(0,0,W,H);
 glowWord('1823',W/2,470,200,RED,sm(t1823-.05,t1823+.4,t));text('TOPHANE YANGINI',W/2,640,60,'#f3ece0','PS',600,'center',sm(tYan-.2,tYan+.2,t),5);
 text('KIŞLA VE CAMİSİ YANDI',W/2,1420,52,RED,'PS',600,'center',sm(T('yaktı.')-.4,T('yaktı.'),t),3);}
function sC(t){bg('nu');const u=clamp((t-tIki)/(t1826-tIki));plate('nu',1.45+.3*u,740,320+20*u,900);vignette();
 text('II. MAHMUD',W/2,430,96,GOLD,'PS',600,'center',sm(tIki-.1,tIki+.3,t)*(1-sm(tMim-.3,tMim,t)),5);
 text('YENİ CAMİ',W/2,540,58,'#f3ece0','PS',600,'center',sm(T('yeni')-.1,T('yeni')+.3,t)*(1-sm(tMim-.3,tMim,t)),5);
 text('MİMAR',W/2,410,52,'#f3ece0','PS',600,'center',sm(tMim-.1,tMim+.3,t),8);text('KRİKOR BALYAN',W/2,500,84,GOLD,'PS',600,'center',sm(tMim-.1,tMim+.3,t),3);
 text('ÜSLUP: BAROK',W/2,1400,56,GOLD,'PS',600,'center',sm(tBar-.6,tBar-.2,t),5);}
function sD(t){darkBg('nu');vignette();const u=sm(t1826-.05,t1826+.4,t),k=sm(tBir-.3,tBir+.2,t);glowWord('1826',W/2,560-60*k,200,GOLD,u);
 text('CAMİ BİTTİ',W/2,740-60*k,60,'#f3ece0','PS',600,'center',u*(1-k),5);
 const m=u*(1-k);if(m>0){x.save();x.globalAlpha=m;x.strokeStyle=GOLD;x.lineWidth=5;x.fillStyle='rgba(216,180,106,.08)';const cx=W/2,by=1250;x.fillRect(cx-230,by-170,460,170);x.strokeRect(cx-230,by-170,460,170);x.beginPath();x.arc(cx,by-170,150,Math.PI,0);x.fill();x.stroke();[-330,330].forEach(dx=>{x.strokeRect(cx+dx-14,by-560,28,560);x.beginPath();x.moveTo(cx+dx-14,by-560);x.lineTo(cx+dx,by-660);x.lineTo(cx+dx+14,by-560);x.stroke();});x.restore();}
 text('BİRKAÇ AY SONRA',W/2,700,54,'#f3ece0','PS',600,'center',k,5);
 const y=sm(T('yeniçeri')-.1,T('yeniçeri')+.3,t);text('YENİÇERİ OCAĞI',W/2,1000,92,GOLD,'PS',600,'center',y,3);
 const s=sm(tKal-.1,tKal+.4,t);if(s>0){x.save();x.strokeStyle=RED;x.lineWidth=12;x.beginPath();x.moveTo(150,1000);x.lineTo(150+780*s,1000);x.stroke();x.restore();}
 text('KALDIRILDI',W/2,1160,70,RED,'PS',600,'center',s,8);}
function sE(t){bg('nu');const u=clamp((t-tVe)/(tPeki-tVe));plate('nu',1.6+.35*u,625,230+60*u,900,'sepia(.5) brightness(.6) contrast(1.2)');vignette();
 glowWord('NUSRETİYE',W/2,470,130,GOLD,sm(tNus-.1,tNus+.3,t));text('NUSRET = ZAFER',W/2,1400,76,'#f3ece0','PS',600,'center',sm(tZaf-.2,tZaf+.2,t),6);}
function sF(t){darkBg('nu',.8);vignette();const a=sm(tPeki-.1,tPeki+.3,t),r=sm(tPad-.2,tPad+.3,t);
 glowWord('?',W/2,820,260,GOLD,a*(1-r));text('ZAFER KİME KARŞI?',W/2,520,62,'#f3ece0','PS',600,'center',a,3);
 glowWord('KENDİ',W/2,820,150,RED,r);glowWord('ORDUSUNA',W/2,980,130,RED,r);}
function sG(t){bg('nu');const u=sm(tCun-.1,DUR-.15,t);const z=1.45-0.3*u;plate('nu',z,TF[0],TF[1]-30*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1823-.12,sB],[tIki-.12,sC],[t1826-.12,sD],[tVe-.12,sE],[tPeki-.12,sF],[tCun-.12,sG]];
