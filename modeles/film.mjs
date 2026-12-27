// Point de départ d'un nouveau film : copier dans videos/<nom>/film.mjs à côté de script.json et timing.json.
import {Film,C,line,world,card,txt,check} from '../../kit/kit.mjs';
import timing from './timing.json';
const F=new Film(timing,{tones:[[0,'']]});
const premiere=timing.lines[1],fin=F.l('cta');
F.k('h1','s',0,.5,1.05,1).out('h1',premiere.s-.4);                              // accroche visible dès l'image 0
F.flood('m1',premiere.s-.35,540,900);F.o.tones.push([premiere.s-.05,'dk']);      // premier changement de monde
F.up('t1',premiere.s,.45).pop('c1',premiere.s+.3,.42,.6).tick('ok',premiere.s+.7).fx('pop',premiere.s+.35,480,.3);
F.out('t1',fin.s-.44).leave('c1',fin.s-.44,-1080);
const signature=F.cta(fin.s-.3,'Apprenez','à le faire.',[540,900]);
export default F.build(world('m0',C.cream),line('h1','Votre accroche',122,300,900,120,C.ink),world('m1',C.night),
  line('t1','Première idée',122,300,900,120,'#fff'),card('c1',122,620,800,220,{background:C.night3},txt(null,60,72,560,56,'#fff','Un exemple concret'),check('ok',660,70,80,C.amber,C.night)),...signature);
