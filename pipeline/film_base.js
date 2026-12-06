const W=1080,H=1920, c=document.getElementById('c'), x=c.getContext('2d');
const TL=await (await fetch('timeline.json')).json();
const DUR=+(TL.dur+0.12).toFixed(2); window.DUR=DUR;
const GOLD='#d8b46a', RED='#e0533d';
const IM={}; const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s;});
const ws=TL.words; const T=w=>ws.find(o=>o.w.startsWith(w)).s;
/*__TIMES__*/
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2, sm=(a,b,t)=>ease(clamp((t-a)/(b-a)));
const up=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
// grain
const G=[];function mkGrain(){for(let k=0;k<6;k++){const g=document.createElement('canvas');g.width=540;g.height=960;const gx=g.getContext('2d'),d=gx.createImageData(540,960);
 for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=22;}gx.putImageData(d,0,0);G.push(g);}}
const blurC={};function blurred(name){if(blurC[name])return blurC[name];const im=IM[name],b=document.createElement('canvas');b.width=W;b.height=H;const bx=b.getContext('2d');
 const s=Math.max(W/im.width,H/im.height)*1.1;bx.filter='blur(28px) sepia(.7) brightness(.32) contrast(1.1)';bx.drawImage(im,(W-im.width*s)/2,(H-im.height*s)/2,im.width*s,im.height*s);return blurC[name]=b;}
function bg(name){x.fillStyle='#0d0b09';x.fillRect(0,0,W,H);x.drawImage(blurred(name),0,0);}
// photo plate: fx,fy = focus in image px, z = zoom; plate box width 1080
function plate(name,z,fx,fy,cy=900,filt='sepia(.55) brightness(.7) contrast(1.18)'){
 const im=IM[name], base=(window.PLATE_W||1.12)*W/im.width, s=base*z, ph=im.height*base*1.0;
 const top=cy-ph/2; x.save(); x.beginPath(); x.rect(0,top,W,ph); x.clip();
 x.filter=filt; x.drawImage(im,W/2-fx*s,cy-fy*s,im.width*s,im.height*s); x.filter='none';
 // edge fade into dark
 let g=x.createLinearGradient(0,top,0,top+ph); g.addColorStop(0,'rgba(13,11,9,1)');g.addColorStop(.14,'rgba(13,11,9,0)');g.addColorStop(.86,'rgba(13,11,9,0)');g.addColorStop(1,'rgba(13,11,9,1)');
 x.fillStyle=g;x.fillRect(0,top,W,ph); x.restore(); return {s,top,ph,fx,fy,cy};
}
function vignette(){const g=x.createRadialGradient(W/2,H*.46,H*.18,W/2,H*.5,H*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.82)');x.fillStyle=g;x.fillRect(0,0,W,H);}
function text(s,X,Y,size,col,font='PS',weight=600,align='center',alpha=1,ls=0){x.save();x.globalAlpha=alpha;x.font=`${weight} ${size}px ${font}`;x.textAlign=align;x.textBaseline='middle';
 if(ls)x.letterSpacing=ls+'px'; x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=size*.35; x.lineWidth=size*.09;x.strokeStyle='rgba(0,0,0,.85)';x.strokeText(s,X,Y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,X,Y);x.restore();}
function glowWord(s,X,Y,size,col,alpha){x.save();x.globalAlpha=alpha;x.font=`600 ${size}px PS`;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(216,180,106,.65)';x.shadowBlur=60;x.fillStyle=col;x.fillText(s,X,Y);x.shadowBlur=0;x.fillText(s,X,Y);x.restore();}


/*__BODY__*/

function hookT(a,big,small){if(a<=0)return; x.save();x.globalAlpha=a; const g=x.createLinearGradient(0,120,0,560);g.addColorStop(0,'rgba(0,0,0,.82)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,120,W,440);x.restore();
 text(big,W/2,290,130,GOLD,'PS',600,'center',a,4); text(small,W/2,410,58,'#f3ece0','PS',600,'center',a,2);}
function darkBg(name,k=.72){x.fillStyle='#0b0907';x.fillRect(0,0,W,H);x.drawImage(blurred(name),0,0);x.fillStyle=`rgba(5,4,3,${k})`;x.fillRect(0,0,W,H);}
// captions
const HL=/^(__HL__)/; const chunks=[];{let cur=[];ws.forEach((o,i)=>{cur.push(o);const end=(/[,?:]$/.test(o.w)||(/\.$/.test(o.w)&&!/^[IVX]+\.$/.test(o.w)))||cur.length>=3;if(end||i===ws.length-1){chunks.push(cur);cur=[];}});}
function caps(t){let k=-1;for(let i=0;i<chunks.length;i++){if(t>=chunks[i][0].s-.05)k=i;}if(k<0)return;const ch=chunks[k];const next=chunks[k+1];const endT=next?next[0].s-.05:DUR;
 if(t>ch[ch.length-1].e+.9&&t<endT)return; if(t<0.0)return;
 const toks=ch.map(o=>up(o.w.replace(/[,.:]$/,'')));x.save();x.font='600 76px PS';x.letterSpacing='1px';const sp=22;const wds=toks.map(s=>x.measureText(s).width);const tot=wds.reduce((a,b)=>a+b,0)+sp*(toks.length-1);
 const fit=Math.min(1,960/tot);x.translate(W/2,0);x.scale(fit,fit);x.translate(-W/2,0);let X=W/2-tot/2;const Y=1560/fit;const pop=sm(ch[0].s-.05,ch[0].s+.08,t);
 toks.forEach((s,i)=>{const on=t>=ch[i].s-.03;x.save();x.translate(X+wds[i]/2,Y);const k=.9+.1*pop;x.scale(k,k);x.textAlign='center';x.textBaseline='middle';
  x.lineWidth=10;x.strokeStyle='rgba(0,0,0,.9)';x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=24;x.strokeText(s,0,0);x.shadowBlur=0;
  x.fillStyle=HL.test(s)?GOLD:(on?'#ffffff':'rgba(255,255,255,.55)');x.fillText(s,0,0);x.restore();X+=wds[i]+sp;});x.restore();}
function brand(){text('KARANLIK ARŞİV',W/2,1830,28,'rgba(216,180,106,.75)','PM',500,'center',.8,8);}

await Promise.all(__IMGS__.map(async([k,s])=>IM[k]=await load(s)));
await document.fonts.load('600 80px PS');await document.fonts.load('500 30px PM');await document.fonts.load('500 30px PS');mkGrain();
const off=document.createElement('canvas');off.width=W;off.height=H;
window.render=t=>{t=clamp(t,0,DUR);let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;
 const fade=i>0?sm(SC[i][0],SC[i][0]+.2,t):1;
 if(fade<1){SC[i-1][1](t);off.getContext('2d').drawImage(c,0,0);SC[i][1](t);x.save();x.globalAlpha=1-fade;x.drawImage(off,0,0);x.restore();}
 else SC[i][1](t);
 caps(t);brand();x.globalCompositeOperation='overlay';x.drawImage(G[Math.floor(t*24)%G.length],0,0,W,H);x.globalCompositeOperation='source-over';};
window.render(0); window.READY=true;
