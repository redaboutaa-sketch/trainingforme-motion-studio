#!/usr/bin/env python3
"""Voix off : synthèse locale (Kyutai TTS 1.6B) ou ElevenLabs, contrôle par reconnaissance vocale, calage mot à mot.
usage : voice.py videos/<nom> [identifiants de phrases à refaire]
Lit script.json, garde les prises dans prises/, écrit vo.wav et timing.json. TFM_PRISES : nombre de prises (2 par défaut, 1 avec ElevenLabs).
Voix : clé "voix" de script.json. "elevenlabs:<identifiant>" utilise l'abonnement ElevenLabs et consomme des crédits ; "modele" et "reglages" sont facultatifs.
La clé API n'est jamais écrite ici : le secret réseau de l'environnement l'ajoute aux requêtes, sinon la variable ELEVENLABS_API_KEY."""
import sys,json,glob,os,re,unicodedata,difflib,numpy as np,soundfile as sf,sherpa_onnx as s
V=os.environ.get('TFM_VOICES',os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'voices'))+'/';D=sys.argv[1].rstrip('/')+'/';S=json.load(open(D+'script.json'))
one=lambda p:glob.glob(V+p)[0]+'/'
d=one('sherpa-onnx-nemo-parakeet*')
asr=s.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=4,model_type='nemo_transducer')
norm=lambda x:re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',x.lower()))
def words(a,sr):
    st=asr.create_stream();st.accept_waveform(sr,a.astype('float32'));asr.decode_stream(st);w=[]
    for t,ts in zip(st.result.tokens,st.result.timestamps):
        if t.startswith(' ') or not w:w.append([t.strip(),ts])
        else:w[-1][0]+=t
    return w,st.result.text
K=os.environ.get('TFM_KYUTAI',V+'kyutai-tts-1.6b-en_fr').rstrip('/')+'/';VOIX=S.get('voix','5476_3103_000072-0001_enhanced');EL=VOIX.startswith('elevenlabs:');NP=int(os.environ.get('TFM_PRISES','1' if EL else '2'));PR=D+'prises/'+VOIX.replace(':','-')+'/'
def propre(a):
    e=np.where(np.convolve(abs(a),np.ones(480)/480,'same')>.006)[0];return a[max(0,e[0]-600):e[-1]+1500] if len(e) else a
def elevenlabs(todo):   # une requête par phrase ; le total de caractères est plafonné avant tout envoi
    import urllib.request,urllib.error,subprocess
    n=sum(len(x) for x,_ in todo);lim=int(os.environ.get('TFM_MAX_CARACTERES','2000'));print('ElevenLabs :',n,'caractères à synthétiser',flush=True)
    if n>lim:sys.exit(f'Arrêt : {n} caractères dépassent le plafond de {lim} (TFM_MAX_CARACTERES).')
    for x,f in todo:
        q=dict(text=x,model_id=S.get('modele','eleven_multilingual_v2'))
        if q['model_id']!='eleven_multilingual_v2':q['language_code']='fr'   # non pris en charge par multilingual_v2
        if 'reglages' in S:q['voice_settings']=S['reglages']
        rq=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/'+VOIX.split(':',1)[1]+'?output_format=mp3_44100_128',json.dumps(q).encode(),{'Content-Type':'application/json','xi-api-key':os.environ.get('ELEVENLABS_API_KEY','secret-reseau')})
        try:mp3=urllib.request.urlopen(rq,timeout=120).read()
        except urllib.error.HTTPError as e:sys.exit(f'ElevenLabs a refusé la requête ({e.code}) : {e.read()[:400].decode(errors="replace")}')
        o=subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar','44100','-f','f32le','-'],input=mp3,capture_output=True,check=True).stdout
        sf.write(f,propre(np.frombuffer(o,np.float32)),44100)
def enregistrer(todo):   # todo : [(texte, fichier)] ; toutes les phrases d'un lot sont synthétisées ensemble
    import torch;from moshi.models.loaders import CheckpointInfo;from moshi.models.tts import TTSModel
    torch.manual_seed(int.from_bytes(os.urandom(3),'big') if len(sys.argv)>2 else 3)
    ci=CheckpointInfo.from_hf_repo('local',moshi_weights=K+'dsm_tts_1e68beda@240.safetensors',mimi_weights=K+'tokenizer-e351c8d8-checkpoint125.safetensors',tokenizer=K+'tokenizer_spm_8k_en_fr_audio.model',config_path=K+'config.json')
    m=TTSModel.from_checkpoint_info(ci,n_q=32,temp=.6,device='cpu',dtype=torch.float32)
    for i in range(0,len(todo),8):
        lot=todo[i:i+8];r=m.simple_generate([x for x,_ in lot],K+'voix/'+VOIX+'.wav.safetensors',cfg_coef=2.0,show_progress=False)
        for a,(_,f) in zip(r,lot):sf.write(f,propre(a.float().numpy()),24000)
        print('synthèse',min(i+8,len(todo)),'/',len(todo),flush=True)
os.makedirs(PR,exist_ok=True);todo=[]
for l in S['lines']:
    have=glob.glob(PR+l['id']+'-*.wav')
    if l['id'] in sys.argv[2:] or len(have)<NP:todo+=[(l['say'],f"{PR}{l['id']}-{len(have)+j}.wav") for j in range(NP*(3 if l['id'] in sys.argv[2:] and not EL else 1))]
if todo:(elevenlabs if EL else enregistrer)(todo)
if os.environ.get('TFM_SYNTHESE_SEULE'):sys.exit()
t=0;out=[];W=[];L=[]
for i,l in enumerate(S['lines']):
    disp=l['show'].split();disp=[w for w in disp if norm(w)];best=None
    want=norm(l.get('heard',l['show']))
    for f in sorted(glob.glob(PR+l['id']+'-*.wav')):   # plusieurs prises, on garde la plus intelligible
        a,sr=sf.read(f,dtype='float32');w,tx=words(a,sr);sc=difflib.SequenceMatcher(None,want,norm(tx)).ratio()
        if best is None or sc>best[0]+.004:best=(sc,a,sr,w,tx)
    sc,a,sr,w,tx=best;a=a/abs(a).max()*.8;dur=len(a)/sr;t+=l.get('gap',S.get('pause',.5) if i else .1)
    # calage : on aligne les caractères affichés sur les caractères reconnus, puis on lit l'instant du premier
    hc=[(c,w[j][1]+(( (w[j+1][1] if j+1<len(w) else dur)-w[j][1])*k/max(1,len(norm(w[j][0]))))) for j in range(len(w)) for k,c in enumerate(norm(w[j][0]))]
    lu=l.get('lu',{});dc=[(c,j) for j,x in enumerate(disp) for c in norm(lu.get(re.sub('[^0-9]','',x),x))]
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
