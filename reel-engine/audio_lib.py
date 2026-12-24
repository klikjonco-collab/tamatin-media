import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

import os
SR = 44100; DUR = float(os.environ.get('DUR','30'))
rng = np.random.default_rng(11)
N = int(SR * DUR)
def t_(d): return np.arange(int(SR * d)) / SR
def bp(x, lo, hi, o=2):
    return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def env_ad(n, a, d):
    e = np.ones(n); na = int(a * SR)
    if na: e[:na] = np.linspace(0, 1, na) ** 2
    nd = int(d * SR)
    if nd: e[-nd:] *= np.linspace(1, 0, nd) ** 2
    return e

def reverb(x, rt=2.4, wet=0.35):
    L = int(SR * rt); k = np.exp(-np.arange(L) / (SR * rt / 5.5))
    irl = rng.standard_normal(L) * k; irr = rng.standard_normal(L) * k
    irl = hp(irl, 200); irr = hp(irr, 200)
    wl = fftconvolve(x[:, 0], irl)[:len(x)]; wr = fftconvolve(x[:, 1], irr)[:len(x)]
    w = np.stack([wl, wr], 1); w /= (np.abs(w).max() + 1e-9) / max(1e-9, np.abs(x).max())
    return x * (1 - wet) + w * wet

# ---------------- BGM ----------------
def pad(freqs, d, gain=1.0):
    t = t_(d); out = np.zeros(len(t))
    for f in freqs:
        for det in (-0.004, 0.0, 0.004):
            ph = rng.uniform(0, 6.28)
            for h, a in ((1, 1.0), (2, 0.4), (3, 0.22), (4, 0.12)):
                out += a * np.sin(2 * np.pi * f * (1 + det) * h * t + ph) / h ** 0.3
    out = lp(out, 1400)
    return out * gain / (len(freqs) * 3)

def bgm():
    m = np.zeros((N, 2))
    ch = [(87.31, [174.61, 220.0, 261.63, 329.63]),      # Fmaj7
          (73.42, [146.83, 174.61, 220.0, 261.63]),      # Dm7
          (58.27, [116.54, 146.83, 174.61, 220.0]),      # Bbmaj7
          (65.41, [130.81, 164.81, 196.0, 246.94])]      # Cmaj7
    seg = DUR / 4
    for i, (root, fr) in enumerate(ch):
        d = seg + 2.5; t0 = int((i * seg - 1.0) * SR)
        p = pad(fr, d) * env_ad(int(d * SR), 2.0, 2.0)
        sub = np.sin(2 * np.pi * root * t_(d)) * 0.55 * env_ad(int(d * SR), 2.0, 2.0)
        l = (p * 1.0 + sub)
        # lebar stereo: pergeseran kecil
        r = np.roll(p, 220) + sub
        a, b = max(0, t0), min(N, t0 + len(l)); o = a - t0
        m[a:b, 0] += l[o:o + b - a]; m[a:b, 1] += r[o:o + b - a]
    # lonceng pentatonik jarang
    notes = [349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99]
    step = 0.75; k = 0
    for tt in np.arange(2.0, DUR - 2, step):
        if rng.random() < 0.38:
            f = notes[(k * 3 + int(tt * 1.7)) % len(notes)]; k += 1
            d = 2.6; t = t_(d)
            s = np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 3)) * np.exp(-t * 1.6)
            s *= 0.10 * (0.6 + 0.4 * rng.random())
            a = int(tt * SR); b = min(N, a + len(s)); pan = rng.uniform(0.2, 0.8)
            m[a:b, 0] += s[:b - a] * (1 - pan); m[a:b, 1] += s[:b - a] * pan
    m = reverb(m, 2.6, 0.38)
    # kontur: sedikit naik di bagian halaman, turun di akhir
    t = np.arange(N) / SR
    g = 0.85 + 0.15 * np.clip((t - 8.8) / 3, 0, 1) - 0.0
    g *= np.clip(t / 1.2, 0, 1) * np.clip((DUR - t) / 2.5, 0, 1)
    return m * g[:, None]

# ---------------- SFX ----------------
sfx = np.zeros((N, 2))
def put(sig, at, gain=1.0, pan=0.5):
    a = int(at * SR)
    if a >= N: return
    b = min(N, a + len(sig)); s = sig[:b - a] * gain
    sfx[a:b, 0] += s * (1 - pan) * 1.4; sfx[a:b, 1] += s * pan * 1.4

def whoosh(d=0.55, up=True):
    n = int(d * SR); x = rng.standard_normal(n)
    out = np.zeros(n); seg = 24
    for i in range(seg):
        a, b = i * n // seg, (i + 1) * n // seg
        c = (300 + 2800 * ((i / seg) if up else 1 - i / seg) ** 1.5)
        out[a:b] = bp(x[a:b] if b - a > 40 else x[a:a + 41], max(100, c * 0.6), min(18000, c * 1.5), 1)[:b - a]
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 1.6
    return out * e * 0.55
def whoosh_end(at, d=0.5, gain=0.6): put(whoosh(d, True), at - d * 0.7, gain)
def tick(at, gain=0.35, f=2300):
    t = t_(0.05); s = (np.sin(2 * np.pi * f * t) * 0.6 + rng.standard_normal(len(t)) * 0.3) * np.exp(-t * 130)
    put(hp(s, 900), at, gain, 0.5 + rng.uniform(-0.1, 0.1))
def thud(at, gain=0.9, f0=110, d=0.55):
    t = t_(d); fr = f0 * np.exp(-t * 7) + 38
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 7.5)
    c = hp(rng.standard_normal(len(t)), 1500) * np.exp(-t * 60) * 0.25
    put(s + c, at, gain, 0.5)
def boom(at, gain=0.9): thud(at, gain, 85, 1.4)
def riser(at, d, gain=0.5):
    n = int(d * SR); x = rng.standard_normal(n)
    out = np.zeros(n); seg = 40
    for i in range(seg):
        a, b = i * n // seg, (i + 1) * n // seg
        c = 250 * (14 ** (i / seg))
        out[a:b] = bp(x[a:b], c * 0.7, min(19000, c * 1.4), 1)
    out *= np.linspace(0, 1, n) ** 2.2
    put(out * 0.7, at, gain)
def chime(at, f, gain=0.5):
    d = 1.4; t = t_(d)
    s = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 3)) * np.exp(-t * 3.2)
    put(s * 0.4, at, gain, 0.5); tick(at, 0.25, 3200)
def swell(at, d=0.7, gain=0.3):
    n = int(d * SR); x = bp(rng.standard_normal(n), 900, 4500, 2)
    put(x * np.sin(np.pi * np.linspace(0, 1, n)) ** 2 * 0.5, at, gain)
def stamp(at):
    thud(at, 1.0, 140, 0.6)
    t = t_(0.12); s = bp(rng.standard_normal(len(t)), 500, 5000, 2) * np.exp(-t * 40)
    put(s * 0.6, at, 0.7)
def pop(at, gain=0.6):
    t = t_(0.25); fr = 380 + 520 * np.exp(-t * 28)
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 15)
    put(s, at, gain)

