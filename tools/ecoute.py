"""Réécoute les MP4 finis : la reconnaissance vocale doit retrouver les mots de timing.json, à la bonne seconde.
python -I tools/ecoute.py [noms]   (sherpa-onnx et le modèle parakeet dans voices/ ou TFM_VOICES)"""
import sys,os,glob,re,unicodedata,json,difflib,subprocess as sp,numpy as np,sherpa_onnx as s
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d=glob.glob(os.path.join(os.environ.get('TFM_VOICES',R+'/voices'),'sherpa-onnx-nemo-parakeet*'))[0]+'/'
asr=s.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=4,model_type='nemo_transducer')
norm=lambda x:re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',x.lower()))
mauvais=0
for n in sys.argv[1:] or sorted(os.path.basename(f)[:-4] for f in glob.glob(R+'/out/*.mp4')):
    a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f'{R}/out/{n}.mp4','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    J=json.load(open(f'{R}/videos/{n}/timing.json'));w=[];texte=[]
    for l in sorted({x['l'] for x in J['words']}): # phrase par phrase : sur un film entier, le modèle bascule parfois en anglais
        m=[x['s'] for x in J['words'] if x['l']==l];suite=[x['s'] for x in J['words'] if x['l']>l]
        de=max(0,m[0]-.3);a2=(min(suite)-.15) if suite else len(a)/16000
        st=asr.create_stream();st.accept_waveform(16000,a[int(de*16000):int(a2*16000)]);asr.decode_stream(st);p=[]
        for t,ts in zip(st.result.tokens,st.result.timestamps):
            if t.startswith(' ') or not p:p.append([t.strip(),ts+de])
            else:p[-1][0]+=t
        w+=p;texte.append(st.result.text.strip())
    T=J['words'];A=[norm(x['w']) for x in T];B=[norm(x[0]) for x in w]
    g=[abs(T[b.a+k]['s']-w[b.b+k][1])*1000 for b in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks() for k in range(b.size)] or [9999]
    ok=len(g)>=.8*len(A) and np.mean(g)<120;mauvais+=not ok
    print(n,'OK' if ok else 'À REVOIR',f"| mots retrouvés {len(g)}/{len(A)}, écart sous-titre moyen {np.mean(g):.0f} ms, max {max(g):.0f} ms |",' / '.join(texte))
sys.exit(bool(mauvais))
