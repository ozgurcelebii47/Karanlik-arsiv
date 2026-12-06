import json, subprocess, numpy as np, soundfile as sf, re, sys
proj=sys.argv[1]; TEMPO=float(sys.argv[2]); import os; os.chdir(proj)
cfg=json.load(open('fix.json'))
SR=48000
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice.mp3','-ar',str(SR),'-ac','1','v48.wav'],check=True)
v,_=sf.read('v48.wav'); L=len(v)/SR
log=subprocess.run(['ffmpeg','-i','voice.mp3','-af','silencedetect=n=-35dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
ss=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]; se=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
regs=[];cur=0
for a,b in zip(ss,se): regs.append((cur,a)); cur=b
regs.append((cur,L))
gaps=[0.42]+[0.24]*(len(regs)-2)
for i,(a,b) in enumerate(regs[:-1]):
    for t0 in cfg.get('long_gaps',[]):
        if abs(b-t0)<.15: gaps[i]=0.42
pre,post=0.1,0.08; pieces=[];mapping=[];c=0.0
for i,(a,b) in enumerate(regs):
    a2=max(0,a-pre if i else 0); b2=min(L,b+post); seg=v[int(a2*SR):int(b2*SR)].copy()
    f=int(.012*SR); seg[:f]*=np.linspace(0,1,f); seg[-f:]*=np.linspace(1,0,f)
    mapping.append((a2,b2,c)); pieces.append(seg); c+=len(seg)/SR
    if i<len(gaps): pieces.append(np.zeros(int(gaps[i]*SR))); c+=gaps[i]
out=np.concatenate(pieces); sf.write('v_cut.wav',out,SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','v_cut.wav','-af',f'atempo={TEMPO}','v_fast.wav'],check=True)
def remap(t):
    for a2,b2,c0 in mapping:
        if t<=b2+0.2: return (c0+max(0,t-a2))/TEMPO
    return (mapping[-1][2]+t-mapping[-1][0])/TEMPO
W=json.load(open('words.json')); toks=[]
for a,b,t in W:
    if t.startswith("'") and toks: toks[-1][2]+=t; toks[-1][1]=b
    else: toks.append([a,b,t])
# sequence merges
for m in cfg['merge']:
    src=m[0]; dst=m[1]; n=len(src); i=0
    while i<=len(toks)-n:
        if [x[2] for x in toks[i:i+n]]==src:
            a=toks[i][0]; b=toks[i+n-1][1]; span=(b-a)/len(dst)
            toks[i:i+n]=[[a+k*span,a+(k+1)*span,d] for k,d in enumerate(dst)]
        i+=1
words=[{'s':round(remap(a),3),'e':round(remap(b),3),'w':t} for a,b,t in toks]
d=len(out)/SR/TEMPO; json.dump({'dur':d,'words':words},open('film/timeline.json','w'),ensure_ascii=False)
print('dur',round(d,2)); print(' '.join(f"{x['s']}:{x['w']}" for x in words))
