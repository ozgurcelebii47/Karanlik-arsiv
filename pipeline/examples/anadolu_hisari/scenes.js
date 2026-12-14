// TIMES
const tYil=T('Yıldırım'),tGok=T('Göksu'),tFet=T('Fetihten'),tAlt=T('altmış'),tIlk=T('İlk'),tGuz=T('Güzelcehisar'),tAmc=T('Amacı'),tBiz=T("Bizans'ı"),tTim=T("Timur'un"),tYrm=T('yarım'),tAsr=T('Yarım'),tFat=T('Fatih,'),tRum=T('Rumeli'),t1453=T("1453'te"),tIki=T('iki'),tKap=T('kapattı'),tPeki=T('Peki'),tSif=T('sıfırdan'),tCun=T('Çünkü');
// PLATE: W*1.5
// HL: GÜZELCEHİSAR'DI|TİMUR'UN|1453'TE|FETHEDİLMEDEN|SIFIRDAN|YARIM
// IMGS: [['ah','tex/ah.jpg']]
// BODY
const TF=[560,330];const COL='sepia(.6) brightness(.78) contrast(1.15)';
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('ANADOLU HİSARI',W/2,290,104,GOLD,'PS',600,'center',a,8);text('FETİHTEN ÖNCE Mİ YAPILDI?',W/2,410,58,'#f3ece0','PS',600,'center',a,3);}
function pill(s,X,Y,size,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.font=`600 ${size}px PS`;x.letterSpacing='4px';const w=x.measureText(s).width+44;x.fillStyle='rgba(8,6,4,.92)';x.fillRect(X-w/2,Y-size*.75,w,size*1.5);x.strokeStyle=col;x.lineWidth=2;x.strokeRect(X-w/2,Y-size*.75,w,size*1.5);x.restore();text(s,X,Y,size,col,'PS',600,'center',a,4);}
function stamp(s,Y,a,size=80){if(a<=0)return;x.save();x.translate(W/2,Y);x.rotate(-.1);x.scale(1.3-.3*a,1.3-.3*a);x.globalAlpha=a;x.fillStyle='rgba(8,6,4,.85)';const w=s.length*size*.62+80;x.fillRect(-w/2,-size,w,size*2);x.strokeStyle=RED;x.lineWidth=8;x.strokeRect(-w/2,-size,w,size*2);x.restore();
 x.save();x.translate(W/2,Y);x.rotate(-.1);text(s,0,0,size,RED,'PS',600,'center',a,3);x.restore();}
function tower(X,Y,h,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.fillRect(X-50,Y-h,100,h);for(let i=0;i<4;i++)x.fillRect(X-50+i*28,Y-h-24,16,24);x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=3;x.strokeRect(X-50,Y-h,100,h);x.restore();}
function sA(t){bg('ah');const z=1.1+0.1*sm(0,tYil,t);plate('ah',z,TF[0],TF[1],1000,COL);vignette();hook(1-sm(2.4,3.0,t));}
function sB(t){bg('ah');const u=clamp((t-tYil)/(tFet-tYil));plate('ah',1.5+.3*u,720,360,1000,COL);vignette();
 pill('YILDIRIM BAYEZİD',W/2,320,58,GOLD,sm(tYil-.1,tYil+.3,t));text('GÖKSU DERESİ KIYISI',W/2,450,52,'#f3ece0','PS',600,'center',sm(tGok-.1,tGok+.3,t),4);}
function sC(t){darkBg('ah');vignette();const a=sm(tFet-.1,tFet+.3,t);text('FETİHTEN',W/2,300,62,'#f3ece0','PS',600,'center',a,6);glowWord('≈ 60 YIL ÖNCE',W/2,430,120,GOLD,sm(tAlt-.1,tAlt+.3,t));
 const p=sm(tAlt-.2,tAlt+.8,t);x.save();x.globalAlpha=a;x.strokeStyle='rgba(243,236,224,.5)';x.lineWidth=6;x.beginPath();x.moveTo(160,1000);x.lineTo(920,1000);x.stroke();
 x.strokeStyle=GOLD;x.lineWidth=10;x.beginPath();x.moveTo(160,1000);x.lineTo(160+760*p,1000);x.stroke();x.fillStyle=GOLD;x.beginPath();x.arc(160,1000,22,0,7);x.fill();x.fillStyle=RED;x.beginPath();x.arc(920,1000,22,0,7);x.fill();x.restore();
 text("1390'LAR",160,1100,50,GOLD,'PS',600,'center',a,2);text('1453',920,1100,50,RED,'PS',600,'center',a,2);text('HİSAR',160,900,42,'#f3ece0','PS',600,'center',a,3);text('FETİH',920,900,42,'#f3ece0','PS',600,'center',a,3);}
function sD(t){bg('ah');const u=clamp((t-tIlk)/(tAmc-tIlk));plate('ah',1.3+.2*u,650,340,1000,COL);vignette();
 text('İLK ADI',W/2,300,62,'#f3ece0','PS',600,'center',sm(tIlk-.1,tIlk+.3,t),6);glowWord('GÜZELCEHİSAR',W/2,430,110,GOLD,sm(tGuz-.1,tGuz+.3,t));}
function sE(t){darkBg('ah');vignette();const a=sm(tAmc-.1,tAmc+.3,t);text('AMAÇ',W/2,300,62,'#f3ece0','PS',600,'center',a,6);glowWord('BİZANS KUŞATMASI',W/2,430,96,GOLD,sm(tBiz-.1,tBiz+.3,t));
 {const b=sm(tBiz-.1,tBiz+.5,t);x.save();x.globalAlpha=b*.9;x.fillStyle='#5a5148';x.fillRect(100,1040,880,110);x.restore();[180,360,540,720,900].forEach((X,i)=>tower(X,1150,200+40*(i%2),'#7d7468',b*clamp((t-tBiz)*3-i*.3)));}
 stamp('TİMUR',800,sm(tTim-.15,tTim+.2,t),110);pill('KUŞATMA YARIM KALDI',W/2,1200,52,'#f3ece0',sm(tYrm-.1,tYrm+.3,t));}
function strait(t,a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(380,0,700,0);g.addColorStop(0,'rgba(40,52,60,.9)');g.addColorStop(1,'rgba(30,40,48,.9)');x.fillStyle=g;x.fillRect(420,640,240,760);
 x.strokeStyle='rgba(216,180,106,.25)';x.lineWidth=2;for(let i=0;i<8;i++){const Y=700+i*90+((t*40)%90);x.beginPath();x.moveTo(440,Y);x.quadraticCurveTo(540,Y-14,640,Y);x.stroke();}x.restore();
 text('BOĞAZ',540,680,34,'rgba(243,236,224,.7)','PS',600,'center',a,6);}
function sF(t){darkBg('ah');vignette();const a=sm(tAsr-.1,tAsr+.3,t);text('YARIM ASIR SONRA',W/2,300,62,'#f3ece0','PS',600,'center',a,4);glowWord('FATİH',W/2,430,130,GOLD,sm(tFat-.1,tFat+.3,t));
 strait(t,a);tower(820,1150,300,'#7d7468',a);text('ANADOLU',820,1230,40,'#f3ece0','PS',600,'center',a,3);
 const r=clamp((t-tRum)*1.6);tower(260,1150,320*ease(r)+1,GOLD,Math.min(1,r*3));text('RUMELİ',260,1230,40,GOLD,'PS',600,'center',r,3);}
function sG(t){darkBg('ah');vignette();strait(t,1);tower(820,1150,300,'#7d7468',1);tower(260,1150,320,GOLD,1);text('ANADOLU',820,1230,40,'#f3ece0','PS',600,'center',1,3);text('RUMELİ',260,1230,40,GOLD,'PS',600,'center',1,3);
 glowWord('1453',W/2,330,180,GOLD,sm(t1453-.05,t1453+.35,t));const c=sm(tKap-.6,tKap,t);x.save();x.strokeStyle=RED;x.lineWidth=10;x.setLineDash([26,14]);x.beginPath();x.moveTo(310,1000);x.lineTo(310+460*c,1000);x.stroke();x.restore();
 pill('BOĞAZ KAPANDI',W/2,520,56,RED,sm(tKap-.1,tKap+.3,t));}
function sP(t){bg('ah');const u=clamp((t-tPeki)/(tCun-tPeki));plate('ah',1.25+.15*u,TF[0],TF[1],1000,COL);vignette();
 text('FATİH NEDEN',W/2,300,66,'#f3ece0','PS',600,'center',sm(tPeki-.1,tPeki+.3,t),4);glowWord('SIFIRDAN BAŞLAMADI?',W/2,430,84,GOLD,sm(tSif-.2,tSif+.2,t));}
function sZ(t){bg('ah');const u=sm(tCun-.1,DUR-.15,t);const z=1.35-0.25*u;plate('ah',z,TF[0],TF[1],1000,COL);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[tYil-.12,sB],[tFet-.12,sC],[tIlk-.12,sD],[tAmc-.12,sE],[tAsr-.12,sF],[t1453-.12,sG],[tPeki-.12,sP],[tCun-.12,sZ]];
