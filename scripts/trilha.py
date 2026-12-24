"""Trilha original do site: ré menor, 75 bpm, 20 compassos. Tudo sintetizado aqui, sem samples.

python3 scripts/trilha.py (precisa do numpy) grava trilha.wav. Depois:
ffmpeg -i trilha.wav -af "highpass=f=32,volume=-5dB" -ar 44100 -b:a 112k public/noturno.mp3
"""
import numpy as np, wave
R=44100; B=0.8; C=4*B; N=int((20*C+4)*R); rng=np.random.default_rng(7)
seco=np.zeros((2,N)); eco=np.zeros((2,N))
nomes={'C':0,'C#':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def hz(n): return 440*2**((nomes[n[:-1]]+12*(int(n[-1])+1)-69)/12)
def poe(x,t,pan=0,vol=1,rev=.5):
    i=int(t*R); x=x[:N-i]; l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)
    for c,g in ((0,l),(1,r)): seco[c,i:i+len(x)]+=x*g*vol; eco[c,i:i+len(x)]+=x*g*vol*rev
def env(n,a,d):
    e=np.ones(n);a=min(int(a*R),n//2);d=min(int(d*R),n//2)
    e[:a]=np.sin(np.linspace(0,np.pi/2,a))**2; e[-d:]*=np.cos(np.linspace(0,np.pi/2,d))**2; return e
def cordas(f,dur,brilho=5,at=.9,so=1.2):
    n=int((dur+so*.6)*R);t=np.arange(n)/R;x=np.zeros(n)
    for cents in (-5,0,6):
        fase=2*np.pi*f*2**(cents/1200)*t+.012*f/6*np.sin(2*np.pi*(4.9+cents/40)*t)*np.minimum(1,t/1.5)+rng.random()*6
        for k in range(1,min(13,int(5000/f))+1): x+=np.sin(k*fase+rng.random()*6)*np.exp(-k/brilho)/k**.7
    return x/3*env(n,at,so)
def coro(f,dur):
    n=int((dur+1)*R);t=np.arange(n)/R;x=np.zeros(n)
    for cents in (-9,-3,4,10):
        fase=2*np.pi*f*2**(cents/1200)*t+.02*f/5*np.sin(2*np.pi*(5.2+cents/30)*t+cents)
        for k in range(1,int(3200/f)+1):
            g=sum(a*np.exp(-((k*f-c)/w)**2) for c,w,a in ((450,160,1),(800,140,.6),(2650,250,.08)))
            x+=g*np.sin(k*fase+rng.random()*6)
    return x/4*env(n,1.3,1.6)
def piano(f,dur=4,forca=1):
    n=int(dur*R);t=np.arange(n)/R;x=np.zeros(n)
    for k in range(1,9):
        x+=np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t)*np.exp(-t*(.7+.45*k)*(f/440)**.4)*np.exp(-k/(1.6+forca))
    return x*np.minimum(1,t/.004)*env(n,.001,.6)
def tambor(f=48,dur=2.2):
    n=int(dur*R);t=np.arange(n)/R
    r=rng.normal(size=n); r=np.convolve(r,np.ones(60)/60,'same')
    return np.sin(2*np.pi*(f*t+9*(1-np.exp(-t*18))/9))*np.exp(-t*2.6)+r*np.exp(-t*22)*1.2
def asas(dur=1.6):
    n=int(dur*R);t=np.arange(n)/R;r=rng.normal(size=n)
    r=np.convolve(r,np.ones(14)/14,'same')-np.convolve(r,np.ones(120)/120,'same')
    return r*np.maximum(0,np.sin(2*np.pi*(9+3*t)*t))**3*np.sin(np.pi*t/dur)**2
ac=[('D2','A3 D4 F4 A4'),('Bb1','F3 Bb3 D4 A4'),('G2','G3 Bb3 D4 G4'),('Eb2','G3 Bb3 Eb4 G4'),
    ('D2','A3 D4 F4 A4'),('Bb1','F3 Bb3 D4 F4'),('G2','G3 Bb3 E4 G4'),('A1','A3 C#4 E4 G4')]
mel=[[(0,'F5',1.5),(1.5,'E5',.5),(2,'A4',2)],[(0,'D5',3),(3,'C5',1)],[(0,'Bb4',1.5),(1.5,'D5',.5),(2,'G4',2)],[(0,'Bb4',3),(3,'G4',1)],
     [(0,'A4',1),(1,'D5',1),(2,'F5',2)],[(0,'G5',1.5),(1.5,'F5',.5),(2,'D5',2)],[(0,'D5',2),(2,'Bb4',2)],[(0,'C#5',4)]]
# abertura: pedal grave e asas
for n,v in (('D1',.02),('D2',.04),('A2',.03)): poe(cordas(hz(n),2*C,3,2.2,1.6),0,0,v,.4)
for t,p in ((.8,-.8),(2.9,.7),(4.6,-.2)): poe(asas(),t,p,.13,.8)
for volta in (0,1):
    for i,(baixo,notas) in enumerate(ac):
        t=(2+8*volta+i)*C; notas=notas.split()
        poe(cordas(hz(baixo),C,3.2,.5,1),t,0,.13+.03*volta,.35)
        poe(np.sin(2*np.pi*hz(baixo)*np.arange(int(C*R))/R)*env(int(C*R),.2,.6),t,0,.05,0)
        for j,n in enumerate(notas): poe(cordas(hz(n),C,3.5+1.3*volta),t,-.6+.4*j,.040+.012*volta,.7)
        arp=[0,2,1,3,2,1,3,2]
        for j,a in enumerate(arp): poe(piano(hz(notas[a]),1.8,.2),t+j*B/2,.45*(-1)**j,.045+.02*volta,.8)
        for b,n,d in mel[i]:
            if volta==0: poe(piano(hz(n),4.5,1),t+b*B,.1,.17,.9)
            else:
                poe(cordas(hz(n)/2,d*B,6,.18,.5),t+b*B,-.15,.12,.8); poe(piano(hz(n),4,1),t+b*B,.2,.10,.9)
        if volta:
            for n in notas[1:3]: poe(coro(hz(n),C),t,.3 if n==notas[1] else -.3,.075,1)
            poe(tambor(),t,0,.42,.4)
            if i%2: poe(tambor(55,1.4),t+2.5*B,-.2,.22,.4); poe(tambor(55,1.4),t+3.25*B,.2,.28,.4)
        elif i in (3,7): poe(tambor(),t+3*B,0,.25,.6)
# fim: ré e lá abertos
t=18*C; poe(tambor(),t,0,.45,.6)
for n,v in (('D1',.05),('D2',.10),('A2',.07),('D3',.05),('A3',.04)): poe(cordas(hz(n),1.5*C,3.5,.3,2.6),t,0,v,.7)
for n,b in (('D5',0),('A5',1),('E5',2)): poe(piano(hz(n),5,.8),t+b*B,.1,.12,1)
poe(asas(2),t+3.4,.5,.11,.9)
# sala grande
m=int(3.4*R);tt=np.arange(m)/R;S=N+m
for c in (0,1):
    ir=rng.normal(size=m)*np.exp(-tt*2.1)*np.minimum(1,tt/.02); ir=np.convolve(ir,np.ones(9)/9,'same'); ir/=np.sqrt((ir**2).sum())
    n2=1<<int(np.ceil(np.log2(S))); seco[c]+=.55*np.fft.irfft(np.fft.rfft(eco[c],n2)*np.fft.rfft(ir,n2),n2)[:N]
x=np.tanh(seco/np.abs(seco).max()*1.5); x*=.8/np.abs(x).max(); d=int(2.5*R); x[:,-d:]*=np.cos(np.linspace(0,np.pi/2,d))**2
w=wave.open('trilha.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x.T*32767).astype('<i2').tobytes())
