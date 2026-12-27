// TIMES
const Tk=(w,k)=>ws.filter(o=>o.w.startsWith(w))[k].s;const tPad=T('padişahın'),tDam=T('damadı'),tAdi=T('Adı'),tRus=T('Rüstem'),tRiv=T('Rivayete'),tRak=T('rakipleri'),tMih=T('Mihrimah'),tCuz=T('cüzzamlı'),tYay=T('yaydı'),tKan=T('Kanuni'),tHek=T('hekim'),tHek2=T('Hekim'),tBit2=Tk('bit',1),tBul=T('buldu'),tCuz2=Tk('cüzzamlı',1),tOlm=T('olmaz'),t1539=T('1539'),tDug=T('düğün'),tPeki=T('Peki'),tEfs=T('efsane'),tCun=T('Çünkü');
// PLATE: W*0.95
// HL: BİT|RÜSTEM|PAŞA|MİHRİMAH|SULTAN'LA|CÜZZAMLI|CÜZZAMLIDA|KANUNİ|1539'DA|EFSANE|DAMADI
// IMGS: [['rustem','tex/rustem.jpg'],['saray','tex/saray.jpg'],['mihrimah','tex/mihrimah.jpg']]
// BODY
function fitSize(s,size,maxW=980){x.save();x.font=`600 ${size}px PS`;const w=x.measureText(s).width;x.restore();return w>maxW?size*maxW/w:size;}
function gw(s,Y,size,a,col=GOLD){glowWord(s,W/2,Y,fitSize(s,size),col,a);}
function sub(s,a,Y=290,sz=64){text(s,W/2,Y,fitSize(s,sz),'#f3ece0','PS',600,'center',a,3);}
function small(s,a,Y=1440,sz=34){if(a>0){x.save();x.globalAlpha=a*.6;x.fillStyle='#000';x.fillRect(0,Y-sz*.9,W,sz*1.8);x.restore();}text(s,W/2,Y,fitSize(s,sz,960),'rgba(243,236,224,.75)','PS',500,'center',a);}
function shade(k=.8){const g=x.createLinearGradient(0,120,0,640);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.6,`rgba(0,0,0,${k*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,640);}
function hook(a,big,smallS,t=0){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,600);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,600);x.restore();
 const k=1.25-.25*sm(0,.35,t);x.save();x.translate(W/2,290);x.scale(k,k);text(big,0,0,fitSize(big,210,900),GOLD,'PS',600,'center',a,4);x.restore();text(smallS,W/2,450,fitSize(smallS,62),'#f3ece0','PS',600,'center',a,2);}
function stamp(s,Y,a,size=110){if(a<=0)return;size=fitSize(s,size,820);x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.font=`600 ${size}px PS`;const w=x.measureText(s).width+90;x.fillStyle='rgba(8,6,4,.85)';x.fillRect(-w/2,-size*.9,w,size*1.8);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size*.9,w,size*1.8);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
const COL='sepia(.45) brightness(.78) contrast(1.15)';
const U=(a,b,t)=>clamp((t-a)/(b-a));
const s2=tPad-.2;
function sA(t){bg('rustem');plate('rustem',1.25+.3*sm(0,1.6,t),300,420,900,COL);vignette();hook(1,'BİR BİT','PAŞAYI DAMAT MI YAPTI?',t);}
function sA2(t){bg('rustem');plate('rustem',1.6+.2*U(s2,tAdi,t),300,300,900,COL);vignette();shade(.85);sub('PADİŞAHIN',sm(s2,s2+.25,t),290,64);gw('DAMADI',460,180,sm(tDam-.15,tDam+.15,t));stamp('BİR BİT YÜZÜNDEN',1150,sm(T('yaptı')-.1,T('yaptı')+.2,t),90);}
function sB(t){bg('rustem');plate('rustem',1.15+.15*U(tAdi,tRiv,t),360,330,900,COL);vignette();shade(.85);sub('ADI',sm(tAdi-.1,tAdi+.2,t),290,60);gw('RÜSTEM PAŞA',440,150,sm(tRus-.05,tRus+.25,t));small('Kanuni’nin sadrazamı · Saraybosna yakınlarında doğdu',sm(tRus+.3,tRus+.6,t),1380,34);}
function sC(t){bg('saray');plate('saray',1.5+.2*U(tRiv,tMih,t),578,423,900,COL);vignette();shade(.85);sub('RİVAYETE GÖRE',sm(tRiv-.1,tRiv+.2,t),290,64);gw('RAKİPLERİ',440,150,sm(tRak-.1,tRak+.2,t));small('Topkapı Sarayı · Bâb-ı Hümâyun',sm(tRak+.3,tRak+.6,t),1380,34);}
function sD(t){bg('mihrimah');plate('mihrimah',1.3+.2*U(tMih,tCuz,t),512,300,900,COL);vignette();shade(.85);sub('KANUNİ’NİN KIZI',sm(tMih-.1,tMih+.2,t),290,64);gw('MİHRİMAH SULTAN',440,130,sm(tMih,tMih+.3,t));small('Üsküdar’daki Mihrimah Sultan Camii',sm(tMih+.4,tMih+.7,t),1380,34);}
function sE(t){bg('rustem');plate('rustem',2.0+.3*U(tCuz,tKan,t),300,560,900,'grayscale(.7) sepia(.3) brightness(.6) contrast(1.25)');vignette();shade(.88);sub('DEDİKODU',sm(tCuz-.1,tCuz+.2,t),290,64);stamp('CÜZZAMLI!',1000,sm(tCuz-.05,tCuz+.2,t),140);}
function sF(t){bg('saray');plate('saray',2.0+.3*U(tKan,tHek2,t),620,600,900,COL);vignette();shade(.85);gw('KANUNİ',330,150,sm(tKan-.1,tKan+.2,t));sub('BİR HEKİM GÖNDERDİ',sm(tHek-.1,tHek+.2,t),480,64);small('Rüstem o sırada Diyarbekir beylerbeyiydi',sm(tHek+.3,tHek+.6,t),1380,34);}
function sG(t){bg('rustem');plate('rustem',1.5+.4*U(tHek2,tCuz2,t),285,440,900,COL);vignette();shade(.85);sub('PAŞANIN ÜSTÜNDE',sm(tHek2-.1,tHek2+.2,t),290,64);gw('BİR BİT',460,190,sm(tBit2-.15,tBit2+.15,t));stamp('BULUNDU',1150,sm(tBul-.1,tBul+.2,t),120);}
function sH(t){bg('mihrimah');plate('mihrimah',1.8+.25*U(tCuz2,t1539,t),377,600,900,COL);vignette();shade(.88);sub('O ZAMANKİ İNANÇ',sm(tCuz2-.1,tCuz2+.2,t),290,64);gw('CÜZZAMLIDA',430,140,sm(tCuz2,tCuz2+.25,t));gw('BİT OLMAZ',580,140,sm(tOlm-.15,tOlm+.15,t),RED);}
function sI(t){bg('mihrimah');plate('mihrimah',1.1+.15*U(t1539,tPeki,t),525,420,900,COL);vignette();shade(.85);gw('1539',420,200,sm(t1539-.1,t1539+.2,t));stamp('DÜĞÜN',1150,sm(tDug-.1,tDug+.2,t),130);small('Ona “kehle-i ikbâl” (talih biti) dendi',sm(tDug+.3,tDug+.6,t),1440,34);}
function sP(t){bg('rustem');plate('rustem',1.25+.15*U(tPeki,tCun,t),360,450,900,'grayscale(.85) brightness(.42) contrast(1.2)');vignette();shade(.85);gw('EFSANE',330,150,sm(tEfs-.15,tEfs+.15,t));gw('Mİ?',490,150,sm(tEfs+.1,tEfs+.4,t),RED);small('TDV: Büyük ihtimalle sonradan çıkmış bir rivayet',sm(tEfs+.3,tEfs+.6,t),1380,34);}
function sZ(t){bg('rustem');const u=sm(tCun-.1,DUR-.1,t);plate('rustem',1.6-.35*u,300,420,900,COL);vignette();hook(sm(DUR-1.0,DUR-.2,t),'BİR BİT','PAŞAYI DAMAT MI YAPTI?',1);}
const SC=[[0,sA],[s2,sA2],[tAdi-.12,sB],[tRiv-.12,sC],[tMih-.12,sD],[tCuz-.12,sE],[tKan-.12,sF],[tHek2-.12,sG],[tCuz2-.12,sH],[t1539-.12,sI],[tPeki-.12,sP],[tCun-.12,sZ]];
