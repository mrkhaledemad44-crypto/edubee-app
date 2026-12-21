import os, subprocess, json
import numpy as np

SR = 44100
SRC = 'animal_real_backup'
OUT = 'www/animal'
TMP = '/tmp/cart'

os.makedirs(TMP, exist_ok=True)

def decode(p):
    out = subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],
                         capture_output=True).stdout
    return np.frombuffer(out, dtype='<f4').astype('f8')

def write_wav(x, p):
    x16 = np.clip(x, -1, 1)
    x16 = (x16 * 32767).astype('<i2')
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-',p],
                   input=x16.tobytes(), check=True)

def metrics(x):
    if len(x) == 0: return None
    dur = len(x)/SR
    rms = 20*np.log10(np.sqrt(np.mean(x**2))+1e-12)
    win=1024; hop=512; cs=[]
    for i in range(0, max(1, len(x)-win), hop):
        seg = x[i:i+win]
        if len(seg) < win: break
        S = np.abs(np.fft.rfft(seg*np.hanning(win)))
        fr = np.fft.rfftfreq(win, 1/SR)
        if S.sum() > 0: cs.append((S*fr).sum()/S.sum())
    return dict(dur=round(float(dur),2), rms=round(float(rms),1),
                cen=int(np.median(cs)) if cs else 0)

def loudest_window(x, target=1.3):
    """return (start, length) samples around the loudest part, attack included"""
    hop = int(0.02*SR)
    n = len(x)
    if n <= int(target*SR):
        return 0, n
    env = np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0, n-hop, hop)])
    peak = int(np.argmax(env))*hop
    start = max(0, peak - int(0.12*SR))
    length = int(target*SR)
    if start + length > n:
        start = max(0, n - length)
    return start, length

def cartoonize(name, pitch, speed=1.10, post_lp=6200):
    src = os.path.join(SRC, name+'.mp3')
    x = decode(src)
    before = metrics(x)
    s, l = loudest_window(x, 1.30)
    seg = x[s:s+l]
    # tiny fade at the trim edges to avoid clicks
    f = int(0.015*SR)
    if len(seg) > 2*f:
        seg[:f] *= np.linspace(0,1,f)
        seg[-f:] *= np.linspace(1,0,f)
    wav = os.path.join(TMP, name+'.wav')
    write_wav(seg, wav)
    af = (f"afftdn=nr=15:nf=-30,highpass=f=110,"
          f"asetrate={SR}*{pitch:.4f},aresample={SR},atempo={speed:.3f},lowpass=f={post_lp}:poles=2,"
          f"vibrato=f=5.5:d=0.06,aecho=0.7:0.5:12:0.22,"
          f"acompressor=threshold=-18dB:ratio=3:attack=5:release=120,"
          f"loudnorm=I=-16:TP=-1.5:LRA=9,aresample={SR},"
          f"areverse,afade=t=in:st=0:d=0.06,areverse")
    out = os.path.join(OUT, name+'.mp3')
    subprocess.run(['ffmpeg','-v','error','-y','-i',wav,'-af',af,
                    '-c:a','libmp3lame','-b:a','128k','-ar',str(SR),'-ac','1',out], check=True)
    y = decode(out)
    after = metrics(y)
    return dict(animal=name, src_dur=before['dur'], src_cen=before['cen'], src_rms=before['rms'],
                pitch=round(pitch,2), out_dur=after['dur'], out_cen=after['cen'], out_rms=after['rms'])

if __name__ == '__main__':
    names = sorted(f[:-4] for f in os.listdir(SRC) if f.endswith('.mp3'))
    rows = []
    for n in names:
        x = decode(os.path.join(SRC, n+'.mp3'))
        m = metrics(x)
        # cartoon target: push the median spectral centroid up towards ~1.8 kHz
        # low animals get a big lift (most cartoon change), already-bright ones less
        pitch = 1.30 + 0.40*(1.0 - min(m['cen'], 4000)/4000.0)
        post_lp = 4200
        rows.append(cartoonize(n, pitch, post_lp=post_lp))
    print(f"{'animal':10s} {'src s':>6s} {'src cen':>8s} {'pitch':>6s} {'out s':>6s} {'out cen':>8s} {'out rms':>8s}")
    for r in rows:
        print(f"{r['animal']:10s} {r['src_dur']:6.2f} {r['src_cen']:8d} {r['pitch']:6.2f} {r['out_dur']:6.2f} {r['out_cen']:8d} {r['out_rms']:8.1f}")
    json.dump(rows, open('/tmp/cartoon_rows.json','w'), indent=1)
