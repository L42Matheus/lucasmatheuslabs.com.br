"""Trilha original do site: mi menor, 124 bpm, batida eletrônica com metais. Sintetizada aqui, sem samples.

python3 scripts/trilha.py (precisa do numpy) grava trilha.wav. Depois:
ffmpeg -i trilha.wav -af "highpass=f=32,bass=g=-6:f=130,treble=g=4:f=3500,volume=-1dB,alimiter=limit=0.8:level=0" -ar 44100 -b:a 112k public/noturno.mp3
"""
import wave
import numpy as np

R = 44100
B = 60 / 124
C = 4 * B
COMPASSOS = 30
N = int((COMPASSOS * C + 3.5) * R)
rng = np.random.default_rng(7)
bateria, musica, eco = (np.zeros((2, N)) for _ in range(3))
NOTAS = dict(zip(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], range(12)))


def hz(n):
    return 440 * 2 ** ((NOTAS[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)


def poe(x, t, vol=1, pan=0, rev=0.3, onde=None):
    onde = musica if onde is None else onde
    i = int(t * R)
    x = x[: N - i]
    for c, g in enumerate((np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4))):
        onde[c, i : i + len(x)] += x * g * vol
        eco[c, i : i + len(x)] += x * g * vol * rev


def tempo(d):
    return np.arange(int(d * R)) / R


def pontas(n, a, s):
    e = np.ones(n)
    a, s = max(1, int(a * R)), max(1, int(s * R))
    e[:a] = np.linspace(0, 1, a)
    e[-s:] *= np.linspace(1, 0, s) ** 2
    return e


def serra(f, d, brilho, queda=0, cents=(-7, 7), vibra=0):
    """Dente de serra somando harmônicos; `queda` fecha o timbre com o tempo, como um filtro."""
    t = tempo(d)
    x = np.zeros(len(t))
    for c in cents:
        fase = 2 * np.pi * f * 2 ** (c / 1200) * t + vibra * np.sin(2 * np.pi * 5.4 * t) * np.minimum(1, t / 0.4)
        for k in range(1, min(24, int(9000 / f)) + 1):
            x += np.sin(k * fase) / k * np.exp(-k * (1 / brilho + queda * t))
    return x / len(cents)


def baixo(f):
    d = B / 4 * 0.95
    return serra(f, d, 9, 1.4) * pontas(int(d * R), 0.003, 0.03)


def pluck(f):
    t = tempo(0.45)
    return serra(f, 0.45, 9, 1.8, (-5, 6)) * np.exp(-t * 7) * pontas(len(t), 0.002, 0.05)


def metal(f, d):
    n = int((d + 0.12) * R)
    t = np.arange(n) / R
    abre = 0.45 + 0.55 * np.minimum(1, t / 0.07)
    return np.tanh(1.6 * serra(f, n / R, 8, 0, (-6, 0, 6), 0.09)[:n] * abre) * pontas(n, 0.018, 0.12)


def tapete(f, d):
    return serra(f, d, 5, 0, (-9, 0, 9)) * pontas(int(d * R), 0.05, 0.15)


def bumbo():
    t = tempo(0.32)
    return np.sin(2 * np.pi * (50 * t + 5.5 * (1 - np.exp(-t * 32)))) * np.exp(-t * 9) + np.exp(-t * 400) * 0.4


def caixa():
    t = tempo(0.3)
    r = np.diff(rng.normal(size=len(t) + 1))
    return r * np.exp(-t * 16) * 0.45 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 24) * 0.7


def chimbal(d=0.05):
    t = tempo(d * 3)
    return np.diff(rng.normal(size=len(t) + 2), 2) * np.exp(-t / d * 2) * 0.3


def tambor(f):
    t = tempo(0.7)
    return np.sin(2 * np.pi * (f * t + 2 * (1 - np.exp(-t * 20)))) * np.exp(-t * 6)


def prato():
    t = tempo(2.2)
    return np.diff(rng.normal(size=len(t) + 2), 2) * np.exp(-t * 2.4) * 0.3


def sobe(d):
    t = tempo(d)
    return np.diff(rng.normal(size=len(t) + 1)) * (t / d) ** 3 * 0.5


ACORDES = [('E', 'E3 G3 B3 E4'), ('C', 'E3 G3 C4 E4'), ('G', 'D3 G3 B3 D4'), ('D', 'D3 F#3 A3 D4')]
ACORDES2 = [('C', 'E3 G3 C4 E4'), ('D', 'F#3 A3 D4 F#4'), ('E', 'G3 B3 E4 G4'), ('G', 'G3 B3 D4 G4')]
# (tempo, nota, duração), em batidas
TEMA = [
    [(0, 'B3', 0.75), (0.75, 'E4', 0.75), (1.5, 'F#4', 0.5), (2, 'G4', 2)],
    [(0, 'E4', 0.75), (0.75, 'G4', 0.75), (1.5, 'A4', 0.5), (2, 'G4', 1), (3, 'E4', 1)],
    [(0, 'D4', 0.75), (0.75, 'G4', 0.75), (1.5, 'A4', 0.5), (2, 'B4', 2)],
    [(0, 'A4', 1.5), (1.5, 'F#4', 0.5), (2, 'D4', 1), (3, 'F#4', 1)],
]
TEMA2 = [
    [(0, 'G4', 0.75), (0.75, 'A4', 0.75), (1.5, 'B4', 0.5), (2, 'C5', 2)],
    [(0, 'A4', 0.75), (0.75, 'B4', 0.75), (1.5, 'C5', 0.5), (2, 'D5', 2)],
    [(0, 'E5', 1.5), (1.5, 'D5', 0.5), (2, 'B4', 1), (3, 'G4', 1)],
    [(0, 'B4', 1), (1, 'D5', 1), (2, 'G5', 2)],
]
bumbos = []


def compasso(i, acorde, nivel, tema=None):
    t0 = i * C
    raiz, notas = acorde[0], acorde[1].split()
    oitava = 1 if raiz in 'GAB' else 2
    for p in range(16):
        n = raiz + str(oitava + (p % 8 in (3, 6)))
        poe(baixo(hz(n)), t0 + p * B / 4, 0.30 if p % 4 else 0.36, 0, 0.03)
    desenho = [0, 2, 3, 1, 2, 3, 0, 2, 3, 1, 2, 3, 0, 2, 3, 2]
    for p, k in enumerate(desenho):
        poe(pluck(2 * hz(notas[k])), t0 + p * B / 4, 0.07 + 0.02 * nivel, 0.55 * (-1) ** p, 0.5)
    for k, n in enumerate(notas):
        poe(tapete(hz(n), C), t0, 0.045 + 0.012 * nivel, -0.6 + 0.4 * k, 0.4)
    if nivel >= 1:
        for b in range(4):
            bumbos.append(t0 + b * B)
            poe(chimbal(), t0 + (b + 0.5) * B, 0.22, 0.25, 0.05, bateria)
    if nivel >= 2:
        for b in (1, 3):
            poe(caixa(), t0 + b * B, 0.42, 0, 0.35, bateria)
        for p in range(16):
            poe(chimbal(0.025), t0 + p * B / 4, 0.10, -0.3, 0.02, bateria)
    for b, n, d in tema or []:
        poe(metal(hz(n), d * B * 0.96), t0 + b * B, 0.15, -0.1, 0.45)
        poe(metal(hz(n) / 2, d * B * 0.96), t0 + b * B, 0.11, 0.2, 0.35)
    if tema and nivel >= 3:
        for b in (0, 1.5, 3):
            poe(metal(hz(raiz + str(oitava + 1)), 0.4 * B), t0 + b * B, 0.12, 0.35, 0.3)


def virada(t):
    for j, (f, p) in enumerate(((150, -0.5), (150, -0.4), (120, 0), (120, 0.1), (90, 0.4), (90, 0.5), (70, 0), (70, 0))):
        poe(tambor(f), t + j * B / 4, 0.45, p, 0.3, bateria)


# 2 compassos de entrada, 4 crescendo, tema, segunda parte, respiro, tema completo e final
for i in range(2):
    compasso(i, ACORDES[0], 0)
for i in range(4):
    compasso(2 + i, ACORDES[i], 1)
for i in range(8):
    compasso(6 + i, ACORDES[i % 4], 2, TEMA[i % 4])
for i in range(4):
    compasso(14 + i, ACORDES2[i], 2, TEMA2[i])
for i in range(2):
    compasso(18 + i, ACORDES[0] if i == 0 else ACORDES[3], 0)
for i in range(8):
    compasso(20 + i, (ACORDES + ACORDES2)[i], 3, (TEMA + TEMA2)[i])
for i, a in enumerate((ACORDES[1], ACORDES[3])):
    compasso(28 + i, a, 2, [(0, a[1].split()[2], 2), (2, a[1].split()[3], 2)])
for c in (5, 13, 19, 27):
    virada(c * C + 2 * B)
    poe(sobe(C), c * C, 0.16, 0, 0.3, bateria)
for c in (6, 14, 20, 24, 30):
    poe(prato(), c * C, 0.34, 0.1, 0.3, bateria)
fim = COMPASSOS * C
bumbos.append(fim)
for n, v in (('E1', 0.25), ('E2', 0.25), ('B2', 0.14), ('E3', 0.14), ('G#3', 0.11), ('B3', 0.11), ('E4', 0.12)):
    x = metal(hz(n), 1.5)
    poe(x * np.exp(-tempo(len(x) / R + 0.01)[: len(x)] * 1.2), fim, v, 0, 0.6)

# O bumbo abaixa o resto por um instante, o que dá o balanço.
espaco = np.ones(N)
b = tempo(0.26)
for t in bumbos:
    i = int(t * R)
    poe(bumbo(), t, 0.85, 0, 0.03, bateria)
    trecho = espaco[i : i + len(b)]
    trecho[:] = np.minimum(trecho, 0.4 + 0.6 * (b[: len(trecho)] / 0.26) ** 1.5)

sala = tempo(1.8)
tam = 1 << int(np.ceil(np.log2(N + len(sala))))
for c in (0, 1):
    ir = rng.normal(size=len(sala)) * np.exp(-sala * 4)
    ir = np.convolve(ir, np.ones(5) / 5, 'same')
    ir /= np.sqrt((ir**2).sum())
    musica[c] += 0.4 * np.fft.irfft(np.fft.rfft(eco[c], tam) * np.fft.rfft(ir, tam), tam)[:N]
x = musica * espaco + bateria
x = np.tanh(x / np.percentile(np.abs(x), 99.9) * 1.25)
x *= 0.85 / np.abs(x).max()
x[:, -R:] *= np.linspace(1, 0, R) ** 2
with wave.open('trilha.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(R)
    w.writeframes((x.T * 32767).astype('<i2').tobytes())
