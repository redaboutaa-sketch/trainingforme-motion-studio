// « Ces billets partent chez votre concurrent » : billets fictifs en 3D (scene3d.mjs, rendu à part), habillage ici.
import {Film,C,css as base,canvas,n,box,line,txt,card,check,cursor,path,svg,seg,clamp,mix,typed,rnd} from '../../kit/kit.mjs';
import {billet,motif} from './billet.mjs';
import {instants as I} from './instants.mjs';
import timing from './timing.json';
const F=new Film(timing,{capY:1132,capW:1000,capSize:56,tones:[[0,'dk']]}),w=F.w.bind(F);
F.css=f=>base(f)+`#stage>.abs{z-index:1}.capi.dk{display:inline-block;background:#0c1726f0;padding:14px 34px 18px;border-radius:26px;color:rgba(255,255,255,.62)}.bloc{background:${C.night};color:#fff;font-family:Bric;font-weight:800;letter-spacing:-.035em;white-space:nowrap;border-radius:22px;text-align:center;transform-origin:50% 60%}`;
const bloc=(id,s,x,y,l,taille,css={})=>n(id,'abs bloc',{...box(x,y,l,Math.round(taille*1.3)),fontSize:taille,lineHeight:Math.round(taille*1.22)+'px',...css},s);
/* 1. accroche : lisible dès l'image 0, puis aspirée avec les billets */
F.k('h1','r',0,.01,-2,-2,'lin').k('h2','r',0,.01,-2,-2,'lin').k('h2','s',.0,.34,1.07,1,'p3o');
for(const[i,id]of['h1','h2'].entries()){const a=I.part+.42+i*.09;F.k(id,'x',a,a+.5,0,1250,'p3i').k(id,'y',a,a+.5,0,-420,'p2i').k(id,'r',a,a+.5,-2,24,'p2i')}
F.hide('fic',I.part+.2);
F.fx('feuillette',.02,1.5,.13,24).fx('impact',.02,.22);for(let i=0;i<9;i++)F.fx('elastique',I.part+.055*i,.13);F.fx('feuillette',I.part+.05,1.35,.26,46).fx('whoosh',I.part+.75,1.5,.3,300,6000);
/* 2. la recherche : le dernier billet se retourne et devient l'écran */
const c0=I.carte,app=w('ligne')+.1,clic=app+.42,nt=w('trouve')-.02;
F.show('sc',c0-.01,.01).k('sc','sx',c0,c0+.3,0,1,'back').k('sc','y',I.fin1-.06,I.fin1+.38,0,1750,'p3i').k('sc','r',I.fin1-.06,I.fin1+.38,0,9,'p2i');
F.text('sq',t=>typed('plombier près de chez moi',t,w('un')-.3,w('ligne')+.02)+(t<app&&(t*2.4)%1<.55?'|':''));F.fx('keys',w('un')-.3,1.6).fx('whoosh',c0+.08,.35,.2,500,5000);
F.pop('r1',app,.34,.86).pop('r2',app+.14,.34,.86).fx('pop',app+.04,520,.25).fx('pop',app+.18,430,.2);
F.show('cur',app+.1,.04).move('cur',app+.1,clic,[1000,1000],[830,500],'p3o','p3o').click('ap','cur',clic).hide('cur',nt+.1);
F.pop('non',nt,.3,1.5).fx('buzz',nt+.02,.13).k('r2','x',nt,nt+.07,0,-16,'p2o').k('r2','x',nt+.07,nt+.4,-16,0,'back');
for(let i=0;i<7;i++)F.fx('feuillette',clic+.12+i*.09,.07,.2,40);
let img;const vol=(c,t)=>{if(t<clic||t>I.fin1+.02)return;if(!img){img=document.createElement('canvas');img.width=500;img.height=275;billet(img.getContext('2d'),2,0,0,500,275)}
  for(let i=0;i<9;i++){const a=clic+.06+i*.085,u=clamp((t-a)/.52);if(u<=0)continue;const e=1-(1-u)**3,x=mix(1240,230+i*76,e),y=mix(1250+rnd(i)*200,638+(i%2)*8,e)-Math.sin(u*Math.PI)*170,s=mix(.95,.27,e);c.save();c.translate(x,y);c.rotate(mix(3*(rnd(i*3)-.5),(rnd(i*7)-.5)*.3,e));c.scale(s,s*(1-.8*Math.sin(u*Math.PI)*Math.abs(Math.sin(u*9))));c.shadowColor='#0005';c.shadowBlur=14;c.shadowOffsetY=6;c.drawImage(img,-250,-137);c.restore()}};
F.canvas('vol',vol);
/* 3. le billet se dépense, la compétence reste */
F.up('a1',I.billet-.12).up('a2',w('depense')-.1).out('a1',I.comp-.42).out('a2',I.comp-.36).up('b1',I.comp-.06).up('b2',I.reste-.1).out('b1',I.finOrbe+.02).out('b2',I.finOrbe+.08);
F.fx('feuillette',I.billet-.3,.4,.12,20).fx('whoosh',I.depense+.45,.8,.28,400,7000).fx('impact',I.comp,.42).fx('pop',I.comp+.42,260,.3).fx('whoosh',I.vent+.9,1.9,.24,250,4000).fx('feuillette',I.vent+.1,1.6,.17,34).fx('ding',I.reste+.06,[69,76,81],.09);
/* 4. les billets deviennent un site ; le repère se pose sur la carte */
F.fx('whoosh',I.finOrbe+.35,.6,.22,400,6000).fx('feuillette',I.mur-.85,1.1,.17,26);for(let i=0;i<7;i++)F.fx('feuillette',I.site+.1+i*.085,.08,.24,40);F.fx('ding',I.site+.95,[73,76,81],.1);
const v=w('visible')-.04,px=360,py=914,pr=w('pres');F.fx('pop',v+.14,360,.4).fx('impact',v+.14,.16);for(let i=0;i<5;i++)F.fx('pop',pr+i*.11,560+i*70,.18);
F.canvas('pin',(c,t)=>{if(t<v||t>I.finSite)return;const o=1-seg(t,I.finSite-.14,I.finSite-.02,'lin');c.globalAlpha=o;for(let j=0;j<3;j++){const u=clamp((t-v-.14-j*.42)/.9);if(u>0&&u<1){c.strokeStyle=`rgba(24,112,176,${1-u})`;c.lineWidth=8;c.beginPath();c.ellipse(px,py+6,30+230*u,(30+230*u)*.52,0,0,7);c.stroke()}}
  [[-190,-88],[205,-96],[-215,70],[196,84],[20,-128]].forEach(([dx,dy],i)=>{const a=pr+i*.11,u=seg(t,a,a+.3,'back'),l=seg(t,a+.12,a+.55,'p2o');if(u<=0)return;c.strokeStyle='#1870b0';c.lineWidth=6;c.setLineDash([4,16]);c.lineCap='round';c.beginPath();c.moveTo(px+dx,py+dy);c.lineTo(px+dx*(1-l),py+dy*(1-l));c.stroke();c.setLineDash([]);c.fillStyle='#fff';c.beginPath();c.arc(px+dx,py+dy,26*u,0,7);c.fill();c.fillStyle='#0c1726';c.beginPath();c.arc(px+dx,py+dy-6*u,8*u,0,7);c.fill();c.beginPath();c.arc(px+dx,py+dy+15*u,14*u,Math.PI,0);c.fill()});
  const d=seg(t,v,v+.15,'p2i'),q=t>v+.15?.22*Math.exp(-(t-v-.15)*11)*Math.cos((t-v-.15)*26):0;c.save();c.translate(px,mix(-160,py,d));c.scale(1+q*.6,1-q);c.shadowColor='#0006';c.shadowBlur=20;c.shadowOffsetY=8;motif(c,'repere',0,-93,1.5,'#f2a900','#0c1726');c.restore()});
/* 5. quatorze heures, deux jours */
F.up('d1',I.h14-.1).up('d2',I.j2-.1).out('d1',I.pluie-.3).out('d2',I.pluie-.25).fx('impact',I.h14,.5).fx('impact',I.j2,.5).fx('elastique',I.h14+.05,.12).fx('elastique',I.j2+.05,.12).fx('feuillette',I.finSite,.5,.18,30);
/* 6. pas la fortune, la méthode */
const pas=w('pas',1)-.03,fo=w('promet')-.12,me=I.methode;
F.pop('f1',fo,.3,.6).draw('rayp',pas,.24,'p3o').show('ray',pas-.01,.01).k('f1','r',pas,pas+.08,-2,2,'p2o').k('f1','r',pas+.08,pas+.4,2,-2,'back').k('f1','x',me-.1,me+.3,0,-1200,'p3i').k('ray','x',me-.1,me+.3,0,-1200,'p3i');
F.fx('feuillette',I.pluie-.3,1.6,.24,48).fx('whoosh',I.pluie+.5,1.3,.22,250,5000).fx('whoosh',pas+.1,.3,.32,1500,9000).fx('buzz',pas+.06,.08);
F.pop('m0',w('methode')-.12,.32,.7);const M=['Créer votre site','Soigner vos contenus','Être visible localement','Plan d’action sur 30 jours'];
M.forEach((s,i)=>{const a=me+.33+i*.14;F.pop('m'+(i+1),a,.34,.8).tick('k'+i,a+.3).fx('feuillette',a-.2,.2,.18,40).fx('pop',a+.3,420+i*90,.24)});
/* 7. signature */
const fin=F.cta(I.cta,'Faites-vous','trouver.',[195,1010],{size:132,gap:.3});
const Y=i=>500+i*170-75,ray=svg('ray',box(130,250,820,120),'0 0 820 120',path('rayp','M14 74 C200 40 520 92 806 46',C.red,20,1));
export default F.build(
 bloc('h1','Cet argent',150,196,780,138),bloc('h2','vous échappe.',100,364,880,124,{background:C.amber,color:C.ink}),n('fic','abs',{...box(390,1250,300,46),background:'#f5f3eee6',borderRadius:23,textAlign:'center',fontSize:28,fontWeight:700,lineHeight:'46px',color:C.ink},'Billets fictifs'),
 card('sc',90,230,900,800,{background:'#fff',boxShadow:'0 40px 90px rgba(12,23,38,.35)'},
  n(null,'abs',{...box(44,44,812,116),borderRadius:58,border:`5px solid ${C.brand}`,background:'#fff'}),svg(null,box(74,72,60,60),'0 0 60 60',path(null,'M40 40 L54 54 M44 25 A19 19 0 1 1 6 25 A19 19 0 1 1 44 25',C.brand,7)),txt('sq',156,76,690,46,C.ink,'',{whiteSpace:'nowrap',fontWeight:700}),
  ...[204,512].flatMap(y=>[n(null,'abs',{...box(44,y,812,y==204?276:236),background:'#f4f5f6',borderRadius:30}),n(null,'abs',{...box(84,y+44,360,34),background:'#e3e6ea',borderRadius:17}),n(null,'abs',{...box(84,y+104,520,24),background:'#e9ebee',borderRadius:12}),n(null,'abs',{...box(84,y+146,430,24),background:'#e9ebee',borderRadius:12})]),
  card('r1',44,204,812,276,{background:'#e8f1f8',borderRadius:30},txt(null,40,34,560,50,C.ink,'Votre concurrent',{fontWeight:800}),n('ap','abs btn',{...box(560,32,214,84),fontSize:36,lineHeight:'84px'},'Appeler')),
  card('r2',44,512,812,236,{background:'#fff',borderRadius:30,border:`5px dashed ${C.line}`},txt(null,36,34,560,50,'#8a94a0','Votre entreprise',{fontWeight:800}),n('non','abs',{...box(36,120,400,82),background:C.redS,color:C.red,borderRadius:18,textAlign:'center',fontSize:46,fontWeight:800,lineHeight:'80px'},'Introuvable'))),
 canvas('vol'),cursor('cur'),canvas('pin'),
 line('a1','Un billet',90,220,900,136,'#fff'),line('a2','se dépense.',90,366,900,136,C.amberL),line('b1','Une compétence',90,226,960,112,'#fff'),line('b2','reste.',90,356,900,150,C.amberL),
 line('d1','14 heures',90,200,900,176,C.ink),line('d2','en 2 jours.',90,392,900,150,C.brandD),
 bloc('f1','La fortune ?',130,224,820,140),ray,
 bloc('m0','La méthode',190,206,700,118,{background:C.amber,color:C.ink}),
 ...M.map((s,i)=>card('m'+(i+1),100,Y(i),880,150,{background:'#fff',borderRadius:30,boxShadow:'0 16px 40px rgba(12,23,38,.22)'},check('k'+i,38,37,76,C.brand,'#fff'),txt(null,146,42,720,50,C.ink,s,{fontWeight:800,whiteSpace:'nowrap'}))),
 ...fin);
