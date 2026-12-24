// Petit monde animé : cabines, sièges et skieurs posés sur les vrais tracés. Rien n'est dessiné hors champ.
// lignes : [x,y,visible,taille d'un mètre x100, ...]. Une seule horloge, tout se déduit du temps.
{
const COUL=['#e4572e','#2e86ab','#f2b134','#3b8b5a','#8e3b8c','#d7263d','#1b1f3b','#ff8f3f'],TAU=6.2832;
const lire=(f,t,o)=>{const n=f.length/4-1,q=Math.min(n-1e-4,Math.max(0,t)),i=q|0,a=q-i,k=i*4,m=k+4;o.v=f[k+2]&&f[m+2];if(!o.v)return o;o.x=f[k]+(f[m]-f[k])*a;o.y=f[k+1]+(f[m+1]-f[k+1])*a;o.k=(f[k+3]+(f[m+3]-f[k+3])*a)/100;const dx=f[m]-f[k],dy=f[m+1]-f[k+1],d=Math.hypot(dx,dy)||1;o.dx=dx/d;o.dy=dy/d;return o};
const bonhomme=(g,x,y,z,coul,a,i)=>{g.fillStyle='#2b3f6340';g.beginPath();g.ellipse(x+z*.3,y+z*.06,z*.42,z*.13,0,0,TAU);g.fill();g.save();g.translate(x,y);g.save();g.rotate(a);g.strokeStyle='#1c2434';g.lineWidth=Math.max(.7,z*.07);g.lineCap='round';g.beginPath();g.moveTo(-z*.09,-z*.4);g.lineTo(-z*.09,z*.4);g.moveTo(z*.09,-z*.4);g.lineTo(z*.09,z*.4);g.stroke();g.restore();
 g.rotate(i);g.fillStyle='#202838';g.beginPath();g.roundRect(-z*.14,-z*.42,z*.28,z*.42,z*.1);g.fill();g.fillStyle=coul;g.beginPath();g.roundRect(-z*.2,-z*.8,z*.4,z*.46,z*.15);g.fill();g.fillStyle='#f3f5f8';g.beginPath();g.arc(0,-z*.92,z*.155,0,TAU);g.fill();g.restore()};
window.Vie=(descentes,montees,pas=420)=>{const S=[],C=[],ech=[];
 descentes.forEach((d,j)=>{for(const f of d.f){const n=f.length/4-1,l=n*18;if(l<150)continue;let m=0;for(let i=2;i<f.length;i+=4)m+=f[i];if(m<4)continue;for(let i=3;i<f.length;i+=40)if(f[i-1])ech.push(f[i]);const c=Math.max(1,Math.round(l/pas));for(let i=0;i<c;i++){const h=(j*7.31+i*3.77+n*.913)%1;S.push({d,f,n,p:(i+h*.8)/c,v:(1.5+h*.9)/18*2.1,q:h*TAU,a:4+h*5,c:COUL[(j*3+i*5+n)%COUL.length]})}}});
 montees.forEach((r,j)=>{const n=r.f.length/4-1,e=r.t==='Télécabine'?150:r.t==='Télésiège'?75:60,c=Math.max(2,Math.floor(r.l/e));for(let i=0;i<c*2;i++)C.push({r,f:r.f,n,p:i/(c*2),c:j})});
 const o={};ech.sort((a,b)=>a-b);const moy=(ech[ech.length>>1]||100)/100;let tp=1e3,av=0;
 // t en secondes ; s : pixels d'écran par unité ; mx : grossissement des personnages, lo/hi : bornes en pixels
 return{dessine(g,w,h,X,Y,s,T0,nuit,mx=2,lo=1.5,hi=16){let nb=0;
  // vu de loin, tout va plus vite, comme sur une maquette : sinon rien ne semblerait bouger
  tp+=Math.min(.1,Math.max(0,T0-av))*Math.min(8,Math.max(1.6,.9/(moy*s)));av=T0;const t=tp;
  for(const c of C){if(nuit&&c.r.n!=='Chalets')continue;if(c.r.off)continue;let u=(c.p+t*(c.r.t==='Télécabine'?8:6)/(2*c.r.l))%1;const b=u>.5;u=b?2-2*u:2*u;if(b&&c.r.t==='Téléski')continue;lire(c.f,u*c.n,o);if(!o.v)continue;const m=o.k*s,e=(b?-1:1)*Math.max(1.4,m*4),x=o.x*s+X-o.dy*e,y=o.y*s+Y+o.dx*e;if(x<-20||x>w+20||y<-20||y>h+20)continue;nb++;
   const z=Math.min(hi,Math.max(lo*1.15,m*2.3*mx));
   if(c.r.t==='Télécabine'){const H=z*1.12;if(z>4){g.strokeStyle='#27344a';g.lineWidth=Math.max(.7,z*.09);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+z*.45);g.stroke()}const T=y+(z>4?z*.42:0);g.fillStyle=nuit?'#7d3325':'#d8412b';g.beginPath();if(z>3)g.roundRect(x-z/2,T,z,H,z*.26);else g.rect(x-z/2,T,z,H);g.fill();if(z>4){g.fillStyle=nuit?'#ffd98a':'#22344e';g.beginPath();g.roundRect(x-z*.38,T+H*.16,z*.76,H*.4,z*.1);g.fill();g.fillStyle='#ffffffb0';g.fillRect(x-z*.38,T+H*.7,z*.76,Math.max(.6,H*.07))}}
   else if(c.r.t==='Télésiège'){const q=z*.95;g.strokeStyle='#22304a';g.lineWidth=Math.max(.8,z*.12);if(z>4){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+q*.7);g.stroke()}g.fillStyle='#22304a';const T=y+(z>4?q*.62:0);g.fillRect(x-q*.6,T,q*1.2,Math.max(1.2,q*.36));if(z>5&&!b)for(let i=0;i<3;i++){g.fillStyle=COUL[(c.c+i*3)%8];g.beginPath();g.arc(x+(i-1)*q*.36,T-q*.04,q*.16,0,TAU);g.fill()}}
   else{const k=COUL[(c.c+(c.p*97|0))%8],q=z*.8;if(q>4)bonhomme(g,x,y+m*6,q,k,Math.atan2(o.dy,o.dx)+Math.PI/2,0);else{g.fillStyle=k;g.beginPath();g.arc(x,y+m*6,Math.max(1.2,q*.5),0,TAU);g.fill()}}}
  if(nuit)return nb;
  for(const c of S){if(c.d.off)continue;const u=(c.p*c.n+t*c.v*1.35)%c.n;lire(c.f,u,o);if(!o.v)continue;const m=o.k*s,f=T0*1.9+c.q,e=Math.sin(f)*c.a*m,x=o.x*s+X-o.dy*e,y=o.y*s+Y+o.dx*e;if(x<-9||x>w+9||y<-9||y>h+9)continue;nb++;const z=Math.min(hi*.9,Math.max(lo,m*1.75*mx)),fin=Math.min(1,u/1.5,(c.n-u)/1.5);g.globalAlpha=fin;
   if(z<4){g.fillStyle='#fff';g.beginPath();g.arc(x,y,z*.5+.9,0,TAU);g.fill();g.fillStyle=c.c;g.beginPath();g.arc(x,y,z*.5+.2,0,TAU);g.fill()}
   else bonhomme(g,x,y,z,c.c,Math.atan2(o.dy,o.dx)-Math.PI/2+Math.cos(f)*.7,Math.cos(f)*.32);
   g.globalAlpha=1}
  return nb}}};
}
