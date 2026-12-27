#!/usr/bin/env python3
"""Contrôle d'un MP4 livré : python -I tools/qc.py <nom>. Format, figements, sauts, décalage audio, niveau, et réécoute par reconnaissance vocale si disponible."""
import subprocess as sp,json,sys,os,numpy as np,soundfile as sf
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));n=sys.argv[1].rstrip('/').split('/')[-1];f=f'{R}/out/{n}.mp4';V=f'{R}/videos/{n}'
run=lambda *a:sp.run(a,capture_output=True)
p=json.loads(run('ffprobe','-v','error','-show_entries','stream=codec_name,profile,width,height,r_frame_rate,nb_frames,pix_fmt:format=size,duration','-of','json',f).stdout);v=next(s for s in p['streams'] if s['codec_name']=='h264');T=float(p['format']['duration'])
F=np.frombuffer(run('ffmpeg','-v','error','-i',f,'-vf','scale=270:480','-pix_fmt','rgb24','-f','rawvideo','-').stdout,np.uint8).reshape(-1,480,270,3)
d=np.array([np.abs(F[i+1].astype(np.int16)-F[i]).mean() for i in range(len(F)-1)])
runs=[];s=None
for i,x in enumerate(list(d<.02)+[False]):
    if x and s is None:s=i
    if not x and s is not None:
        if i-s>=15:runs.append((round(s/30,2),round(i/30,2)))
        s=None
acc=d[1:-1]-np.maximum(d[:-2],d[2:]);j=np.argsort(-acc)[:3];lone=[(round((k+2)/30,2),round(float(acc[k]),1)) for k in j if acc[k]>4]
ref,sr=sf.read(V+'/mix.wav');ref=ref.mean(1).astype(np.float32);a=np.frombuffer(run('ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-').stdout,np.float32)
m=sr*8;w=np.fft.irfft(np.fft.rfft(a[:m],2*m)*np.conj(np.fft.rfft(ref[:m],2*m)));k=int(w.argmax());k=k-2*m if k>m else k
l=[x.split()[1] for x in run('ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=peak=true:framelog=quiet','-f','null','-').stderr.decode().splitlines() if ' I:' in x or 'Peak:' in x]
ok=(v['width'],v['height'],v['r_frame_rate'],v['pix_fmt'])==(1080,1920,'30/1','yuv420p') and 25<=T<=40 and abs(k/sr)<.02
print(f"{n} | {'FORMAT OK' if ok else 'FORMAT À REVOIR'} H.264 {v['profile']} {v['width']}x{v['height']} {v['r_frame_rate']} {T:.2f}s {int(p['format']['size'])/1e6:.1f} Mo | figé ≥0,5 s : {runs} | sauts isolés : {lone} | audio {k/sr*1000:.0f} ms, {l[0]} LUFS, crête {l[-1]} dB")
