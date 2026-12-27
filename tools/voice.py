#!/usr/bin/env python3
"""Voix off : synthèse locale, contrôle par reconnaissance vocale, calage mot à mot.
usage : voice.py videos/<nom>   (lit script.json, écrit vo.wav et timing.json)"""
import sys,json,glob,os,re,unicodedata,difflib,numpy as np,soundfile as sf,sherpa_onnx as s
V=os.environ.get('TFM_VOICES',os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'voices'))+'/';D=sys.argv[1].rstrip('/')+'/';S=json.load(open(D+'script.json'))
one=lambda p:glob.glob(V+p)[0]+'/'
q=one('sherpa-onnx-supertonic-tts*')
tts=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=4,supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=q+'duration_predictor.int8.onnx',text_encoder=q+'text_encoder.int8.onnx',vector_estimator=q+'vector_estimator.int8.onnx',vocoder=q+'vocoder.int8.onnx',tts_json=q+'tts.json',unicode_indexer=q+'unicode_indexer.bin',voice_style=q+'voice.bin'))))
d=one('sherpa-onnx-nemo-parakeet*')
asr=s.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=4,model_type='nemo_transducer')
norm=lambda x:re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',x.lower()))
def words(a,sr):
    st=asr.create_stream();st.accept_waveform(sr,a.astype('float32'));asr.decode_stream(st);w=[]
    for t,ts in zip(st.result.tokens,st.result.timestamps):
        if t.startswith(' ') or not w:w.append([t.strip(),ts])
        else:w[-1][0]+=t
    return w,st.result.text
def say(x,seed_steps,speed):
    g=s.GenerationConfig();g.sid=S.get('voice',1);g.num_steps=seed_steps;g.speed=speed;g.extra={'lang':'fr'}
    r=tts.generate(x,g);a=np.array(r.samples);e=np.where(np.convolve(abs(a),np.ones(400)/400,'same')>.006)[0];return a[max(0,e[0]-600):e[-1]+1500],r.sample_rate
t=0;out=[];W=[];L=[]
for i,l in enumerate(S['lines']):
    disp=l['show'].split();disp=[w for w in disp if norm(w)];best=None
    want=norm(l.get('heard',l['show']))
    for steps,dv in((16,0),(20,0),(16,-.04),(24,.03),(12,0),(18,-.07)):   # plusieurs prises, on garde la plus intelligible
        a,sr=say(l['say'],steps,S.get('speed',1.0)*l.get('speed',1)+dv);w,tx=words(a,sr);sc=difflib.SequenceMatcher(None,want,norm(tx)).ratio()
        if best is None or sc>best[0]:best=(sc,a,sr,w,tx)
        if sc>.985:break
    sc,a,sr,w,tx=best;a=a/abs(a).max()*.8;dur=len(a)/sr;t+=l.get('gap',.38 if i else .1)
    # calage : on aligne les caractères affichés sur les caractères reconnus, puis on lit l'instant du premier
    hc=[(c,w[j][1]+(( (w[j+1][1] if j+1<len(w) else dur)-w[j][1])*k/max(1,len(norm(w[j][0]))))) for j in range(len(w)) for k,c in enumerate(norm(w[j][0]))]
    dc=[(c,j) for j,x in enumerate(disp) for c in norm(x)]
    m=difflib.SequenceMatcher(None,''.join(c for c,_ in dc),''.join(c for c,_ in hc),autojunk=False);st={}
    for b in m.get_matching_blocks():
        for z in range(b.size):st.setdefault(dc[b.a+z][1],hc[b.b+z][1])
    xs=[st.get(j) for j in range(len(disp))];xs[0]=xs[0] if xs[0] is not None else 0
    known=[j for j,x in enumerate(xs) if x is not None]
    xs=list(np.interp(range(len(disp)),known+[len(disp)],[xs[j] for j in known]+[dur]))
    for j in range(1,len(xs)):xs[j]=max(xs[j],xs[j-1]+.06)
    show=l['show'].split();k=-1;row=[]
    for x in show:
        if norm(x):k+=1;row.append(dict(w=x,s=round(t+xs[k],2),e=round(t+(xs[k+1] if k+1<len(xs) else dur-.03),2),l=i))
        else:row[-1]['w']+=' '+x
    W+=row;L.append(dict(id=l['id'],s=round(t,2),e=round(t+dur,2)));out.append((t,a));t+=dur
    print(f"{sc:.2f} {L[-1]['s']:6.2f} {dur:5.2f}s  {tx}")
T=round((t+S.get('tail',1.75))*30)/30;v=np.zeros(int(T*sr)+1)
for t0,a in out:v[int(t0*sr):int(t0*sr)+len(a)]+=a
sf.write(D+'vo.wav',v,sr);json.dump(dict(dur=T,words=W,lines=L),open(D+'timing.json','w'),ensure_ascii=False,indent=1);print('durée',T)
