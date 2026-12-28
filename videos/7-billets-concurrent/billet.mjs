// Billets fictifs TrainingForMe : dessin original. Ni drapeau, ni carte, ni monument, ni nom de monnaie : seuls la couleur et le chiffre évoquent l'argent.
const TAU=Math.PI*2,rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const COUPURES=[{n:'10',a:'#e0644f',b:'#f6c9b8',d:'#8f2a22',m:'bulle'},{n:'20',a:'#3f86c4',b:'#c5ddf0',d:'#123f74',m:'curseur'},{n:'50',a:'#e08a3a',b:'#fbdcae',d:'#8a3f0c',m:'fenetre'},{n:'100',a:'#4f9d5d',b:'#cfe8c4',d:'#14532d',m:'repere'}];
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
export function motif(c,m,x,y,s,col,fond){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=c.strokeStyle=col;c.lineWidth=7;c.lineJoin=c.lineCap='round';
  if(m==='fenetre'){rr(c,-62,-48,124,96,12);c.stroke();c.beginPath();c.moveTo(-62,-22);c.lineTo(62,-22);c.stroke();for(const i of[0,1,2]){c.beginPath();c.arc(-46+i*15,-35,4.5,0,TAU);c.fill()}rr(c,-46,-8,42,40,5);c.fill();for(const i of[0,1,2]){rr(c,8,-8+i*15,40-i*8,8,4);c.fill()}}
  if(m==='curseur'){c.beginPath();c.moveTo(-34,-54);c.lineTo(-34,40);c.lineTo(-10,18);c.lineTo(8,56);c.lineTo(28,46);c.lineTo(10,10);c.lineTo(42,8);c.closePath();c.fill()}
  if(m==='bulle'){rr(c,-58,-46,116,78,26);c.fill();c.beginPath();c.moveTo(-24,26);c.lineTo(-34,58);c.lineTo(10,28);c.fill();c.fillStyle=fond;for(const i of[-1,0,1]){c.beginPath();c.arc(i*28,-7,8,0,TAU);c.fill()}}
  if(m==='repere'){c.beginPath();c.arc(0,-16,42,Math.PI*.85,Math.PI*.15);c.lineTo(0,62);c.closePath();c.fill();c.fillStyle=fond;c.beginPath();c.arc(0,-16,17,0,TAU);c.fill()}c.restore()}
/** recto ou verso d'un billet dans le rectangle x,y,w,h */
export function billet(c,k,x,y,w,h,verso=false){const q=COUPURES[k];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);c.scale(w/1000,h/550);
  let g=c.createLinearGradient(0,0,1000,0);if(verso)g.addColorStop(0,q.a),g.addColorStop(.5,q.b),g.addColorStop(1,q.a);else g.addColorStop(0,q.a),g.addColorStop(.2,q.b),g.addColorStop(.52,q.a),g.addColorStop(.74,'#f7f1e4'),g.addColorStop(1,'#f3ecdd');c.fillStyle=g;c.fillRect(0,0,1000,550);
  // guillochis
  c.lineWidth=1.6;for(let i=0;i<34;i++){c.strokeStyle=i%2?q.d+'40':'#ffffff70';c.beginPath();for(let X=0;X<=(verso?1000:760);X+=12){const Y=275+(i-17)*17+Math.sin(X*.011+i*.32)*38*Math.cos(X*.004+k)+Math.sin(X*.03+i)*6;X?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}
  const cx=verso?500:430;for(let i=0;i<30;i++){c.strokeStyle=q.d+'55';c.save();c.translate(cx,275);c.rotate(i/30*Math.PI);c.beginPath();c.ellipse(0,0,205,96,0,0,TAU);c.stroke();c.restore()}
  c.fillStyle=q.b;c.beginPath();c.arc(cx,275,118,0,TAU);c.fill();c.strokeStyle=q.d;c.lineWidth=5;c.beginPath();c.arc(cx,275,118,0,TAU);c.stroke();c.beginPath();c.arc(cx,275,106,0,TAU);c.lineWidth=2;c.stroke();motif(c,q.m,cx,278,1.12,q.d,q.b);
  c.textBaseline='alphabetic';c.fillStyle=q.d;const F=s=>`800 ${s}px Bric`;c.textAlign='left';
  c.font=F(q.n.length>2?150:178);c.fillText(q.n,34,182);if(verso){c.textAlign='right';c.fillText(q.n,966,506)}
  else{c.save();c.fillStyle=q.d;c.textAlign='right';c.font=F(q.n.length>2?104:122);c.fillText(q.n,960,508);c.font='700 25px Int';c.fillText('TrainingForMe',958,62);c.font='600 19px Int';c.fillText('BILLET FICTIF',958,92);c.restore();
    // bande irisée
    g=c.createLinearGradient(0,0,0,550);['#dfe7ee','#b9cfe0','#f4e4c2','#cfd9ea','#e9f0f2','#b8d8d0','#eceff3'].forEach((s,i)=>g.addColorStop(i/6,s));c.fillStyle=g;c.globalAlpha=.9;c.fillRect(712,0,58,550);c.globalAlpha=1;for(let i=0;i<4;i++)motif(c,q.m,741,72+i*136,.3,q.d+'99','#fff')}
  c.fillStyle=q.d;c.textAlign='left';c.font='700 22px Int';c.fillText('TFM '+(140227+k*31)+' 0'+k,40,516);
  for(let i=0;i<13;i++){c.fillStyle=q.d+'aa';c.fillRect(verso?300+i*32:120+i*14,verso?528:0,verso?18:6,verso?10:20)}
  c.strokeStyle='#ffffffb0';c.lineWidth=10;c.strokeRect(0,0,1000,550);c.restore()}
/** Site fictif montré au dos des billets */
export function site(c,W,H){const r=(x,y,w,h,q,f)=>{c.fillStyle=f;rr(c,x,y,w,h,q);c.fill()};c.fillStyle='#fff';c.fillRect(0,0,W,H);c.save();c.scale(W/1000,H/916);
  c.fillStyle='#ece7de';c.fillRect(0,0,1000,74);['#d7a29a','#e6cf95','#a9c9ae'].forEach((s,i)=>{c.fillStyle=s;c.beginPath();c.arc(44+i*36,37,12,0,TAU);c.fill()});r(180,16,640,42,21,'#fff');c.fillStyle='#5d6876';c.font='600 24px Int';c.textAlign='center';c.fillText('votre-entreprise.fr',500,46);
  const g=c.createLinearGradient(0,74,1000,560);g.addColorStop(0,'#1870b0');g.addColorStop(1,'#0c1726');c.fillStyle=g;c.fillRect(0,74,1000,470);
  c.textAlign='left';c.fillStyle='#fff';c.font='800 96px Bric';c.fillText('Votre métier,',56,220);c.fillStyle='#ffd666';c.fillText('en ligne.',56,322);c.fillStyle='#bed7e9';c.font='600 30px Int';c.fillText('Artisan, commerce, indépendant',58,384);r(56,420,352,78,20,'#f2a900');c.fillStyle='#121a24';c.font='800 32px Int';c.fillText('Demander un devis',78,470);
  c.save();c.translate(800,310);c.fillStyle='#ffffff18';c.beginPath();c.arc(0,0,150,0,TAU);c.fill();motif(c,'fenetre',0,0,1.6,'#ffffff','#1870b0');c.restore();
  // carte
  r(40,576,560,304,26,'#dfe9e2');c.save();rr(c,40,576,560,304,26);c.clip();c.strokeStyle='#fff';for(const[w,a]of[[22,[40,700,600,640]],[22,[210,560,300,900]],[14,[40,800,600,860]],[14,[420,560,460,900]],[10,[60,600,600,780]]]){c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.stroke()}c.fillStyle='#bcd8b6';c.fillRect(480,700,90,60);c.fillRect(80,720,100,50);c.restore();
  for(let i=0;i<3;i++){r(630,576+i*104,330,88,20,['#e8f1f8','#fef3c7','#dcfce7'][i]);r(656,604+i*104,34,34,17,['#1870b0','#f2a900','#15803d'][i]);r(708,602+i*104,200-i*24,14,7,'#12202e');r(708,628+i*104,150,10,5,'#9aa6b2')}
  c.restore()}
