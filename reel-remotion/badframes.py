# pemakaian: badframes.py <dir>  -> cetak indeks frame (0-based) yang glitch, satu per baris
import sys,subprocess,numpy as np
d=sys.argv[1]; W,H=108,192
raw=subprocess.run(['ffmpeg','-loglevel','error','-pattern_type','glob','-i',d+'/element-*.jpeg','-vf',f'scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(np.float32)
n=len(a); bad=set()
D=lambda i,j: float(np.abs(a[i]-a[j]).mean())
for i in range(1,n-1):
    d1,d2,sk=D(i,i-1),D(i,i+1),D(i-1,i+1)
    if d1>2.5 and d2>2.5 and sk<0.5*min(d1,d2): bad.add(i)
for i in range(1,n-2):
    if i in bad or i+1 in bad: continue
    d1,d2,dm,sk=D(i,i-1),D(i+1,i+2),D(i,i+1),D(i-1,i+2)
    if d1>2.5 and d2>2.5 and sk<0.4*min(d1,d2): bad.update([i,i+1])
for i in sorted(bad): print(i)
