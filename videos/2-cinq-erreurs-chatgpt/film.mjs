import {Film,C,n,svg,path,line,world,card,txt,bar,check,cross,canvas,box,seg,clamp,mix} from '../../kit/kit.mjs';
import timing from './timing.json';
const F=new Film(timing,{tones:[[0,'dk']]}),w=F.w.bind(F);
const E=['e1','e2','e3','e4','e5'].map(i=>F.l(i)),Z=F.l('cta');
// accroche : le 5 géant est déjà là
F.k('g5','s',0,.6,1.1,1,'p4o').k('ge','s',0,.7,.94,1,'p4o');
const cq=w('cinq');[0,1,2,3,4].forEach(i=>{F.draw('tl'+i+'p',.55+i*.27,.2,'p2o').fx('pop',.6+i*.27,330+i*60,.24)});
F.k('g5','s',cq,cq+.09,1,1.07,'p2o').k('g5','s',cq+.09,cq+.4,1.07,1,'back').k('g5','r',cq,cq+.09,0,-4,'p2o').k('g5','r',cq+.09,cq+.45,-4,0,'back');
F.k('gc','co',w('ChatGPT')-.06,w('ChatGPT')+.12,C.brandL,C.amber,'lin').k('gc','x',w('ChatGPT')-.06,w('ChatGPT')+.06,0,24,'p2o').k('gc','x',w('ChatGPT')+.06,w('ChatGPT')+.4,24,0,'back');
const x0=E[0].s-.42;F.leave('hk',x0,-1080,0,.44);
// mondes et chiffres géants, coupés par le bas du cadre
const wo=['wa','wb','wc','wd','we'];F.wipe('wa',E[0].s-.42,'left',.5).wipe('wb',E[1].s-.42,'up',.55).flood('wc',E[2].s-.36,540,1500).wipe('wd',E[3].s-.42,'down',.55).flood('we',E[4].s-.36,540,1500);
F.o.tones.push([E[0].s-.1,'bl'],[E[1].s-.12,''],[E[2].s-.05,'dk'],[E[3].s-.15,'am'],[E[4].s-.05,'bl']);
const TT=[w('demande'),w('oublier'),w('partager'),w('tout'),w('garder')];
E.forEach((l,i)=>{F.up('n'+i,l.s-.16,.5).show('n'+i,l.s-.17,.02).hide('n'+i,(i<4?E[i+1].s:Z.s)-.14,.02).k('n'+i,'y',l.s-.1,l.s-.09,-830,-830,'lin').k('n'+i,'y',TT[i]-.42,TT[i]+.12,-830,0,'p3io').fx('pop',l.s+.05,180,.4);if(i<4)F.out('n'+i,E[i+1].s-.44,.3)});F.out('n4',Z.s-.44,.3);
const bye=(ids,t)=>ids.forEach((d,i)=>F.out(d,t-.46+i*.04,.26));
// 1. « vague » ondule, « précis » claque
const v=w('vague'),pr=w('precis');
F.up('a1',w('demande')-.1).out('a1',pr-.5).up('a1b',pr-.3,.4);F.canvas('vg',(c,t)=>{if(t<v-.25||t>E[1].s)return;const s='vague',A=1-seg(t,pr-.2,pr,'p3i'),en=seg(t,v-.2,v+.35,'p4o');if(A<=0)return;c.font='800 270px Bric';c.letterSpacing='-8px';c.fillStyle='#fff';c.textBaseline='alphabetic';let x=118;
  for(let i=0;i<s.length;i++){const ph=t*5.2-i*.95,y=Math.sin(ph)*46*en;c.save();c.globalAlpha=en*(.35+.65*A);c.translate(x,330+y+(1-en)*160);c.transform(1,Math.cos(ph)*.24*en,Math.sin(ph*.8)*.12,1,0,0);c.fillText(s[i],0,0);c.restore();x+=c.measureText(s[i]).width}
  for(let k=0;k<3;k++){c.beginPath();for(let q=0;q<=60;q++){const X=100+q*14.6,Y=430+k*34+Math.sin(t*5.2-q*.16+k*.7)*(20-k*4)*en*A;q?c.lineTo(X,Y):c.moveTo(X,Y)}c.strokeStyle=`rgba(255,255,255,${(.5-k*.13)*en*A})`;c.lineWidth=7;c.lineCap='round';c.stroke()}});
F.show('b1',v+.1,.08).slide('b1',v+.1,-900,0,.5).leave('b1',pr-.3,0,300,.28).hide('b1',pr-.1,.06);
F.k('p1','s',pr-.04,pr+.24,1.7,1,'p4o').show('p1',pr-.04,.05).fx('click',pr,.6).fx('pop',pr,240,.4);
F.show('b2',pr+.12,.06).slide('b2',pr+.12,0,340,.5).tick('b2k',pr+.45).fx('ding',pr+.45,[78,83],.1);
// 2. le mot « contexte » tombe de sa case
const ob=w('oublier'),cx=w('contexte'),pq=w('qui,'),pk=w('pourquoi');
F.up('a2',ob-.1);F.show('slot',ob+.1,.1);F.up('ctx',cx-.3,.3);
F.k('cf','r',cx+.62,cx+1.2,4,24,'p2i').k('cf','y',cx+.62,cx+1.2,0,1500,'p3i').k('cf','r',cx+.1,cx+.3,0,4,'back').fx('whoosh',cx+.9,.5,.24,150,2500);
F.show('q1',pq-.2,.02).slide('q1',pq-.2,-1080,0,.42).fx('pop',pq+.05,360,.36);F.show('q2',pk-.16,.02).slide('q2',pk-.16,1080,0,.42).fx('pop',pk+.1,440,.36);
// 3. les données se font masquer
const pa=w('partager'),dn=w('donnees'),cf=w('confidentielles');
F.up('a3',pa-.1);['f1','f2','f3'].forEach((f,i)=>F.up(f,pa+.12+i*.12,.4));
[0,1,2].forEach(i=>{const a=dn+.18+i*.2;F.show('m'+i,a,.01).k('m'+i,'sx',a,a+.26,0,1,'p3io').fx('whoosh',a+.12,.26,.2,900,5000)});
F.k('st','s',cf+.36,cf+.56,2.2,1,'p3i').show('st',cf+.36,.08).k('dat','x',cf+.56,cf+.6,0,-10,'lin').k('dat','x',cf+.6,cf+.78,-10,0,'back').fx('click',cf+.56,.7).fx('pop',cf+.56,130,.5);
// 4. VRAI devient FAUX
const cr=w('croire'),tr=w('tromper'),ve=w('verifiez');
F.up('a4',w('tout')-.12);[0,1,2,3].forEach(i=>{F.up('v'+i,cr-.1+i*.05,.42).out('v'+i,tr-.12+i*.07,.2).up('x'+i,tr+.02+i*.07,.36).fx('pop',tr+.12+i*.07,300-i*30,.26)});
F.show('ul',ve-.1,.01).draw('ulp',ve-.1,.42).tick('vk',ve+.12).fx('ding',ve+.15,[74,81],.12);F.up('a5',ve-.1,.4);
// le doute s'installe avant la bascule : les lettres perdent l'équilibre une à une
const cg=w('ChatGPT',1);[0,1,2,3].forEach(i=>{const a=cr+.42+(3-i)*.13;F.k('v'+i,'r',a,a+.3,0,[-5,4,-4,9][i],'back').fx('pop',a+.1,210+i*18,.14)});
// 5. itérer : chaque verbe pousse la réponse plus loin
const vb=['relancez','precisez','corrigez'].map(x=>w(x));
F.show('zb',w('garder'),.2).show('pb',w('garder'),.02);F.up('a6',w('garder')-.1);F.up('r0',w('premiere',1)-.1,.4);vb.forEach((a,i)=>{F.out('r'+i,a-.06,.18).up('r'+(i+1),a+.04,.34);
  F.show('z'+i,a-.06,.03).k('z'+i,'s',a-.06,a+.2,1.5,1,'p4o').fx('click',a,.5).fx('pop',a,220+i*70,.42);F.k('pb','w',a-.02,a+.36,i?i*256:40,(i+1)*256+(i==2?2:0),'back')});
bye(['a1b'],E[1].s);F.leave('p1w',E[1].s-.44,0,-700,.3).leave('b2',E[1].s-.44,0,-900,.34);bye(['a2'],E[2].s);F.leave('q1',E[2].s-.42,1080,0,.3).leave('q2',E[2].s-.42,-1080,0,.3).hide('slot',E[2].s-.36,.1);
F.leave('dat',E[3].s-.44,0,1300,.4);bye(['a3'],E[3].s);bye(['a4','x0','x1','x2','x3','a5'],E[4].s);F.hide('vk',E[4].s-.36,.1).hide('ul',E[4].s-.4,.1);
bye(['a6','r3'],Z.s);F.leave('zz',Z.s-.44,0,-1100,.36);
const end=F.cta(Z.s-.3,'Prenez','les bons réflexes.',[540,755],{size:106,s0:0,gap:.3});
const num=(i,c)=>n(null,'abs mask',box(0,430,1080,1506),n('n'+i,'disp',{marginTop:866,fontSize:900,lineHeight:'640px',color:c,textAlign:'center',width:1080,transformOrigin:'50% 50%'},String(i+1)));
const big=(id,s,x,y,sz,col,css={})=>n(id,'abs disp',{left:x,top:y,fontSize:sz,color:col,...css},s);
const LX={v:[122,302,480,668],x:[122,268,456,632]},L=(id,s,i,col)=>line(id,s,LX[id[0]][i],450,260,250,col);
export default F.build(world('hb',C.night),
  n('hk','abs full',{},big('g5','5',300,110,700,C.amber,{lineHeight:'700px',width:480,textAlign:'center',transformOrigin:'50% 50%'}),big('ge','erreurs',122,740,196,'#fff',{lineHeight:'200px'}),line('gc','avec ChatGPT',122,946,900,128,C.brandL),
    ...[0,1,2,3].map(i=>svg('tl'+i,box(300+i*105,1480,90,300),'0 0 90 300',path('tl'+i+'p','M45 20 L38 280',C.amber,20,1))),svg('tl4',box(250,1480,520,300),'0 0 520 300',path('tl4p','M20 240 L500 60',C.amber,20,1))),
  world('wa',C.brand),world('wb',C.cream),world('wc',C.night),world('wd',C.amber),world('we',C.brandD),
  num(0,'rgba(255,255,255,.16)'),num(1,'rgba(24,112,176,.18)'),num(2,'rgba(115,152,181,.22)'),num(3,'rgba(18,26,36,.14)'),num(4,'rgba(255,255,255,.14)'),
  line('a1','Demande trop',122,300,900,118,'#fff'),line('a1b','Soyez',122,300,900,140,'#fff'),canvas('vg',0,300,1080,560),n('p1w','abs full',{},big('p1','précis',122,430,262,C.amberL,{transformOrigin:'40% 60%'})),
  n('b1','abs card',{...box(122,880,560,130),background:'rgba(255,255,255,.16)',color:'#fff',fontSize:48,fontWeight:600,lineHeight:'130px',textAlign:'center'},'« Fais un mail »'),
  n('b2','abs card',{...box(122,800,780,250),background:'#fff',boxShadow:'0 30px 70px rgba(0,0,0,.25)'},txt(null,44,34,640,46,C.ink,'Un mail de 5 lignes, ton cordial, pour relancer un client.'),check('b2k',680,150,72,C.green,'#fff')),
  line('a2','Oublier le',122,300,900,130,C.ink),n('slot','abs',{...box(110,480,790,230),border:`7px dashed ${C.mid}`,borderRadius:34}),n('cf','abs',{...box(110,480,790,230),transformOrigin:'10% 100%'},line('ctx','contexte',36,14,760,176,C.brand)),
  n('q1','abs card',{...box(110,480,790,230),background:C.brand,borderRadius:34},big(null,'Pour qui ?',46,28,140,'#fff')),n('q2','abs card',{...box(110,736,790,230),background:C.amber,borderRadius:34},big(null,'Pourquoi ?',46,28,140,C.ink)),
  line('a3','À ne pas partager',122,300,900,98,'#fff'),
  n('dat','abs full',{},...[['f1','Client : Mme Exemple'],['f2','IBAN : FR76 0000 …'],['f3','Salaire : 0 000 €']].map(([id,s],i)=>line(id,s,122,470+i*150,900,78,C.brandL,{fontWeight:600})),...[720,660,560].map((W,i)=>n('m'+i,'abs',{...box(110,470+i*150,W+60,104),background:i==1?C.amber:'#fff',borderRadius:14,transformOrigin:'0 50%'})),
    n('st','abs',{...box(170,880,700,150),border:`10px solid ${C.amber}`,borderRadius:26,transformOrigin:'50% 50%'},n(null,'abs disp',{left:0,top:0,width:680,fontSize:98,lineHeight:'122px',textAlign:'center',color:C.amber},'Confidentiel'))),
  line('a4','Tout croire',122,300,900,120,C.ink),...'VRAI'.split('').map((c,i)=>L('v'+i,c,i,C.ink)),...'FAUX'.split('').map((c,i)=>L('x'+i,c,i,'#a11c0b')),svg('ul',box(110,850,800,70),'0 0 800 70',path('ulp','M14 44 C200 8 420 62 786 20',C.ink,16,1)),line('a5','Vérifiez toujours',122,930,760,82,C.ink),check('vk',830,936,96,C.ink,C.amber),
  line('a6','Réponse n°',122,300,640,120,'#fff'),...[0,1,2,3].map(i=>line('r'+i,String(i+1),756,300,140,120,C.amberL)),
  n('zz','abs full',{},...['Relancez','Précisez','Corrigez'].map((s,i)=>big('z'+i,s,122,450+i*176,174,['#fff',C.brandL,C.amberL][i],{transformOrigin:'0 60%'})),n('zb','abs',{...box(122,1016,770,16),background:'rgba(255,255,255,.18)',borderRadius:8}),n('pb','abs',{...box(122,1016,0,16),background:C.amber,borderRadius:8})),
  ...end);
