# usage: python3 build.py <projdir>   (projdir has scenes.js in the examples/ format; writes projdir/film/{film.js,index.html,fonts})
import sys,re,os,shutil
P=os.path.dirname(os.path.abspath(__file__)); d=sys.argv[1]
s=open(f'{d}/scenes.js').read()
times=s.split('// TIMES\n')[1].split('\n')[0]; pw=re.search(r'// PLATE: (.*)',s).group(1)
hl=re.search(r'// HL: (.*)',s).group(1); imgs=re.search(r'// IMGS: (.*)',s).group(1); body=s.split('// BODY\n',1)[1]
b=open(f'{P}/film_base.js').read()
b=b.replace('/*__TIMES__*/',times).replace('(window.PLATE_W||1.12)*W',pw).replace('__HL__',hl).replace('__IMGS__',imgs).replace('/*__BODY__*/',body)
os.makedirs(f'{d}/film',exist_ok=True); open(f'{d}/film/film.js','w').write(b)
shutil.copy(f'{P}/index.html',f'{d}/film/index.html'); shutil.copytree(f'{P}/fonts',f'{d}/film/fonts',dirs_exist_ok=True)
print('built',d)
