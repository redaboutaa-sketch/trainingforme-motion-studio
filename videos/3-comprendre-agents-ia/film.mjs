// Film 3 : première scène isométrique du studio (scene.mjs, écrite avant le kit), branchée sur l'interface commune.
import * as S from './scene.mjs';import {txt,C} from '../../kit/kit.mjs';
S.tree.kids.push(txt('ctV',240,1218,600,30,C.mute,'Voix générée par IA',{textAlign:'center',fontWeight:500}));S.byEl.ctV={o:[['ctV','o',27.5,27.8,0,1,'lin']]};
const p=(t,f,g)=>['pop',t,f,g],w=(...a)=>['whoosh',...a];
const sfx=[p(.44,420,.22),['keys',.97,.68],w(1.98,.5,.22),p(2.24,300,.34),w(2.45,.7,.3,120,2500),...[3.46,3.84,4.2].map((h,i)=>p(h,520+i*110,.34)),w(4.8,.5,.22,400,6000,-.4),p(4.99,380,.26),['keys',6.72,1.35],['click',8.27,.45],w(8.6,.6,.24),
 ...[[8.95,260],[10.42,560],[10.82,640],[11.2,740],[12.15,260]].map(([a,f])=>p(a,f,.28)),w(10.45,.7,.13,200,2200,.3),w(12.2,.7,.13,200,2200,-.3),...[[9.5,700],[9.76,760],[10.02,820],[12.6,760],[12.9,760]].map(([a,f])=>p(a,f,.16)),['buzz',12.74,.14],
 w(14.55,.8,.2,250,3500,-.5),w(15.1,.8,.24,250,4500,.5),['ding',15.6],w(16.2,.5,.28,150,4000),['click',18.98,.6],['click',28.76,.5],['ding',19.08,[78,81,86],.12],w(19.72,.75,.32,120,3000),p(20.5,330,.32),p(21.54,392,.32),p(22.34,440,.32),w(22.8,.4,.22),p(22.98,200,.42),w(24.3,.6,.26,150,3000),w(26.6,.5,.18,500,6000),p(27,587,.36),['ding',27.02,[74,78,81,86],.11],p(27.4,440,.2)];
let last=null;const paint=t=>{const $=i=>document.getElementById(i),x=S.texts(t);for(const i in x)if($(i).textContent!==x[i])$(i).textContent=x[i];const c=S.capHTML(S.caption(t));if(c!==last){$('cap').innerHTML=c;last=c}S.drawDial($('dial').getContext('2d'),t);S.drawIso($('iso').getContext('2d'),t)};
export default {T:S.T,tree:S.tree,byEl:S.byEl,styleOf:S.styleOf,css:S.css,paint,sfx};
