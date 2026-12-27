import {Film,C,n,line,world,txt,canvas,box,seg,clamp,mix,lerpCol,rnd,onde} from '../../kit/kit.mjs';
import timing from './timing.json';
const F=new Film(timing,{capY:452,tones:[[0,'']]}),w=F.w.bind(F);
const H=F.l('hook'),K=F.l('cent'),P=F.l('pour'),S=F.l('petit'),Z=F.l('cta');const TAU=Math.PI*2;
// titres centrés, une seule idée à la fois
const cen={textAlign:'center',width:900,transformOrigin:'50% 60%'},tl=(id,s,sz,col,y=296)=>line(id,s,90,y,900,sz,col,cen);
F.k('t0','s',0,.6,1.05,1);F.k('nb','s',0,.7,1.12,1,'p4o');F.text('nb',t=>Math.round(39*(t<.05?1:seg(t,0,.01,'lin')))+' %');
const cl=w('competences'),ch=w('changer'),em=w('employeurs');F.up('s1',cl-.15).up('s2',ch-.35);F.show('sr',em-.5,.3);
F.out('t0',K.s-.42).k('nb','s',K.s-.44,K.s-.16,1,0,'p3i').out('s1',K.s-.42).out('s2',K.s-.4).hide('sr',P.s-.44,.15);
F.up('t1',K.s-.05);const c9=w('59');F.up('t2',c9-.12);F.out('t1',P.s-.42).out('t2',P.s-.4);
F.flood('wa',P.s-.36,540,1000);F.o.tones.push([P.s-.08,'dk']);
const au=w('autonomie'),vi=w('avancer'),cx=w('choix');F.up('t3',P.s,.5).out('t3',au-.5).up('t4',au-.12).out('t4',vi-.22).up('t5',vi+.0).out('t5',cx-.55).up('t6',cx-.3).out('t6',S.s-.42);
const pe=w('petit'),c1=w('competence',2),pj=w('projet'),sv=w('suivant');
F.flood('wb',S.s-.36,540,1000);F.o.tones.push([S.s-.06,'']);F.up('t7',pe-.15).out('t7',c1-.25,.2).up('t8',c1-.05,.4).out('t8',pj-.3,.2).up('t9',pj-.1,.4).out('t9',sv-.3,.2).up('t10',sv-.1,.4).out('t10',Z.s-.42);
/* 100 points : anneau -> grille -> départ -> vitesse -> choix -> un seul point -> escalier */
const O=[540,1000];
const ring=(i,t)=>{const a=-TAU/4+(i+.5)/100*TAU,on=i<39,g=seg(t,.15+i*.018,.45+i*.018,'back');return{x:O[0]+Math.cos(a)*396,y:O[1]+Math.sin(a)*396,r:(on?mix(8,17,g):8)+9*Math.max(onde(i,(t-.95)*46-4,6),onde(i,(t-ch)*46-4,6),onde(i,(t-em)*34-4,6)),c:on?lerpCol('#c9c4ba',C.brand,clamp(g)):'#c9c4ba'}};
const grid=(i,t)=>{const c=i%10,r=Math.floor(i/10),g=seg(t,c9-.05+i*.011,c9+.25+i*.011,'back'),on=i<59;return{x:O[0]+(c-4.5)*78,y:O[1]+20+(r-4.5)*78,r:(on?mix(17,30,g):mix(17,12,seg(t,c9,c9+.5)))+7*Math.max(onde(c+r,(t-K.s-.3)*17,3),on?onde(c+r,(t-w('besoin'))*15,3):0),c:on?lerpCol('#c9c4ba',i==58?C.amber:C.brand,clamp(g)):'#c9c4ba'}};
const free=(i,t)=>{if(i==0){const p=seg(t,au,au+.95,'p2io');return{x:O[0]+mix(0,330,p),y:O[1]+60-mix(0,400,p)+Math.sin(p*Math.PI)*-40,r:mix(34,44,p),c:C.amber}}const a=(i-1)/99*TAU+(t-P.s)*.10,gap=Math.abs(((a+TAU/8)%TAU+TAU)%TAU-0),op=seg(t,au-.1,au+.35,'p2io'),d=Math.min(gap,TAU-gap),push=Math.max(0,1-d/.55)*op;return{x:O[0]+Math.cos(a)*(330+push*120),y:O[1]+60+Math.sin(a)*(330+push*120),r:11-push*5,c:'#7398b5'}};
const fast=(i,t)=>{const row=i%10,k=Math.floor(i/10),sp=520+rnd(row+3)*900,x=((k*150+rnd(i)*90+(t-vi)*sp)%1500+1500)%1500-210;return{x,y:O[1]-330+row*84,r:i%10==4?26:10+rnd(row)*7,c:i%10==4?C.amber:'#7398b5',tr:sp*.085}};
const fork=(i,t)=>{const p=seg(t,cx-.35,cx+.35,'p3io');if(i<22)return{x:O[0],y:O[1]+640-i*24,r:12,c:C.brandL};const b=(i-22)%3,k=Math.floor((i-22)/3)/25,ang=[-.72,0,.72][b]*p,L=k*440;return{x:O[0]+Math.sin(ang*Math.min(1,k*1.8))*L*1.05,y:O[1]+110-Math.cos(ang)*L*(b==1?1:.92),r:k>.97?38:12,c:k>.97?C.amber:[C.brandL,'#fff',C.brandL][b]}};
const one=(i,t)=>({x:O[0],y:O[1],r:i==0?mix(16,16,0):4,c:C.brand});
const lev=t=>1+seg(t,pj-.12,pj+.35,'p3io')*1+seg(t,sv-.12,sv+.45,'p3io')*3;
const stair=(i,t)=>{const c=Math.floor(i/20),r=i%20,h=[4,8,12,16,20][c],a=seg(t,[c1-.1,pj-.1,sv-.16,sv-.04,sv+.08][c]+(r*.008),[c1+.3,pj+.3,sv+.16,sv+.28,sv+.4][c]+r*.008,'back');const q=r%2,v=Math.floor(r/2),rows=2*(c+1);const vis=v<rows;return{x:O[0]+(c-2)*180+(q-.5)*74,y:O[1]+560-(vis?v:0)*80,r:vis?29*Math.max(0,a):0,c:c==4?C.amber:C.brand}};
const ST=[[0,.01,ring],[K.s-.42,.75,grid],[P.s-.44,.8,free],[vi-.3,.6,fast],[cx-.62,.65,fork],[S.s-.46,.62,one],[c1-.2,.3,stair]];
F.canvas('cv',(c,t)=>{if(t>Z.s+.1)return;let j=0;while(j+1<ST.length&&t>=ST[j+1][0])j++;for(let i=99;i>=0;i--){const st=ST[j],B=st[2](i,t);let p=B;if(j){const d=rnd(i)*.18,q=seg(t,st[0]+d,st[0]+st[1]+d*.6,'p3io');if(q<1){const A=ST[j-1][2](i,t);const m=Math.sin(q*Math.PI)*46*(rnd(i+9)-.5)*2;p={x:mix(A.x,B.x,q)+m,y:mix(A.y,B.y,q)-Math.abs(m)*.5,r:Math.max(0,mix(A.r,B.r,q)),c:lerpCol(A.c,B.c,q),tr:(B.tr||0)*q}}}
    if(p.r<=.2)continue;c.fillStyle=p.c;if(p.tr){const g=c.createLinearGradient(p.x-p.tr,0,p.x,0);g.addColorStop(0,'rgba(115,152,181,0)');g.addColorStop(1,p.c.startsWith('#')?p.c:p.c);c.fillStyle=g;c.beginPath();c.moveTo(p.x-p.tr,p.y);c.lineTo(p.x,p.y-p.r);c.lineTo(p.x,p.y+p.r);c.fill();c.fillStyle=p.c}c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}});
F.hide('cv',Z.s-.1,.12);
F.fx('roll',.2,.75).fx('whoosh',K.s-.05,.7,.2).fx('roll',c9,.7).fx('ding',c9+.72,[74,81],.11).fx('pop',au+.1,520,.3).fx('whoosh',au+.5,.6,.16).fx('whoosh',vi+.15,.8,.26,500,7000).fx('whoosh',cx-.1,.6,.2);[0,1,2].forEach(i=>F.fx('pop',cx+.2+i*.05,480+i*110,.24));
F.fx('pop',c1,380,.34).fx('pop',pj,470,.34);[0,1,2].forEach(i=>F.fx('pop',sv+.05+i*.14,560+i*90,.28));
const end=F.cta(Z.s-.3,'Faites','le premier pas.',[540,1000],{size:124,s0:0,gap:.3});
export default F.build(world('wh',C.cream),world('wa',C.night),world('wb',C.cream),
  tl('t0','D’ici 2030',112,C.ink,296),n('nb','abs disp',{...box(190,800,700,300),fontSize:260,lineHeight:'300px',textAlign:'center',color:C.brand,transformOrigin:'50% 50%'},''),line('s1','des compétences clés',240,1084,600,46,C.ink,{...cen,width:600,letterSpacing:'-.02em'}),line('s2','vont changer',240,1142,600,46,C.ink,{...cen,width:600,letterSpacing:'-.02em'}),
  txt('sr',90,540,900,28,C.mute,'Source : Forum économique mondial, Future of Jobs 2025',{textAlign:'center',fontWeight:500}),
  tl('t1','Sur 100 travailleurs',62,C.ink,284),tl('t2','59 à former',84,C.brand,356),
  tl('t3','Compétences numériques',72,'#fff'),tl('t4','Autonomie',130,'#fff',290),tl('t5','Avancer plus vite',104,'#fff',300),tl('t6','Garder le choix',112,'#fff',296),
  tl('t7','Commencer petit',108,C.ink),tl('t8','Une compétence',108,C.ink),tl('t9','Un projet concret',104,C.ink),tl('t10','Puis le suivant',112,C.brand),
  canvas('cv'),...end);
