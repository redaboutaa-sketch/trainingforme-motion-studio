// Kit motion design TrainingForMe : composants, transitions, sous-titres, tirés d'une seule horloge.
// Un film = un arbre d'éléments + des pistes d'animation (données) + des dessins fonction de t. Indépendant du moteur.
export const W=1080,H=1920,FPS=30;
export const C={cream:'#f5f3ee',white:'#ffffff',soft:'#ece7de',line:'#d9d3c8',ink:'#121a24',ink2:'#3d4856',mute:'#5d6876',night:'#0c1726',night2:'#13233a',night3:'#1b3556',brand:'#1870b0',brandD:'#0e4e80',brandL:'#bed7e9',mid:'#7398b5',amber:'#f2a900',amberL:'#ffd666',amberS:'#fef3c7',green:'#15803d',greenS:'#dcfce7',red:'#c2410c',redS:'#fee2e2'};
const pw=n=>({i:p=>p**n,o:p=>1-(1-p)**n,io:p=>p<.5?.5*(2*p)**n:1-.5*(2*(1-p))**n});
export const EASE={lin:p=>p,p2i:pw(3).i,p2o:pw(3).o,p2io:pw(3).io,p3i:pw(4).i,p3o:pw(4).o,p3io:pw(4).io,p4o:pw(5).o,p4i:pw(5).i,back:p=>1+2.5*(p-1)**3+1.5*(p-1)**2};
export const GSAP_EASE={lin:'none',p2i:'power2.in',p2o:'power2.out',p2io:'power2.inOut',p3i:'power3.in',p3o:'power3.out',p3io:'power3.inOut',p4o:'power4.out',p4i:'power4.in',back:'back.out(1.5)'};
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const mix=(a,b,p)=>a+(b-a)*p;
export const seg=(t,a,b,e='p3o')=>EASE[e](clamp((t-a)/(b-a)));
const hex=h=>h[0]!=='#'?h.match(/[\d.]+/g).map(Number):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const lerpCol=(a,b,p)=>{a=hex(a);b=hex(b);return`rgb(${[0,1,2].map(i=>Math.round(mix(a[i],b[i],p))).join(',')})`};
export const typed=(s,t,a,b)=>s.slice(0,Math.round(s.length*clamp((t-a)/(b-a))));
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* ---------- éléments ---------- */
export const box=(x,y,w,h)=>({left:x,top:y,width:w,height:h});
/** onde : bosse qui parcourt une série (position p, tête h, largeur l). Pour relancer l'œil sur un état tenu. */
export const onde=(p,h,l=5)=>Math.max(0,1-Math.abs(p-h)/l)**2;
export const n=(id,cls,css,...kids)=>({tag:'div',id,cls:cls||'abs',css:css||{},kids:kids.flat().filter(Boolean)});
export const svg=(id,css,vb,...kids)=>({tag:'svg',id,cls:'abs',css,attrs:{viewBox:vb,fill:'none'},kids:kids.flat()});
export const path=(id,d,stroke,w,draw)=>({tag:'path',id,attrs:{d,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...(draw?{pathLength:100,'stroke-dasharray':'100 200','stroke-dashoffset':100}:{})},kids:[]});
export const shape=(d,fill)=>({tag:'path',id:null,attrs:{d,fill},kids:[]});
export const canvas=(id,x=0,y=0,w=W,h=H)=>({tag:'canvas',id,cls:'abs',css:box(x,y,w,h),attrs:{width:w,height:h},kids:[]});
/** Ligne de titre masquée : le texte monte derrière un cache (F.up / F.out). */
export const line=(id,txt,x,y,w,size,color,css={})=>n(null,'abs mask',box(x,y-size*.12,w,size*1.32),n(id,'disp',{fontSize:size,color,...css},txt));
export const world=(id,bg)=>n(id,'abs full',{background:bg});
export const card=(id,x,y,w,h,css,...k)=>n(id,'abs card',{...box(x,y,w,h),...css},...k);
export const txt=(id,x,y,w,size,color,s,css={})=>n(id,'abs',{left:x,top:y,width:w,fontSize:size,color,fontWeight:600,lineHeight:Math.round(size*1.35)+'px',...css},s);
export const bar=(id,x,y,w,h,bg,css={})=>n(id,'abs bar',{...box(x,y,w,h),background:bg,borderRadius:h/2,...css});
export const check=(id,x,y,s,bg,fg)=>n(id,'abs',{...box(x,y,s,s),background:bg,borderRadius:s/2},svg(null,box(0,0,s,s),'0 0 60 60',path(id+'p','M17 31 L27 41 L44 21',fg,7,1)));
export const cross=(id,x,y,s,bg,fg)=>n(id,'abs',{...box(x,y,s,s),background:bg,borderRadius:s/2},svg(null,box(0,0,s,s),'0 0 60 60',path(id+'p','M20 20 L40 40 M40 20 L20 40',fg,7)));
export const cursor=id=>svg(id,box(0,0,150,150),'0 0 48 48',{tag:'path',id:null,attrs:{d:'M8 4 L8 38 L17 30 L23 43 L30 40 L24 27 L36 26 Z',fill:'#fff',stroke:C.ink,'stroke-width':2.4,'stroke-linejoin':'round'},kids:[]});
export const orb=(id='orb')=>n(id,'abs orb',box(-50,-50,100,100));
/** Fenêtre d'application neutre : jamais la copie d'une interface réelle. */
export const windowFrame=(id,x,y,w,h,...k)=>n(id,'abs card',{...box(x,y,w,h),background:'#fff',overflow:'hidden',borderRadius:38,boxShadow:'0 34px 90px rgba(0,0,0,.28)'},n(null,'abs',{...box(0,0,w,64),background:C.soft}),...['#d7a29a','#e6cf95','#a9c9ae'].map((c,i)=>n(null,'abs',{...box(28+i*34,22,20,20),background:c,borderRadius:10})),...k);
/* ---------- film ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
export class Film{
  constructor(timing,o={}){Object.assign(this,{timing,T:timing.dur,K:[],sfx:[],draws:[],textFns:[],o:{capY:1128,capW:900,capSize:58,tones:[[0,'dk']],...o}});this.groups=this._groups()}
  /** instant du mot (n-ième occurrence) : toute l'animation s'accroche à la voix */
  w(s,i=0){const m=this.timing.words.filter(w=>norm(w.w).startsWith(norm(s)));if(!m[i])throw new Error('mot absent de la voix : '+s);return m[i].s}
  l(id){const l=this.timing.lines.find(l=>l.id===id);if(!l)throw new Error('phrase absente : '+id);return l}
  k(id,p,a,b,f,t,e='p3o'){this.K.push([id,p,a,b,f,t,e]);return this}
  fx(type,t,...a){this.sfx.push([type,t,...a]);return this}
  /* entrées, sorties, gestes */
  up(id,a,d=.5){return this.k(id,'yp',a,a+d,116,0,'p4o')}
  out(id,a,d=.26){return this.k(id,'yp',a,a+d,0,-116,'p3i')}
  show(id,a,d=.12){return this.k(id,'o',a,a+d,0,1,'lin')}
  hide(id,a,d=.12){return this.k(id,'o',a,a+d,1,0,'lin')}
  pop(id,a,d=.38,s=.0){this.k(id,'o',a,a+.02,0,1,'lin');return this.k(id,'s',a,a+d,s,1,'back')}
  slide(id,a,dx,dy=0,d=.5){if(dx)this.k(id,'x',a,a+d,dx,0,'p4o');if(dy)this.k(id,'y',a,a+d,dy,0,'p4o');return this}
  leave(id,a,dx,dy=0,d=.32){if(dx)this.k(id,'x',a,a+d,0,dx,'p3i');if(dy)this.k(id,'y',a,a+d,0,dy,'p3i');return this.k(id,'o',a+d-.01,a+d,1,0,'lin')}
  press(id,t){this.k(id,'s',t-.02,t+.05,1,.92,'p2o');return this.k(id,'s',t+.05,t+.33,.92,1,'back')}
  draw(id,a,d=.4,e='p2o'){return this.k(id,'do',a,a+d,100,0,e)}
  tick(id,a){this.pop(id,a,.32,.3);return this.draw(id+'p',a+.04,.24)}
  move(id,a,b,p,q,ex='p2io',ey='p2io'){this.k(id,'x',a,b,p[0],q[0],ex);return this.k(id,'y',a,b,p[1],q[1],ey)}
  /* transitions */
  flood(id,t,x,y,d=.66,r=2100){this.k(id,'cx',0,.01,x,x);this.k(id,'cy',0,.01,y,y);this.fx('whoosh',t+d*.45,.7,.3,120,2800);return this.k(id,'cr',t,t+d,0,r,'p2io')}
  wipe(id,t,dir='up',d=.55){const p={up:[1920,'y'],down:[-1920,'y'],left:[1080,'x'],right:[-1080,'x']}[dir];this.fx('whoosh',t+d*.4,.55,.26,250,4500);return this.k(id,p[1],t,t+d,p[0],0,'p3io')}
  click(id,cur,t){this.k(cur,'s',t-.03,t+.05,1,.84,'p2o');this.k(cur,'s',t+.05,t+.28,.84,1,'back');this.press(id,t);return this.fx('click',t,.5)}
  text(id,f){this.textFns.push([id,f]);return this}
  canvas(id,f){this.draws.push({id,fn:f});return this}
  /** Signature de fin commune : monde crème, nom, point ambre, bouton, mention de voix. Renvoie les nœuds. */
  cta(t0,l1,l2,from=[540,755],opt={}){const tw=this.w('TrainingForMe'),Z=[842,852];
    this.flood('ctaw',t0,from[0],from[1]);this.up('ctA',t0+.36).up('ctB',t0+.36+(opt.gap??.5));
    this.k('orb','o',t0+(opt.orbAt??0),t0+(opt.orbAt??0)+.01,0,1,'lin').k('orb','s',t0,t0+.4,opt.s0??.62,.62,'p3io');
    this.move('orb',t0+.4,t0+.9,from,[540,820],'p2io','p2io').move('orb',tw-.28,tw+.04,[540,820],[740,640],'p2o','p2o').move('orb',tw+.04,tw+.42,[740,640],Z,'p2i','p2i').k('orb','s',tw-.18,tw+.37,.62,.24,'p2io');
    this.show('wmA',tw-.16,.08).k('wmA','x',tw-.16,tw+.27,-90,0,'p4o').show('wmB',tw-.06,.08).k('wmB','x',tw-.06,tw+.37,90,0,'p4o').show('wmC',tw+.42,.08).k('wmC','x',tw+.42,tw+.72,40,0,'p4o');
    this.show('ctS',tw+.02,.01).k('ctP','do',tw+.02,tw+.82,100,0,'p2io').pop('ct',tw+.77,.4).show('ctV',tw+.9,.3);
    this.show('cu',tw+1.44,.04).move('cu',tw+1.44,tw+2.04,[1080,1500],[752,1004],'p3o','p3o').click('ct','cu',tw+2.18);
    this.fx('whoosh',tw+.02,.5,.18,500,6000).fx('pop',tw+.42,587,.36).fx('ding',tw+.44,[74,78,81,86],.11).fx('pop',tw+.82,440,.2);
    // cadran de signature : il se remplit avec la voix et boucle au clic
    this.canvas('ctD',(c,t)=>{if(t<t0+.2)return;const f=seg(t,t0+.7,tw+2.18,'p2io'),pu=seg(t,tw+2.18,tw+2.7,'p3o');for(let i=0;i<=90;i++){const g=seg(t,t0+.25+i*.006,t0+.7+i*.006,'p4o');if(g<=0)continue;const a=Math.PI*(1+i/90),m=i%15===0,on=i<=f*90,near=on?clamp(1-(f*90-i)/8)*(f<1?1:0):0,r0=430,l=(m?92:54)*g+near*26+Math.sin(clamp(pu*1.6-Math.abs(i-45)/75)*Math.PI)*26+(t>tw+2.5?26*Math.max(0,1-Math.abs(i-((t-tw-2.5)*62-6))/9):0);c.strokeStyle=on?C.amber:C.line;c.lineWidth=m?7:5;c.lineCap='round';c.beginPath();c.moveTo(540+Math.cos(a)*r0,560+Math.sin(a)*r0);c.lineTo(540+Math.cos(a)*(r0+l),560+Math.sin(a)*(r0+l));c.stroke()}});
    this.o.tones.push([t0+.3,'']);this.ctaAt=t0+.2;
    return [world('ctaw',C.cream),canvas('ctD',0,1360,1080,560),line('ctA',l1,122,310,900,opt.size??116,C.ink),line('ctB',l2,122,310+(opt.size??116)*1.12,900,opt.size??116,C.ink),
      svg('ctS',box(30,640,960,340),'0 0 960 340',path('ctP','M925 90 C700 -20 230 0 74 130 C-22 236 104 318 262 300',C.brand,16,1)),
      n(null,'abs wm',box(110,752,860,130),n('wmA','wmi',{color:C.ink},'Training'),n('wmB','wmi',{color:C.brand},'ForMe'),n('wmC','wmi',{color:C.ink,marginLeft:44},'fr')),
      n('ct','abs btn',{...box(290,984,500,104),fontSize:42,lineHeight:'104px'},opt.button??'Voir les formations'),
      txt('ctV',240,1218,600,30,C.mute,'Voix générée par IA',{textAlign:'center',fontWeight:500}),
      orb(),cursor('cu')]}
  /* sous-titres : 4 mots et 25 signes au plus, coupés aux respirations */
  _groups(){const G=[],W0=this.timing.words;let ph=[];const fl=()=>{const m=Math.max(Math.ceil(ph.length/4),Math.ceil(ph.map(w=>w.w).join(' ').length/25));let i=0;for(let k=0;k<m;k++){const c=Math.ceil((ph.length-i)/(m-k));G.push({ws:ph.slice(i,i+c)});i+=c}ph=[]};
    W0.forEach((w,i)=>{ph.push(w);const nx=W0[i+1];if(!nx||nx.l!==w.l||(/[.,:?!]$/.test(w.w)&&ph.length>1))fl()});
    G.forEach((g,i)=>{g.a=Math.max(0,g.ws[0].s-.08);g.b=G[i+1]?Math.min(G[i+1].ws[0].s-.08,g.ws.at(-1).e+.5):this.T});return G}
  caption(t){const g=this.groups.find(g=>t>=g.a&&t<g.b);if(!g)return'';let tone='';for(const[a,c]of this.o.tones)if(t>=a)tone=c;const p=EASE.p4o(clamp((t-g.a)/.18));
    return`<div class="capi ${tone}" style="opacity:${clamp((t-g.a)/.08)};transform:translateY(${((1-p)*26).toFixed(1)}px)">${g.ws.map(w=>`<span class="cw${t>=w.s-.03?(t<w.e?' now':' on'):''}">${w.w}</span>`).join(' ')}</div>`}
  build(...kids){this.o.tones.sort((a,b)=>a[0]-b[0]);this.tree=n('stage','abs',box(0,0,W,H),...kids,n('cap','abs cap',{...box((W-this.o.capW)/2,this.o.capY,this.o.capW,130),fontSize:this.o.capSize}));
    this.byEl={};for(const q of this.K)((this.byEl[q[0]]??={})[q[1]]??=[]).push(q);for(const e in this.byEl)for(const p in this.byEl[e])this.byEl[e][p].sort((a,b)=>a[2]-b[2]);
    const ids=new Set();(function v(e){if(typeof e==='string')return;if(e.id){if(ids.has(e.id))throw new Error('id en double '+e.id);ids.add(e.id)}e.kids.forEach(v)})(this.tree);
    for(const id of[...Object.keys(this.byEl),...this.draws.map(d=>d.id),...this.textFns.map(d=>d[0])])if(!ids.has(id))throw new Error('élément animé absent : '+id);return this}
  styleOf(id,t){const e=this.byEl[id],v={};for(const p in e)v[p]=value(e[p],t);return cssOf(v)}
  /** Applique l'instant t au DOM : textes, sous-titres et dessins (les pistes sont jouées par le moteur). */
  paint(t){const $=i=>document.getElementById(i);for(const[id,f]of this.textFns){const s=f(t);if($(id).textContent!==s)$(id).textContent=s}const c=this.caption(t);if(this._c!==c){$('cap').innerHTML=c;this._c=c}$('cap').style.top=(this.ctaAt&&t>=this.ctaAt?1128:this.o.capY)+'px';for(const d of this.draws){const x=$(d.id).getContext('2d');x.clearRect(0,0,x.canvas.width,x.canvas.height);x.save();d.fn(x,t);x.restore()}}
}
export function value(list,t){let q=list[0];for(const c of list)if(c[2]<=t)q=c;const p=EASE[q[6]](clamp((t-q[2])/(q[3]-q[2])));return typeof q[4]==='string'?lerpCol(q[4],q[5],p):mix(q[4],q[5],p)}
export function cssOf(v){const s={},f=[];
  if('x'in v||'y'in v)f.push(`translate(${(v.x||0).toFixed(2)}px,${(v.y||0).toFixed(2)}px)`);if('yp'in v)f.push(`translateY(${v.yp.toFixed(2)}%)`);if('r'in v)f.push(`rotate(${v.r.toFixed(2)}deg)`);if('s'in v)f.push(`scale(${v.s.toFixed(4)})`);if('sx'in v||'sy'in v)f.push(`scale(${(v.sx??1).toFixed(4)},${(v.sy??1).toFixed(4)})`);
  if(f.length)s.transform=f.join(' ');if('o'in v){s.opacity=v.o;s.visibility=v.o<=.001?'hidden':'visible'}
  for(const[a,b]of[['l','left'],['t','top'],['w','width'],['h','height'],['br','borderRadius']])if(a in v)s[b]=v[a]+'px';if('bg'in v)s.backgroundColor=v.bg;if('co'in v)s.color=v.co;if('do'in v)s.strokeDashoffset=v.do;
  if('cr'in v)s.clipPath=`circle(${v.cr.toFixed(1)}px at ${v.cx}px ${v.cy}px)`;return s}
/* ---------- styles et sérialisation ---------- */
export const css=font=>`@font-face{font-family:Bric;src:url(${font('bricolage-grotesque-latin-var.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Int;src:url(${font('inter-latin-var.woff2')}) format('woff2');font-weight:100 900}
#stage{overflow:hidden;background:${C.cream};font-family:Int,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased}#stage *{box-sizing:border-box}
.abs{position:absolute}.full{left:0;top:0;width:1080px;height:1920px}.mask{overflow:hidden}
.disp{font-family:Bric,sans-serif;font-weight:800;letter-spacing:-.035em;line-height:1.24;white-space:nowrap;transform-origin:0 60%}
.card{border-radius:36px}.btn{border-radius:20px;background:${C.brand};color:#fff;font-size:36px;font-weight:700;text-align:center}
.wm{display:flex;align-items:baseline;justify-content:center;font-family:Bric,sans-serif;font-weight:800;font-size:104px;letter-spacing:-.04em;line-height:130px;white-space:nowrap}
.orb{border-radius:50%;background:${C.amber}}
.cap{text-align:center}.capi{font-size:1em;font-weight:800;line-height:1.14;letter-spacing:-.02em;color:rgba(18,26,36,.6)}.cw.on{color:${C.ink}}.cw.now{color:${C.brand}}
.dk{color:rgba(255,255,255,.5)}.dk .cw.on{color:#fff}.dk .cw.now{color:${C.amber}}.bl{color:rgba(255,255,255,.62)}.bl .cw.on{color:#fff}.bl .cw.now{color:${C.amberL}}.am{color:rgba(18,26,36,.55)}.am .cw.on{color:${C.ink}}.am .cw.now{color:#0a3d66}`;
const kb=s=>s.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());
const cssText=o=>Object.entries(o).map(([a,b])=>`${kb(a)}:${typeof b==='number'&&!/opacity|weight|index/i.test(a)?b+'px':b}`).join(';');
export function toHTML(e){if(typeof e==='string')return e;const at=Object.entries(e.attrs||{}).map(([a,b])=>` ${a}="${b}"`).join('');return`<${e.tag}${e.id?` id="${e.id}"`:''}${e.cls?` class="${e.cls}"`:''}${e.css&&Object.keys(e.css).length?` style="${cssText(e.css)}"`:''}${at}>${e.kids.map(toHTML).join('')}</${e.tag}>`}
