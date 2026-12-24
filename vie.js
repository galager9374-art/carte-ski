// Petit monde animé : cabines, sièges et skieurs posés sur les vrais tracés. Rien n'est dessiné hors champ.
// lignes : [x,y,visible,taille d'un mètre x100, ...]. Une seule horloge, tout se déduit du temps.
{
const COUL=['#e4572e','#2e86ab','#f2b134','#3b8b5a','#8e3b8c','#d7263d','#1b1f3b','#ff8f3f'],TAU=6.2832;
const lire=(f,t,o)=>{const n=f.length/4-1,q=Math.min(n-1e-4,Math.max(0,t)),i=q|0,a=q-i,k=i*4,m=k+4;o.v=f[k+2]&&f[m+2];if(!o.v)return o;o.x=f[k]+(f[m]-f[k])*a;o.y=f[k+1]+(f[m+1]-f[k+1])*a;o.k=(f[k+3]+(f[m+3]-f[k+3])*a)/100;const h=f[k-2]?k-4:k,z=f[m+6]?m+4:m,ax=f[m]-f[h],ay=f[m+1]-f[h+1],bx=f[z]-f[k],by=f[z+1]-f[k+1],p=Math.hypot(ax,ay)||1,r=Math.hypot(bx,by)||1,dx=ax/p*(1-a)+bx/r*a,dy=ay/p*(1-a)+by/r*a,d=Math.hypot(dx,dy)||1;o.dx=dx/d;o.dy=dy/d;return o};
// tracé adouci : plus d'à-coups aux angles
const lisse=f=>{for(let t=0;t<3;t++){const g=f.slice();for(let i=4;i<f.length-4;i+=4)if(g[i-2]&&g[i+2]&&g[i+6])for(const j of[i,i+1])f[j]=(g[j-4]+2*g[j]+g[j+4])/4}return f};
const bonhomme=(g,x,y,z,coul,a,i)=>{g.fillStyle='#2b3f6340';g.beginPath();g.ellipse(x+z*.3,y+z*.06,z*.42,z*.13,0,0,TAU);g.fill();g.save();g.translate(x,y);g.save();g.rotate(a);g.strokeStyle='#1c2434';g.lineWidth=Math.max(.7,z*.07);g.lineCap='round';g.beginPath();g.moveTo(-z*.09,-z*.4);g.lineTo(-z*.09,z*.4);g.moveTo(z*.09,-z*.4);g.lineTo(z*.09,z*.4);g.stroke();g.restore();
 g.rotate(i);g.fillStyle='#202838';g.beginPath();g.roundRect(-z*.14,-z*.42,z*.28,z*.42,z*.1);g.fill();g.fillStyle=coul;g.beginPath();g.roundRect(-z*.2,-z*.8,z*.4,z*.46,z*.15);g.fill();g.fillStyle='#f3f5f8';g.beginPath();g.arc(0,-z*.92,z*.155,0,TAU);g.fill();g.restore()};
window.Vie=(descentes,montees,pas=420)=>{const S=[],C=[],ech=[];
 descentes.forEach((d,j)=>{for(const f of d.f.map(f=>lisse(f.slice()))){const n=f.length/4-1,l=n*18;if(l<150)continue;let m=0;for(let i=2;i<f.length;i+=4)m+=f[i];if(m<4)continue;for(let i=3;i<f.length;i+=40)if(f[i-1])ech.push(f[i]);const c=Math.max(1,Math.round(l/pas));for(let i=0;i<c;i++){const h=(j*7.31+i*3.77+n*.913)%1;S.push({d,f,n,p:(i+h*.8)/c,v:(1.5+h*.9)/18*2.1,q:h*TAU,a:4+h*5,c:COUL[(j*3+i*5+n)%COUL.length]})}}});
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

// Grande carte et vue de près : chemins relevés à la main sur les vraies images, taille et vitesse réelles.
// m : pixels par mètre. Les câbles sont ceux de la photo, on ne les redessine pas.
const D1=[[2520,1380],[2480,1420],[2290,1455],[2170,1535],[2040,1610]],D2=[[2040,1610],[1920,1700],[1830,1850],[1795,2010],[1755,2150],[1775,2300],[1775,2470],[1735,2620],[1655,2740],[1545,2870],[1385,2980],[1230,3060],[1130,3130]];
const VUES={a:{m:6.3,pistes:[
 {n:4,v:9,l:7,p:[[40,1915],[200,2010],[360,2130],[570,2345],[745,2405],[960,2480],[1200,2560],[1430,2640],[1560,2740],[1590,2830],[1500,2915],[1330,3005],[1170,3060],[1060,3130]]},
 {n:5,v:10,l:7,p:[[60,1238],[320,1212],[540,1200],[1060,1212],[1500,1250],[1750,1284],[2200,1300],[2400,1330],...D1,...D2.slice(1)]},
 {n:3,v:9,l:6,p:[[3190,870],[3110,960],[3050,1090],[2980,1200],[2840,1290],[2680,1350],...D1,...D2.slice(1,8)]},
 {n:4,v:3.5,l:6,p:[[2175,2850],[2240,2900],[2255,3030],[2205,3160],[2100,3270]]}],
 cables:[{t:'oeuf',v:5,s:10,c:[[3172,1500],[3176,2340],[3182,2850],[3182,3290],[3184,3365]],c2:[[3202,1520],[3207,2480],[3215,2850],[3212,3290],[3212,3365]],cache:[2362,2478]},
  {t:'siege',v:2.6,e:190,c:[[96,1255],[431,1860],[830,2258],[1132,2618],[1430,2990]],c2:[[142,1258],[478,1862],[876,2249],[1184,2612],[1488,2986]]}]},
c:{m:9,pistes:[{n:4,v:8,l:5,p:[[2346,870],[2308,1100],[2231,1253],[2020,1386],[1870,1501],[1700,1597],[1500,1690]]},{n:4,v:3.5,l:6,p:[[3073,1330],[3016,1482],[2977,1616],[2901,1750],[2843,1903],[2805,2094],[2729,2228]]}],cables:[]}};
const courbe=(p,pas)=>{const r=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(let k=0;k<24;k++){const t=k/24,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);r.push([f(0),f(1)])}}r.push(p[p.length-1]);return egal(r,pas)};
// points à égale distance : vitesse constante
const egal=(r,pas)=>{const o=[r[0]];let q=0;for(let i=1;i<r.length;i++){const[a,b]=r[i-1],[c,d]=r[i],l=Math.hypot(c-a,d-b);let u=pas-q;for(;u<=l;u+=pas)o.push([a+(c-a)*u/l,b+(d-b)*u/l]);q=l-(u-pas)}return o};
const PAS=6,sur=(T,d)=>{const q=Math.min(T.length-1.001,Math.max(0,d/PAS)),i=q|0,a=q-i;return[T[i][0]+(T[i+1][0]-T[i][0])*a,T[i][1]+(T[i+1][1]-T[i][1])*a]};
const VESTE=['#a83232','#24507a','#c98a1f','#2c6b4b','#5a3560','#1f2733','#b4552b','#39414f'];
window.VieCarte=n=>{const V=VUES[n],m=V.m,S=[],C=V.cables.map(c=>({...c,b:[c.c,c.c2].map(p=>egal(p,PAS))}));
 V.pistes.forEach((p,j)=>{const T=courbe(p.p,PAS),L=(T.length-1)*PAS;for(let i=0;i<p.n;i++){const h=((j+1)*.618+i*.377)%1;S.push({T,L,d:(i+h*.55)/p.n*L,v:p.v*m*.8,l:p.l*m*.5,q:h*TAU,h,w:(9+h*7)*m,c:VESTE[(j*3+i*5)%8]})}});
 const pos=(c,d)=>{const[x,y]=sur(c.T,d),[a,b]=sur(c.T,d-30),[e,f]=sur(c.T,d+30),l=Math.hypot(e-a,f-b)||1,o=(Math.sin(d/c.w*TAU+c.q)*.45+(c.h-.5)*1.1)*c.l;return[x-(f-b)/l*o,y+(e-a)/l*o]};
 return{dessine(g,w,h,X,Y,s,t,nuit){let nb=0;const dehors=(x,y)=>x<-30||x>w+30||y<-30||y>h+30;
  for(const c of C){if(nuit&&c.t!=='oeuf')continue;c.b.forEach((T,k)=>{const L=(T.length-1)*PAS,oeuf=c.t==='oeuf',N=oeuf?1:Math.floor(L/c.e);
   for(let i=0;i<N;i++){let d=((oeuf?.62*k+.2:i/N)*L+t*c.v*m)%L;const groupe=oeuf?4:1;for(let j=0;j<groupe;j++){const e=d-j*11;if(e<0||e>L)continue;const[x0,y0]=sur(T,k?L-e:e);let al=Math.min(1,e/14,(L-e)/14);
    if(c.cache){if(y0>c.cache[0]&&y0<c.cache[1])al=0;else al*=Math.min(1,Math.min(Math.abs(y0-c.cache[0]),Math.abs(y0-c.cache[1]))/8)}if(al<=0)continue;
    let y1=y0;if(!oeuf){const P=k?c.c2:c.c;for(let q=0;q<P.length-1;q++)if(y0>=P[q][1]&&y0<=P[q+1][1]){const a=(y0-P[q][1])/(P[q+1][1]-P[q][1]);y1+=88*a*(1-a)}}
    const x=x0*s+X,y=y1*s+Y;if(dehors(x,y))continue;nb++;g.globalAlpha=al;
    if(oeuf){const z=Math.max(3.4,10.5*s);g.fillStyle=nuit?'#8f98a6':'#e9ecf0';g.beginPath();g.roundRect(x-z/2,y,z,z,z*.28);g.fill();g.fillStyle=nuit?'#ffd98a':'#232c3a';g.beginPath();g.roundRect(x-z*.37,y+z*.17,z*.74,z*.5,z*.14);g.fill()}
    else{const z=Math.max(6,21*s),b=y+z*.62;g.strokeStyle='#4a5160';g.lineWidth=Math.max(.6,z*.055);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+z*.3);g.moveTo(x-z*.42,b);g.lineTo(x-z*.3,y+z*.3);g.lineTo(x+z*.3,y+z*.24);g.lineTo(x+z*.42,b-z*.06);g.stroke();
     if(!k&&(i*7)%3)for(let q=0;q<2+i%2;q++){g.fillStyle=VESTE[(i*3+q*5)%8];g.beginPath();g.roundRect(x-z*.32+q*z*.22,b-z*.24,z*.15,z*.25,z*.05);g.fill()}
     g.strokeStyle='#20242c';g.lineWidth=Math.max(1,z*.12);g.beginPath();g.moveTo(x-z*.48,b);g.lineTo(x+z*.48,b-z*.07);g.stroke()}}}})}
  if(!nuit)for(const c of S){const d=(c.d+t*c.v)%c.L,[a,b]=pos(c,d),x=a*s+X,y=b*s+Y;if(dehors(x,y))continue;const[e,f]=pos(c,d+8),l=Math.hypot(e-a,f-b)||1,ux=(e-a)/l,uy=(f-b)/l,z=Math.max(4,1.8*m*s*1.12);nb++;g.globalAlpha=Math.min(1,d/50,(c.L-d)/50);g.lineCap='round';
   g.strokeStyle='#39436038';g.lineWidth=Math.max(.8,z*.16);g.beginPath();g.moveTo(x,y);g.lineTo(x+z*1.5,y+z*.24);g.stroke();
   if(z>6){g.strokeStyle='#2b303a';g.lineWidth=Math.max(.6,z*.06);for(const o of[-.07,.07]){g.beginPath();g.moveTo(x-ux*z*.38+o*z,y-uy*z*.38);g.lineTo(x+ux*z*.42+o*z,y+uy*z*.42);g.stroke()}}
   const p=ux*z*.1;g.strokeStyle='#262b35';g.lineWidth=z*.2;g.beginPath();g.moveTo(x,y-z*.06);g.lineTo(x+p*.5,y-z*.42);g.stroke();g.strokeStyle=c.c;g.lineWidth=z*.27;g.beginPath();g.moveTo(x+p*.5,y-z*.46);g.lineTo(x+p,y-z*.7);g.stroke();g.fillStyle='#2a2f39';g.beginPath();g.arc(x+p*1.15,y-z*.91,z*.115,0,TAU);g.fill()}
  g.globalAlpha=1;return nb}}};
}
