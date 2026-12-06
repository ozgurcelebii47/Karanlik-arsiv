// TIMES
const tSul=T('Sultanahmet'),tMis=T('Mısır'),tFir=T('Firavun'),t3500=T('3.500'),tBir=T('Bir'),t30=ws.filter(o=>o.w==='30')[0].s,tBug=T('Bugün'),t19=T('19'),tAlt2=ws.filter(o=>o.w==='Alt')[0].s,tKir=T('kırıldı'),tBil=T('bilerek'),tKimse=T('Kimse'),tKai=T('Kaidesinde'),tLat=T('Latincesi'),tYun=T('Yunancası'),t32=T('32.'),tIki=T('İki'),tVe=T('Ve');
// PLATE: W*(name==='ext'?1.06:1.12)
// HL: DİKİLİTAŞ|MISIR|3.500|30|19|32|KESİLDİ|KIRILDI|LATİNCESİ|YUNANCASI|SULTANAHMET
// IMGS: [['obe','tex/obe.jpg'],['ext','tex/ext.jpg']]
// BODY

const OF=[355,300];
function hook(a){hookT(a,'DİKİLİTAŞ','ALT KISMI NEREDE?');}
function sA(t){bg('obe');const z=1.35+0.08*sm(0,tSul,t);plate('obe',z,OF[0],OF[1]);vignette();hook(1-sm(1.6,2.3,t));}
function sB(t){bg('ext');const u=clamp((t-tSul)/(tFir-tSul));plate('ext',1.12+.1*u,330,380);vignette();
 text('SULTANAHMET MEYDANI',W/2,1290,46,'#e9dcc2','PS',600,'center',sm(tSul,tSul+.3,t),5);
 const a=sm(tMis-.05,tMis+.3,t);if(a>0){x.fillStyle=`rgba(4,3,2,${.45*a})`;x.fillRect(0,0,W,H);glowWord('MISIR',W/2,880,180,GOLD,a);}}
function sC(t){darkBg('obe');vignette();const u=sm(tFir,tFir+.4,t);text('FİRAVUN III. TUTMOSİS',W/2,700,48,'#e9dcc2','PS',600,'center',u,4);
 const a=sm(t3500-.05,t3500+.4,t),k=1+.04*(t-t3500);x.save();x.translate(W/2,900);x.scale(k,k);glowWord('3.500 YIL',0,0,170,GOLD,a);x.restore();text('KARNAK · AMON TAPINAĞI',W/2,1060,32,'#cfc3ad','PM',500,'center',a*.85,5);}
function obel(X,base,h,mode,a,col){x.save();x.globalAlpha=a;const w0=80,w1=52;x.beginPath();x.moveTo(X-w0/2,base);x.lineTo(X-w1/2,base-h);x.lineTo(X,base-h-60);x.lineTo(X+w1/2,base-h);x.lineTo(X+w0/2,base);x.closePath();
 if(mode==='dash'){x.setLineDash([12,9]);x.strokeStyle=col||GOLD;x.lineWidth=4;x.stroke();}else{const g=x.createLinearGradient(X-40,0,X+40,0);g.addColorStop(0,'#5a2a20');g.addColorStop(.5,'#a05a40');g.addColorStop(1,'#4a2218');x.fillStyle=g;x.fill();x.strokeStyle='rgba(216,180,106,.8)';x.lineWidth=2;x.stroke();}x.restore();}
const OB={X:540,base:1500,H:1000};
function sD(t){darkBg('obe');vignette();const a=sm(tBir,tBir+.4,t);obel(OB.X,OB.base,OB.H,'dash',a);
 x.save();x.globalAlpha=a;x.strokeStyle='rgba(216,180,106,.6)';x.lineWidth=2;x.beginPath();x.moveTo(760,OB.base);x.lineTo(760,OB.base-OB.H-60);x.stroke();x.restore();text('≈30 M',860,OB.base-OB.H/2,44,GOLD,'PS',600,'center',sm(t30-.05,t30+.3,t),2);
 const b=sm(tBug,tBug+.6,t);if(b>0){x.save();x.beginPath();x.rect(0,0,W,OB.base-OB.H*.36);x.clip();obel(OB.X,OB.base,OB.H,'solid',b);x.restore();
  x.save();x.globalAlpha=b;x.fillStyle='rgba(224,83,61,.18)';x.fillRect(OB.X-60,OB.base-OB.H*.36,120,OB.H*.36);x.restore();text('≈19 M',300,OB.base-OB.H*.68,44,GOLD,'PS',600,'center',sm(t19-.05,t19+.3,t),2);}}
function sE(t){darkBg('obe');vignette();const cut=OB.base-OB.H*.36;x.save();x.beginPath();x.rect(0,0,W,cut);x.clip();obel(OB.X,OB.base,OB.H,'solid',1);x.restore();
 x.save();x.strokeStyle=RED;x.lineWidth=5;x.beginPath();for(let i=0;i<=8;i++){const X=OB.X-60+i*15,Y=cut+(i%2?14:-10);i?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();x.restore();
 obel(OB.X,OB.base,OB.H,'dash',.35,RED);
 text('KIRILDI MI?',W/2,cut+150,64,GOLD,'PS',600,'center',sm(tKir-.1,tKir+.25,t),3);text('KESİLDİ Mİ?',W/2,cut+240,64,RED,'PS',600,'center',sm(tBil-.1,tBil+.25,t),3);}
function sF(t){bg('obe');const u=clamp((t-tKimse)/(tKai-tKimse));plate('obe',1.6+.2*u,OF[0],470,900,'sepia(.6) brightness(.48) contrast(1.25)');vignette();glowWord('KİMSE BİLMİYOR',W/2,1400,84,GOLD,sm(tKimse,tKimse+.3,t));}
function plaque(X,Y,lang,num,a,col){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(30,26,22,.9)';x.fillRect(X-200,Y-170,400,340);x.strokeStyle=col;x.lineWidth=4;x.strokeRect(X-200,Y-170,400,340);x.restore();
 text(lang,X,Y-110,40,'#e9dcc2','PS',600,'center',a,4);glowWord(num,X,Y+10,170,col,a);text('GÜNDE DİKİLDİ',X,Y+120,30,'#cfc3ad','PM',500,'center',a,3);}
function sG(t){darkBg('obe');vignette();text('KAİDEDEKİ İKİ YAZIT',W/2,560,42,'#e9dcc2','PS',600,'center',sm(tKai,tKai+.3,t),5);
 plaque(300,900,'LATİNCE','30',sm(tLat-.05,tLat+.3,t),GOLD);plaque(780,900,'YUNANCA','32',sm(tYun-.05,tYun+.3,t),RED);}
function sH(t){darkBg('obe');vignette();const a=sm(tIki-.1,tIki+.3,t);glowWord('30',300,900,220,GOLD,a);glowWord('32',780,900,220,RED,a);glowWord('≠',W/2,900,180,'#e9dcc2',sm(T('anlaşamıyor.')-.1,T('anlaşamıyor.')+.3,t));}
function sI(t){bg('obe');const u=sm(tVe-.1,DUR-.15,t);const z=1.55-0.2*u;plate('obe',z,OF[0],OF[1]+100*(1-u));vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tSul-.12,sB],[tFir-.12,sC],[tBir-.12,sD],[tAlt2-.12,sE],[tKimse-.12,sF],[tKai-.12,sG],[tIki-.12,sH],[tVe-.12,sI]];
