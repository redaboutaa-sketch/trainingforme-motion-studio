import {Film,C,n,svg,path,line,world,card,txt,bar,check,cross,canvas,box,seg,clamp,mix,lerpCol,onde} from '../../kit/kit.mjs';
import timing from './timing.json';
const F=new Film(timing,{capY:566,tones:[[0,'']]}),w=F.w.bind(F);
const H=F.l('hook'),S1=F.l('s1'),S2=F.l('s2'),S3=F.l('s3'),S4=F.l('s4'),Z=F.l('cta');
const TI=[[H,0],[S1],[S2],[S3],[S4]];
F.k('t0a','s',0,.5,1.06,1).k('t0b','s',0,.55,1.08,1);
const pl=w('plus'),an=w('an.');F.out('t0a',pl-.2).out('t0b',pl-.16).up('t1a',pl+.02).up('t1b',pl+.1);
const ti=(a,b,t,e)=>{F.up(a,t).up(b,t+.12);F.out(a,e-.42).out(b,e-.38)};
F.out('t1a',S1.s-.42).out('t1b',S1.s-.38);ti('t2a','t2b',S1.s-.05,S2.s);ti('t3a','t3b',S2.s-.05,S3.s);ti('t4a','t4b',S3.s-.05,S4.s);ti('t5a','t5b',S4.s-.05,Z.s);
F.wipe('wa',S2.s-.42,'up').flood('wb',S3.s-.36,540,1000).wipe('wc',S4.s-.42,'left',.5);
F.o.tones.push([S2.s-.12,'dk'],[S3.s-.08,'bl'],[S4.s-.12,'dk']);
/* 220 jours -> semaine -> tâches retenues : les mêmes carrés, jamais remplacés */
const N=220,me=w('meme'),li=w('lister'),re=w('revient');
const g0=i=>({x:131+(i%11)*81.8,y:722+Math.floor(i/11)*51,s:44});
const wk=i=>{const k=i%20,c=k%5,r=Math.floor(k/5);return{x:90+c*184+82,y:860+r*206,c,r,k}};
F.canvas('cv',(c,t)=>{if(t>S3.s)return;const big=1-seg(t,.95,1.5,'p3io'),m=seg(t,S1.s-.42,S1.s+.35,'p3io'),hot=seg(t,re-.1,re+.3),sel=seg(t,S2.s-.42,S2.s+.12,'p3io');
  const fill=seg(t,1.35,an+.1,'p2io')*N;
  if(big>0){const s=mix(44,620,big),x=mix(131,540,big),y=mix(722,1090,big);c.fillStyle=C.amber;c.beginPath();c.roundRect(x-s/2,y-s/2,s,s,s*.2);c.fill();
    c.save();c.translate(x,y);c.scale(s/470,s/470);c.strokeStyle=C.ink;c.lineWidth=20;c.lineCap='round';c.beginPath();c.arc(0,0,150,0,7);c.stroke();const a=-Math.PI/2+seg(t,.1,1.0,'p2io')*Math.PI/3;c.beginPath();c.moveTo(0,-150);c.arc(0,0,150,-Math.PI/2,a);c.lineTo(0,0);c.closePath();c.fillStyle='rgba(18,26,36,.22)';c.fill();c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*112,Math.sin(a)*112);c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(0,-72);c.stroke();c.restore()}
  if(t<1.3)return;
  for(let i=N-1;i>=0;i--){if(m<=0&&i>fill&&i>0){const p=g0(i),a=seg(t,1.2+i*.0012,1.5+i*.0012);if(a<=0)continue;c.globalAlpha=a;c.fillStyle=C.soft;c.beginPath();c.roundRect(p.x-34,p.y-20,68,40,9);c.fill();c.globalAlpha=1;continue}
    const p=g0(i),q=wk(i),mm=seg(t,S1.s-.42+(i%20)*.012,S1.s+.2+(i%20)*.012,'p3io');const near=clamp(1-Math.abs(fill-i)/9);const rep=q.r<3;
    const on=mm>0?0:8*Math.max(onde(i%11+Math.floor(i/11),(t-an-.05)*30,4),onde(i%11+Math.floor(i/11),(t-an-.75)*30,4))*(t<S1.s-.4);let x=mix(p.x,q.x,mm),y=mix(p.y,q.y,mm),W=mix(68+near*12+on,164,mm),Hh=mix(40+near*10+on,180,mm);
    let col=lerpCol(C.amber,q.r==3?C.line:[C.amber,C.brand,C.mid][q.r],mm);if(q.r==3)col=lerpCol(col,C.line,hot);
    if(rep&&mm>=1){const pu=seg(t,re-.1+q.c*.07,re+.05+q.c*.07,'p2o')*(1-seg(t,re+.05+q.c*.07,re+.4+q.c*.07,'p2io'));W+=pu*14;Hh+=pu*14;y-=pu*10}
    if(sel>0){if(!rep){y+=sel*1300}else{const tx=192,ty=[808,1018,1228][q.r]-1300*seg(t,S3.s-.44+q.r*.03,S3.s-.08+q.r*.03,'p3i');x=mix(x,tx,sel);y=mix(y,ty,sel);W=mix(W,96,sel);Hh=mix(Hh,96,sel)}}
    if(mm>=1&&i>=20)continue;c.fillStyle=col;c.beginPath();c.roundRect(x-W/2,y-Hh/2,W,Hh,mix(8,24,mm));c.fill();
    if(i<20&&mm>=1&&sel<.3){c.globalAlpha=seg(t,S1.s+.4,S1.s+.7)*(1-sel*3.3);c.fillStyle=q.r==0||q.r==3?C.ink:'#fff';c.font='700 32px Int';c.textAlign='center';c.fillText(['Relances','Saisie','Devis',['Visite','Appel','Salon','Achat','Bilan'][q.c]][q.r],x,y+10);c.globalAlpha=1}}
  });
'LMMJV'.split('').forEach((d,i)=>F.show('d'+i,S1.s+.25+i*.05,.15).hide('d'+i,S2.s-.42,.12));
F.pop('eq',an-.35,.36,.7).hide('eq',S1.s-.42,.12);
F.fx('whoosh',1.2,.5,.2).fx('roll',1.4,an-1.3).fx('ding',an+.12,[74,78,81],.12).fx('whoosh',S1.s-.05,.7,.24);[0,1,2,3,4].forEach(i=>F.fx('pop',re-.05+i*.07,440+i*60,.2));
/* critères */
const cr=[w('simples'),w('frequentes'),w('regles')];cr.forEach((a,i)=>{F.show('k'+i,S2.s-.02+i*.06,.06).slide('k'+i,S2.s-.02+i*.06,900,0,.5).tick('kk'+i,a+.12).k('k'+i,'bg',a,a+.2,C.night2,C.night3,'lin').fx('pop',a+.12,520+i*110,.32);F.leave('k'+i,S3.s-.44+i*.03,0,-1300,.36)});
/* deux emplacements vides à relier : les tirets avancent dans le sens du flux */
F.canvas('em',(c,t)=>{const a=seg(t,S3.s-.1,S3.s+.35,'p3o');if(a<=0||t>S4.s-.4)return;const B=(x,y,w,h,end)=>{const o=a*(1-seg(t,end,end+.12));if(o<=0)return;c.globalAlpha=o;c.beginPath();c.roundRect(x,y+(1-a)*60,w,h,28);c.stroke()};c.strokeStyle=C.brandL;c.lineWidth=6;c.setLineDash([26,20]);c.lineDashOffset=-(t-S3.s)*95;B(103,703,874,224,w('declencheur')-.05);B(103,1103,874,224,w('action')-.05);const o=a*(1-seg(t,w('action')+.05,w('action')+.2));if(o>0){c.globalAlpha=o;c.lineDashOffset=-(t-S3.s)*130;c.lineWidth=12;c.beginPath();c.moveTo(540,944);c.lineTo(540,1086);c.stroke()}});
/* déclencheur -> action */
const dc=w('declencheur'),ac=w('action'),fo=w('formulaire'),ar=w('arrive'),rp=w('reponse'),pa=w('part'),se=w('seule');
F.pop('na',dc-.12,.42,.5).fx('pop',dc-.05,300,.34).pop('nb',ac-.12,.42,.5).fx('pop',ac-.05,400,.34);
F.show('lk',ac+.08,.01).draw('lkp',ac+.08,.4).fx('whoosh',ac+.25,.4,.16,700,5000);
F.show('fm',fo-.1,.05).move('fm',fo-.1,ar+.15,[-300,60],[0,0],'p3o','p2io').press('na',ar+.18).fx('click',ar+.15,.45);F.k('na','bg',ar+.15,ar+.3,'#ffffff',C.amberS,'lin');
F.canvas('pk',(c,t)=>{const y0=20,y1=150;const pks=[ar+.25,se-.05,se+.2,se+.45,se+.7,se+.95];for(const a of pks){const p=seg(t,a,a+.42,'p2io');if(p<=0||p>=1)continue;const y=mix(y0,y1,p);c.fillStyle=C.amber;c.beginPath();c.ellipse(100,y,15,15+Math.sin(p*Math.PI)*16,0,0,7);c.fill()}});
F.press('nb',rp).k('nb','bg',rp-.02,rp+.15,'#ffffff',C.greenS,'lin').fx('ding',rp+.05,[78,83],.1);
[pa-.05,se+.35,se+.75].forEach((a,i)=>{F.show('pl'+i,a,.03).move('pl'+i,a,a+.62,[0,0],[760,-430-i*70],'p2i','p2io').k('pl'+i,'r',a,a+.62,0,-14,'p2io').hide('pl'+i,a+.6,.02).fx('whoosh',a+.3,.45,.2,600,6000)});
[0,1].forEach(i=>F.show('nx'+i,se-.1+i*.14,.05).slide('nx'+i,se-.1+i*.14,0,300,.45));
['na','nb'].forEach(i=>F.leave(i,S4.s-.44,-1080,0,.38));['lk','pk'].forEach(i=>F.hide(i,S4.s-.44,.1));F.leave('fm',S4.s-.44,-1080,0,.38);[0,1].forEach(i=>F.leave('nx'+i,S4.s-.42,-1080,0,.38));
/* essais : un cas échoue, on corrige */
const te=w('testez'),qc=w('quelques'),co=w('corrigez'),la=w('laissez'),to=w('tourner');
[0,1,2,3,4].forEach(i=>{const a=qc-.2+i*.13;F.show('c'+i,a,.03).slide('c'+i,a,700,0,.42);const b=a+.32;if(i==2){F.pop('cx',b,.3,.3).draw('cxp',b+.03,.18).fx('buzz',b,.13);F.hide('cx',co+.05,.08).tick('ck2',co+.1).k('c2','bg',b,b+.1,C.night3,'#5a2413','lin').k('c2','bg',co+.05,co+.25,'#5a2413',C.night3,'lin').fx('ding',co+.12,[78,85],.12)}else F.tick('ck'+i,b).fx('pop',b,520+i*60,.22)});
F.canvas('sp',(c,t)=>{const a=seg(t,la-.1,la+.4,'p4o');if(a<=0||t>Z.s)return;const e=1-seg(t,Z.s-.44,Z.s-.2,'p3i');c.translate(540,480+(1-a)*300);c.scale(e*a*1.35,e*a*1.35);const r=(t-la)*2.6+Math.max(0,t-to)*1.2;c.lineCap='round';c.lineWidth=34;c.strokeStyle='rgba(115,152,181,.25)';c.beginPath();c.arc(0,0,190,0,7);c.stroke();c.strokeStyle=C.amber;for(let k=0;k<2;k++){c.beginPath();c.arc(0,0,190,r+k*Math.PI,r+k*Math.PI+2.2);c.stroke();const A=r+k*Math.PI+2.2,x=Math.cos(A)*190,y=Math.sin(A)*190;c.save();c.translate(x,y);c.rotate(A);c.fillStyle=C.amber;c.beginPath();c.moveTo(-52,0);c.lineTo(52,0);c.lineTo(0,62);c.closePath();c.fill();c.restore()}});
F.fx('whoosh',la+.1,.6,.22);[0,1,2,3,4].forEach(i=>F.leave('c'+i,Z.s-.46+i*.02,0,-1200,.34));
const end=F.cta(Z.s-.3,'Apprenez','à le faire.',[540,1100],{size:150,s0:0,gap:.35});
const node=(id,y,a,b,ic)=>n(id,'abs card',{...box(100,y,880,230),background:'#fff',boxShadow:'0 26px 70px rgba(0,0,0,.22)'},ic,txt(null,220,50,560,34,C.mute,a),txt(null,220,98,640,62,C.ink,b,{fontWeight:750,letterSpacing:'-.02em'}));
const plane=(id)=>svg(id,box(152,1158,116,116),'0 0 110 110',{tag:'path',id:null,attrs:{d:'M6 52 L104 8 L74 100 L50 66 Z',fill:C.brand},kids:[]},{tag:'path',id:null,attrs:{d:'M50 66 L104 8 L40 56 Z',fill:C.brandD},kids:[]});
const small=(id,x,s)=>n(id,'abs card',{...box(x,1400,428,170),background:C.brandD,color:'#fff',fontSize:36,fontWeight:650,lineHeight:'170px',textAlign:'center'},s);
export default F.build(world('wh',C.cream),world('wa',C.night),world('wb',C.brand),world('wc',C.night),
  line('t0a','10 minutes',122,290,900,150,C.ink),line('t0b','chaque jour',122,434,900,110,C.brand),line('t1a','36 heures',122,290,900,150,C.ink),line('t1b','par an',122,434,900,110,C.brand),
  line('t2a','1. Listez',122,290,900,140,C.ink),line('t2b','ce qui revient',122,430,900,110,C.brand),line('t3a','2. Triez',122,290,900,140,'#fff'),line('t3b','les bonnes tâches',122,430,900,100,C.amber),
  line('t4a','3. Reliez',122,290,900,140,'#fff'),line('t4b','déclencheur et action',122,436,900,82,C.amberL),line('t5a','4. Testez',122,290,900,140,'#fff'),line('t5b','puis laissez tourner',122,430,900,88,C.amber),
  ...[0,1,2].map(i=>n('k'+i,'abs card',{...box(90,716+i*210,900,184),background:C.night2},txt(null,184,58,560,56,'#fff',['Simples','Fréquentes','Règles claires'][i],{fontWeight:700}),check('kk'+i,784,52,80,C.amber,C.night))),
  canvas('cv'),...'LMMJV'.split('').map((d,i)=>txt('d'+i,90+i*184,700,164,40,C.mute,d,{textAlign:'center',fontWeight:700})),
  n('eq','abs card',{...box(170,1080,740,130),background:'#fff',boxShadow:'0 24px 60px rgba(18,26,36,.22)',fontSize:44,fontWeight:700,lineHeight:'130px',textAlign:'center',color:C.ink},'10 min × 220 jours travaillés'),
  svg('lk',box(440,930,200,170),'0 0 200 170',path('lkp','M100 14 V156',C.brandL,14,1)),canvas('pk',440,930,200,170),
  canvas('em'),node('na',700,'Déclencheur','Formulaire reçu'),node('nb',1100,'Action','Réponse envoyée'),
  svg('fm',box(150,752,113,124),'0 0 104 114',{tag:'rect',id:null,attrs:{x:6,y:4,width:92,height:106,rx:14,fill:C.amber},kids:[]},path(null,'M26 34 H78 M26 58 H78 M26 82 H58',C.ink,8)),...[2,1,0].map(i=>plane('pl'+i)),
  small('nx0',100,'Tableau à jour'),small('nx1',552,'Équipe prévenue'),
  ...[0,1,2,3,4].map(i=>n('c'+i,'abs card',{...box(90+i*184,716,164,290),background:C.night3,borderRadius:28},txt(null,0,28,164,34,C.brandL,'Cas '+(i+1),{textAlign:'center'}),...(i==2?[cross('cx',37,130,90,C.red,'#fff')]:[]),check('ck'+i,37,130,90,C.amber,C.night))),
  canvas('sp',0,900,1080,1000),...end);
