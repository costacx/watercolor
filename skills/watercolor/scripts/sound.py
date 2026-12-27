"""Small synthesised effects: pop, thud, whoosh, scratch, bell, chime, tick, wave, blip, ring, drop, splash, rain, box.
   An event is [second, kind, volume]. box is a music box and needs a note: [second, 'box', volume, 72] is a C. rain takes seconds in its place."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 44100
def band(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def tone(f, d, k, h=(1,)): t = np.arange(int(d * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k) * np.minimum(1, t * 400)
def make(kind, g, note=60):
    N = lambda d: g.standard_normal(int(d * SR)); T = lambda d: np.arange(int(d * SR)) / SR; arc = lambda d: np.sin(np.pi * T(d) / d)
    if kind == 'box': f = 440 * 2 ** ((note - 69) / 12); return .3 * (tone(f, 1.5, 3.4, (1, 0, .12)) + np.pad(tone(f * 4.02, .4, 13, (.3,)), (0, int(1.5 * SR) - int(.4 * SR))))
    if kind == 'drop': t = T(.16); return .5 * np.sin(2 * np.pi * np.cumsum(520 + 900 * (t / .16) ** 2) / SR) * np.exp(-t * 22) * np.minimum(1, t * 300)
    if kind == 'splash': return 1.1 * band(N(.9), 500, 5200) * np.exp(-T(.9) * 5.5) * np.minimum(1, T(.9) * 60) + .5 * band(N(.9), 120, 500) * np.exp(-T(.9) * 9)
    if kind == 'rain': n = int(note * SR); t = np.arange(n) / SR; y = .16 * band(g.standard_normal(n), 1400, 7000); k = g.integers(0, n - 900, int(note * 40)); w = np.exp(-np.arange(800) / 110) * np.sin(np.arange(800) * .22); [y.__setitem__(slice(i, i + 800), y[i:i + 800] + .1 * g.uniform(.2, 1) * w) for i in k]; return y * np.minimum(1, t * 2) * np.minimum(1, (note - t) * 1.4)
    if kind == 'thud': t = T(.3); return np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 16)
    if kind == 'whoosh': return 1.3 * band(N(.7), 250, 1400) * arc(.7) ** 2
    if kind == 'scratch': return .9 * band(N(.35), 1500, 5000) * arc(.35) * (.5 + .5 * np.sin(T(.35) * 150))
    if kind == 'bell': return .5 * tone(660, 1.4, 3.2, (1, .5, .2, .25))
    if kind == 'chime':
        y = np.zeros(int(1.6 * SR))
        for i, f in enumerate((523, 659, 784, 1047)): s = .3 * tone(f, 1., 4, (1, .3)); j = int(i * .11 * SR); y[j:j + len(s)] += s
        return y
    if kind == 'tick': return .5 * band(N(.05), 1800, 6000) * np.exp(-T(.05) * 90)
    if kind == 'wave': return 1.2 * band(N(2.2), 200, 1100) * arc(2.2) ** 2
    if kind == 'blip': t = T(.14); return .28 * np.sign(np.sin(2 * np.pi * np.where(t < .06, 880, 1320) * t)) * np.exp(-t * 12)
    if kind == 'ring': t = T(.8); return .4 * (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1108 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * arc(.8)
    t = T(.12); return .6 * np.sin(2 * np.pi * np.cumsum(280 + 450 * t / .12) / SR) * np.exp(-t * 36) * np.minimum(1, t * 600)
def mix(events, dur, out, level=.8):
    g = np.random.default_rng(3); y = np.zeros(int(dur * SR))
    for e in events:
        s = make(e[1], g, *e[3:4]) * (e[2] if len(e) > 2 else 1); i = int(e[0] * SR); s = s[:max(0, len(y) - i)]; y[i:i + len(s)] += s
    y = y / max(1e-6, abs(y).max()) * level; k = int(.15 * SR); y[-k:] *= np.linspace(1, 0, k)
    with wave.open(out, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
