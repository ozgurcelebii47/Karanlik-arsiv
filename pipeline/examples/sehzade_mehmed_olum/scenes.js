// TIMES
const tMan=T('Manisa'),tAni=T('aniden'),tYil=T('Yıl'),tAnl=T('Anlatılana'),tCic=T('çiçek'),tAci=T('Acılı'),tOgl=T('oğlunun'),tKul=T('külliye'),tMim=T('Mimar'),tSul=T('sultan'),tOnc=T('Önce'),tBit=T('bitti'),tCam=T('cami'),tBes=T('beş'),tAc=T('açıldı'),tPeki=T('Peki'),tNed=T('neden'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: KANUNİ'NİN|MEHMED|MANİSA'DA|ANİDEN|ÖLDÜ|1543|ÇİÇEK|HASTALIĞIYDI|KÜLLİYE|SİNAN'IN|SULTAN|TÜRBE|CAMİ|BEŞ|AÇILDI|ŞEHZADE|NEDEN
// IMGS: [['turbe','tex/turbe.jpg'],['kapi','tex/kapi.jpg'],['kanuni','tex/kanuni.jpg'],['kanuni2','tex/kanuni2.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS,t=0){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 const k=1.25-.25*sm(0,.35,t);x.save();x.translate(W/2,290);x.scale(k,k);text(big,0,0,fitSize(big,190,700),GOLD,'PS',600,'center',a,4);x.restore();text(smallS,W/2,440,fitSize(smallS,62),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
const U=(a,b,t)=>clamp((t-a)/(b-a));
function sA(t){bg('turbe');plate('turbe',1.1+.2*sm(0,2.4,t),400,330,880,COL);vignette();hook(1,'ANİDEN',"KANUNİ'NİN OĞLU NEDEN ÖLDÜ?",t);}
function sB(t){bg('kanuni2');plate('kanuni2',1.2+.2*U(tMan-.3,tYil,t),560,420,880,'grayscale(.4) sepia(.5) brightness(.65) contrast(1.2)');vignette();shade(.85);sub('MANİSA',sm(tMan-.3,tMan,t),290,100);stamp('ANİDEN ÖLDÜ',1180,sm(tAni-.1,tAni+.2,t),115);}
function sC(t){bg('turbe');plate('turbe',1.5+.25*U(tYil,tAnl,t),390,560,880,COL);vignette();shade(.85);gw('1543',330,200,sm(tYil-.1,tYil+.2,t));small('Şehzade Mehmed Türbesi · İstanbul',sm(tYil+.5,tYil+.8,t),1330,36);}
function sD(t){bg('turbe');plate('turbe',1.8+.3*U(tAnl,tAci,t),520,380,880,'grayscale(.5) sepia(.5) brightness(.6) contrast(1.2)');vignette();shade(.85);sub('ANLATILANA GÖRE',sm(tAnl-.1,tAnl+.2,t),290,66);stamp('ÇİÇEK HASTALIĞI',1180,sm(tCic-.1,tCic+.2,t),100);}
function sE(t){bg('kanuni');plate('kanuni',1.6+.25*U(tAci,tKul,t),420,380,880,COL);vignette();shade(.85);gw('ACILI BABA',330,160,sm(tAci-.1,tAci+.2,t));gw('KANUNİ',490,110,sm(tOgl-.2,tOgl+.1,t),'#f3ece0');small('Kanuni Sultan Süleyman Türbesi',sm(tOgl,tOgl+.3,t),1330,36);}
function sE2(t){bg('kapi');plate('kapi',1.1+.2*U(tKul,tMim,t),400,420,880,COL);vignette();shade(.85);sub('OĞLUNUN ADINA',1,290,66);gw('KOCA BİR KÜLLİYE',450,110,sm(tKul-.2,tKul+.1,t));}
function sF(t){bg('kapi');plate('kapi',1.5+.4*U(tMim,tOnc,t),520,440,880,COL);vignette();shade(.85);sub('MİMAR SİNAN',sm(tMim-.1,tMim+.2,t),290,80);gw('İLK SULTAN ESERİ',450,110,sm(tSul-.3,tSul,t));small('Şehzade Camii · 1543–1548',sm(tSul+.3,tSul+.6,t),1330,36);}
function sG(t){bg('turbe');plate('turbe',1.6+.3*U(tOnc,tCam,t),390,220,880,COL);vignette();shade(.85);gw('ÖNCE TÜRBE',330,160,sm(tOnc-.1,tOnc+.2,t));stamp('BİTTİ',1180,sm(tBit-.1,tBit+.2,t),130);}
function sH(t){bg('kapi');plate('kapi',1.7+.3*U(tCam,tPeki,t),150,250,880,COL);vignette();shade(.85);gw('CAMİ',330,180,sm(tCam-.1,tCam+.2,t));stamp('5 YIL SONRA',1180,sm(tBes-.1,tBes+.2,t),115);small('Ağustos 1548',sm(tAc,tAc+.3,t),1330,36);}
function sP(t){bg('turbe');plate('turbe',1.4+.15*U(tPeki,tCun,t),400,420,880,'grayscale(.85) brightness(.45) contrast(1.2)');vignette();shade(.85);gw('GENÇ ŞEHZADE',330,150,sm(tPeki-.1,tPeki+.2,t));gw('NEDEN ÖLDÜ?',490,120,sm(tNed-.2,tNed+.1,t),RED);}
function sZ(t){bg('turbe');const u=sm(tCun-.1,DUR-.1,t);plate('turbe',1.35-.25*u,400,330,880,COL);vignette();hook(sm(DUR-1.2,DUR-.2,t),'ANİDEN',"KANUNİ'NİN OĞLU NEDEN ÖLDÜ?",1);}
const SC=[[0,sA],[tMan-.3,sB],[tYil-.12,sC],[tAnl-.12,sD],[tAci-.12,sE],[tKul-.3,sE2],[tMim-.12,sF],[tOnc-.12,sG],[tCam-.12,sH],[tPeki-.12,sP],[tCun-.12,sZ]];
