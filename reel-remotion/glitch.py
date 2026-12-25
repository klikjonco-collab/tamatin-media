import sys,subprocess,numpy as np
f=sys.argv[1]; W,H=108,192
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-vf',f'scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(np.float32)
n=len(a); bad=[]
for i in range(1,n-1):
    d1=np.abs(a[i]-a[i-1]).mean(); d2=np.abs(a[i]-a[i+1]).mean(); skip=np.abs(a[i+1]-a[i-1]).mean()
    if d1>3 and d2>3 and skip<0.45*min(d1,d2): bad.append((i,round(i/30,2),round(d1,1),round(d2,1),round(skip,1)))
print(f,'frames',n,'glitch',bad)
