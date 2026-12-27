import {Film,C,n,svg,path,line,world,card,txt,bar,check,cursor,windowFrame,box,typed,seg,shape} from '../../kit/kit.mjs';
import timing from './timing.json';
const F=new Film(timing,{capY:560,tones:[[0,'']]}),w=F.w.bind(F);
const H=F.l('hook'),A=F.l('o1'),B=F.l('o2'),D=F.l('o3'),R=F.l('relire'),Z=F.l('cta');
// --- accroche : trois fenêtres en éventail, déjà là à l'image 0

F.k('win','y',0,.55,46,0,'p4o');
const te=w('temps'),au=w('aujourd');
F.k('ca','r',0,.6,-3,-7,'p4o').k('ca','x',0,.6,0,-60,'p4o').k('cb','r',0,.6,3,7,'p4o').k('cb','x',0,.6,0,60,'p4o');
F.k('ca','r',te-.1,te+.4,-7,-9,'back').k('ca','x',te-.1,te+.4,-60,-120,'back').k('cb','r',te-.1,te+.4,7,9,'back').k('cb','x',te-.1,te+.4,60,120,'back').fx('whoosh',te,.4,.2);
F.k('ca','r',au,au+.4,-9,0,'p3io').k('ca','x',au,au+.4,-120,0,'p3io').k('cb','r',au,au+.4,9,0,'p3io').k('cb','x',au,au+.4,120,0,'p3io').fx('pop',au+.36,300,.3);
F.hide('ca',A.s-.2,.02).hide('cb',A.s-.2,.02).hide('g0',A.s-.36,.14);
F.out('h1',A.s-.4).out('h2',A.s-.34);
// --- titres des trois outils
const T=[[A,'Chercher','Perplexity'],[B,'Comprendre','Gemini Notebook'],[D,'Rédiger','Vibe'],[R,'Votre rôle','Toujours relire']];
const nm=['Perplexity','Gemini','Vibe','Toujours'];
T.forEach(([l],i)=>{const nx=[B,D,R,Z][i];F.up('e'+i,l.s-.02,.4).up('t'+i,w(nm[i])-.1,.45);F.out('e'+i,nx.s-.36,.24).out('t'+i,nx.s-.32,.26)});
// --- mondes
F.flood('wa',A.s-.34,540,1000).wipe('wb',B.s-.4,'left').wipe('wc',D.s-.4,'left').flood('wd',R.s-.34,540,1000);
F.o.tones.push([A.s-.05,'dk'],[B.s-.1,'bl'],[D.s-.1,'dk'],[R.s-.05,'am']);
// la fenêtre encaisse chaque changement
[A,B,D,R].forEach(l=>{F.k('win','s',l.s-.36,l.s-.16,1,.95,'p2io').k('win','s',l.s-.16,l.s+.3,.95,1,'back')});
F.slide('g1',A.s-.2,900,0,.5).leave('g1',B.s-.4,-900,0,.42).slide('g2',B.s-.36,900,0,.5).leave('g2',D.s-.4,-900,0,.42).slide('g3',D.s-.36,900,0,.5);
// 1. recherche avec sources
const q1=w('posez'),s1=w('web'),c1=w('cite');
F.k('qb','y',s1-.75,s1-.3,250,0,'p3io').show('sk1',s1+.6,.2);
F.text('qt',t=>typed('Quelles aides pour rénover un local ?',t,q1,q1+1.0)+(t>A.s&&t<s1-.3&&t*2%1<.6?'|':'')).fx('keys',q1,1.0);
F.press('qb',w('cherche')).fx('click',w('cherche'),.4);
[0,1,2].forEach(i=>{F.pop('sc'+i,s1-.35+i*.13,.42,.5).fx('pop',s1-.3+i*.13,480+i*90,.24)});
[0,1,2,3].forEach(i=>F.k('an'+i,'sx',s1+.35+i*.12,s1+.8+i*.12,0,1,'p3o').show('an'+i,s1+.35+i*.12,.02));
const P=[[826,372],[640,428],[740,484]];
[0,1,2].forEach(i=>{const a=c1-.05+i*.16;F.show('ch'+i,a,.02).move('ch'+i,a,a+.42,[62+i*280,196],P[i],'p2io','p2i').k('ch'+i,'s',a,a+.42,1,1,'lin').k('sc'+i,'y',a-.02,a+.06,0,-10,'p2o').k('sc'+i,'y',a+.06,a+.3,-10,0,'back').fx('pop',a+.42,640+i*110,.26)});
// 2. documents et passage exact
const d2=w('documents'),r2=w('repond'),p2=w('passage');
[0,1,2].forEach(i=>{const a=d2-.35+i*.15;F.show('dc'+i,a,.04).slide('dc'+i,a,0,-420,.5).fx('pop',a+.22,300+i*40,.24)});
[1.15,1.8].forEach(q=>F.k('dzp','y',B.s+q,B.s+q+.28,0,-16,'p2io').k('dzp','y',B.s+q+.28,B.s+q+.56,-16,0,'p2io'));F.k('dzp','y',B.s+.5,B.s+.8,0,-16,'p2io').k('dzp','y',B.s+.8,B.s+1.1,-16,0,'p2io').k('dz','s',d2-.4,d2-.25,1,1.05,'p2o').k('dz','s',d2-.25,d2+.1,1.05,.8,'p3i').hide('dz',d2-.03,.12);
F.pop('qq',d2+.32,.36,.6);F.pop('aa',r2+.02,.38,.6).fx('pop',r2+.05,560,.28);
F.show('pg',r2+.3,.06).slide('pg',r2+.3,0,360,.5).fx('whoosh',r2+.4,.4,.14);
F.k('hl','sx',p2,p2+.45,0,1,'p2io').show('hl',p2,.02).fx('whoosh',p2+.2,.4,.16,900,6000);
F.show('lk',p2+.35,.01).draw('lkp',p2+.35,.45).pop('dt',p2+.74,.3).fx('ding',p2+.76,[81,86],.1);
// 3. du tableau au rapport
const a3=w('analyse'),t3=w('tableaux'),r3=w('redige'),p3=w('rapport'),V=[42,58,51,75,90];
F.show('scan',a3-.1,.05).k('scan','x',a3-.1,t3+.35,0,820,'p2io').hide('scan',t3+.35,.08).fx('whoosh',a3+.3,.8,.12,900,5000);
// les chiffres se posent un à un pendant qu'on nomme l'outil
[0,1,2,3,4].forEach(i=>['ac','ce'].forEach((q,r)=>{const a=D.s+.25+i*.2+r*.95;F.pop(q+i,a,.3,.6).fx('pop',a+.05,500+i*50+r*120,.13)}));
V.forEach((v,i)=>{const a=t3+.25+i*.07;F.k('ce'+i,'bg',a-.3,a-.18,'#ffffff',C.amberS,'lin');
  F.show('br'+i,a,.02).k('br'+i,'t',a,a+.5,166,470-v*2,'p3io').k('br'+i,'h',a,a+.5,44,v*2,'p3io').k('br'+i,'l',a,a+.5,204+i*131,110+i*146,'p3io').k('br'+i,'w',a,a+.5,122,96,'p3io').fx('pop',a+.42,420+i*70,.15)});
F.show('rt',p3-.3,.02);F.text('rt',t=>typed('Rapport mensuel',t,p3-.3,p3+.3)).fx('keys',p3-.3,.6);
F.show('rl',p3+.15,.05).text('rl',t=>typed('Les ventes progressent de',t,p3+.1,p3+.55));F.show('v1',p3+.55,.02).show('rm',p3+.6,.02);
// 4. relire : l'erreur se voit, puis se corrige
const u4=w('relire');
F.show('rs',u4-.3,.05).k('rs','y',u4-.3,u4+.42,-560,0,'p2io').hide('rs',u4+.72,.1);
F.show('er',u4+.32,.01).draw('erp',u4+.32,.34).fx('buzz',u4+.42,.12);
F.hide('v1',u4+.86,.06).hide('er',u4+.86,.1).show('v2',u4+.9,.04).k('v2','s',u4+.9,u4+1.2,1.5,1,'back').tick('ok',u4+1.08).fx('ding',u4+1.08,[78,83],.12);
F.leave('win',Z.s-.42,0,1500,.5).fx('whoosh',Z.s-.2,.6,.24);
const end=F.cta(Z.s-.3,'Apprenez à','bien les utiliser.',[540,900],{size:112,s0:0,gap:.3});
const doc=(i,name,col)=>n('dc'+i,'abs card',{...box(36,34+i*118,262,98),background:C.cream,borderRadius:20},svg(null,box(18,20,46,58),'0 0 46 58',shape('M6 0 H30 L46 16 V52 a6 6 0 0 1 -6 6 H6 a6 6 0 0 1 -6 -6 V6 a6 6 0 0 1 6 -6 Z',col)),txt(null,80,29,180,28,C.ink,name));
const skel=(x,y,ws,h=18,gap=40)=>ws.map((v,i)=>bar(null,x,y+i*gap,v,h,C.soft));
export default F.build(world('wa',C.night),world('wb',C.brand),world('wc',C.night2),world('wd',C.amber),
  line('h1','Trois outils IA',100,300,900,128,C.ink),line('h2','pour gagner du temps',100,446,900,82,C.brand),
  ...T.flatMap(([, e,t],i)=>[line('e'+i,e,122,296,800,50,i==3?C.ink:C.brandL,{fontWeight:700,letterSpacing:'-.01em'}),line('t'+i,t,122,366,900,[140,104,150,116][i],i==3?C.ink:'#fff')]),
  card('ca',90,760,900,1300,{background:C.brand,borderRadius:38}),card('cb',90,760,900,1300,{background:C.amber,borderRadius:38}),
  windowFrame('win',90,690,900,1340,
    n('g0','abs',box(0,64,900,1200),...skel(44,48,[520,360],26,54),bar(null,44,190,250,170,C.brandL,{borderRadius:22}),bar(null,325,190,250,170,C.amberS,{borderRadius:22}),bar(null,606,190,250,170,C.soft,{borderRadius:22}),...skel(44,410,[812,740,790,600,700,500],24,52)),
    n('g1','abs',{...box(0,64,900,1276),background:'#fff'},
      n('qb','abs card',{...box(36,30,828,98),border:`3px solid ${C.line}`,borderRadius:49},svg(null,box(26,24,44,44),'0 0 44 44',path(null,'M30 30 L40 40 M18 34 A16 16 0 1 0 18 2 A16 16 0 0 0 18 34 Z',C.brand,5)),txt('qt',92,22,720,38,C.ink,'')),
      ...[0,1,2].map(i=>n('sc'+i,'abs card',{...box(36+i*280,160,268,150),background:[C.brandL,C.amberS,C.greenS][i],borderRadius:24},n(null,'abs',{...box(18,18,44,44),borderRadius:22,background:C.ink,color:'#fff',fontSize:28,fontWeight:700,lineHeight:'44px',textAlign:'center'},String(i+1)),txt(null,76,20,190,28,C.ink,['Site public','Guide','Actualité'][i]),bar(null,18,84,220,14,'rgba(18,26,36,.18)'),bar(null,18,112,150,14,'rgba(18,26,36,.18)'))),
      ...[760,580,680,500].map((v,i)=>bar('an'+i,36,364+i*56,v,24,C.line,{transformOrigin:'0 50%'})),
      ...[0,1,2].map(i=>n('ch'+i,'abs',{...box(-22,-22,44,44),borderRadius:22,background:C.brand,color:'#fff',fontSize:28,fontWeight:700,lineHeight:'44px',textAlign:'center'},String(i+1))),
      n('sk1','abs',{},...skel(36,640,[828,700,790,620],22,52))),
    n('g2','abs',{...box(0,64,900,1276),background:'#fff'},n('dz','abs',{...box(350,30,510,410),border:`5px dashed ${C.mid}`,borderRadius:28,background:C.cream,transformOrigin:'50% 50%'},svg(null,box(205,90,100,110),'0 0 100 110',path('dzp','M50 100 V14 M14 48 L50 12 L86 48',C.brand,12)),txt(null,0,240,500,40,C.ink,'Vos documents',{textAlign:'center'}),txt(null,0,300,500,30,C.mute,'Contrat, devis, notes',{textAlign:'center'})),n(null,'abs',{...box(0,0,316,1276),background:'#fbfaf7'}),doc(0,'Contrat',C.brand),doc(1,'Devis',C.amber),doc(2,'Notes',C.mid),
      n('qq','abs card',{...box(350,30,510,80),background:C.brand,color:'#fff',borderRadius:'28px 28px 8px 28px',fontSize:32,fontWeight:600,lineHeight:'80px',textAlign:'center',transformOrigin:'100% 100%'},'Quelle est la durée du contrat ?'),
      n('aa','abs card',{...box(350,130,360,80),background:C.soft,borderRadius:'28px 28px 28px 8px',fontSize:34,fontWeight:700,lineHeight:'80px',textAlign:'center',transformOrigin:'0 100%'},'24 mois, article 4'),
      n('pg','abs card',{...box(350,250,510,900),background:C.cream,borderRadius:24},txt(null,32,26,440,32,C.ink,'Contrat · Article 4',{fontWeight:750}),...skel(32,92,[440,400],16,36).map(e=>(e.css.background=C.line,e)),bar('hl',22,166,466,60,C.amberL,{borderRadius:12,transformOrigin:'0 50%'}),txt(null,32,174,460,32,C.ink,'Durée : vingt-quatre mois'),...skel(32,256,[440,380,420,300,440,360,410],16,36).map(e=>(e.css.background=C.line,e))),
      svg('lk',box(700,150,180,320),'0 0 180 320',path('lkp','M14 20 H120 C158 20 166 40 166 80 V250 C166 284 160 296 140 296',C.brand,7,1)),n('dt','abs',{...box(826,432,28,28),borderRadius:14,background:C.brand})),
    n('g3','abs',{...box(0,64,900,1276),background:'#fff'},
      ...[0,1,2,3,4].map(i=>n(null,'abs',{...box(204+i*131,28,122,44),fontSize:28,fontWeight:700,color:C.mute,textAlign:'center',lineHeight:'44px'},['Jan','Fév','Mar','Avr','Mai'][i])),
      ...['Achats','Ventes'].map((s,r)=>txt(null,40,[90,166][r]+3,160,28,C.mute,s)),
      ...[31,40,36,44,47].map((v,i)=>n('ac'+i,'abs',{...box(204+i*131,90,122,44),background:C.cream,borderRadius:8,fontSize:28,fontWeight:600,textAlign:'center',lineHeight:'44px'},String(v))),
      ...V.map((v,i)=>n('ce'+i,'abs',{...box(204+i*131,166,122,44),background:'#fff',border:`2px solid ${C.line}`,borderRadius:8,fontSize:28,fontWeight:700,textAlign:'center',lineHeight:'40px'},String(v))),
      n('scan','abs',{...box(30,20,12,204),background:C.amber,borderRadius:6}),
      ...V.map((v,i)=>n('br'+i,'abs',{...box(204,166,122,44),background:i==4?C.amber:C.brand,borderRadius:10})),
      n(null,'abs',{...box(80,472,740,4),background:C.line,borderRadius:2}),
      txt('rt',60,494,780,46,C.ink,'',{fontWeight:750}),txt('rl',60,560,560,36,C.ink2,''),txt('rm',628,560,200,36,C.ink2,'en mai'),
      txt('v1',528,560,120,36,C.ink,'12 %',{fontWeight:750}),txt('v2',528,560,120,36,C.green,'20 %',{fontWeight:750,transformOrigin:'20% 50%'}),
      svg('er',box(502,544,130,76),'0 0 130 76',path('erp','M66 8 C20 6 6 24 8 40 C10 62 40 70 70 68 C108 66 124 52 122 34 C120 14 92 6 52 12',C.red,6,1)),
      check('ok',756,552,58,C.green,'#fff'),
      ...skel(60,640,[760,680,720,540,700,620],20,48),
      n('rs','abs',{...box(0,560,900,80),background:'rgba(242,169,0,.22)',borderBottom:`5px solid ${C.amber}`}))),
  ...end);
