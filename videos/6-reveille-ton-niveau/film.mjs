// « Réveille ton niveau » : montage nerveux façon anime, du bleu froid à l'ambre. Chaque coupe tombe sur la voix et sur un temps à 140 bpm.
import {Film,C,css as base,world,canvas,n,seg,clamp,mix,rnd} from '../../kit/kit.mjs';
import * as D from './dessin.mjs';
import {heros} from './heros.mjs';
import timing from './timing.json';
const {P,TAU}=D,F=new Film(timing,{capY:1150,capW:1010,capSize:84,tones:[[0,'cache']]}),w=F.w.bind(F),L=F.l.bind(F);
F.css=f=>base(f)+`.cache{display:none}.dk{color:rgba(255,255,255,.74)}.capi{text-shadow:0 0 26px #060b16,0 3px 10px #060b16}.capi.enc{text-shadow:none;color:rgba(18,26,36,.62)}.enc .cw.on{color:#121a24}.enc .cw.now{color:#0a4a7c}.capi.capi:not(.dk):not(.enc){text-shadow:none;font-size:58px}`;
// coupes
const A=L('ecran').s-.06,B=L('idees').s-.06,E=L('declic').s-.06,X=w('declic')+.32,NO=L('declic').e+.14,I=L('ia').s-.06,S=L('site').s-.06,J=L('projet').s-.06,G=L('duree').s-.06,Z=L('cta').s-.42;
F.o.tones.push([A,'dk'],[X+.3,'cache'],[I,'cache'],[w('apprends')-.1,'dk'],[S,'cache'],[w('apprends',1)-.1,'dk'],[J,'cache'],[Z,'']);
const sc=[w('scrolles')-.2,w('encore')-.12,w('encore',1)-.12],lance=w('lance')-.04,H14=w('14')-.04,H2=w('2',0)-.04,HA=w('laction')-.06;
// sons
F.fx('impact',.02,.28);sc.forEach((a,i)=>F.fx('whoosh',a+.12,.4,.2+.05*i,500,5000));F.fx('riser',A,1.1,.1).fx('impact',A,.3).fx('whoosh',A+.9,1.5,.22,200,3000).fx('impact',B,.42);
const ic=[['appareil',140,560],['manette',940,560],['maillot',130,830],['note',950,830],['boutique',265,325],['code',815,325]],ti=i=>w('idees')-.05+i*.16;ic.forEach((_,i)=>F.fx('pop',ti(i),480+i*70,.22));
F.fx('impact',E,.4).fx('riser',X-.3,.8,.09).fx('click',X,.25).fx('impact',X+.32,.32).fx('whoosh',X+.35,.7,.3,300,8000).fx('impact',I-.02,.4).fx('impact',S,.32).fx('impact',J,.32).fx('riser',lance+.05,.9,.16).fx('impact',lance+.4,.5).fx('impact',H14,.32).fx('impact',H2,.3).fx('impact',HA,.36);
for(let i=0;i<9;i++)F.fx('pop',S+.14+i*.085,300+i*40,.16);
// frappes : secousse et zoom
const coups=[[.0,.5],[A,.7],[B,1],[E,1],[X,1.5],[I,1.5],[S,1.2],[J,1],[lance,1.6],[H14,1.3],[H2,1.1],[HA,1.5]];
const choc=t=>coups.reduce((m,[a,g])=>t>=a&&t<a+.5?Math.max(m,g*Math.exp(-(t-a)*9)):m,0);
const defile=t=>{let s=t*60,v=60;sc.forEach((a,i)=>{const d=.62,p=clamp((t-a)/d),q=[1250,2100,3300][i];s+=q*(1-(1-p)**4);if(p>0&&p<1)v+=q*4*(1-p)**3/d});return[s,v]};
const plan={
 // 1. la main, l'écran, le flux
 hook(c,t){const[s,v]=defile(t),z=1+.05*t+.0*v;D.fond(c,'#143a63',P.nuit,540,1050,1050);D.halo(c,540,1050,900,'#1870b0',.55+.12*Math.sin(t*17)*clamp(v/3000));
  c.save();c.translate(560,1210);c.rotate(-.1+.012*Math.sin(t*2));c.scale(z*.98,z*.98);const pi=sc.reduce((m,a)=>t>=a-.1&&t<a+.5?Math.sin(clamp((t-a+.1)/.6)*Math.PI):m,0);D.telephone(c,t,s,v,pi);c.restore();
  const m=[['TU SCROLLES.',-1],['ENCORE.',sc[1]+.08],['ET ENCORE.',w('encore',1)-.34]];let j=0;m.forEach((q,i)=>{if(t>=q[1])j=i});c.fillStyle=P.nuit+'';const gr=c.createLinearGradient(0,150,0,620);gr.addColorStop(0,'#060b16ee');gr.addColorStop(.7,'#060b16bb');gr.addColorStop(1,'#060b1600');c.fillStyle=gr;c.fillRect(-100,-100,1280,720);
  D.mot(c,m[j][0],540,470,900,{max:300,k:j?seg(t,m[j][1],m[j][1]+.2,'lin'):1})},
 // 2. traversée de l'écran
 ecran(c,t){const p=t-A,d=B-A;D.fond(c,'#1f6aa6',P.nuit,540,860,1150);const fil=p*.9+p*p*.55;
  for(let i=16;i>=0;i--){const u=((i/17+fil)%1),z=.05+u**3*5.2;c.save();c.translate(540,860);c.rotate(Math.sin(p*.9)*.28+(1-u)*.5);c.scale(z,z);c.globalAlpha=clamp(u*5)*clamp((1-u)*5);c.strokeStyle=i%4?'#5fb0ea':'#d8efff';c.lineWidth=i%4?14:22;c.beginPath();c.roundRect(-250,-500,500,1000,62);c.stroke();c.restore()}
  for(let i=0;i<26;i++){const u=((rnd(i+9)+fil*1.15)%1),z=.04+u**3*2.6,a=i*2.399,r=330+260*rnd(i);c.save();c.translate(540+Math.cos(a)*r*z*1.6,860+Math.sin(a)*r*z*2);c.rotate(a+p*(rnd(i*4)-.5)*3);c.scale(z,z);c.globalAlpha=clamp(u*4)*clamp((1-u)*6);D.publication(c,-130,-130,260,300,i);c.restore()}
  D.rayons(c,t,540,860,{n:38,r0:420,col:'#cfeaff',a:.35,ep:.7});
  const q=seg(t,A+.3,B,'p2i');D.halo(c,540,860,120+900*q,'#f2a900',.9);D.halo(c,540,860,60+330*q,'#fff4cf',1);
  const v=t-(w('lecran')+.12);if(v>0)for(let i=0;i<44;i++){const a=i*2.399,r=(160+900*rnd(i*3))*(v*2.6+.12),e=30+80*rnd(i*7);c.save();c.translate(540+Math.cos(a)*r,860+Math.sin(a)*r*1.4);c.rotate(a+v*8*(rnd(i)-.5));c.fillStyle=i%3?'#e8f6ffd0':'#ffd666e0';c.beginPath();c.moveTo(0,-e);c.lineTo(e*.6,e*.5);c.lineTo(-e*.4,e*.7);c.fill();c.restore()}},
 // 3. le personnage et ses idées
 idees(c,t){const p=t-B;D.fond(c,'#1c4a78','#050a15',540,820,1100);D.rayons(c,t,540,760,{n:30,r0:560,col:'#5fb0ea',a:.13});const al=clamp((t-w('idees'))/1.1);D.halo(c,540,640,760,'#f2a900',.42*al);
  const z=1.16+.07*p;heros(c,540,800-8*p,z-.2,t,{angle:-.05+.04*p,lum:al>.5?P.ambre:'#6fb4e6',yeux:t>w('deja')-.05?1:.45+.1*Math.sin(t*2),vent:.6});
  ic.forEach(([n,x,y],i)=>{const k=clamp((t-ti(i))/.26);if(k>0&&k<1)D.halo(c,x,y,230*(1-k)+60,'#ffd666',1-k);D.icone(c,n,540+(x-540)*(1+.05*p),y,1.25+.3*clamp((t-w('deja'))/.2)*Math.exp(-(t-w('deja'))*5),k,t,i)});D.braises(c,t,{n:34,a:.7*al})},
 // 4. deux regards, un déclic
 declic(c,t){const p=t-E,on=t>=X,ou=clamp(p/.14);
  c.save();c.beginPath();c.rect(-100,-100,1280,1010);c.clip();D.fond(c,'#ff9d1c','#7a1c00',560,430,900);D.rayons(c,t,560,470,{n:34,r0:430,col:'#ffd666',a:.55});c.fillStyle='#d96a12';c.beginPath();c.ellipse(540,640,760,470,-.1,0,TAU);c.fill();c.fillStyle='#8f2a06';c.beginPath();c.moveTo(-100,1000);c.lineTo(-100,420);c.lineTo(180,700);c.lineTo(60,1000);c.fill();c.fillStyle='#2a0a02';for(let i=0;i<6;i++){c.beginPath();c.moveTo(-40+i*210,-120);c.lineTo(170+i*215,-120);c.lineTo(40+i*196+20*Math.sin(t*10+i),130+90*rnd(i+3));c.fill()}D.oeil(c,530+(1-ou)*700-16*p,560,1.08+.05*p,t,1.05,1);c.restore();
  c.save();c.beginPath();c.rect(-100,910,1280,1200);c.clip();D.fond(c,on?'#ffb52e':'#2d608f',on?'#7a1c00':'#081629',560,1400,900);c.fillStyle=on?'#e2801c':'#3f6d95';c.beginPath();c.ellipse(560,1600,780,500,.08,0,TAU);c.fill();c.fillStyle=on?'#2a0a02':'#123c69';for(let i=0;i<6;i++){c.beginPath();c.moveTo(-60+i*210,880);c.lineTo(160+i*215,880);c.lineTo(110+i*190+8*Math.sin(t*3+i),1090+70*rnd(i+8));c.fill()}
  D.oeil(c,560-(1-ou)*700+16*p,1470,1.02+.04*p,t,on?1.1:.42+.05*Math.sin(t*3)-(t>X-.22?.36*seg(t,X-.22,X-.05,'p2i'):0),on?1:0);c.restore();
  D.dechirure(c,910,on?54:150,t);if(on)D.halo(c,540,910,1100*seg(t,X,NO,'p2i')+200,'#fff4cf',seg(t,X,X+.45,'p2i'))},
 noir(c,t){c.fillStyle='#02040a';c.fillRect(-200,-200,1480,2320);const p=seg(t,NO,I,'p2i');c.fillStyle=P.ambre;c.beginPath();c.arc(540,900,9+16*p,0,TAU);c.fill();D.halo(c,540,900,70+260*p,'#f2a900',.9)},
 // 5. silhouette face à la lumière, mot géant derrière elle
 ia(c,t){const p=t-I,h=seg(t,w('apprends')-.12,w('apprends')+.4,'p3o');D.fond(c,'#ffffff','#ffd98a',540,820,1250);D.rayons(c,t,540,860,{n:30,r0:520,col:'#f2a900',a:.16+.3*h});
  const k=clamp(p/.16);D.aura(c,540,1040,1.02,t,.25+1.05*h);D.mot(c,'L’IA ?',540,500+10*h,900,{max:470,k,fill:P.encre,trait:h>.02?'#fff4cf':undefined,ep:22*h,skew:-.08});heros(c,540,1020-80*seg(t,I,S,'p2o'),1.08,t,{sil:'#0b1220',vent:.4+h});
  const y=1020-80*seg(t,I,S,'p2o');if(h>0)for(const q of[-1,1]){D.halo(c,540+q*56,y+42,110*h,'#f2a900',1);c.fillStyle='#fff4cf';c.beginPath();c.ellipse(540+q*56,y+42,34,11*h,q*-.16,0,TAU);c.fill()}D.braises(c,t,{n:46,col:'#ee7a10',vy:900,a:.8*h})},
 // 6. le site s'assemble dans les lignes de vitesse
 site(c,t){const p=t-S;D.fond(c,'#2a4f7c','#050a15',540,780,1100);D.rayons(c,t,540,800,{n:60,r0:470,col:'#ffd666',a:.9,ep:1.1});D.rayons(c,t,540,800,{n:30,r0:640,col:'#ffffff',a:.9,ep:.5,s:3});
  c.save();c.translate(540,800);c.rotate(-.09+.05*p);const z=.98+.06*p+.06*Math.exp(-36*(t-w('creer'))**2);c.scale(z,z);c.transform(1,.05,-.06,1,0,0);c.shadowColor='#000a';c.shadowBlur=60;D.site(c,i=>clamp((t-S-.03-i*.085)/.3),t);c.restore();
  D.mot(c,'TON SITE ?',540,365,940,{max:260,k:clamp(p/.16),fill:'#fff',trait:'#060b16',ep:26})},
 // 7. l'énergie dans la main, puis le lancer
 projet(c,t){const p=t-J,g=seg(t,J,lance,'p2o'),x=seg(t,lance,G,'p3i'),L0=seg(t,lance-.02,lance+.12,'p2o');D.fond(c,'#5b2a10','#070a14',800,600,1200);D.rayons(c,t,900,560,{n:40,r0:380,col:'#ee7a10',a:.5+.4*L0});
  const by=1130,ox=mix(905,540,x),oy=mix(560,960,x)-10*Math.sin(t*20);D.aura(c,540,by+60,.98,t,.55*g);heros(c,500-30*L0,by+24*L0,1.02,t,{lum:P.or,iris:P.ambre,bras:1,vent:1.2,bouche:t>=lance?'cri':'sourire',angle:.04-.08*L0});
  const r=(70+75*g+10*Math.sin(t*34))*(1+13*x);D.halo(c,ox,oy,r*3.4,'#f2a900',1);for(let i=0;i<14;i++){const a=i/14*TAU+t*7,rr=r*(1.25+.5*rnd(i+D.cran(t,15)));c.strokeStyle=i%2?'#fff4cf':'#ffd666';c.lineWidth=7;c.beginPath();c.moveTo(ox+Math.cos(a)*r,oy+Math.sin(a)*r);c.lineTo(ox+Math.cos(a+.35)*rr*1.2,oy+Math.sin(a+.35)*rr*1.2);c.stroke()}
  c.fillStyle=P.ambre;c.beginPath();c.arc(ox,oy,r,0,TAU);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(ox,oy,r*.74*clamp(1-1.5*x),0,TAU);c.fill();c.fillStyle='#fffbe8';c.beginPath();c.arc(ox,oy,r*.46*clamp(1-1.5*x),0,TAU);c.fill();D.braises(c,t,{n:50,vy:1100});
  if(t<lance){D.mot(c,'TON',330,400,400,{max:230,k:clamp(p/.14)});D.mot(c,'PROJET ?',360,590,580,{max:230,k:clamp((t-J-.14)/.14)})}else D.mot(c,'LANCE-LE !',540,400,940,{max:330,k:clamp((t-lance)/.14),fill:'#fff',trait:'#060b16',ep:30,a:1-seg(t,G-.14,G-.02,'lin')})},
 // 8. typographie pure sur ambre
 duree(c,t){const a=t<H2?0:t<HA?1:2;D.fond(c,a==1?'#1b3f68':'#ffc02a',a==1?P.nuit:P.ambre,540,900,1200);const tt=[H14,H2,HA][a],k=clamp((t-tt)/.15);
  c.save();c.fillStyle=a==1?'#1870b0':'#e07f0c';const o=(t*120)%64;for(let y=0;y<34;y++)for(let x=0;x<19;x++){const X=x*64-o+(y%2)*32,Y=y*60-20,r=24*clamp(Math.abs(Y-900)/900-.18)*(1+.2*Math.sin(t*6+x));if(r>1){c.beginPath();c.arc(X,Y,r,0,TAU);c.fill()}}c.restore();
  if(a==2)D.rayons(c,t,540,840,{n:44,r0:420,col:'#121a24',a:.92,ep:1.2});else D.rayons(c,t,540,840,{n:24,r0:640,col:'#fff4cf',a:.7});
  const K=a==1?P.or:P.encre,dr=(t-tt)*26;if(a==0){D.mot(c,'14 H',540-dr,980,900,{max:560,k,fill:K});const q=clamp((t-w('formation')+.05)/.14);D.mot(c,'DE FORMATION',540+dr,1150,860,{max:190,k:q,fill:K})}
  if(a==1){D.mot(c,'2 JOURS',520+dr,900,860,{max:460,k,fill:K});const q=clamp((t-w('et',1)+.05)/.14);D.mot(c,'ET TU PASSES À',540-dr,1070,860,{max:170,k:q,fill:'#fff'})}
  if(a==2){c.fillStyle=P.ambre;c.beginPath();c.ellipse(540,840,620,300,-.08,0,TAU);c.fill();D.mot(c,'L’ACTION.',540,930,980,{max:380,k,fill:K});D.halo(c,540,840,300,'#ffffff',.25*(1-k))}}
};
const suite=[[0,'hook'],[A,'ecran'],[B,'idees'],[E,'declic'],[NO,'noir'],[I,'ia'],[S,'site'],[J,'projet'],[G,'duree']];
// déformation liquide aux passages : [début, coupe, fin, force]
const ondes=[[A-.1,A,A+.16,60],[X+.1,NO,NO,230],[S-.12,S,S+.18,170],[J-.12,J,J+.18,170]];
let tam;
F.canvas('film',(c,t)=>{if(t>Z+.75)return;const s=suite.filter(q=>t>=q[0]).at(-1)[1];let f=0;for(const[a,m,b,g]of ondes)if(t>=a&&t<b)f=g*(t<m?((t-a)/(m-a))**2:(1-(t-m)/(b-m))**2);
  if(!tam){tam=document.createElement('canvas');tam.width=1080;tam.height=1920}const o=f>1?tam.getContext('2d'):c,k=choc(t),q=D.cran(t,30);
  o.save();if(f>1)o.clearRect(0,0,1080,1920);o.translate(540+(rnd(q*3.1)-.5)*46*k,960+(rnd(q*5.7)-.5)*46*k);o.scale(1.03+.07*k,1.03+.07*k);o.rotate((rnd(q*7.3)-.5)*.03*k);o.translate(-540,-960);plan[s](o,t);o.restore();
  if(f>1){for(let y=0;y<1920;y+=6){const d=f*D.bruit(y*.006+t*9,1)+f*.35*Math.sin(y*.03+t*22);const h=Math.max(1,6+f*.03*Math.sin(y*.012+t*14));c.drawImage(tam,0,y,1080,6,d-f*.6,y,1080+f*1.2,h+1)}
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=clamp(f/420);for(let y=0;y<1920;y+=12)c.drawImage(tam,0,y,1080,12,-f*.9+f*D.bruit(y*.01+t*12,4),y,1080+f*1.8,13);c.restore()}
  // éclairs : un seul par passage, jamais plus de trois par seconde
  for(const[a,g,d]of[[B,.85,.2],[I,1,.26],[H14,.5,.14]])if(t>=a&&t<a+d){c.fillStyle=`rgba(255,250,235,${g*(1-(t-a)/d)**1.5})`;c.fillRect(0,0,1080,1920)}
  if(t>=X&&t<X+.067){c.save();c.globalCompositeOperation='difference';c.fillStyle='#fff';c.fillRect(0,0,1080,1920);c.restore()}
  const b=seg(t,X+.25,NO,'p2i');if(t<NO&&b>0){c.fillStyle=`rgba(255,250,235,${b})`;c.fillRect(0,0,1080,1920)}
});
F.text('pos',t=>{F.o.capY=t<B?1150:t<E?1165:t<I?862:t<S?1225:1165;return''});
F.k('fond0','o',0,.01,1,1,'lin');
const signature=F.cta(Z,'Réveille','ton niveau.',[540,840],{gap:.14,size:132});
export default F.build(world('fond0',P.nuit),canvas('film'),n('pos','abs',{}),...signature);
