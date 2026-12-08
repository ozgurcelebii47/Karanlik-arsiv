// TIMES
const t1732=T("1732'de"),tMah=T('Mahmud,'),tSac=T('saçaklı,'),t1837=T("1837'deki"),tKal=T('kaldırıldı,'),tTer=T('teras'),tBu2=ws.filter(o=>o.w==='Bu')[1].s,tTam=T('Tam'),tPeki=T('Peki'),tGrav=T('gravürler.'),t1956=T("1956'da"),tYen=T('yeniden'),tCun=T('Çünkü');
// PLATE: W*1.3
// HL: TOPHANE|ÇEŞME|ÇEŞMENİN|ÇATI|ÇATISI|ÇATIYI|ÇATISIZ|1732|1837|1956|119|MAHMUD|GRAVÜRLER|TERAS
// IMGS: [['tp','tex/tp.jpg']]
// BODY
const TF=[500,300];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('TOPHANE ÇEŞMESİ',W/2,290,100,GOLD,'PS',600,'center',a,3);text('ÇATISI NEREDE?',W/2,405,60,'#f3ece0','PS',600,'center',a,3);}
function sA(t){bg('tp');const z=1.12+0.1*sm(0,t1732,t);plate('tp',z,TF[0],TF[1]+40);vignette();hook(1-sm(2.6,3.3,t));}
// schematic fountain: roof = 0..1 (wide eaves roof), flat = 0..1 (terrace railing), lift = roof offset
function fount(cx,cy,s,roof,flat,lift,rc,a){x.save();x.globalAlpha=a;x.lineWidth=4;x.strokeStyle=GOLD;x.fillStyle='rgba(216,180,106,.08)';
 const bw=s,bh=s*.95,top=cy-bh/2;x.fillRect(cx-bw/2,top,bw,bh);x.strokeRect(cx-bw/2,top,bw,bh);
 [-1,0,1].forEach(k=>{const ax=cx+k*bw*.3,aw=bw*.16,ay=cy+bh*.12;x.beginPath();x.moveTo(ax-aw/2,cy+bh/2);x.lineTo(ax-aw/2,ay);x.quadraticCurveTo(ax,ay-aw*1.1,ax+aw/2,ay);x.lineTo(ax+aw/2,cy+bh/2);x.stroke();});
 x.globalAlpha=a*.5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(cx-bw/2+10,top+30+i*22);x.lineTo(cx+bw/2-10,top+30+i*22);x.stroke();}x.globalAlpha=a;
 if(roof>0){x.save();x.globalAlpha=a*roof;x.translate(0,-lift);x.strokeStyle=rc;x.fillStyle=rc==RED?'rgba(224,83,61,.18)':'rgba(216,180,106,.2)';
  x.beginPath();x.moveTo(cx-bw*.95,top-6);x.lineTo(cx-bw*.42,top-s*.32);x.lineTo(cx+bw*.42,top-s*.32);x.lineTo(cx+bw*.95,top-6);x.closePath();x.fill();x.stroke();
  x.beginPath();x.arc(cx,top-s*.32,s*.2,Math.PI,0);x.fill();x.stroke();x.beginPath();x.moveTo(cx,top-s*.52);x.lineTo(cx,top-s*.62);x.stroke();x.restore();}
 if(flat>0){x.save();x.globalAlpha=a*flat;x.strokeStyle='#f3ece0';x.lineWidth=3;const L=cx-bw*.55,R=cx+bw*.55;x.beginPath();x.moveTo(L,top-4);x.lineTo(R,top-4);x.stroke();
  x.beginPath();x.moveTo(L,top-50);x.lineTo(R,top-50);x.stroke();for(let i=0;i<=14;i++){const X=L+(R-L)*i/14;x.beginPath();x.moveTo(X,top-4);x.lineTo(X,top-(i%7===0?62:50));x.stroke();}x.restore();}
 x.restore();}
function sB(t){darkBg('tp');vignette();const u=sm(t1732-.05,t1732+.4,t),k=1+.04*(t-t1732);x.save();x.translate(W/2,520);x.scale(k,k);glowWord('1732',0,0,200,GOLD,u);x.restore();
 text('I. MAHMUD',W/2,680,60,'#f3ece0','PS',600,'center',sm(tMah-.1,tMah+.3,t),5);fount(W/2,1150,420,sm(tSac-.3,tSac+.4,t),0,0,GOLD,sm(T('Tophane')-.2,T('Tophane')+.3,t));
 text('GENİŞ SAÇAKLI ÇATI',W/2,1440,48,GOLD,'PS',600,'center',sm(tSac-.1,tSac+.3,t),4);}
function sC(t){darkBg('tp');vignette();const u=sm(t1837-.05,t1837+.4,t);glowWord('1837',W/2,520,200,RED,u);
 const k=sm(tKal-.1,tKal+.8,t);fount(W/2,1150,420,1-k,sm(tTer-.3,tTer+.3,t),k*260,k>0?RED:GOLD,1);
 text('ÇATI KALDIRILDI',W/2,1440,56,RED,'PS',600,'center',sm(tKal-.1,tKal+.3,t)*(1-sm(tTer-.2,tTer,t)),4);text('DÜZ TERAS',W/2,1440,56,'#f3ece0','PS',600,'center',sm(tTer-.1,tTer+.3,t),6);}
function sD(t){bg('tp');const u=clamp((t-tBu2)/(tPeki-tBu2));plate('tp',1.5+.25*u,TF[0]+60,130+40*u,900,'sepia(.5) brightness(.62) contrast(1.2)');vignette();
 text('ÇATISIZ YILLAR',W/2,470,64,GOLD,'PS',600,'center',sm(T('çatısız')-.1,T('çatısız')+.3,t),6);
 const c=sm(tTam,tTam+1.2,t);if(t>tTam-.1){x.fillStyle=`rgba(5,4,3,${.45*sm(tTam-.1,tTam+.2,t)})`;x.fillRect(0,1240,W,300);glowWord(Math.round(119*c)+' YIL',W/2,1390,150,RED,sm(tTam-.1,tTam+.2,t));}}
function sE(t){darkBg('tp',.6);x.fillStyle='rgba(60,45,25,.35)';x.fillRect(0,0,W,H);vignette();const a=sm(tPeki-.1,tPeki+.3,t),g=sm(tGrav-.6,tGrav+.2,t);
 x.save();x.globalAlpha=.25*g;x.strokeStyle='#e9dcc2';x.lineWidth=1.5;for(let i=-40;i<60;i++){x.beginPath();x.moveTo(i*24,500);x.lineTo(i*24+700,1500);x.stroke();}x.restore();
 x.save();x.globalAlpha=g;x.strokeStyle='#e9dcc2';x.lineWidth=6;x.strokeRect(160,560,760,880);x.lineWidth=2;x.strokeRect(180,580,720,840);x.restore();
 fount(W/2,1150,380,g,0,0,'#e9dcc2',Math.max(g,.45*a));glowWord('?',W/2,860,220,GOLD,a*(1-g));text('ESKİ ÇATIYI KİM HATIRLADI?',W/2,450,50,'#f3ece0','PS',600,'center',a*(1-g),3);glowWord('ESKİ GRAVÜRLER',W/2,450,84,GOLD,sm(tGrav-.3,tGrav+.2,t));}
function sF(t){darkBg('tp');vignette();const u=sm(t1956-.05,t1956+.4,t);glowWord('1956',W/2,520,200,GOLD,u);const r=sm(tYen-.3,tYen+.6,t);
 fount(W/2,1150,420,r,1-r,(1-r)*-200,GOLD,1);text('ÇATI GERİ GELDİ',W/2,1440,56,GOLD,'PS',600,'center',sm(tYen-.1,tYen+.3,t),5);}
function sG(t){bg('tp');const u=sm(tCun-.1,DUR-.15,t);const z=1.4-0.28*u;plate('tp',z,TF[0],TF[1]+40-120*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1732-.12,sB],[t1837-.12,sC],[tBu2-.12,sD],[tPeki-.12,sE],[t1956-.12,sF],[tCun-.12,sG]];
