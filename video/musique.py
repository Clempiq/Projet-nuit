"""Petite musique originale au marimba, calée sur les scènes (20,4 s)."""
import numpy as np, wave
SR=44100; D=20.4; N=int(SR*D); g=np.zeros(N+SR*2)
def note(t,midi,d=.5,v=.3):
    f=440*2**((midi-69)/12); n=int(SR*d); x=np.arange(n)/SR
    s=(np.sin(2*np.pi*f*x)*np.exp(-x*7)+.45*np.sin(2*np.pi*f*3.93*x)*np.exp(-x*22)+.12*np.sin(2*np.pi*f*9.2*x)*np.exp(-x*45))*np.minimum(1,x*400)
    i=int(t*SR); g[i:i+n]+=v*s
def pouf(t,v=.5):
    x=np.arange(int(SR*.22))/SR; i=int(t*SR); g[i:i+len(x)]+=v*np.sin(2*np.pi*(48*x+9*(1-np.exp(-x*30))/3))*np.exp(-x*17)
def tchic(t,v=.05):
    r=np.random.default_rng(int(t*1000)); n=int(SR*.05); b=np.diff(r.standard_normal(n+1)); i=int(t*SR); g[i:i+n]+=v*b*np.exp(-np.arange(n)/SR*90)
B=60/118; acc=[(60,64,67),(57,60,64),(65,69,72),(67,71,74)]
mel=[72,None,76,79,None,76,74,72, 69,None,72,76,None,72,71,69, 77,None,76,72,None,74,76,77, 79,None,77,74,None,71,74,79]
t=0;k=0
while t<D-2.2:
    a=acc[(k//8)%4]; j=k%8
    if j in(0,3,6): note(t,a[0]-12,.7,.34)
    if j%2: [note(t,m,.35,.09) for m in a]
    if j in(0,4): pouf(t,.42)
    tchic(t+B/4,.035 if j%2 else .06)
    if t>1.4 and mel[k%32]: note(t,mel[k%32]+12*(k>=64),.6,.23)
    t+=B/2;k+=1
for i,m in enumerate((60,64,67,72,76,84)): note(t+i*.07,m,1.6,.28)
pouf(t,.6)
for i in range(6): note(3.72+i*.48,88+[0,2,4,7,9,12][i],.25,.2)          # coches
note(10.72,84,.4,.3);note(10.82,91,.5,.3)                                   # réponse
for i in range(5): tchic(12.5+i*.22,.35)                                    # feuilles
for i,m in enumerate((76,79,84,88)): note(14.35+i*.08,m,.8,.24)            # trésor
g=g[:N]; f=int(SR*.35); g[-f:]*=np.linspace(1,0,f); g=np.tanh(g*1.25); g*=.8/np.abs(g).max()
with wave.open('tmp/musique.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((g*32767).astype('<i2').tobytes())
