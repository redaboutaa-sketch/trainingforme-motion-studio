// Scénario commun « Comprendre les agents IA » : arbre, chorégraphie et dessins, indépendants du moteur.
import timing from './timing-origine.json';
export const W=1080,H=1920,FPS=30,T=timing.dur;
export const C={cream:'#f5f3ee',white:'#ffffff',line:'#d9d3c8',ink:'#121a24',ink2:'#3d4856',mute:'#5d6876',night:'#0c1726',night2:'#13233a',brand:'#1870b0',brandD:'#0e4e80',brandL:'#bed7e9',amber:'#f2a900',foot:'#c9d3df',green:'#15803d',greenS:'#dcfce7',amberS:'#fef3c7'};
/* ---------- courbes (mêmes formules que GSAP) ---------- */
const pw=n=>({i:p=>p**n,o:p=>1-(1-p)**n,io:p=>p<.5?.5*(2*p)**n:1-.5*(2*(1-p))**n});
export const EASE={lin:p=>p,p2i:pw(3).i,p2o:pw(3).o,p2io:pw(3).io,p3i:pw(4).i,p3o:pw(4).o,p3io:pw(4).io,p4o:pw(5).o,p4i:pw(5).i,back:p=>1+2.5*(p-1)**3+1.5*(p-1)**2};
export const GSAP_EASE={lin:'none',p2i:'power2.in',p2o:'power2.out',p2io:'power2.inOut',p3i:'power3.in',p3o:'power3.out',p3io:'power3.inOut',p4o:'power4.out',p4i:'power4.in',back:'back.out(1.5)'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const seg=(t,a,b,e='p3o')=>EASE[e](cl((t-a)/(b-a)));
const mix=(a,b,p)=>a+(b-a)*p;
/* ---------- arbre ---------- */
const box=(x,y,w,h)=>({left:x,top:y,width:w,height:h});
const n=(id,cls,css,...kids)=>({tag:'div',id,cls,css:css||{},kids});
const svg=(id,css,vb,...kids)=>({tag:'svg',id,cls:'abs',css,attrs:{viewBox:vb,fill:'none'},kids});
const path=(id,d,stroke,w,len)=>({tag:'path',id,attrs:{d,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...(len?{pathLength:100,'stroke-dasharray':'100 200'}:{})},kids:[]});
// ligne de titre masquée : le texte monte derrière un cache
const line=(id,txt,x,y,w,size,color,extra={})=>n(null,'abs mask',box(x,y-size*.12,w,size*1.3),n(id,'disp',{fontSize:size,color,...extra},txt));
const row=(i,txt)=>n('row'+i,'abs row',box(150,620+i*132,780,108),n('tk'+i,'abs ring',box(28,24,60,60)),svg('ck'+i,box(28,24,60,60),'0 0 60 60',path('ckp'+i,'M17 31 L27 41 L44 21',C.night,7,1)),n(null,'abs rowt',box(120,0,640,108),txt));
export const tree=n('stage','abs',box(0,0,W,H),
  n('s1','abs full',{},
    line('h1a','Un chatbot',122,300,880,142,C.ink),line('h1b','répond.',122,462,880,142,C.brand),
    n('ub','abs bub',{...box(420,690,540,112),background:C.brand,color:'#fff'},'Relance mes factures ?'),
    n('bb','abs',{...box(120,836,660,210),background:C.white}),
    n('bt','abs bubt',box(164,872,600,150),'')),
  n('night','abs full',{background:C.night}),
  n('s2','abs full',{},
    line('h2a','Un agent IA',122,300,900,142,'#fff'),line('h2b','fait le travail.',122,462,900,118,C.amber),
    row(0,'Relances préparées'),row(1,'Tableau mis à jour'),row(2,'Rendez-vous proposé')),
  n('s3','abs full',{},
    line('h3a','Donnez-lui',122,300,900,138,'#fff'),line('h3b','un objectif.',122,458,900,138,C.amber),
    n('pr','abs',{...box(130,650,820,330),background:C.white}),
    n('prl','abs prl',box(186,694,500,40),'Votre demande'),
    n('prt','abs prt',box(186,752,700,180),''),
    n('snd','abs snd',box(822,858,88,88))),
  {tag:'canvas',id:'iso',cls:'abs',css:box(0,0,W,H),attrs:{width:W,height:H},kids:[]},
  n('s4','abs full',{},...['Planifier','Agir','Vérifier','Recommencer'].map((w,i)=>line('r'+i,w,90,340,960,i==3?122:168,i==3?C.amber:'#fff',{textAlign:'center',width:900})),
    ...['Étape 1','Étape 2','Étape 3','Si besoin'].map((w,i)=>n('e'+i,'abs eye',box(340,290,400,50),w))),
  n('s5','abs full',{},
    line('h5a','Vous gardez',122,300,900,138,'#fff'),line('h5b','la main.',122,458,900,138,C.amber),
    n('ml','abs mail',box(130,650,820,430),
      n(null,'abs mh',box(44,34,560,44),'Brouillon de relance'),n(null,'abs ex',box(640,36,136,40),'Exemple'),
      n(null,'abs mm',box(44,88,700,36),'À : client@exemple.fr'),n(null,'abs hr',box(44,140,732,2)),
      n(null,'abs mb',box(44,164,732,120),'Bonjour, sauf erreur de notre part, la facture n° 2041 reste à régler…'),
      n('p1','abs pill',{...box(44,322,330,72),background:C.amberS,color:'#854d0e'},'En attente'),
      n('p2','abs pill',{...box(44,322,330,72),background:C.greenS,color:C.green},'Validé par vous'),
      n('bn','abs btn',box(436,312,340,92),'Valider l’envoi'))),
  svg('cur',box(0,0,150,150),'0 0 48 48',{tag:'path',id:null,attrs:{d:'M8 4 L8 38 L17 30 L23 43 L30 40 L24 27 L36 26 Z',fill:'#fff',stroke:C.ink,'stroke-width':2.4,'stroke-linejoin':'round'},kids:[]}),
  n('blue','abs full',{background:C.brand}),
  n('s6','abs full',{},
    line('w0','Objectif',122,320,880,176,'#fff'),line('w1','Outils',122,525,880,176,'#fff'),line('w2','Contrôle',122,730,880,176,'#fff')),
  n('cream','abs full',{background:C.cream}),
  n('s7','abs full',{},
    line('h7a','Apprenez à',122,310,900,116,C.ink),line('h7b','vous en servir.',122,440,900,116,C.ink),
    svg('sw',box(30,640,960,340),'0 0 960 340',path('swp','M925 90 C700 -20 230 0 74 130 C-22 236 104 318 262 300',C.brand,16,1)),
    n('wm','abs wm',box(110,752,860,130),n('wa','wmi',{color:C.ink},'Training'),n('wb','wmi',{color:C.brand},'ForMe'),n('wc','wmi',{color:C.ink,marginLeft:44},'fr')),
    n('ct','abs btn ctb',box(290,984,500,104),'Voir les formations')),
  svg('cu2',box(0,0,150,150),'0 0 48 48',{tag:'path',id:null,attrs:{d:'M8 4 L8 38 L17 30 L23 43 L30 40 L24 27 L36 26 Z',fill:'#fff',stroke:C.ink,'stroke-width':2.4,'stroke-linejoin':'round'},kids:[]}),
  n('orb','abs orb',box(-50,-50,100,100)),
  n('ot','abs disp ot',box(240,590,600,330),n(null,'ot1',{},'Voilà un'),n(null,'ot2',{},'agent IA')),
  {tag:'canvas',id:'dial',cls:'abs',css:box(0,1290,W,630),attrs:{width:W,height:630},kids:[]},
  n('cap','abs cap',box(90,1128,900,130)));
/* ---------- chorégraphie : [id, propriété, t0, t1, de, à, courbe] ---------- */
const K=[];const k=(id,p,a,b,f,t,e='p3o')=>K.push([id,p,a,b,f,t,e]);
const up=(id,a,d=.5)=>k(id,'yp',a,a+d,115,0,'p4o'), out=(id,a,d=.26)=>k(id,'yp',a,a+d,0,-115,'p3i');
// 1. accroche : le titre est déjà posé à l'image 0
k('h1a','s',0,.5,1.05,1);k('h1b','s',0,.55,1.09,1);
k('ub','x',0,.45,120,0,'p4o');
k('bb','s',.42,.8,0,1,'back');k('bt','o',.5,.6,0,1,'lin');k('bt','o',1.72,1.82,1,0,'lin');
out('h1a',1.74);out('h1b',1.8);k('ub','x',1.74,2.04,0,760,'p3i');
k('bb','l',1.76,2.14,120,490,'p3io');k('bb','t',1.76,2.14,836,750,'p3io');k('bb','w',1.76,2.14,660,100,'p3io');k('bb','h',1.76,2.14,210,100,'p3io');k('bb','br',1.76,2.14,44,50,'p3io');k('bb','bg',1.8,2.1,C.white,C.amber,'lin');
k('bb','o',2.15,2.16,1,0,'lin');k('orb','o',2.13,2.14,0,1,'lin');
k('orb','s',2.14,2.24,1,.72,'p2o');k('orb','s',2.24,2.6,.72,1,'back');
k('night','cr',2.18,2.84,0,1500,'p2io');k('night','cx',0,.01,540,540);k('night','cy',0,.01,800,800);
// 2. l'agent fait le travail : la bille ricoche de tâche en tâche
up('h2a',2.32);up('h2b',3.14);
[0,1,2].forEach(i=>{const a=2.5+i*.09;k('row'+i,'x',a,a+.5,1100,0,'p4o');
  const h=[3.46,3.84,4.2][i];k('ck'+i,'o',h,h+.01,0,1,'lin');k('ckp'+i,'do',h+.02,h+.26,100,0,'p2o');k('tk'+i,'bg',h,h+.08,'#13233a',C.amber,'lin');k('row'+i,'bg',h,h+.18,'#13233a','#1b3556','lin');k('row'+i,'s',h,h+.07,1,.975,'p2o');k('row'+i,'s',h+.07,h+.35,.975,1,'back');
  k('row'+i,'x',4.6+i*.05,4.9+i*.05,0,-1000,'p3i')});
out('h2a',4.62);out('h2b',4.66);
const orb=(a,b,x0,y0,x1,y1,ex='lin',ey='p2io')=>{k('orb','x',a,b,x0,x1,ex);k('orb','y',a,b,y0,y1,ey)};
orb(0,.01,540,800,540,800);orb(2.7,3.0,540,800,860,560,'p2o','p2o');orb(3.0,3.46,860,560,208,674,'p2io','p2i');
orb(3.5,3.66,208,674,300,700,'p2o','p2o');orb(3.66,3.84,300,700,208,806,'p2i','p2i');orb(3.88,4.02,208,806,300,832,'p2o','p2o');orb(4.02,4.2,300,832,208,938,'p2i','p2i');
k('orb','s',2.9,3.4,1,.62,'p2io');orb(4.4,4.98,208,938,540,815,'p2io','p2io');k('orb','s',4.5,4.98,.62,1,'p2io');
// 3. l'objectif : la bille s'ouvre en champ de saisie
up('h3a',4.98);up('h3b',5.6);
k('pr','o',4.97,4.98,0,1,'lin');k('pr','l',4.98,5.5,490,130,'p4o');k('pr','w',4.98,5.5,100,820,'p4o');k('pr','t',4.98,5.5,765,650,'p4o');k('pr','h',4.98,5.5,100,330,'p4o');k('pr','br',4.98,5.5,50,40,'p4o');k('pr','bg',4.98,5.16,C.amber,C.white,'lin');
orb(5.0,5.5,540,815,866,902,'p4o','p4o');k('orb','s',5.0,5.4,1,.88,'p3o');
k('prl','o',5.3,5.5,0,1,'lin');k('prt','o',5.4,5.41,0,1,'lin');k('snd','o',5.5,5.51,0,1,'lin');
k('orb','s',8.18,8.27,.88,.7,'p2o');k('orb','s',8.27,8.5,.7,1,'back');k('snd','o',8.4,8.41,1,0,'lin');
k('prl','o',8.28,8.36,1,0,'lin');k('prt','o',8.28,8.38,1,0,'lin');
k('pr','l',8.32,8.78,130,480,'p3io');k('pr','w',8.32,8.78,820,120,'p3io');k('pr','t',8.32,8.78,650,790,'p3io');k('pr','h',8.32,8.78,330,60,'p3io');k('pr','o',8.66,8.8,1,0,'lin');
out('h3a',8.3);out('h3b',8.36);orb(8.4,8.84,866,902,540,684.0912720845522,'p2io','p2io');k('orb','o',8.84,8.85,1,0,'lin');
// 4. la boucle, en isométrie
k('iso','o',8.5,8.75,0,1,'lin');k('iso','o',16.06,16.2,1,0,'lin');
[[8.95,10.12],[10.19,11.9],[12.02,13.74],[14.05,16.06]].forEach(([a,b],i)=>{up('r'+i,a,.45);out('r'+i,b-.1,.24);k('e'+i,'o',a+.1,a+.25,0,1,'lin');k('e'+i,'o',b-.1,b,1,0,'lin')});
// 5. validation humaine
k('ml','o',16.12,16.2,0,1,'lin');k('ml','s',16.1,16.62,.42,1,'p4o');up('h5a',16.3);up('h5b',16.8);
k('cur','o',17.0,17.05,0,1,'lin');k('cur','x',17.0,17.75,1080,760,'p3o');k('cur','y',17.0,17.75,1500,1000,'p3o');k('cur','x',18.35,18.88,760,722,'p2io');k('cur','y',18.35,18.88,1000,1002,'p2io');
k('cur','s',18.95,19.03,1,.84,'p2o');k('cur','s',19.03,19.25,.84,1,'back');k('bn','s',18.97,19.04,1,.93,'p2o');k('bn','s',19.04,19.3,.93,1,'back');
k('p1','o',19.06,19.12,1,0,'lin');k('p2','o',19.06,19.12,0,1,'lin');k('p2','s',19.06,19.36,.8,1,'back');
out('h5a',19.5);out('h5b',19.55);k('cur','y',19.5,19.8,1002,2100,'p3i');k('ml','o',19.9,19.95,1,0,'lin');
k('blue','cx',0,.01,736,736);k('blue','cy',0,.01,1008,1008);k('blue','cr',19.44,19.98,0,1700,'p2io');
// 6. récapitulatif typographique : la bille devient le point final de chaque mot
k('orb','x',19.5,19.51,540,736);k('orb','y',19.5,19.51,690,1008);k('orb','s',19.4,19.45,1,.5);k('orb','o',19.78,19.8,0,1,'lin');
export const DOT=[[793,462],[622,667],[854,872]];
[20.2,21.24,22.04].forEach((a,i)=>{up('w'+i,a,.42);const p=i?DOT[i-1]:[736,1008];orb(a-.12,a+.32,p[0],p[1],DOT[i][0],DOT[i][1],'p2io',i?'p2i':'p2io')});
[0,1,2].forEach(i=>out('w'+i,22.66+i*.05,.26));
orb(22.62,22.96,854,872,540,755,'p2io','p2io');k('orb','s',22.74,23.2,.5,6.5,'back');k('ot','o',22.92,23.02,0,1,'lin');k('ot','s',22.9,23.25,.7,1,'p4o');
k('ot','o',24.02,24.1,1,0,'lin');k('orb','s',24.02,24.42,6.5,.62,'p3io');
k('cream','cx',0,.01,540,540);k('cream','cy',0,.01,755,755);k('cream','cr',24.06,24.72,0,1500,'p2io');
// 7. appel à l'action : la bille devient le point de « .fr »
up('h7a',24.42);up('h7b',25.3);
k('wa','o',26.42,26.5,0,1,'lin');k('wa','x',26.42,26.85,-90,0,'p4o');k('wb','o',26.52,26.6,0,1,'lin');k('wb','x',26.52,26.95,90,0,'p4o');k('wc','o',27.0,27.08,0,1,'lin');k('wc','x',27.0,27.3,40,0,'p4o');
export const END=[850,852];
orb(24.5,25.0,540,755,540,820,'lin','p2io');orb(26.3,26.62,540,820,740,640,'p2o','p2o');orb(26.62,27.0,740,640,END[0],END[1],'p2i','p2i');k('orb','s',26.4,26.95,.62,.24,'p2io');
k('sw','o',26.6,26.61,0,1,'lin');k('swp','do',26.6,27.4,100,0,'p2io');k('ct','s',27.35,27.75,0,1,'back');k('ct','o',27.35,27.36,0,1,'lin');
export const tracks=K;
k('cu2','o',28.02,28.06,0,1,'lin');k('cu2','x',28.02,28.62,1080,752,'p3o');k('cu2','y',28.02,28.62,1500,1004,'p3o');k('cu2','s',28.72,28.8,1,.84,'p2o');k('cu2','s',28.8,29.02,.84,1,'back');k('ct','s',28.74,28.81,1,.93,'p2o');k('ct','s',28.81,29.08,.93,1,'back');
/* index par élément et propriété */
export const byEl={};for(const q of K){((byEl[q[0]]??={})[q[1]]??=[]).push(q)}
for(const e in byEl)for(const p in byEl[e])byEl[e][p].sort((a,b)=>a[2]-b[2]);
const hex=h=>h[0]!=='#'?h.match(/\d+/g).map(Number):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const lerpCol=(a,b,p)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],p))).join(',')})`};
export function value(list,t){let q=list[0];for(const c of list)if(c[2]<=t)q=c;const p=EASE[q[6]](cl((t-q[2])/(q[3]-q[2])));return typeof q[4]==='string'?lerpCol(q[4],q[5],p):mix(q[4],q[5],p)}
export function styleOf(id,t){const e=byEl[id];if(!e)return null;const v={};for(const p in e)v[p]=value(e[p],t);return cssOf(v)}
export function cssOf(v){const s={};const tf=[];
  if('x'in v||'y'in v)tf.push(`translate(${(v.x||0).toFixed(2)}px,${(v.y||0).toFixed(2)}px)`);if('yp'in v)tf.push(`translateY(${v.yp.toFixed(2)}%)`);if('s'in v)tf.push(`scale(${v.s.toFixed(4)})`);
  if(tf.length)s.transform=tf.join(' ');if('o'in v){s.opacity=v.o;s.visibility=v.o<=.001?'hidden':'visible'}
  if('l'in v)s.left=v.l+'px';if('t'in v)s.top=v.t+'px';if('w'in v)s.width=v.w+'px';if('h'in v)s.height=v.h+'px';if('br'in v)s.borderRadius=v.br+'px';if('bg'in v)s.backgroundColor=v.bg;if('do'in v)s.strokeDashoffset=v.do;
  if('cr'in v)s.clipPath=`circle(${v.cr.toFixed(1)}px at ${v.cx}px ${v.cy}px)`;return s}
/* ---------- textes tapés et sous-titres ---------- */
const typed=(s,t,a,b)=>s.slice(0,Math.round(s.length*cl((t-a)/(b-a))));
export function texts(t){return{
  bt:t<.95?'•'.repeat(1+Math.floor(cl((t-.5)/.45,0,.99)*3)):typed('Voici un modèle à copier.',t,.95,1.65),
  prt:typed('Relancer les factures impayées',t,6.7,8.05)+(t<8.3&&(t*2%1<.55||t>6.7)?'|':'')}}
const G=[];{let ph=[];const flush=()=>{const n=Math.max(Math.ceil(ph.length/4),Math.ceil(ph.map(w=>w.w).join(' ').length/25));let i=0;for(let k=0;k<n;k++){const m=Math.ceil((ph.length-i)/(n-k));G.push({ws:ph.slice(i,i+m)});i+=m}ph=[]};
 timing.words.forEach((w,i)=>{ph.push(w);if(/[.,:]$/.test(w.w)&&!(ph.length<2&&timing.words[i+1]?.l===w.l)||i+1===timing.words.length)flush()});
 G.forEach((g,i)=>{g.a=Math.max(0,g.ws[0].s-.08);g.b=i+1<G.length?Math.min(G[i+1].ws[0].s-.08,g.ws.at(-1).e+.5):T})}
export const groups=G;
export const dark=t=>t<2.45?0:t<24.36?1:0;
export function caption(t){const g=G.find(g=>t>=g.a&&t<g.b);if(!g)return null;const p=EASE.p4o(cl((t-g.a)/.18));
  return{key:g.a,y:(1-p)*26,o:cl((t-g.a)/.08),dark:dark(t),blue:t>19.7&&t<24.36,words:g.ws.map(w=>({w:w.w,on:t>=w.s-.03,now:t>=w.s-.03&&t<w.e}))}}
export const capHTML=c=>c?`<div class="capi ${c.dark?'dk':''} ${c.blue?'bl':''}" style="opacity:${c.o};transform:translateY(${c.y.toFixed(1)}px)">${c.words.map(w=>`<span class="cw${w.now?' now':w.on?' on':''}">${w.w}</span>`).join(' ')}</div>`:'';
/* ---------- cadran de progression (bas de l'image, hors zone de lecture) ---------- */
export function drawDial(c,t){c.clearRect(0,0,W,630);const cx=540,cy=720,N=90,d=dark(t),P=t/T;
  const base=d?'rgba(255,255,255,.16)':'rgba(18,26,36,.14)';
  for(const[r,w]of[[330,2],[596,2]]){c.beginPath();c.arc(cx,cy,r,Math.PI,2*Math.PI);c.strokeStyle=base;c.lineWidth=w;c.stroke()}
  for(let i=0;i<=N;i++){const a=Math.PI*(1+i/N),on=i/N<=P,big=i%15===0,near=Math.max(0,1-Math.abs(i/N-P)*22);const r0=420-near*24,r1=(big?520:480)+near*40;
    c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);c.strokeStyle=on?C.amber:base;c.lineWidth=big?9:6;c.lineCap='round';c.stroke()}}
/* ---------- scène isométrique : projection orthographique, dessinée en vectoriel ---------- */
const TAU=Math.PI*2,R=3.1;
export function drawIso(c,t){c.clearRect(0,0,W,H);if(t<8.45||t>16.45)return;
  const step=[[8.5,0,0],[10.12,10.85,1],[11.92,12.65,2]];let yaw=0;for(const[a,b,i]of step.slice(1))yaw+=seg(t,a,b,'p2io')*TAU/3;yaw+=seg(t,13.8,16.1,'p2io')*TAU/3*.9;
  const wide=seg(t,13.7,14.4,'p2io')*(1-0),zin=seg(t,16.02,16.42,'p2i');
  let Z=mix(mix(60,120,seg(t,8.5,9.2,'p3o')),90,wide);Z*=1+zin*3.2;
  const pitch=mix(.43,.60,wide),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const ox=540,oy=mix(850,866,wide),ty=mix(R,0,Math.max(wide,0));
  const rot=(x,y)=>[x*Math.cos(yaw)-y*Math.sin(yaw),x*Math.sin(yaw)+y*Math.cos(yaw)];
  const P=(x,y,z)=>{const[a,b]=rot(x,y);return[ox+a*Z,oy+(b-ty)*sp*Z-z*cp*Z+mix(150,0,wide)]};
  const poly=(pts,f)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=f;c.lineWidth=1;c.stroke()};
  c.save();
  // sol : anneaux et rayons
  const ga=seg(t,8.5,9.3,'p2o');
  for(let r=1;r<=9;r++){c.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU,p=P(Math.cos(a)*r*1.24,Math.sin(a)*r*1.24,0);i?c.lineTo(...p):c.moveTo(...p)}c.strokeStyle=`rgba(115,152,181,${(.30-r*.024)*ga})`;c.lineWidth=2;c.stroke()}
  for(let i=0;i<24;i++){const a=i/24*TAU;c.beginPath();c.moveTo(...P(Math.cos(a)*1.24,Math.sin(a)*1.24,0));c.lineTo(...P(Math.cos(a)*11,Math.sin(a)*11,0));c.strokeStyle=`rgba(115,152,181,${.10*ga})`;c.stroke()}
  // angle de la bille : bloc 0 devant (yaw 0 => +y), puis -120° par étape
  const A0=Math.PI/2;let ph=0;ph+=seg(t,10.12,10.72,'p2io')/3;ph+=seg(t,11.92,12.52,'p2io')/3;const lap=seg(t,13.95,15.75,'p2io');ph+=lap*(2);
  const ang=p=>A0-p*TAU;
  const arc=(p0,p1,col,w)=>{c.beginPath();const m=Math.max(2,Math.ceil(Math.abs(p1-p0)*90));for(let i=0;i<=m;i++){const a=ang(mix(p0,p1,i/m)),q=P(Math.cos(a)*R,Math.sin(a)*R,.02);i?c.lineTo(...q):c.moveTo(...q)}c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()};
  arc(0,1,`rgba(190,215,233,${.22*ga})`,Z*.2);arc(0,Math.min(1,ph),C.amber,Z*.07);
  if(lap>0&&lap<1){const v=.05+.28*Math.sin(Math.PI*lap);for(let j=0;j<14;j++)arc(ph-v*(j+1)/14,ph-v*j/14,`rgba(255,214,102,${(1-j/14)*.75})`,Z*.2*(1-j/16))}
  // blocs
  const rise=[seg(t,8.72,9.2,'back'),seg(t,10.3,10.8,'back'),seg(t,12.12,12.62,'back')];
  const hot=i=>{const p=((ph-i/3)%1+1)%1;const d=Math.min(p,1-p);return lap>0&&lap<1?cl(1-d*9):cl(1-d*7)};
  const items=[0,1,2].map(i=>{const a=ang(i/3);return{i,x:Math.cos(a)*R,y:Math.sin(a)*R,a}});
  const done=seg(t,15.55,15.85);
  const boxAt=(cx,cy,z0,w,h,cols,a=0)=>{ // boîte orientée ; faces visibles seulement
    const cs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const X=u*w/2,Y=v*w/2;return[cx+X*Math.cos(a)-Y*Math.sin(a),cy+X*Math.sin(a)+Y*Math.cos(a)]});
    for(let j=0;j<4;j++){const p=cs[j],q=cs[(j+1)%4],mx=(p[0]+q[0])/2-cx,my=(p[1]+q[1])/2-cy,[rx,ry]=rot(mx,my);if(ry<=.001)continue;const L=cl((rx/(w/2)+1)/2);
      poly([P(...p,z0),P(...q,z0),P(...q,z0+h),P(...p,z0+h)],lerpCol(cols[1],cols[2],L))}
    poly(cs.map(p=>P(...p,z0+h)),cols[0]);return cs};
  const top=(cx,cy,z,a,fn)=>{ // repère affine de la face supérieure, unité = 1/100
    const o=P(cx,cy,z),u=P(cx+Math.cos(a),cy+Math.sin(a),z),v=P(cx-Math.sin(a),cy+Math.cos(a),z);c.save();c.transform((u[0]-o[0])/100,(u[1]-o[1])/100,(v[0]-o[0])/100,(v[1]-o[1])/100,o[0],o[1]);c.lineCap='round';c.lineJoin='round';fn(c);c.restore()};
  const stroke=(pts,p,col,w)=>{if(p<=0)return;let L=0;const d=pts.slice(1).map((q,i)=>Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1]));const tot=d.reduce((a,b)=>a+b,0)*p;c.beginPath();c.moveTo(...pts[0]);for(let i=0;i<d.length;i++){const r=cl((tot-L)/d[i]);c.lineTo(mix(pts[i][0],pts[i+1][0],r),mix(pts[i][1],pts[i+1][1],r));L+=d[i];if(r<1)break}c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  const orbA=ang(ph),orbD=rot(Math.cos(orbA)*R,Math.sin(orbA)*R)[1];
  const drawOrb=()=>{if(t<8.84)return;const f=t<9?0:1;let near=0;for(const b of items)near=Math.max(near,hot(b.i)*rise[b.i]);
    const hop=Math.sin(Math.PI*cl((ph*3)%1))*(lap>0&&lap<1?.25:1.1);let z=mix(.35,2.05,near)+hop*(near<1?1:0);
    if(t<9.2)z=mix(3.0,2.05,seg(t,8.84,9.12,'p2i'));
    z+=.55*Math.sin(Math.PI*cl((t-13)/.36));const x=Math.cos(orbA)*R,y=Math.sin(orbA)*R,s=P(x,y,.03),q=P(x,y,z);globalThis.__q=q;
    if(near<.4){c.beginPath();c.ellipse(s[0],s[1],Z*.3,Z*.3*sp,0,0,TAU);c.fillStyle='rgba(0,0,0,.35)';c.fill()}
    const rr=mix(50,Z*.33,seg(t,8.84,9.3,'p2io'));c.beginPath();c.arc(q[0],q[1],rr,0,TAU);c.fillStyle=C.amber;c.fill();c.beginPath();c.arc(q[0]-rr*.3,q[1]-rr*.34,rr*.3,0,TAU);c.fillStyle='rgba(255,255,255,.45)';c.fill()};
  const list=items.map(b=>({d:rot(b.x,b.y)[1],f:()=>{const g=rise[b.i];if(g<=0.001)return;const a=b.a-Math.PI/2+.6,h=1.15*g,H1=hot(b.i),w=2.35;
      // ombre portée
      c.save();c.globalAlpha=.35*cl(g);poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const X=u*w/2+.35,Y=v*w/2+.35;return P(b.x+X*Math.cos(a)-Y*Math.sin(a),b.y+X*Math.sin(a)+Y*Math.cos(a),0)}),'#050b14');c.restore();
      const cols=[lerpCol('#2a5d8c','#f5f3ee',H1),lerpCol('#0f3355','#0e4e80',H1),lerpCol('#1a4a74','#1870b0',H1)];boxAt(b.x,b.y,0,w,h,cols,a);
      const ink=lerpCol('#bed7e9','#121a24',H1);
      if(b.i===0)top(b.x,b.y,h,a,()=>{[[-55],[0],[55]].forEach(([y],j)=>{const s=9.2+j*.26;c.beginPath();c.roundRect(-88,y-17,34,34,9);c.strokeStyle=ink;c.lineWidth=7;c.globalAlpha=seg(t,s-.1,s);c.stroke();c.globalAlpha=1;stroke([[-32,y],[84-j*22,y]],seg(t,s,s+.3,'p2o'),ink,13);stroke([[-80,y],[-73,y+8],[-60,y-9]],seg(t,s+.3,s+.5,'p2o'),C.brand,9)})});
      if(b.i===1){const q=[[10.42,-.58,.5,'#f2a900','#a87000','#cf8f00'],[10.82,.58,.5,'#ffffff','#9fb9cd','#d3e2ee'],[11.2,0,-.56,'#7fb2da','#1d5a8c','#3f86bb']];
        q.map((e,j)=>({e,j,d:rot(b.x+e[1]*Math.cos(a)-e[2]*Math.sin(a),b.y+e[1]*Math.sin(a)+e[2]*Math.cos(a))[1]})).sort((m,o)=>m.d-o.d).forEach(({e,j})=>{const g2=seg(t,e[0],e[0]+.34,'back');if(g2<=0)return;const x=b.x+e[1]*Math.cos(a)-e[2]*Math.sin(a),y=b.y+e[1]*Math.sin(a)+e[2]*Math.cos(a);boxAt(x,y,h,.88,.55*g2,e.slice(3),a);
          top(x,y,h+.55*g2,a,()=>{const k='#121a24';c.globalAlpha=cl(g2);if(j===0){c.beginPath();c.roundRect(-28,-20,56,40,6);c.strokeStyle=k;c.lineWidth=6;c.stroke();stroke([[-26,-16],[0,6],[26,-16]],1,k,6)}if(j===1){c.beginPath();c.roundRect(-28,-24,56,48,5);c.strokeStyle=k;c.lineWidth=6;c.stroke();stroke([[-28,-6],[28,-6]],1,k,5);stroke([[-28,9],[28,9]],1,k,5);stroke([[-6,-24],[-6,24]],1,k,5)}if(j===2){c.beginPath();c.roundRect(-26,-20,52,44,6);c.strokeStyle=k;c.lineWidth=6;c.stroke();stroke([[-26,-6],[26,-6]],1,k,6);stroke([[-13,-28],[-13,-16]],1,k,6);stroke([[13,-28],[13,-16]],1,k,6)}})})}
      if(b.i===2)top(b.x,b.y,h,a,()=>{const ok=[1,0,1];[-55,0,55].forEach((y,j)=>{const s=12.55+j*.16;stroke([[-30,y],[84-j*14,y]],seg(t,12.3,12.6),ink,13);const good=ok[j]||done>0;if(good)stroke([[-86,y],[-75,y+12],[-54,y-13]],ok[j]?seg(t,s,s+.2,'p2o'):done,'#15803d',12);else{stroke([[-84,y-12],[-60,y+12]],seg(t,s,s+.12),'#c2410c',12);stroke([[-60,y-12],[-84,y+12]],seg(t,s+.1,s+.22),'#c2410c',12)}})});
    }}));
  list.push({d:orbD+.02,f:drawOrb});list.sort((a,b)=>a.d-b.d).forEach(e=>e.f());c.restore()}
/* ---------- feuille de style ---------- */
export const css=(font)=>`@font-face{font-family:Bric;src:url(${font('bricolage-grotesque-latin-var.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Int;src:url(${font('inter-latin-var.woff2')}) format('woff2');font-weight:100 900}
#stage{overflow:hidden;background:${C.cream};font-family:Int,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased}#stage *{box-sizing:border-box}
.abs{position:absolute}.full{left:0;top:0;width:1080px;height:1920px}.mask{overflow:hidden}
.disp{font-family:Bric,sans-serif;font-weight:800;letter-spacing:-.035em;line-height:1.24;white-space:nowrap;transform-origin:0 60%}
.bub{border-radius:44px 44px 12px 44px;font-size:42px;font-weight:600;line-height:112px;text-align:center}
#bb{border-radius:44px;box-shadow:0 10px 40px rgba(18,26,36,.10);transform-origin:0 100%}.bubt{font-size:42px;font-weight:500;line-height:62px;color:${C.ink}}
.row{border-radius:28px;background:${C.night2}}.ring{border-radius:50%;box-shadow:inset 0 0 0 5px #35557a}.rowt{font-size:44px;font-weight:600;line-height:108px;color:#fff}
#pr{box-shadow:0 30px 80px rgba(0,0,0,.35)}.prl{font-size:30px;font-weight:600;color:${C.mute}}.prt{font-size:56px;font-weight:650;line-height:74px;letter-spacing:-.02em}.snd{border-radius:50%;background:${C.amber}}
.eye{font-size:34px;font-weight:700;color:${C.brandL};text-align:center;line-height:50px}
.mail{background:#fff;border-radius:36px;box-shadow:0 30px 80px rgba(0,0,0,.4)}.mh{font-size:38px;font-weight:750;line-height:44px;letter-spacing:-.02em}.ex{font-size:28px;font-weight:600;line-height:40px;text-align:center;color:${C.mute};background:#ece7de;border-radius:20px}.mm{font-size:30px;color:${C.mute};line-height:36px}.hr{background:${C.line}}.mb{font-size:34px;line-height:50px;color:${C.ink2}}
.pill{border-radius:36px;font-size:32px;font-weight:700;line-height:72px;text-align:center}.btn{border-radius:20px;background:${C.brand};color:#fff;font-size:36px;font-weight:700;line-height:92px;text-align:center}
.wm{display:flex;align-items:baseline;justify-content:center;font-family:Bric,sans-serif;font-weight:800;font-size:104px;letter-spacing:-.04em;line-height:130px;white-space:nowrap}.ctb{line-height:104px;font-size:42px}
.orb{border-radius:50%;background:${C.amber}}.ot{text-align:center;color:${C.ink};transform-origin:50% 50%}.ot1{font-size:76px;font-weight:700}.ot2{font-size:142px;line-height:1.05}
.cap{text-align:center}.capi{font-size:58px;font-weight:800;line-height:66px;letter-spacing:-.02em;color:rgba(18,26,36,.6)}.capi.dk{color:rgba(255,255,255,.5)}.cw.on{color:${C.ink}}.dk .cw.on{color:#fff}.cw.now{color:${C.brand}}.dk .cw.now{color:${C.amber}}.bl .cw.now{color:#ffd666}.capi.bl{color:rgba(255,255,255,.62)}`;
/* ---------- sérialisation HTML ---------- */
const kb=s=>s.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());
export const cssText=o=>Object.entries(o).map(([a,b])=>`${kb(a)}:${typeof b==='number'&&!/opacity|weight|dashoffset/i.test(a)?b+'px':b}`).join(';');
export function toHTML(e){if(typeof e==='string')return e;const at=Object.entries(e.attrs||{}).map(([a,b])=>` ${a}="${b}"`).join('');return`<${e.tag}${e.id?` id="${e.id}"`:''}${e.cls?` class="${e.cls}"`:''}${e.css&&Object.keys(e.css).length?` style="${cssText(e.css)}"`:''}${at}>${e.kids.map(toHTML).join('')}</${e.tag}>`}
