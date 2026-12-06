// TIMES
const t1964=T("1964'te"),tGal=T('galerisinde'),tSol=T('soluk'),tBunlar=T('Bunlar'),tRun=T('rünleriydi.'),tOku=T('Okunabilen'),tHalf=T('Halfdan.'),tYak=T('Yaklaşık'),tVar=T('Varang'),tKaz=T('kazıdı.'),t1975=T("1975'te"),tAri=T('Ari.'),tHalf2=ws.filter(o=>o.w==='Halfdan')[0].s,tKimse=T('Kimse'),tAma=T('Ama');
// PLATE: W*(name==='aya'?1.12:1.3)
// HL: AYASOFYA|VİKİNG|1964|1975|HALFDAN|ARİ|VARANG|RÜNLERİYDİ|İSKANDİNAV
// IMGS: [['aya','tex/aya.jpg'],['ain','tex/ain.jpg']]
// BODY
const AF=[530,250];
function hook(a){hookT(a,'AYASOFYA','MERMERDEKİ VİKİNG ADI');}
const R={h:[[.5,0,.5,2],[.1,.7,.9,1.3],[.9,.7,.1,1.3]],a:[[.5,0,.5,2],[.2,.75,.8,1.15]],l:[[.3,0,.3,2],[.3,0,.85,.5]],f:[[.3,0,.3,2],[.3,.45,.85,0],[.3,.95,.85,.5]],t:[[.5,0,.5,2],[.5,0,.12,.45],[.5,0,.88,.45]],n:[[.5,0,.5,2],[.8,.75,.2,1.15]],r:[[.3,0,.3,2],[.3,0,.8,.45],[.8,.45,.3,.9],[.3,.9,.85,2]],i:[[.5,0,.5,2]]};
function runes(word,X,Y,s,prog,fade,col,glow){const n=word.length,gap=s*1.05,x0=X-(n*gap)/2;x.save();x.lineCap='round';x.lineWidth=s*.11;
 [...word].forEach((ch,i)=>{const p=clamp(prog*n-i);if(p<=0)return;const al=fade?fade(i):1;x.globalAlpha=al;x.strokeStyle=col;x.shadowColor=col;x.shadowBlur=glow||0;
  const L=R[ch];const k=Math.ceil(p*L.length);for(let j=0;j<k;j++){const [a,b,c,d]=L[j];const q=j<k-1?1:(p*L.length-(k-1));x.beginPath();x.moveTo(x0+i*gap+a*s,Y-s+b*s);x.lineTo(x0+i*gap+(a+(c-a)*q)*s,Y-s+(b+(d-b)*q)*s);x.stroke();}});x.restore();}
function marble(a){x.save();x.globalAlpha=a;const X=90,Y=640,w=900,h=520;const g=x.createLinearGradient(X,Y,X+w,Y+h);g.addColorStop(0,'#4a4540');g.addColorStop(.5,'#5e5852');g.addColorStop(1,'#3a3632');x.fillStyle=g;x.fillRect(X,Y,w,h);
 x.strokeStyle='rgba(30,26,22,.45)';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(X,Y+40+i*55);x.bezierCurveTo(X+300,Y+i*61,X+600,Y+80+i*48,X+w,Y+20+i*57);x.stroke();}
 x.strokeStyle='rgba(216,180,106,.5)';x.lineWidth=3;x.strokeRect(X,Y,w,h);x.restore();}
function sA(t){bg('aya');const z=1.05+0.08*sm(0,t1964,t);plate('aya',z,AF[0],AF[1]+60);vignette();hook(1-sm(2.4,3.1,t));}
function sB(t){bg('ain');const u=clamp((t-t1964)/(tBunlar-t1964));plate('ain',1.0+.15*u,380,330+60*u,900,'sepia(.55) brightness(.6) contrast(1.2)');vignette();
 text('1964',W/2,1330,64,GOLD,'PS',600,'center',sm(t1964-.05,t1964+.3,t),6);text('ÜST KAT · GÜNEY GALERİSİ',W/2,1400,32,'#cfc3ad','PM',500,'center',sm(tGal-.1,tGal+.3,t),5);
 const s=sm(tSol-.1,tSol+.6,t);if(s>0){x.save();x.globalAlpha=.55*s;x.strokeStyle='#e9dcc2';x.lineWidth=2;for(let i=0;i<12;i++){x.beginPath();const X=380+(i*61)%320,Y=820+(i*37)%160;x.moveTo(X,Y);x.lineTo(X+10+(i%3)*8,Y+40);x.stroke();}x.restore();}}
function sC(t){darkBg('ain',.78);vignette();marble(sm(tBunlar-.1,tBunlar+.3,t));const p=sm(tBunlar,tRun+.6,t);const o=sm(tOku,tOku+.6,t);
 runes('halftan'.replace('t','d')==='halfdan'?'halftan':'halftan',W/2,960,105,p,i=>i<3?.45-.25*o:1,'#d9d2c4',0);text('İSKANDİNAV RÜNLERİ',W/2,560,44,GOLD,'PS',600,'center',sm(tRun-.2,tRun+.2,t),5);
 if(o>0){x.save();x.globalAlpha=o;x.strokeStyle=GOLD;x.lineWidth=3;x.setLineDash([10,8]);x.strokeRect(W/2-0.5*105*1.05+0,820,4*105*1.05-15,190);x.restore();text('OKUNABİLEN KISIM',W/2+170,1240,30,GOLD,'PM',500,'center',o,4);}}
function sD(t){darkBg('ain',.8);vignette();marble(1);runes('halftan',W/2,960,105,1,i=>i<3?.25:1,GOLD,22);const a=sm(tHalf-.05,tHalf+.35,t);glowWord('HALFDAN',W/2,560,130,GOLD,a);}
function sE(t){bg('aya');const u=clamp((t-tYak)/(t1975-tYak));plate('aya',1.2+.12*u,AF[0]-120,AF[1]+200,900,'sepia(.6) brightness(.5) contrast(1.25)');vignette();
 const a=sm(tVar-.05,tVar+.3,t);x.fillStyle=`rgba(4,3,2,${.4*a})`;x.fillRect(0,0,W,H);glowWord('VARANG',W/2,820,140,GOLD,a);glowWord('MUHAFIZLARI',W/2,960,96,GOLD,a);
 text('İMPARATORUN İSKANDİNAV MUHAFIZLARI',W/2,1080,30,'#cfc3ad','PM',500,'center',a*.9,3);const k=sm(tKaz-.1,tKaz+.3,t);text('ADINI KAZIDI',W/2,1420,52,RED,'PS',600,'center',k,4);}
function sF(t){darkBg('ain',.8);vignette();marble(sm(t1975-.1,t1975+.3,t));text('1975 · AYNI GALERİ',W/2,560,44,'#e9dcc2','PS',600,'center',sm(t1975,t1975+.3,t),5);
 runes('ari',W/2,960,120,sm(tAri-.6,tAri+.4,t),null,GOLD,18);glowWord('ARİ',W/2,1290,110,GOLD,sm(tAri,tAri+.3,t));}
function sG(t){bg('ain');const u=clamp((t-tHalf2)/(tAma-tHalf2));plate('ain',1.3+.15*u,400,420,900,'sepia(.5) brightness(.42) contrast(1.3)');vignette();
 glowWord('?',W/2,820,300,GOLD,sm(tHalf2,tHalf2+.4,t));text('KİMSE BİLMİYOR',W/2,1400,60,RED,'PS',600,'center',sm(tKimse-.05,tKimse+.3,t),4);}
function sH(t){bg('aya');const u=sm(tAma-.1,DUR-.15,t);const z=1.18-0.13*u;plate('aya',z,AF[0],AF[1]+60+100*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1964-.12,sB],[tBunlar-.12,sC],[tHalf-.12,sD],[tYak-.12,sE],[t1975-.12,sF],[tHalf2-.12,sG],[tAma-.12,sH]];
