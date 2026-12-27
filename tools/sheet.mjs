#!/usr/bin/env node
// Planche d'images : sheet.mjs <nom> <sortie.jpg> <colonnes> t1 t2 ...  (ou a:b:pas)
import {chromium} from 'playwright-core';import {execFileSync} from 'child_process';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const [,,name,out,cols,...a]=process.argv;let ts=[];for(const x of a){if(x.includes(':')){const[p,q,s]=x.split(':').map(Number);for(let t=p;t<q;t+=s)ts.push(t)}else ts.push(+x)}
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--allow-file-access-from-files']}),d=fs.mkdtempSync('/tmp/sh-');const N=Math.min(3,ts.length);
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:.35});p.on('pageerror',e=>console.log('ERREUR',e.message));await p.goto(`file://${R}/build/apercus/${name}.html?render`);await p.evaluate(()=>window.ready);for(let i=k;i<ts.length;i+=N){await p.evaluate(t=>seek(t),ts[i]);await p.screenshot({path:`${d}/${String(i).padStart(3,'0')}.png`})}}));await b.close();
execFileSync('ffmpeg',['-v','error','-y','-i',`${d}/%03d.png`,'-vf',`pad=iw+6:ih+6:3:3:color=0x888888,tile=${cols}x${Math.ceil(ts.length/cols)}`,'-frames:v','1','-q:v','4',out]);fs.rmSync(d,{recursive:true});
