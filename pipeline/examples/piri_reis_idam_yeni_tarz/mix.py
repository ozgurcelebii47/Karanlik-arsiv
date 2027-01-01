import numpy as np, soundfile as sf, subprocess, json
SR=48000; TL=json.load(open('film/timeline.json')); DUR=round(TL['dur']+0.12,2); n=int(DUR*SR); t=np.arange(n)/SR; rng=np.random.default_rng(3)
v,_=sf.read('v_fast.wav'); voice=np.zeros(n); voice[:min(n,len(v))]=v[:n]
ws=TL['words']; T=lambda w,k=0:[o['s'] for o in ws if o['w'].startswith(w)][k]
def tone(f): return np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t)
drone=(tone(55)+.6*tone(82.4)+.35*tone(110))/2*(.8+.2*np.sin(2*np.pi*.11*t))*10**(-27/20)
room=np.convolve(rng.normal(0,1,n),np.ones(40)/40,'same')*10**(-50/20)
def sweep(at,L,db):
    o=np.zeros(n);Ln=int(L*SR);x=rng.normal(0,1,Ln);x=np.convolve(x,np.ones(8)/8,'same')-np.convolve(x,np.ones(120)/120,'same')
    e=np.sin(np.linspace(0,np.pi,Ln))**2;i=max(0,int(at*SR));o[i:i+Ln]+=(x*e)[:n-i]*10**(db/20);return o
def hit(at,db,f=55):
    o=np.zeros(n);L=int(1.6*SR);tt=np.arange(L)/SR;x=(np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*1.5*tt))*np.exp(-tt*3)+rng.normal(0,1,L)*np.exp(-tt*40)*.4
    i=int(at*SR);o[i:i+L]+=x[:n-i]*10**(db/20);return o
def ding(at,db,f):
    o=np.zeros(n);L=int(1.2*SR);tt=np.arange(L)/SR;x=np.sin(2*np.pi*f*tt)*np.exp(-tt*5)+.3*np.sin(2*np.pi*2.76*f*tt)*np.exp(-tt*9)
    i=int(at*SR);o[i:i+L]+=x[:n-i]*10**(db/20);return o
fx=hit(0.0,-14,46)+hit(T('öldürüldü'),-12,34)+hit(T('1552'),-16,44)+hit(T('Hürmüz'),-16,42)+hit(T('Adanın'),-13,36)+hit(T('düşmedi'),-15,40)+hit(T('Portekiz',1),-15,38)+hit(T('Altın'),-16,44)+hit(T('öldürüldü',1),-11,32)+hit(T('öldürüldü',1)+.25,-14,36)
for a in np.arange(T('Büyük'),T('kondu'),.62): fx+=hit(a,-23,52)+hit(a+.17,-26,48)  # kalp atisi
fx+=ding(T('Piri'),-28,523)+ding(T('mücevher'),-28,494)+ding(T('Sence'),-26,440)
venv=np.convolve(np.abs(voice),np.ones(int(.12*SR))/int(.12*SR),'same');duck=1-.4*np.clip(venv*12,0,1)
mix=voice+room+fx+drone*duck
# loop-friendly edges
f=int(.08*SR); mix[-f:]*=np.linspace(1,.0,f)
mix=np.tanh(mix*1.1)/1.1; sf.write('mix_raw.wav',mix.astype(np.float32),SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mix_raw.wav','-af','highpass=f=35,loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','mix.wav'],check=True); print('ok',DUR)
