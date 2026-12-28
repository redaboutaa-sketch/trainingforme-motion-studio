#!/usr/bin/env python3
"""Habillage sonore original d'un film : tout est synthétisé ici, aucun échantillon externe.
Usage : python -I tools/audio.py videos/<nom>   (après tools/build.mjs, qui écrit sfx.json)
Réglages dans script.json > "music" : bpm, accords [[notes midi], basse], timbre, batterie, depart (id de phrase), graine."""
import numpy as np,soundfile as sf,json,sys,subprocess,re,os
V=sys.argv[1].rstrip('/');S=json.load(open(V+'/script.json'));TM=json.load(open(V+'/timing.json'));FX=json.load(open(V+'/sfx.json'));M=S.get('music',{})
sr=44100;T=TM['dur'];N=int(T*sr);rng=np.random.default_rng(M.get('graine',7));t=lambda d:np.arange(int(d*sr))/sr
def add(b,x,at,g=1,pan=0):
    i=int(at*sr)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2);b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)
hz=lambda m:440*2**((m-69)/12)
def filt(x,f):
    X=np.fft.rfft(x);return np.fft.irfft(X*f(np.fft.rfftfreq(len(x),1/sr)),len(x))
lp=lambda x,fc:filt(x,lambda f:1/(1+(f/fc)**4)**.5)
bp=lambda x,lo,hi:filt(x,lambda f:((f>=lo)&(f<=hi))*1.)
kick=lambda:(lambda a:np.sin(2*np.pi*(48*a+38*(1-np.exp(-a*32))/32*3))*np.exp(-a*11))(t(.32))
hat=lambda d=.05:(lambda a:bp(rng.standard_normal(len(a)),7000,15000)*np.exp(-a*70))(t(d))
clap=lambda:(lambda a:bp(rng.standard_normal(len(a)),900,6500)*(np.exp(-a*28)+.6*np.exp(-abs(a-.012)*300)+.6*np.exp(-abs(a-.024)*300)))(t(.2))
rim=lambda:(lambda a:(np.sin(2*np.pi*1700*a)+.6*np.sin(2*np.pi*820*a))*np.exp(-a*130))(t(.06))
def pluck(m,d=.7):a=t(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*a)*np.exp(-a*(5+3.2*k))/k**1.3 for k in range(1,6))*np.minimum(1,a/.004)
def marimba(m,d=.6):a=t(d);f=hz(m);return (np.sin(2*np.pi*f*a)*np.exp(-a*8)+.35*np.sin(2*np.pi*f*3.93*a)*np.exp(-a*26)+.1*np.sin(2*np.pi*f*9.2*a)*np.exp(-a*60))*np.minimum(1,a/.002)
def piano(m,d=2.2):a=t(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*a+k)*np.exp(-a*(1.5+.9*k))/k**1.5 for k in range(1,9))*np.minimum(1,a/.004)*np.minimum(1,(d-a)/.1)
def touche(m,d=.34):a=t(d);f=hz(m);return lp(sum(np.sin(2*np.pi*f*k*a*(1+c))/k for k in range(1,9) for c in(-.002,.002))*np.exp(-a*9)*np.minimum(1,a/.006),2600)*.6
def cloche(m,d=.32):a=t(d);f=hz(m);return lp(np.sign(np.sin(2*np.pi*f*a))+.7*np.sign(np.sin(2*np.pi*f*1.483*a)),4200)*np.exp(-a*13)*np.minimum(1,a/.002)*.38
TI=dict(cloche=cloche,pluck=pluck,marimba=marimba,piano=piano,touche=touche)
def pad(ms,d):a=t(d);return sum(np.sin(2*np.pi*hz(m)*a*(1+c)+c*900)+.35*np.sin(4*np.pi*hz(m)*a*(1+c)) for m in ms for c in(-.0015,.0015))*np.minimum(1,a/.5)*np.minimum(1,(d-a)/.6)/len(ms)
def bass(m,d):a=t(d);return np.tanh(1.4*np.sin(2*np.pi*hz(m)*a))*np.minimum(1,a/.01)*np.minimum(1,(d-a)/.05)
# --- musique : la première mesure pleine tombe exactement sur la phrase « depart »
mus=np.zeros((N,2));bpm=M.get('bpm',104);b=60/bpm;bar=4*b;P=M.get('accords',[[[62,66,69,73],38],[[59,62,66,69],35],[[55,59,62,66],31],[[57,61,64,69],33]]);ins=TI[M.get('timbre','pluck')];bat=M.get('batterie','pulse')
start=next(l['s'] for l in TM['lines'] if l['id']==M.get('depart',TM['lines'][1]['id']))-.05
off=start-bar*np.ceil(start/bar);nb=int((T-off)/bar)+1
DR={'pulse':dict(k=(0,1,2,3),h=(.5,1.5,2.5,3.5),c=(),r=()),'punch':dict(k=(0,1.5,2.5),h=(0,.5,1,1.5,2,2.5,3,3.5),c=(1,3),r=()),'groove':dict(k=(0,1.75,2),h=(.5,1.5,2.5,3.5),c=(3,),r=(1,2.75)),'hype':dict(k=(0,.75,2.5),h=(0,.5,1,1.5,2,2.5,3,3.25,3.5,3.75),c=(2,),r=(1.75,3.5)),'air':dict(k=(0,2),h=(1.5,3.5),c=(),r=(3,))}[bat]
AR=M.get('motif',[0,2,1,3,2,1,3,2])
for i in range(nb):
    at=off+i*bar;ch,ro=P[i%len(P)];end=at+bar>T-1.0;full=at>=start-.01
    add(mus,pad(ch,bar+.5),at,.085)
    if not full:
        for q in range(0,8,2):add(mus,ins(ch[(AR[q] or 0)%len(ch)]+12),at+q*b/2,.05,(-1)**(q//2)*.4)
        continue
    if end:add(mus,kick(),at,.32);[add(mus,ins(m+12),at+j*.04,.07,.2*(-1)**j) for j,m in enumerate(ch)];continue
    for q in DR['k']:add(mus,kick(),at+q*b,.34)
    for q in DR['h']:add(mus,hat(),at+q*b,.08 if q%1 else .045,.25)
    for q in DR['c']:add(mus,clap(),at+q*b,.12)
    for q in DR['r']:add(mus,rim(),at+q*b,.07,-.35)
    for q,l in((0,.9),(1.5,.45),(2.5,.8)):add(mus,bass(ro,l*b),at+q*b,.15)
    for q in range(8):
        n=AR[(q+i)%len(AR)]
        if n is not None:add(mus,ins(ch[n%len(ch)]+12),at+q*b/2,.055 if q%2 else .08,(-1)**q*.45)
# --- bruitages demandés par le film
fx=np.zeros((N,2))
def whoosh(at,d=.45,g=.2,lo=300,hi=5000,pan=0):a=t(d);add(fx,bp(rng.standard_normal(len(a)),lo,hi)*np.sin(np.pi*(a/d))**3,at-d*.55,g,pan)
def pop(at,f=520,g=.3):a=t(.12);add(fx,np.sin(2*np.pi*(f*a+f*1.4*(1-np.exp(-a*45))/45))*np.exp(-a*34),at,g)
def click(at,g=.4):a=t(.03);add(fx,bp(rng.standard_normal(len(a)),1500,7000)*np.exp(-a*260),at,g);add(fx,np.sin(2*np.pi*190*a)*np.exp(-a*120),at,g*.7)
def ding(at,ms=(74,78,81),g=.12):[add(fx,pluck(m,1.2),at+i*.07,g,.2*(-1)**i) for i,m in enumerate(ms)]
def keys(at,d):[click(at+i*.052,.07+.05*rng.random()) for i in range(int(d/.052))]
def roll(at,d):[add(fx,rim(),at+d*(i/40)**.9,.035+.03*i/40,(i%5-2)*.2) for i in range(40)]
def buzz(at,g=.14):a=t(.22);add(fx,np.sign(np.sin(2*np.pi*150*a))*np.exp(-a*16)*.4,at,g)
def impact(at,g=.5):a=t(1.1);add(fx,np.tanh(2.2*np.sin(2*np.pi*(38*a+70*(1-np.exp(-a*18))/18)))*np.exp(-a*4.2),at,g*.75);n=t(.5);add(fx,bp(rng.standard_normal(len(n)),200,7000)*np.exp(-n*13),at,g*.4)
def riser(at,d=1.2,g=.16):a=t(d);p=a/d;x=rng.standard_normal(len(a));add(fx,(bp(x,300,1500)*(1-p)+bp(x,1500,9000)*p+.35*np.sin(2*np.pi*(180*a+520*a*p*p)))*p**2.4,at-d,g)
def feuillette(at,d=.6,g=.16,v=30):[add(fx,(lambda a:bp(rng.standard_normal(len(a)),1800+900*rng.random(),9000)*np.exp(-a*95)*np.minimum(1,a/.002))(t(.05)),at+i/v+.006*rng.random(),g*(.6+.4*rng.random())*np.sin(np.pi*(i+.7)/(d*v+.7))**.5,.5*rng.random()-.25) for i in range(int(d*v))] # billets qui défilent
def elastique(at,g=.2):a=t(.09);add(fx,(np.sin(2*np.pi*(900*a-2600*a*a))+.4*bp(rng.standard_normal(len(a)),2000,8000))*np.exp(-a*60),at,g)
G=dict(feuillette=feuillette,elastique=elastique,impact=impact,riser=riser,whoosh=whoosh,pop=pop,click=click,ding=ding,keys=keys,roll=roll,buzz=buzz)
for f in FX:G[f[0]](*f[1:])
# --- voix devant : la musique s'efface sous la parole
vo,fv=sf.read(V+'/vo.wav')
if fv!=sr:vo=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V+'/vo.wav','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float) # la voix peut être en 24 kHz
assert abs(len(vo)/sr-T)<.1,'la voix ne dure pas autant que le film'
vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
rms=np.sqrt(np.convolve(vo**2,np.ones(2205)/2205,'same'));e=np.clip(rms/.05,0,1);L=int(.5*sr);kk=np.exp(-np.arange(L)/(.14*sr));kk/=kk.sum();n2=1<<int(np.ceil(np.log2(N+L)))
duck=1-.62*np.clip(np.fft.irfft(np.fft.rfft(e,n2)*np.fft.rfft(kk,n2),n2)[:N],0,1)
fade=np.minimum(1,(T-np.arange(N)/sr)/.9)[:,None];mus=np.stack([lp(mus[:,c],9000) for c in(0,1)],1)
bed=(mus*duck[:,None]*M.get('niveau',.95)+fx*(.55+.45*duck[:,None])*.8)*fade;mx=bed+vo[:,None]
act=rms>.02;r=lambda x:np.sqrt((x[act]**2).mean());print(os.path.basename(V),'écart voix/lit %.1f dB'%(20*np.log10(r(vo)/r(bed))),end=' ')
raw=V+'/.raw.wav';sf.write(raw,mx/max(1,abs(mx).max()),sr,subtype='FLOAT')
o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=8:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(re.findall(r'\{[^{}]+\}',o)[-1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=8:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',V+'/mix.wav'],check=True);os.remove(raw);print('mix.wav prêt')
