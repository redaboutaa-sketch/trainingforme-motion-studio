// Instants communs au plan 3D et à l'habillage, tous lus dans la voix.
import timing from './timing.json';
const nm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,''),w=(s,i=0)=>timing.words.filter(q=>nm(q.w).startsWith(s))[i].s,l=id=>timing.lines.find(q=>q.id===id);
export const instants={part:w('partent')-.05,carte:l('pourquoi').s-.02,fin1:l('depense').s-.45,billet:w('billet',1)-.02,depense:w('depense'),fois:w('fois'),comp:w('competence')+.05,vent:w('elle')-.1,reste:w('reste'),
 finOrbe:l('site').s-.35,mur:w('apprenez')+.15,site:w('site')-.12,finSite:l('duree').s-.45,h14:w('14')+.02,j2:w('2')+.02,pluie:l('fortune').s-.1,methode:l('methode').s+.05,cta:l('cta').s-.42,lignes:[-1.19,-.6,-.01,.57],T:timing.dur};
