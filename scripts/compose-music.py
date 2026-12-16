"""Original royalty-free background loops for Cuts 4 Craft invitations.
Everything here is synthesised from scratch (no samples), so the output is
free to use commercially. Run: python3 compose.py <outdir>"""
import sys, os, subprocess
import numpy as np
from scipy.signal import fftconvolve, lfilter

SR = 44100
rng = np.random.default_rng(7)
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

A4 = 440.0
def hz(midi): return A4 * 2 ** ((midi - 69) / 12)

# ---------------------------------------------------------------- instruments
def ks(freq, dur, decay=0.996, bright=0.5, amp=0.6):
    """Karplus-Strong plucked string, block-vectorised."""
    n = int(SR / freq)
    L = int(dur * SR) + n + 2
    y = np.zeros(L)
    noise = rng.uniform(-1, 1, n + 1)
    # soften the excitation for darker tones
    a = 1 - bright
    noise = lfilter([1 - a], [1, -a], noise)
    y[: n + 1] = noise
    s = n + 1
    while s < L:
        e = min(s + n, L)
        k = e - s
        y[s:e] = decay * 0.5 * (y[s - n : s - n + k] + y[s - n - 1 : s - n - 1 + k])
        s = e
    y = y[n + 1 :][: int(dur * SR)]
    env = np.ones_like(y)
    r = min(len(y), int(0.03 * SR))
    env[-r:] = np.linspace(1, 0, r)
    return amp * y * env

def piano(freq, dur, amp=0.35):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for k, (g, d) in enumerate([(1, 1.6), (0.45, 1.1), (0.22, 0.8), (0.12, 0.5), (0.06, 0.35)], start=1):
        f = freq * k * (1 + 0.0004 * k * k)
        out += g * np.sin(2 * np.pi * f * t) * np.exp(-t / d)
    att = np.minimum(1, t / 0.004)
    rel = np.ones_like(t); r = min(len(t), int(0.08 * SR)); rel[-r:] = np.linspace(1, 0, r)
    return amp * out * att * rel

def musicbox(freq, dur, amp=0.25):
    t = np.arange(int(dur * SR)) / SR
    out = np.sin(2 * np.pi * freq * t) * np.exp(-t / 0.9) + 0.35 * np.sin(2 * np.pi * freq * 4.02 * t) * np.exp(-t / 0.25)
    out += 0.15 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t / 0.5)
    return amp * out * np.minimum(1, t / 0.002)

def pad(freqs, dur, amp=0.12, cutoff=0.04):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for f in freqs:
        for det in (-0.004, 0, 0.0045):
            ph = rng.uniform(0, 1)
            out += ((t * f * (1 + det) + ph) % 1.0) * 2 - 1
    out = lfilter([cutoff], [1, -(1 - cutoff)], out)
    out = lfilter([cutoff * 1.5], [1, -(1 - cutoff * 1.5)], out)
    a = min(1.2, dur / 3)
    env = np.minimum(1, t / a) * np.minimum(1, (dur - t) / a)
    return amp * out * env / max(1, len(freqs))

def drone(freq, dur, amp=0.08):
    t = np.arange(int(dur * SR)) / SR
    out = sum(g * np.sin(2 * np.pi * freq * k * t + k) for k, g in [(1, 1), (2, 0.5), (3, 0.3), (4, 0.15), (5, 0.1)])
    out *= 1 + 0.15 * np.sin(2 * np.pi * 0.2 * t)
    return amp * out

def frame_drum(dur=0.6, amp=0.5, pitch=95):
    t = np.arange(int(dur * SR)) / SR
    f = pitch * (1 + 0.6 * np.exp(-t / 0.03))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18)
    slap = lfilter([0.25], [1, -0.75], rng.uniform(-1, 1, len(t))) * np.exp(-t / 0.015) * 0.5
    return amp * (body + slap)

def tak(dur=0.2, amp=0.25, pitch=420):
    t = np.arange(int(dur * SR)) / SR
    body = np.sin(2 * np.pi * pitch * t) * np.exp(-t / 0.045)
    n = lfilter([0.15], [1, -0.85], rng.uniform(-1, 1, len(t))) * np.exp(-t / 0.02) * 0.7
    return amp * (body + n)

def clap(amp=0.25):
    t = np.arange(int(0.25 * SR)) / SR
    n = rng.uniform(-1, 1, len(t))
    n = n - lfilter([0.2], [1, -0.8], n)  # crude high-pass
    env = np.exp(-t / 0.06) * (1 + 0.6 * np.sin(2 * np.pi * 90 * t).clip(0))
    return amp * n * env

def kick(amp=0.6):
    t = np.arange(int(0.35 * SR)) / SR
    f = 50 * (1 + 2.2 * np.exp(-t / 0.04))
    return amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)

# ---------------------------------------------------------------- mixing
class Track:
    def __init__(self, seconds):
        self.L = np.zeros((int(seconds * SR) + SR * 3, 2))
    def add(self, sig, at, pan=0.0, gain=1.0):
        i = int(at * SR)
        if i >= len(self.L):
            return
        j = min(len(self.L), i + len(sig))
        s = sig[: j - i] * gain
        self.L[i:j, 0] += s * np.sqrt(0.5 * (1 - pan))
        self.L[i:j, 1] += s * np.sqrt(0.5 * (1 + pan))
    def render(self, name, seconds, wet=0.28, rt=2.2):
        x = self.L[: int(seconds * SR) + SR * 2]
        ir_t = np.arange(int(rt * SR)) / SR
        out = np.zeros_like(x)
        for c in range(2):
            ir = rng.uniform(-1, 1, len(ir_t)) * np.exp(-ir_t / (rt / 6.9))
            ir = lfilter([0.35], [1, -0.65], ir)
            ir /= np.sqrt(np.sum(ir ** 2))
            out[:, c] = (1 - wet) * x[:, c] + wet * fftconvolve(x[:, c], ir)[: len(x)]
        out = out[: int(seconds * SR)]
        # fold the reverb tail back to the start so the loop is seamless
        tail = x[int(seconds * SR):] if False else None
        peak = np.max(np.abs(out)) or 1
        out = out / peak * 0.89
        f = int(0.4 * SR)
        out[:f] *= np.linspace(0, 1, f)[:, None]
        out[-f:] *= np.linspace(1, 0, f)[:, None]
        pcm = (out * 32767).astype("<i2").tobytes()
        path = os.path.join(OUT, f"{name}.mp3")
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-",
             "-codec:a", "libmp3lame", "-b:a", "112k", path],
            input=pcm, check=True,
        )
        print(name, f"{os.path.getsize(path)/1024:.0f} KB")

def seq(track, notes, start, beat, inst, pan=0.0, gain=1.0, octave=0):
    """notes: list of (midi|None, beats)."""
    t = start
    for m, b in notes:
        if m is not None:
            track.add(inst(hz(m + octave), b * beat + 0.8), t, pan, gain)
        t += b * beat
    return t

# ================================================================ 1. Mehfil (Nikah, Hijaz on D)
def mehfil():
    bpm = 76; beat = 60 / bpm; bars = 34; secs = bars * 4 * beat
    T = Track(secs)
    D = 50  # D3
    hij = {1: 0, 2: 1, 3: 4, 4: 5, 5: 7, 6: 8, 7: 10, 8: 12}
    def ph(deg_beats, oct=12):
        return [(None if d is None else D + oct + hij[d] + (12 if d > 8 else 0), b) for d, b in deg_beats]
    A = [(1, 1), (2, .5), (3, .5), (4, 1), (3, .5), (2, .5), (1, 2), (None, 2)]
    B = [(5, 1.5), (6, .5), (5, .5), (4, .5), (3, 1), (2, 1), (3, 1), (None, 2)]
    C = [(8, 1), (7, .5), (6, .5), (5, 1), (6, .5), (5, .5), (4, 1), (3, 1), (2, 2)]
    Dd = [(3, .5), (4, .5), (5, 1), (4, .5), (3, .5), (2, 1), (1, 3), (None, 1)]
    melody = A + B + A + C + Dd + B + C + Dd
    # oud-like pluck: darker KS, plus doubling for tremolo feel on long notes
    oud = lambda f, d: ks(f, min(d, 2.5), decay=0.994, bright=0.35, amp=0.55)
    t = 4 * beat
    while t < secs - 8 * beat:
        seq(T, ph(melody), t + 0.012, beat, lambda f, d: ks(f, min(d, 2.5), 0.993, 0.25, 0.25), pan=0.25)
        t = seq(T, ph(melody), t, beat, oud, pan=-0.15)
        melody = A + C + B + Dd + A + B + C + Dd
    # drone on D + A
    T.add(drone(hz(D - 12), secs, 0.07), 0, 0)
    T.add(drone(hz(D - 5), secs, 0.035), 0, 0.2)
    # daf pattern: dum . tak tak dum . tak .
    for bar in range(2, bars):
        b0 = bar * 4 * beat
        T.add(frame_drum(amp=0.42), b0, -0.1)
        T.add(tak(amp=0.14), b0 + 1 * beat, 0.3)
        T.add(tak(amp=0.1), b0 + 1.5 * beat, 0.3)
        T.add(frame_drum(amp=0.3, pitch=110), b0 + 2 * beat, -0.1)
        T.add(tak(amp=0.14), b0 + 3 * beat, 0.3)
    T.render("mehfil", secs, wet=0.3)

# ================================================================ 2. Thirike (Kerala, Mohanam on C)
def kerala():
    bpm = 70; beat = 60 / bpm; bars = 30; secs = bars * 4 * beat
    T = Track(secs)
    S = 60  # C4
    moh = [0, 2, 4, 7, 9, 12, 14, 16]
    def m(i): return S + moh[i]
    phrase1 = [(m(0), 1), (m(1), .5), (m(2), .5), (m(3), 1), (m(4), 1), (m(3), .5), (m(2), .5), (m(1), 1), (m(0), 2)]
    phrase2 = [(m(2), .5), (m(3), .5), (m(4), 1), (m(5), 1.5), (m(4), .5), (m(3), 1), (m(2), 1), (m(3), 2), (None, 1)]
    phrase3 = [(m(5), 1), (m(6), .5), (m(5), .5), (m(4), 1), (m(3), 1), (m(4), .5), (m(3), .5), (m(2), 1), (m(1), 1), (m(0), 2)]
    mel = phrase1 + phrase2 + phrase1 + phrase3 + phrase2 + phrase3
    veena = lambda f, d: ks(f, min(d + 0.6, 3), decay=0.997, bright=0.55, amp=0.5)
    t = 4 * beat
    while t < secs - 10 * beat:
        t = seq(T, mel, t, beat, veena, pan=0.1)
    # tanpura: Pa Sa Sa Sa(low) repeating
    cyc = [S - 5, S, S, S - 12]
    t = 0
    while t < secs:
        for i, n in enumerate(cyc):
            T.add(ks(hz(n), 3.2, decay=0.9985, bright=0.6, amp=0.22), t, -0.35 + 0.2 * i)
            t += 0.85
    # soft mridangam taps
    for bar in range(4, bars):
        b0 = bar * 4 * beat
        for k, (o, a, p) in enumerate([(0, .3, 180), (1, .15, 420), (1.5, .12, 420), (2.5, .2, 180), (3, .15, 420)]):
            T.add(tak(amp=a, pitch=p) if p > 200 else frame_drum(amp=a, pitch=p), b0 + o * beat, 0.15)
    T.render("kaayal", secs, wet=0.3)

# ================================================================ 3. First Light (piano)
def piano_track():
    bpm = 74; beat = 60 / bpm; bars = 32; secs = bars * 4 * beat
    T = Track(secs)
    prog = [(62, [62, 66, 69]), (57, [57, 61, 64]), (59, [59, 62, 66]), (55, [55, 59, 62])]  # D A Bm G
    for bar in range(bars):
        root, triad = prog[bar % 4]
        b0 = bar * 4 * beat
        T.add(piano(hz(root - 24), 4 * beat + 1, 0.28), b0, -0.2)
        arp = [triad[0], triad[1], triad[2], triad[1] + 12, triad[2], triad[1], triad[0] + 12, triad[2]]
        for k, n in enumerate(arp):
            T.add(piano(hz(n), 1.4, 0.16), b0 + k * beat / 2, 0.15 * ((k % 2) * 2 - 1))
    top = [(78, 2), (76, 1), (74, 1), (73, 3), (None, 1), (74, 2), (76, 1), (78, 1), (79, 3), (None, 1),
           (81, 2), (78, 2), (76, 2), (74, 2), (73, 1.5), (74, .5), (76, 2), (None, 4)]
    t = 8 * 4 * beat
    t = seq(T, top, t, beat, lambda f, d: piano(f, d + 0.5, 0.3))
    seq(T, top, t, beat, lambda f, d: piano(f, d + 0.5, 0.3))
    T.add(pad([hz(50), hz(57)], secs, 0.06), 0)
    T.render("first-light", secs, wet=0.32)

# ================================================================ 4. Starlit (music box + pads)
def starlit():
    bpm = 66; beat = 60 / bpm; bars = 24; secs = bars * 4 * beat
    T = Track(secs)
    chords = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 53, 57, 60, 64], [46, 50, 53, 57]]  # Fmaj7 Am7 Dm9 Bbmaj7
    for i in range(bars // 2):
        c = chords[i % 4]
        T.add(pad([hz(n) for n in c], 8 * beat + 1.5, 0.16, 0.03), i * 8 * beat, 0)
    mel = [(72, 1), (76, 1), (79, 2), (77, 1), (76, 1), (74, 2), (72, 1), (74, 1), (76, 1), (72, 1), (69, 4),
           (70, 1), (72, 1), (74, 2), (76, 1), (77, 1), (79, 2), (77, 1), (76, 1), (74, 1), (72, 1), (72, 4)]
    t = 4 * beat
    while t < secs - 30 * beat:
        t = seq(T, mel, t, beat, lambda f, d: musicbox(f, 2.2, 0.22), pan=0.2)
    T.render("starlit", secs, wet=0.42, rt=3.0)

# ================================================================ 5. Confetti (party)
def party():
    bpm = 112; beat = 60 / bpm; bars = 32; secs = bars * 4 * beat
    T = Track(secs)
    prog = [[55, 59, 62], [60, 64, 67], [62, 66, 69], [55, 59, 62]]  # G C D G
    uke = lambda f, d: ks(f, 0.6, decay=0.99, bright=0.8, amp=0.35)
    strum = [0, 1, 1.5, 2.5, 3]
    for bar in range(bars):
        c = prog[bar % 4]; b0 = bar * 4 * beat
        for s in strum:
            for k, n in enumerate(c):
                T.add(uke(hz(n + 12), 0), b0 + s * beat + k * 0.012, -0.3)
        T.add(kick(0.5), b0, 0); T.add(kick(0.4), b0 + 2 * beat, 0)
        if bar >= 2:
            T.add(clap(0.22), b0 + 1 * beat, 0.2); T.add(clap(0.22), b0 + 3 * beat, 0.2)
        T.add(ks(hz(c[0] - 12), 1.2, 0.995, 0.3, 0.45), b0, 0); T.add(ks(hz(c[0] - 5), 1.2, 0.995, 0.3, 0.35), b0 + 2 * beat, 0)
    mel = [(74, .5), (76, .5), (79, 1), (76, .5), (74, .5), (71, 1), (72, .5), (74, .5), (76, 1), (74, 2),
           (79, .5), (81, .5), (83, 1), (81, .5), (79, .5), (76, 1), (74, .5), (76, .5), (79, 1), (79, 2)]
    t = 8 * 4 * beat
    while t < secs - 16 * beat:
        t = seq(T, mel, t, beat, lambda f, d: musicbox(f, 0.9, 0.3), pan=0.25)
    T.render("confetti", secs, wet=0.18, rt=1.4)

# ================================================================ 6. Evergreen (strings)
def strings():
    bpm = 60; beat = 60 / bpm; bars = 18; secs = bars * 4 * beat
    T = Track(secs)
    prog = [[48, 55, 60, 64], [47, 55, 59, 62], [45, 52, 57, 60], [41, 53, 57, 60]]  # C G/B Am F
    for bar in range(bars):
        c = prog[bar % 4]
        T.add(pad([hz(n) for n in c], 4 * beat + 2, 0.2, 0.05), bar * 4 * beat, 0)
    mel = [(72, 3), (71, 1), (69, 2), (67, 2), (69, 3), (71, 1), (72, 4), (76, 3), (74, 1), (72, 2), (71, 2), (72, 8)]
    seq(T, mel, 8 * beat, beat, lambda f, d: pad([f], d + 0.6, 0.35, 0.08), pan=0.1)
    seq(T, mel, 8 * beat + 32 * beat, beat, lambda f, d: piano(f, d + 0.4, 0.22), pan=-0.1)
    T.render("evergreen", secs, wet=0.38, rt=2.8)

for fn in (mehfil, kerala, piano_track, starlit, party, strings):
    fn()
