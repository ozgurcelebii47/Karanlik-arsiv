// TIMES
const t1550=T("1550'de"),tKan=T("Kanuni'nin"),t1557=T("1557'de"),tMim=T('Mimarı'),tIki=T('İki'),tUc=T('üçer'),tDig=T('diğer'),tTop=T('Toplam'),tRiv=T('Rivayete'),tSif=T('şifre:'),tKan2=ws.filter(o=>o.w==='Kanuni,')[0].s,tDor=T('dördüncü'),tVe=T('ve'),tOnu=T('onuncu'),tPeki=T('Peki'),tKim=T('Kimse'),tCun=T('Çünkü');
// PLATE: W*1.0
// HL: SÜLEYMANİYE'NİN|SÜLEYMANİYE|MİNARELERİ|DÖRT?|DÖRT|1550'DE|1557'DE|SİNAN|ON|ŞEREFE|DÖRDÜNCÜ|ONUNCU|KANUNİ'NİN|KANUNİ
// IMGS: [['sm','tex/sm.jpg']]
// BODY
const MF=[470,390];
function hook(a){if(a<=0)return;x.save();x.globalAlpha=a;const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text('SÜLEYMANİYE',W/2,290,112,GOLD,'PS',600,'center',a,4);text('NEDEN 4 MİNARE?',W/2,405,60,'#f3ece0','PS',600,'center',a,3);}
function sA(t){bg('sm');const z=1.5+0.08*sm(0,t1550,t);plate('sm',z,MF[0],MF[1],1000);vignette();hook(1-sm(2.4,3.0,t));}
function sB(t){darkBg('sm');vignette();const a=sm(t1550-.05,t1550+.35,t),b=sm(t1557-.1,t1557+.35,t);
 glowWord('1550',W/2,640,190,GOLD,a*(1-.55*b));text('KANUNİ’NİN EMRİYLE',W/2,780,46,'#cfc3ad','PM',500,'center',sm(tKan-.1,tKan+.3,t)*(1-.55*b),4);
 x.save();x.globalAlpha=b;x.strokeStyle=GOLD;x.lineWidth=4;x.beginPath();x.moveTo(W/2,840);x.lineTo(W/2,840+130*b);x.stroke();x.restore();
 text('7 YIL',W/2,920,40,'#f3ece0','PS',600,'center',sm(T('yedi')-.1,T('yedi')+.3,t),6);glowWord('1557',W/2,1100,190,GOLD,b);text('İBADETE AÇILDI',W/2,1240,46,'#cfc3ad','PM',500,'center',sm(T('ibadete')-.1,T('ibadete')+.3,t),4);}
function sC(t){bg('sm');const u=clamp((t-tMim)/(tIki-tMim));plate('sm',1.6+.15*u,260,260,900,'sepia(.5) brightness(.66) contrast(1.2)');vignette();glowWord('MİMAR SİNAN',W/2,470,110,GOLD,sm(tMim-.1,tMim+.3,t));}
// minaret diagram
function minaret(X,base,h,n,lit,a,col){x.save();x.globalAlpha=a;x.fillStyle='rgba(216,180,106,.12)';x.strokeStyle=col;x.lineWidth=4;const w=46;
 x.fillRect(X-w/2,base-h,w,h);x.strokeRect(X-w/2,base-h,w,h);x.beginPath();x.moveTo(X-w/2-4,base-h);x.lineTo(X,base-h-150);x.lineTo(X+w/2+4,base-h);x.closePath();x.fill();x.stroke();x.restore();
 for(let i=0;i<n;i++){const Y=base-h*(.42+.5*i/Math.max(1,n-1)*(n>1?1:0))-(n===1?0:0);const on=lit[i];x.save();x.globalAlpha=a;x.fillStyle=on>0?`rgba(216,180,106,${.25+.75*on})`:'#2a2117';x.strokeStyle=on>0?GOLD:'rgba(216,180,106,.5)';x.lineWidth=3;
  if(on>0){x.shadowColor='rgba(216,180,106,.8)';x.shadowBlur=30*on;}x.fillRect(X-w/2-22,Y-12,w+44,24);x.shadowBlur=0;x.strokeRect(X-w/2-22,Y-12,w+44,24);x.restore();}}
const MX=[150,390,690,930],MH=[560,820,820,560],MN=[2,3,3,2];
function sD(t){darkBg('sm');vignette();const a=sm(tIki-.1,tIki+.3,t),b=sm(tDig-.1,tDig+.3,t);const base=1380;
 x.save();x.globalAlpha=a*.5;x.fillStyle='rgba(216,180,106,.15)';x.fillRect(80,base,920,8);x.restore();
 let k=0;const st=tTop,en=T('şerefe.')+.3;
 MX.forEach((X,i)=>{const big=MH[i]>600;const aa=big?a:b;const lit=[];for(let j=0;j<MN[i];j++){const order=[3,4,5,6,7,8,9,10,1,2];lit.push(t>tTop?sm(st+(k/10)*(en-st)*1.4-.1,st+(k/10)*(en-st)*1.4+.15,t):(big?sm(tUc,tUc+.4,t):sm(tDig+.4,tDig+.8,t)));k++;}
  minaret(X,base,MH[i],MN[i],lit,aa,big?GOLD:'#cfc3ad');text(big?'3 ŞEREFE':'2 ŞEREFE',X,base+60,30,big?GOLD:'#cfc3ad','PM',500,'center',big?sm(tUc-.1,tUc+.3,t):sm(tDig+.2,tDig+.5,t),2);});
 const c=sm(tTop-.05,tTop+.3,t);glowWord('10 ŞEREFE',W/2,330,120,GOLD,c);text('4 MİNARE',W/2,190,56,'#f3ece0','PS',600,'center',a*(1-c)+c,6);}
function sE(t){darkBg('sm',.8);vignette();const a=sm(tRiv-.1,tRiv+.3,t),s=sm(tSif-.1,tSif+.3,t),k=sm(tKan2-.1,tKan2+.3,t);
 text('RİVAYETE GÖRE',W/2,420,56,'#cfc3ad','PS',600,'center',a,8);glowWord('ŞİFRE?',W/2,560,130,RED,s*(1-.6*k));
 const L=['II. MEHMED','II. BAYEZİD','I. SELİM','KANUNİ'];text('FETİHTEN SONRA',W/2,720,40,GOLD,'PM',500,'center',k,6);
 L.forEach((n,i)=>{const on=sm(tKan2+.2+i*.45,tKan2+.5+i*.45,t);const last=i===3;const Y=830+i*110;
  x.save();x.globalAlpha=on;x.fillStyle=last?'rgba(216,180,106,.18)':'rgba(255,255,255,.04)';x.fillRect(200,Y-45,680,90);x.strokeStyle=last?GOLD:'rgba(216,180,106,.35)';x.lineWidth=last?4:2;x.strokeRect(200,Y-45,680,90);x.restore();
  text(String(i+1),260,Y,52,last?GOLD:'#8a7a60','PS',600,'center',on,0);text(n,560,Y,48,last?GOLD:'#e9dcc2','PS',600,'center',on,3);});
 glowWord('4. PADİŞAH',W/2,1330,90,GOLD,sm(tDor-.1,tDor+.3,t));}
function sF(t){darkBg('sm',.82);vignette();const a=sm(tVe-.05,tVe+.3,t),o=sm(tOnu-.1,tOnu+.35,t);
 for(let i=0;i<10;i++){const on=sm(tVe+.1+i*.12,tVe+.3+i*.12,t);const col=i%5,row=Math.floor(i/5);const X=200+col*170,Y=600+row*200;const last=i===9;
  x.save();x.globalAlpha=on;x.fillStyle=last?GOLD:'rgba(216,180,106,.25)';x.beginPath();x.arc(X,Y,62,0,7);x.fill();if(last){x.shadowColor='rgba(216,180,106,.9)';x.shadowBlur=40*o;x.strokeStyle=GOLD;x.lineWidth=5;x.stroke();}x.restore();
  text(String(i+1),X,Y,56,last?'#1a120a':'#e9dcc2','PS',600,'center',on,0);}
 text('OSMANLI SULTANLARI',W/2,420,50,'#cfc3ad','PS',600,'center',a,6);glowWord('10. SULTAN',W/2,1130,120,GOLD,o);text('KANUNİ SULTAN SÜLEYMAN',W/2,1270,44,'#f3ece0','PM',500,'center',o,4);}
function sG(t){bg('sm');const u=clamp((t-tPeki)/(tCun-tPeki));plate('sm',1.9+.2*u,520,300,900,'sepia(.6) brightness(.48) contrast(1.25)');vignette();
 const k=sm(tKim-.1,tKim+.3,t);text('SİNAN’IN PLANI MI?',W/2,430,64,'#f3ece0','PS',600,'center',sm(tPeki-.05,tPeki+.3,t)*(1-k),4);glowWord('BİLİNMİYOR',W/2,430,120,RED,k);}
function sH(t){bg('sm');const u=sm(tCun-.1,DUR-.15,t);const z=1.72-0.22*u;plate('sm',z,MF[0],MF[1]-60*(1-u),1000);vignette();hook(sm(DUR-1.4,DUR-.2,t));}
const SC=[[0,sA],[t1550-.12,sB],[tMim-.12,sC],[tIki-.12,sD],[tRiv-.12,sE],[tVe-.12,sF],[tPeki-.12,sG],[tCun-.12,sH]];
