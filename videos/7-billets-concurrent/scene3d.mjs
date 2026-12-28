// Plan 3D des billets : une fonction pure du temps. dessine(t) rend l'image de l'instant t.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {COUPURES,billet,site} from './billet.mjs';
import {instants} from './instants.mjs';
const {PI,sin,cos,abs,max,min,exp,floor}=Math,TAU=PI*2;
const rnd=i=>{const x=sin(i*127.1+311.7)*43758.5453;return x-floor(x)},cl=(x,a=0,b=1)=>max(a,min(b,x)),mx=(a,b,p)=>a+(b-a)*p;
const oC=p=>1-(1-cl(p))**3,iC=p=>cl(p)**3,ioC=p=>(p=cl(p))<.5?4*p**3:1-(-2*p+2)**3/2,oB=p=>{p=cl(p);return 1+2.2*(p-1)**3+1.2*(p-1)**2},rp=(t,a,b)=>cl((t-a)/(b-a));
const LX=1.4,LZ=.77,NX=10,NZ=2;
export function creer(cv,W=1080,H=1920){
 const I=instants,R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(35,W/H,.1,60);const pm=new T.PMREMGenerator(R);const env=pm.fromScene(new RoomEnvironment(),.04).texture;
 const hemi=new T.HemisphereLight('#ffffff','#d8cfc0',1.62),sun=new T.DirectionalLight('#fff4e4',1.75);sun.position.set(-3.5,9,-3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;Object.assign(sun.shadow.camera,{left:-5,right:5,top:6,bottom:-6,near:.5,far:22});S.add(hemi,sun);
 const tx=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x};
 // atlas : rangées 0-1 rectos, 2-3 versos, puis le site
 const atlas=tx(2048,2252,c=>{for(let k=0;k<4;k++){billet(c,k,k%2*1024,(k>>1)*563,1024,563);billet(c,k,k%2*1024,(2+(k>>1))*563,1024,563,true)}});
 const sit=tx(1536,1408,c=>site(c,1536,1408));
 const uvA=(k,v)=>{const u0=k%2/2,r=(k>>1)+(v?2:0);return[u0,1-(r+1)/4,.5,.25]};
 // table : surface laquée claire, reflets de fenêtre comme sur la photo
 const reflet=tx(1024,1024,c=>{c.fillStyle='#dcdcdc';c.fillRect(0,0,1024,1024);const g=c.createRadialGradient(512,470,60,512,512,560);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#c4c4c4');c.fillStyle=g;c.fillRect(0,0,1024,1024);c.filter='blur(7px)';c.fillStyle='#ffffff';c.save();c.translate(560,300);c.rotate(-.2);c.fillRect(-210,-70,190,46);c.fillRect(10,-70,190,46);c.restore()});
 const table=new T.Mesh(new T.PlaneGeometry(26,26),new T.MeshLambertMaterial({map:reflet}));table.rotation.x=-PI/2;table.receiveShadow=true;S.add(table);
 // ---- billets volants : une seule géométrie, recalculée à chaque image
 const MAX=900,nv=(NX+1)*(NZ+1);
 const couche=(map,side)=>{const g=new T.BufferGeometry(),p=new Float32Array(MAX*nv*3),q=new Float32Array(MAX*nv*3),u=new Float32Array(MAX*nv*2),ix=[];for(let n=0;n<MAX;n++)for(let a=0;a<NX;a++)for(let b=0;b<NZ;b++){const o=n*nv+a*(NZ+1)+b;ix.push(o,o+1,o+NZ+1,o+1,o+NZ+2,o+NZ+1)}g.setIndex(ix);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));g.setAttribute('uv',new T.BufferAttribute(u,2));const m=new T.Mesh(g,new T.MeshLambertMaterial({map,side,shadowSide:T.DoubleSide}));m.frustumCulled=false;m.castShadow=m.receiveShadow=true;S.add(m);return{p,q,u,g,m,n:0}};
 const recto=couche(atlas,T.FrontSide),verso=couche(atlas,T.BackSide),dos=couche(sit,T.BackSide);
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),P=new T.Vector3(),Sc=new T.Vector3(),v=new T.Vector3(),nn=new T.Vector3();
 const ecrit=(L,uv,flip,d)=>{if(L.n>=MAX)return;const o=L.n++*nv;let i=o;const b=d.b||0,on=d.on||0;for(let a=0;a<=NX;a++)for(let z=0;z<=NZ;z++,i++){const X=a/NX-.5,Z=z/NZ-.5,y=b*(X*X*4-.5)*.5+on*sin(X*7+(d.ph||0))*.09+(d.tw||0)*X*Z;const dy=(b*X*4+on*cos(X*7+(d.ph||0))*.63+(d.tw||0)*Z)/LX;
   v.set(X*LX*(1-abs(b)*.12),y,Z*LZ).applyMatrix4(M);nn.set(-dy,1,0).normalize().applyQuaternion(Q);L.p.set([v.x,v.y,v.z],i*3);L.q.set([nn.x,nn.y,nn.z],i*3);const U=flip?.5-X:X+.5;L.u[i*2]=uv[0]+uv[2]*U;L.u[i*2+1]=uv[1]+uv[3]*(.5-Z)}};
 /** d : p position, r rotation xyz, b courbure, on ondulation, s échelle, k coupure, tuile = rectangle uv du site au dos */
 const pose=d=>{E.set(d.r[0],d.r[1],d.r[2],'YXZ');Q.setFromEuler(E);P.set(...d.p);Sc.setScalar(d.s??1);M.compose(P,Q,Sc);ecrit(recto,uvA(d.k,0),false,d);if(d.tuile)ecrit(dos,d.tuile,true,d);else ecrit(verso,uvA(d.k,1),true,d)};
 // ---- liasses
 const tranche=COUPURES.map((q,k)=>tx(512,128,c=>{for(let i=0;i<64;i++){const s=rnd(i+k*70);c.fillStyle=s<.35?q.a:s<.6?q.b:s<.85?'#f3ecdd':q.d;c.globalAlpha=.75+.25*rnd(i*3);c.fillRect(0,i*2,512,2);c.globalAlpha=.35;c.fillStyle='#3a2a1a';c.fillRect(0,i*2+1.4,512,.6);for(let j=0;j<5;j++){c.globalAlpha=.3*rnd(i*9+j);c.fillStyle=j%2?q.d:'#fff';c.fillRect(rnd(i*5+j)*512,i*2,60*rnd(i+j*7),2)}}c.globalAlpha=1}));
 const elast=new T.MeshLambertMaterial({color:'#d9a441'});
 const liasse=(k,h=.26,pap)=>{const G=new T.Group(),g=new T.BoxGeometry(LX,h,LZ,28,8,6),a=g.attributes.position,r0=k*37;
   for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i),e=(y/h+.5),pin=pap?0:exp(-((x/.16)**2)),lay=floor(e*8);const end=abs(x)>LX/2-.01,sd=abs(z)>LZ/2-.01;y=(e*h)*(1-.2*pin)+.07*pin*e*0+(e>.4?.03*(x*x)*2*e:0);if(end)x+=(rnd(lay+r0)-.5)*.045;if(sd)z+=(rnd(lay*3+r0)-.5)*.03-(z>0?1:-1)*.025*pin;a.setXYZ(i,x,y,z)}g.computeVertexNormals();
   const sm=new T.MeshLambertMaterial({map:tranche[k]}),t=atlas.clone();const q=uvA(k,0);t.offset.set(q[0],q[1]);t.repeat.set(q[2],q[3]);t.needsUpdate=true;const top=new T.MeshLambertMaterial({map:t});const m=new T.Mesh(g,[sm,sm,top,sm,sm,sm]);m.castShadow=m.receiveShadow=true;G.add(m);
   const bw=pap?.42:.035,bh=h*(pap?1.02:.82)+.012,b=new T.Mesh(new T.BoxGeometry(bw,bh,LZ+(pap?.02:-.03),pap?1:1,1,1),pap??elast);b.position.set(pap?0:.01,bh/2,0);b.rotation.y=pap?0:.05;b.castShadow=true;G.add(b);
   if(!pap){const c=b.clone();c.rotation.y=-.07;c.position.x=-.02;G.add(c)}G.userData={h,m,bande:[...G.children].slice(1)};S.add(G);return G};
 // ---- rouleaux
 const spirale=COUPURES.map((q,k)=>tx(256,256,c=>{c.fillStyle='#efe6d4';c.fillRect(0,0,256,256);for(let i=0;i<26;i++){c.strokeStyle=[q.a,'#fff8ea',q.d,q.b][i%4];c.lineWidth=3;c.beginPath();for(let a=0;a<=TAU+.1;a+=.12){const r=8+(i+a/TAU)*4.6+1.6*sin(a*3+i);c.lineTo(128+cos(a)*r,128+sin(a)*r)}c.stroke()}c.fillStyle='#4a3520';c.beginPath();c.arc(128,128,9,0,TAU);c.fill()}));
 const rouleau=k=>{const G=new T.Group(),r=.21,L=.86,t=atlas.clone(),q=uvA(k,rnd(k+3)>.5?1:0);t.center.set(0,0);t.rotation=0;t.offset.set(q[0],q[1]);t.repeat.set(q[2],q[3]);t.needsUpdate=true;const g=new T.CylinderGeometry(r,r,L,40,6),a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i),f=1-.11*exp(-((y/.1)**2));a.setX(i,a.getX(i)*f);a.setZ(i,a.getZ(i)*f*1.0)}
   // le grand côté du billet s'enroule autour du rouleau
   g.computeVertexNormals();const cap=new T.MeshLambertMaterial({map:spirale[k]});const m=new T.Mesh(g,[new T.MeshLambertMaterial({map:t}),cap,cap]);m.castShadow=m.receiveShadow=true;G.add(m);
   for(const d of[-.02,.025]){const b=new T.Mesh(new T.TorusGeometry(r*.9,.014,8,40),elast);b.rotation.x=PI/2+d*4;b.position.y=d;b.castShadow=true;G.add(b)}S.add(G);G.userData={r};return G};
 const K9=[0,0,1,1,1,1,2,1,1],st=K9.map((k,i)=>{const g=liasse(k);return{g,i,k,x:-1.62+i*.405,z:-1.0-.07*sin(i*1.3)+(i<2?.12:0),y:.13+.012*i,ry:PI/2+.2+.05*sin(i*2.1)}});
 const RO=[[2,-1.35,1.32,.1],[2,-.72,1.62,.02],[2,-.12,1.18,.2],[2,.52,.98,1.15],[3,1.12,1.2,-.5],[3,1.62,1.42,-.62],[2,.32,1.95,1.35]].map(([k,x,z,a],i)=>({g:rouleau(k),k,x,z,a,i}));
 const papier=n=>new T.MeshLambertMaterial({map:tx(256,512,c=>{c.fillStyle='#1870b0';c.fillRect(0,0,256,512);c.fillStyle='#ffd666';c.fillRect(0,0,12,512);c.fillRect(244,0,12,512);c.save();c.translate(128,256);c.rotate(PI/2);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='800 104px Bric';c.fillText('JOUR '+n,0,8);c.restore()})});
 const jours=[1,2].map(n=>({g:liasse(n==1?1:2,.5,papier(n)),n}));
 const orbe=new T.Mesh(new T.SphereGeometry(.42,48,32),new T.MeshStandardMaterial({color:'#f2a900',roughness:.3,metalness:.0,envMap:env,envMapIntensity:.38}));orbe.castShadow=true;S.add(orbe);
 const anneaux=[0,1,2].map(()=>{const m=new T.Mesh(new T.RingGeometry(.94,1,64),new T.MeshBasicMaterial({color:'#ffd666',transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.012;S.add(m);return m});
 // ---- caméra : [instant, position, cible]
 const CAM=[[0,[.25,9.6,5.6],[0,0,.32]],[I.part,[0,8.9,4.6],[0,0,.25]],[I.part+.9,[-.3,9.6,5.4],[.1,0,.1]],[I.carte+.3,[0,10.4,3.4],[0,0,.2]],[I.fin1,[0,10,3.4],[0,0,.2]],[I.billet,[0,7.6,5.6],[0,0,.55]],[I.fois,[.3,7.2,5.6],[.1,0,.55]],[I.comp,[0,6.6,5.2],[0,0,.5]],[I.reste+.5,[-.35,6.2,4.9],[0,0,.5]],[I.mur,[0,10.6,1],[0,0,.96]],[I.finSite,[0,10.6,1],[0,0,.96]],[I.h14,[-.3,7.4,6.6],[0,.2,.2]],[I.j2+.3,[.3,7.2,6.4],[0,.2,.2]],[I.pluie+.3,[0,9.4,5],[0,0,.4]],[I.methode,[0,10.2,2.4],[0,0,.4]],[I.cta+1,[0,10.4,1.6],[0,0,.4]]];
 const camera=t=>{let i=0;while(i<CAM.length-2&&t>=CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1],p=ioC(rp(t,a[0],b[0]));cam.position.set(...a[1].map((x,j)=>mx(x,b[1][j],p)));let se=0;for(const[u,g]of[[I.h14+.02,.09],[I.j2+.02,.08],[I.part,.05],[I.comp+.02,.04]])if(t>u&&t<u+.4)se+=g*exp(-(t-u)*12)*sin((t-u)*75);cam.position.y+=se;cam.lookAt(...a[2].map((x,j)=>mx(x,b[2][j],p)))};
 // couleurs de la table
 const TC=[[0,'#f1efea'],[I.fin1-.1,'#f1efea'],[I.fin1+.35,'#14304f'],[I.finSite-.1,'#14304f'],[I.finSite+.4,'#f6e3b4'],[I.pluie-.25,'#f6e3b4'],[I.pluie+.3,'#f1ece0'],[99,'#f1ece0']].map(([t,c])=>[t,new T.Color(c)]),col=new T.Color();
 // tourbillon de départ : un billet quitte (x,y,z) à l'instant a et file vers le haut à droite
 const file=(x,y,z,a,i,t)=>{const u=(t-a)/1.05;if(u>=1)return null;const w=iC(u)*.65+.35*u*u,l=sin(u*PI);return{p:[x+w*(7.4+rnd(i)*2-x*.6)-l*.9*(.4+rnd(i*3)),y+oC(u*1.6)*(1.1+1.6*rnd(i*7))+w*1.6,z-w*(5.2+rnd(i*5)*2+z*.5)+l*1.1*(rnd(i*11)-.2)],r:[u*(2+5*rnd(i*13)),PI/2*(1-u)+u*3*rnd(i*17),u*(3+5*rnd(i*19))],b:.5*sin(u*9+i),on:.7*min(1,u*4)*sin(t*17+i),ph:i}};
 // chute flottante vers le sol
 const chute=(x,z,ry,a,d,i,t,h=7)=>{const u=rp(t,a,a+d),e=1-u;return{p:[x+sin(e*5+i)*.55*e,.02+.0016*(i%60)+h*e**1.5,z+cos(e*4+i)*.4*e],r:[sin(e*7+i)*1.3*min(1,e*3),ry+e*2.4*(rnd(i)-.5),cos(e*8+i*2)*1.4*min(1,e*3)],b:.1*rnd(i*5)+.45*min(1,e*3)*sin(t*9+i),on:.5*min(1,e*3)*sin(t*12+i),ph:i}};
 const GR=.76,cols=3,rows=5;
 function billets(t){
  // 1. pluie d'ouverture, puis départ
  if(t<I.carte+.2)for(let i=0;i<64;i++){const sg=i%2?1:-1,x=(i%4<2?sg*(1.35+rnd(i)*.95):(rnd(i)-.5)*4.6),z=-3.6+rnd(i*3+1)*7.4,ry=rnd(i*7)*TAU,k=[2,1,2,0,3][i%5],a=-1.15+i*.037,q=I.part+.05+rnd(i*23)*.75;if(t<q){const d=chute(x,z,ry,a,.95,i,t);d.p[1]+=.03;pose({...d,k})}else{const f=file(x,.05,z,q,i,t);if(f)pose({...f,k})}}
  // billets arrachés aux liasses
  if(t>I.part-.1&&t<I.carte+.4)for(const s of st)for(let j=0;j<20;j++){const a=depart(s.i)+j*.027,f=t>a&&file(s.x,.3*(1-j/20)+.1,s.z,a,s.i*31+j,t);if(f)pose({...f,k:s.k})}
  // le dernier billet : il se retourne vers la caméra et devient l'écran de recherche
  if(t>I.part+.5&&t<I.carte){const u=rp(t,I.part+.55,I.carte),e=ioC(u);pose({p:[mx(.35,0,e),mx(.03,4.6,e),mx(.5,1.28,e)],r:[.31*e,mx(PI/2+.4,0,e),0+PI/2*iC(rp(t,I.carte-.24,I.carte))],b:.25*(1-e),on:.35*sin(u*PI)*sin(t*14),k:2,s:mx(1,1.0,e)})}
  // 2. un billet se dépense
  if(t>I.fin1&&t<I.fois+1){const a=I.billet-.5;if(t<I.depense){const d=chute(0,.45,.12,a,.6,3,t,5);d.p[1]+=.1;pose({...d,b:d.b+.12,k:2,s:1.7})}else{const u=(t-I.depense)/.95,w=iC(u);if(u<1)pose({p:[w*5.5+.1*u,.12+sin(min(1,u*1.2)*PI)*.9+w*1.2,.45-w*2.6],r:[u*3.5,.12+u*1.2,-u*5],b:.15*(1-u)+.9*sin(u*PI),on:sin(t*18),k:2,s:1.7})}}
  // 3. le vent emporte les billets, la bille reste ; les mêmes billets reviennent former le mur
  if(t>I.vent-.2&&t<I.reste+.75)for(let i=0;i<90;i++){const a=I.vent+rnd(i*3)*1.35,u=(t-a)/.85;if(u<0||u>1)continue;const dy=rnd(i*5),z=-3.2+7.5*rnd(i*7),pr=abs(z-.5)<.75&&dy<.35;pose({p:[mx(-4.6,4.8,u),.35+dy*2.1+sin(u*7+i)*.25+(pr?1:0)*.75*exp(-(((u-.49)*5)**2)),z-u*.9],r:[t*5+i,i,t*7*(rnd(i)+.4)+i],b:.5*sin(t*9+i),on:.8*sin(t*13+i),ph:i,k:i%4})}
  if(t>I.mur-1.1&&t<I.finSite+.75)for(let i=0;i<cols*rows;i++){const c=i%cols,r=floor(i/cols),a=I.mur-.95+.045*((i*7)%15),u=oC(rp(t,a,a+.8)),e=1-u,fl=I.site+.05+(c+r)*.085,f=ioC(rp(t,fl,fl+.5)),q=I.finSite-.12+.02*((i*4)%15),o=rp(t,q,q+.6),ec=1+.05*(1-oC(rp(t,fl+.3,fl+.8)));
    const X=(c-1)*LX*GR*ec,Z=-.05+(r-2)*LZ*GR*ec+.0,sg=i%2?1:-1;const d={p:[X+e*sg*4.6,.9+sin(f*PI)*.75+e*1.6*rnd(i),Z+e*(3+3*rnd(i*3))],r:[e*4*sg,e*3*rnd(i),e*5+PI*f],b:.22*(1-f)*(1-u*.7)+.5*sin(f*PI)*.35,on:e*.8*sin(t*13+i),ph:i,k:[2,1,3,0][(i*3+r)%4],s:GR,tuile:[c/cols,1-(r+1)/rows,1/cols,1/rows]};
    if(o>0){const w=iC(o)*.7+.3*o,n=i%2;d.p=[mx(d.p[0],n?.8:-.8,w),mx(.9,.35,w)+sin(o*PI)*1.3,mx(d.p[2],.45,w)];d.r=[d.r[0]+o*TAU*sg,o*2.2,d.r[2]+PI*o];d.on=sin(o*PI)*.9}if(o<1)pose(d)}
  // 4. l'avalanche, puis l'ordre
  if(t>I.pluie-.4)for(let i=0;i<260;i++){const ga=2.39996*i,ra=3.9*Math.sqrt((i+.5)/260),x=cos(ga)*ra*.72,z=.45+sin(ga)*ra*1.12,ry=rnd(i*7)*TAU,a=I.pluie-.35+rnd(i*9)*1.15,k=[2,1,2,3,0,2][i%6];if(t<a)continue;let d={...chute(x,z,ry,a,.62,i,t,7),k};
    const li=i%4,m=I.methode-.05+li*.13+rnd(i*21)*.16,u=ioC(rp(t,m,m+.5));if(u>=1)continue;if(u>0){const X=(rnd(i*31)-.5)*2.1,Z=I.lignes[li];d={...d,p:[mx(d.p[0],X,u),mx(d.p[1],.4,u)+sin(u*PI)*(.8+rnd(i)),mx(d.p[2],Z,u)],r:[d.r[0]+sin(u*PI)*2,mx(ry,ry>PI?TAU:0,u),d.r[2]+sin(u*PI)*3],s:mx(1,.62,u)}}pose(d)}
 }
 const depart=i=>I.part-.02+.055*i;
 const image=t=>{camera(t);let i=0;while(i<TC.length-2&&t>=TC[i+1][0])i++;col.copy(TC[i][1]).lerp(TC[i+1][1],ioC(rp(t,TC[i][0],TC[i+1][0])));table.material.color.copy(col);S.background=col;
  const nuit=ioC(rp(t,I.fin1-.1,I.fin1+.35))*(1-ioC(rp(t,I.finSite-.1,I.finSite+.4)));hemi.intensity=1.62-.3*nuit;sun.intensity=1.75+.5*nuit;
  for(const s of st){const a=depart(s.i),h=1-rp(t,a,a+.56),g=s.g;g.visible=h>.02&&t<I.carte;const ar=oB(rp(t,-.5+s.i*.05,-.1+s.i*.05)),fr=t<a?.012*sin(t*30+s.i)*exp(-abs(t-(.3+s.i*.12))*14):0;g.position.set(s.x,s.y+.17+fr*3,s.z);g.rotation.set(0,s.ry,0,'YXZ');g.rotateX(-.44+fr);g.scale.set(1,max(.02,h),1);g.userData.bande.forEach((b,j)=>{const u=rp(t,a-.05,a+.09);b.visible=u<1;b.scale.set(1,1+2*u,1+1.6*u);b.position.y=.11+u*.9})}
  for(const r of RO){const a=I.part+.12+r.i*.07,u=max(0,t-a),d=u*u*6.5+u*.6,g=r.g,ta=oC(u*4),an=r.a+(0-r.a)*ta*.8+.004*sin(t*5+r.i);g.visible=d<7;g.position.set(r.x+d,r.g.userData.r*1.0+(u>0?.06*abs(sin(d*4)):0),r.z-d*.12);g.rotation.set(0,0,0);g.rotation.order='YXZ';g.rotation.y=an;g.rotateX(PI/2);g.rotateY(-.6+r.i*1.7-d/r.g.userData.r)}
  // la bille : elle tombe, rebondit, reste
  {const u=t-I.comp;orbe.visible=t>I.comp-.32&&t<I.finOrbe+.5;let y=.42;if(u<0)y=.42+6*(1-((u+.32)/.32)**2);else for(const[a,b,h]of[[0,.42,.95],[.42,.7,.34],[.7,.88,.1]])if(u>=a&&u<b){const p=(u-a)/(b-a);y=.42+h*4*p*(1-p)}const q=exp(-abs(u)*26)*.3+exp(-abs(u-.42)*30)*.13,o=iC(rp(t,I.finOrbe,I.finOrbe+.5)),re=.05*exp(-abs(t-I.reste-.08)*10);orbe.scale.set(1+q*.6+re,1-q+re,1+q*.6+re);orbe.position.set(0,y-.42*q+o*9,.5-o*3.2)}
  anneaux.forEach((m,j)=>{const u=j<2?rp(t,I.comp+j*.42,I.comp+j*.42+.8):rp(t,I.reste+.05,I.reste+.95);m.visible=u>0&&u<1;m.scale.setScalar(.4+oC(u)*1.5);m.position.z=.5;m.material.opacity=.8*(1-u)});
  for(const j of jours){const a=j.n==1?I.h14:I.j2,u=rp(t,a-.3,a),q=t>a?.16*exp(-(t-a)*13)*cos((t-a)*30):0,o=iC(rp(t,I.pluie+.75,I.pluie+1.1)),g=j.g;g.visible=t>a-.3&&t<I.pluie+1.15;g.position.set((j.n==1?-.8:.8),(1-u*u)*8-o*.9,.55+(j.n==1?-.12:.12));g.rotation.set((1-u)*.6,PI/2+(j.n==1?.13:-.1)+(1-u)*1.2,0);g.scale.set(1.5*(1+q*.4),1.5*(1-q),1.75*(1+q*.4))}
  recto.n=verso.n=dos.n=0;billets(t);for(const L of[recto,verso,dos]){L.g.setDrawRange(0,L.n*NX*NZ*6);for(const a of['position','normal','uv'])L.g.attributes[a].needsUpdate=true;L.m.visible=L.n>0}
  R.render(S,cam)};
 /** sous-images de flou de mouvement : davantage quand les billets filent */
 const finesse=t=>[[I.part+.1,I.carte,6],[I.fin1,I.billet+.2,5],[I.finOrbe,I.finOrbe+.5,4],[I.depense-.1,I.fois+.9,6],[I.vent-.1,I.reste+.75,9],[I.mur-1.1,I.mur+.1,6],[I.site,I.site+1.2,5],[I.finSite-.15,I.h14+.35,6],[I.pluie-.35,I.pluie+1.6,6],[I.methode-.05,I.methode+1.2,6]].reduce((m,[a,b,n])=>t>=a&&t<b?max(m,n):m,2);
 return{image,finesse}}
