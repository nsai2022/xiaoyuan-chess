"""Original looping electronic boss score for the board game's experimental boss."""
import numpy as np
import wave, subprocess, tempfile
from pathlib import Path
sr=44100; beat=60/154; bars=16; n=round(bars*4*beat*sr)
mix=np.zeros((n,2)); rng=np.random.default_rng(183)
def add(at,seconds,notes,amp,kind,pan=0):
    length=round(seconds*sr);t=np.arange(length)/sr
    if kind=='kick':
        sig=np.sin(2*np.pi*(48*t+52*(1-np.exp(-t*35))/35))*np.exp(-t*13)
    elif kind=='snare':
        v=rng.normal(0,1,length);sig=(v-np.r_[0,v[:-1]])*.35*np.exp(-t*18)+.45*np.sin(2*np.pi*178*t)*np.exp(-t*26)
    elif kind=='hat':
        v=rng.normal(0,1,length);sig=(v-np.r_[0,v[:-1]])*.5*np.exp(-t*48)
    else:
        sig=np.zeros(length)
        for note in notes:
            f=440*2**((note-69)/12);x=2*np.pi*f*t
            if kind=='bass': sig+=(np.sin(x)+.30*np.sin(2*x)+.13*np.sin(3*x))*.7
            elif kind=='pad': sig+=(np.sin(x)+.23*np.sin(x*2.003)+.18*np.sin(x*.997))*.4
            else: sig+=(np.sin(x+.8*np.sin(x*2))+.35*np.sin(x*1.002))*.5
        sig/=len(notes)
        sig*=np.minimum(1,t/(.12 if kind=='pad' else .012))*np.minimum(1,(seconds-t)/(.22 if kind=='pad' else .035))
    idx=(round(at*sr)+np.arange(length))%n
    np.add.at(mix[:,0],idx,sig*amp*(1-pan*.45))
    np.add.at(mix[:,1],idx,sig*amp*(1+pan*.45))
roots=[42,38,45,40,42,38,47,40,42,45,38,40,42,47,38,40]
motifs=[[66,69,73,71,76,73,69,64],[62,66,69,73,71,69,66,64],[69,71,76,78,73,71,69,66],[64,68,71,74,71,68,73,68]]
for b,root in enumerate(roots):
    at=b*4*beat
    chord=[root+12,root+19,root+24,root+27+(b%4==3)]
    add(at,4.12*beat,chord,.19,'pad',(-1)**b*.35)
    for j in range(8):
        tick=at+j*beat*.5
        add(tick,.24,[root+(12 if j in [3,7] else 0)],.30,'bass')
        add(tick,.095,[],.075,'hat',(-1)**j*.4)
        if j in (0,3,4,6):add(tick,.24,[],.47,'kick')
        if j in (2,6):add(tick,.23,[],.22,'snare')
        if b>=4 or j%2==0:
            note=motifs[b%4][j]
            add(tick,.39*beat,[note],.16,'lead',.18)
            add(tick+.75*beat,.41*beat,[note],.045,'lead',-.65)
mix=np.tanh(mix*1.2);mix*=.92/max(.01,np.max(np.abs(mix)))
with tempfile.TemporaryDirectory() as td:
    path=Path(td)/'score.wav'
    with wave.open(str(path),'wb') as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg','-y','-v','error','-i',str(path),'-c:a','libopus','-b:a','112k',str(Path(__file__).resolve().parents[1]/'audio/RiftPhase1.opus')],check=True)
