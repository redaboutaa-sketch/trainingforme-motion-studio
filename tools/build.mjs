#!/usr/bin/env node
// Construit un film : build/<nom>/ (projet HyperFrames) et build/<nom>/apercu.html (aperçu autonome, window.seek)
import esbuild from 'esbuild';import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),name=process.argv[2].replace(/\/$/,'').split('/').pop(),V=`${R}/videos/${name}`,O=`${R}/build/${name}`;
const gsap=process.env.TFM_GSAP||`${R}/node_modules/gsap/dist/gsap.min.js`;
fs.mkdirSync(O+'/assets/fonts',{recursive:true});for(const f of fs.readdirSync(R+'/fonts'))fs.copyFileSync(`${R}/fonts/${f}`,`${O}/assets/fonts/${f}`);fs.copyFileSync(gsap,O+'/assets/gsap.min.js');if(fs.existsSync(V+'/mix.wav'))fs.copyFileSync(V+'/mix.wav',O+'/assets/mix.wav');
if(fs.existsSync(O+'/plan.mp4'))fs.copyFileSync(O+'/plan.mp4',O+'/assets/plan.mp4');
const entry=`import F from '${V}/film.mjs';import * as K from '${R}/kit/kit.mjs';`;
const b=async(c,o)=>(await esbuild.build({stdin:{contents:entry+c,resolveDir:R},bundle:true,write:false,charset:'utf8',legalComments:'none',...o})).outputFiles[0].text;
const tmp=O+'/.n.mjs';fs.writeFileSync(tmp,await b(`export const html=F.tree.kids.map(K.toHTML).join('\\n'),css=(F.css??K.css)(f=>'assets/fonts/'+f),T=F.T,sfx=F.sfx;`,{format:'esm',platform:'node'}));
const m=await import(pathToFileURL(tmp).href+'?'+Date.now());fs.rmSync(tmp);fs.writeFileSync(V+'/sfx.json',JSON.stringify(m.sfx));
fs.writeFileSync(O+'/assets/film.js',await b('window.TFM={F,K};',{format:'iife'}));
const st=m.css.replace('#stage{','#stage{position:relative;width:1080px;height:1920px;')+'body{margin:0}',title=JSON.parse(fs.readFileSync(V+'/script.json')).title,T=m.T;
const stage=`<div id="stage" data-composition-id="main" data-start="0" data-duration="${T}" data-width="1080" data-height="1920" data-fps="30" data-motion-blur="on">\n${m.html}\n`;
fs.writeFileSync(O+'/index.html',`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${title}</title><style>${st}</style></head><body>
${stage}${fs.existsSync(O+"/plan.mp4")?`<video id="plan" src="assets/plan.mp4" muted playsinline data-start="0" data-duration="${T}" data-track-index="0" style="position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:0"></video>`:""}<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${T}" data-track-index="9"></audio></div>
<script src="assets/gsap.min.js"></script><script src="assets/film.js"></script><script>
const {F,K}=TFM,tl=gsap.timeline({paused:true}),$=i=>document.getElementById(i);
const css=(p,v,e)=>({x:{x:v},y:{y:v},yp:{yPercent:v},s:{scale:v},sx:{scaleX:v},sy:{scaleY:v},r:{rotation:v},o:{autoAlpha:v},l:{left:v},t:{top:v},w:{width:v},h:{height:v},br:{borderRadius:v},bg:{backgroundColor:v},co:{color:v},do:{strokeDashoffset:v},cr:{clipPath:'circle('+v+'px at '+(e.cx?e.cx[0][4]:0)+'px '+(e.cy?e.cy[0][4]:0)+'px)'}})[p];
for(const id in F.byEl){const e=F.byEl[id];for(const p in e){if(p==='cx'||p==='cy')continue;gsap.set($(id),css(p,e[p][0][4],e));for(const [,,a,b,f,t,z] of e[p])tl.fromTo($(id),css(p,f,e),{...css(p,t,e),duration:b-a,ease:K.GSAP_EASE[z],immediateRender:false,overwrite:false},a)}}
tl.to({},{duration:${T}},0);tl.eventCallback('onUpdate',()=>F.paint(tl.time()));F.paint(0);window.__timelines=window.__timelines||{};window.__timelines['main']=tl;</script></body></html>`);
fs.mkdirSync(R+'/build/apercus',{recursive:true});fs.writeFileSync(`${R}/build/apercus/${name}.html`,(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${title}</title><style>${st}</style></head><body>${stage}${fs.existsSync(O+"/plan")?`<img id="plan" style="position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:0">`:""}</div><script src="assets/film.js"></script><script>
const {F}=TFM;window.seek=t=>{for(const id in F.byEl)Object.assign(document.getElementById(id).style,F.styleOf(id,t));F.paint(t);const p=document.getElementById('plan');if(p){p.src='../${name}/plan/'+String(Math.min(Math.round(F.T*30)-1,Math.round(t*30))).padStart(5,'0')+'.jpg';return p.decode().catch(()=>0)}};
window.ready=Promise.all(['800 100px Bric','700 40px Int'].map(f=>document.fonts.load(f))).then(()=>{seek(0);if(!location.search.includes('render')){const a=new Audio('assets/mix.wav');document.body.onclick=()=>a.paused?a.play():a.pause();(function f(){seek(Math.min(F.T,a.currentTime));requestAnimationFrame(f)})()}});</script></body></html>`).replaceAll('assets/',`../${name}/assets/`));
console.log(name,T+' s');
