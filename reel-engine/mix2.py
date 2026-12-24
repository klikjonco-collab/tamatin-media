import os,sys,json,subprocess,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); os.environ['DUR']=sys.argv[2]
import audio_lib as A
from scipy.io import wavfile
ev=json.load(open(sys.argv[1]+'/events.json'))
for e in ev:
    k,t,g=e['k'],e['t'],e.get('g',0.4)
    if k=='tick': A.tick(t,g*0.8)
    elif k=='swish': A.put(A.whoosh(0.35,True)*0.7,t-0.15,g*0.6)
    elif k=='whoosh': A.whoosh_end(t,0.6,g*0.7)
    elif k=='pop': A.pop(t,g)
    elif k=='thud': A.thud(t,g*0.8,100,0.45)
    elif k=='stamp': A.stamp(t)
    elif k=='chime': A.chime(t,880,g*0.6)
bg=A.bgm(); sfx=A.reverb(A.sfx,1.1,0.14)
bg=bg
if len(sys.argv)>4:
    subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[4],'-ar',str(A.SR),'-ac','1','/tmp/vo_tmp.wav'],check=True)
    _,v=wavfile.read('/tmp/vo_tmp.wav'); v=v.astype(np.float32)/32768
    x=np.zeros(A.N,np.float32); o=int(0.4*A.SR); n=min(len(v),A.N-o); x[o:o+n]=v[:n]; x/=(np.abs(x).max()+1e-9)
    e=np.convolve(np.abs(x),np.ones(int(0.18*A.SR))/int(0.18*A.SR),'same'); e=np.clip(e/(e.max()*0.35),0,1)
    music=bg*0.55*(1-0.62*e)[:,None]+sfx*0.85*(1-0.4*e)[:,None]; music=np.tanh(music*1.05)/1.05; music=music/np.abs(music).max()*0.36
    mix=np.tanh(music+np.stack([x,x],1)*0.92)
else:
    music=bg*0.55+sfx*0.9; music=np.tanh(music*1.05)/1.05; music=music/np.abs(music).max()*0.62
    mix=music
wavfile.write(sys.argv[3],A.SR,(mix*32767).astype(np.int16)); print('mix ok',len(ev))
