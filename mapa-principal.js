window.__w0=S.children.length;const wwRnd=(a=>()=>{a|=0;a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(1944);
const wwSS=k=>k*k*(3-2*k),wwCl=(v,a,b)=>v<a?a:v>b?b:v;
/* wwGT fica no index.html (usada ao carregar) */
const wwZones=[[0,0,14,8],[-22,22,8,6],[22,-22,8,6],[0,32,26,6],[0,-32,26,6]];
// ---- trincheiras (polilinhas) ----
function wwCren(x0,x1,z0,bay,jog,phase){const pts=[];let x=x0,up=phase?1:0;pts.push([x,z0+(up?jog:0)]);while(x<x1){x=Math.min(x1,x+bay);pts.push([x,z0+(up?jog:0)]);if(x>=x1)break;up=up?0:1;pts.push([x,z0+(up?jog:0)])}return pts}
const wwTrenchPts=[];

const wwSeg=[];for(const pl of wwTrenchPts)for(let i=0;i<pl.length-1;i++){const a=pl[i],b=pl[i+1];wwSeg.push([a[0],a[1],b[0],b[1],Math.min(a[0],b[0])-7,Math.max(a[0],b[0])+7,Math.min(a[1],b[1])-7,Math.max(a[1],b[1])+7])}
function wwSegD(x,z,s){const dx=s[2]-s[0],dz=s[3]-s[1],l2=dx*dx+dz*dz;let t=l2?((x-s[0])*dx+(z-s[1])*dz)/l2:0;t=t<0?0:t>1?1:t;const px=s[0]+dx*t-x,pz=s[1]+dz*t-z;return px*px+pz*pz}
// ---- crateras de obus ----
const wwCr=[];(function(){const add=(x,z,r)=>wwCr.push([x,z,r,r*(.2+.12*wwRnd())]),W=MH-14;
for(let i=0;i<9;i++)add((wwRnd()-.5)*2*W,(wwRnd()-.5)*2*W,2.4+wwRnd()*wwRnd()*4)})();


let wwBurn=0,wwTrn=0;
function wwRaw(x,z){let h=.5*Math.sin(x*.021+1.3)*Math.cos(z*.017+.4)+.28*Math.sin(x*.047+z*.031)+.14*Math.sin(x*.11-z*.09+2)+.04*Math.sin(x*.83+z*.37)*Math.sin(z*.91-x*.23),burn=0;
for(let i=0;i<wwCr.length;i++){const c=wwCr[i],dx=x-c[0],dz=z-c[1],lim=c[2]*1.7;if(dx>lim||dx<-lim||dz>lim||dz<-lim)continue;const d=Math.hypot(dx,dz)/c[2];
if(d<1)h-=c[3]*(1-d*d);if(d>.7&&d<1.6)h+=.2*c[3]*Math.sin(Math.PI*(d-.7)/.9);if(d<1.7)burn=Math.max(burn,1-d/1.7)}
let md=1e9;for(let i=0;i<wwSeg.length;i++){const s=wwSeg[i];if(x<s[4]||x>s[5]||z<s[6]||z>s[7])continue;const q=wwSegD(x,z,s);if(q<md)md=q}
let trn=0;if(md<1e8){md=Math.sqrt(md);const w=1.3;if(md<w){h-=1.9;trn=1}else if(md<w+1.3){const k=(md-w)/1.3;h-=1.9*(1-wwSS(k));trn=1-k*.5}else if(md<w+3.4){const k=(md-w-1.3)/2.1;h+=.45*Math.sin(Math.PI*k)}}
wwBurn=burn;wwTrn=trn;return Math.max(-4.5,h)}
function wwMask(x,z){let m=0;for(const q of wwZones){const d=Math.hypot(x-q[0],z-q[1]);if(d>=q[2]+q[3])continue;const s=wwSS(1-wwCl((d-q[2])/q[3],0,1));if(s>m)m=s}
const e=Math.max(Math.abs(x),Math.abs(z));return Math.max(m,wwSS(wwCl((e-(MH-10))/8,0,1)))}
function wwH(x,z){wwBurn=wwTrn=0;const m=wwMask(x,z);return m>=1?0:wwRaw(x,z)*(1-m)}
const wwPred=[[-22,-4,12,9,2,"e"],[22,4,12,9,2,"w"]];
for(const p of wwPred)wwZones.push([p[0],p[1],Math.hypot(p[2],p[3])/2+2,6]);
// ---- malha do terreno ----
const wwBase=[.33,.4,.2],wwSEG=LOW?90:180,wwCell=2*MH/wwSEG,wwHG=new Float32Array((wwSEG+1)*(wwSEG+1)),wwGD=new Float32Array((wwSEG+1)*(wwSEG+1));
const wwTerrain=(()=>{const g=new THREE.PlaneGeometry(2*MH,2*MH,wwSEG,wwSEG);g.rotateX(-Math.PI/2);const pos=g.attributes.position,col=new Float32Array(pos.count*3);
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=wwH(x,z);pos.setY(i,h);
const war=1-wwCl(Math.abs(z+95)/150,0,1),gn=.5+.5*Math.sin(x*.013+z*.009)*Math.sin(z*.021-x*.007+1);
let r=.40,gg=.33,b=.23;const gr=wwCl(.8+.3*gn-war*.5,0,.95),mk=wwMask(x,z);r+=(.36-r)*gr;gg+=(.48-gg)*gr;b+=(.19-b)*gr;
const bu=wwCl(wwBurn*1.2,0,1)*.85;r+=(.15-r)*bu;gg+=(.12-gg)*bu;b+=(.10-b)*bu;
if(wwTrn>0){const k=wwTrn*.9;r+=(.2-r)*k;gg+=(.16-gg)*k;b+=(.11-b)*k}
const n=(wwRnd()-.5)*.06;r+=n;gg+=n;b+=n;const gi=Math.round((x+MH)/wwCell)+Math.round((z+MH)/wwCell)*(wwSEG+1);wwHG[gi]=h;wwGD[gi]=wwTrn>0?0:wwCl(gr*(1-bu*1.1)*(1-.65*mk)*(h<-.9?.15:1)+.05,0,1);
const ek=wwCl((Math.max(Math.abs(x),Math.abs(z))-(MH-10))/8,0,1);r+=(wwBase[0]-r)*ek;gg+=(wwBase[1]-gg)*ek;b+=(wwBase[2]-b)*ek;
col[i*3]=r;col[i*3+1]=gg;col[i*3+2]=b}
g.setAttribute("color",new THREE.BufferAttribute(col,3));g.computeVertexNormals();
const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:gT,vertexColors:!0,roughness:1,metalness:0}));m.receiveShadow=!0;S.add(m);return m})();
fl.position.y=-.03;fl.geometry=new THREE.RingGeometry(MH*Math.SQRT2-.2,1700,4,1,Math.PI/4);fl.material.color.setRGB(wwBase[0],wwBase[1],wwBase[2]);
// ---- construtor de malhas fundidas (1 draw call por estrutura) ----
const wwWallMat=new THREE.MeshStandardMaterial({map:cT,vertexColors:!0,roughness:.95,metalness:0});
function wwNew(){return{p:[],n:[],u:[],c:[],i:[]}}
function wwBox(b,cx,cy,cz,sx,sy,sz,col){const x0=cx-sx/2,x1=cx+sx/2,y0=cy-sy/2,y1=cy+sy/2,z0=cz-sz/2,z1=cz+sz/2;
const F=[[1,0,0,[x1,y0,z1,x1,y0,z0,x1,y1,z0,x1,y1,z1],sz,sy],[-1,0,0,[x0,y0,z0,x0,y0,z1,x0,y1,z1,x0,y1,z0],sz,sy],[0,1,0,[x0,y1,z1,x1,y1,z1,x1,y1,z0,x0,y1,z0],sx,sz],
[0,-1,0,[x0,y0,z0,x1,y0,z0,x1,y0,z1,x0,y0,z1],sx,sz],[0,0,1,[x0,y0,z1,x1,y0,z1,x1,y1,z1,x0,y1,z1],sx,sy],[0,0,-1,[x1,y0,z0,x0,y0,z0,x0,y1,z0,x1,y1,z0],sx,sy]];
for(const f of F){const base=b.p.length/3,ur=f[4]/2.6,vr=f[5]/2.6;for(let k=0;k<4;k++){b.p.push(f[3][k*3],f[3][k*3+1],f[3][k*3+2]);b.n.push(f[0],f[1],f[2]);b.c.push(col[0],col[1],col[2])}
b.u.push(0,0,ur,0,ur,vr,0,vr);b.i.push(base,base+1,base+2,base,base+2,base+3)}}
function wwPart(b,cx,cz,sx,sz,y0,y1,col,solid){if(y1-y0<.03)return;wwBox(b,cx,(y0+y1)/2,cz,sx,y1-y0,sz,col);if(solid)bx.push({x:cx,z:cz,hx:sx/2,hz:sz/2,h:y1})}
function wwMesh(b){if(!b.i.length)return null;const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(b.p,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(b.n,3));
g.setAttribute("uv",new THREE.Float32BufferAttribute(b.u,2));g.setAttribute("color",new THREE.Float32BufferAttribute(b.c,3));g.setIndex(b.i);g.computeBoundingSphere();g.computeBoundingBox();
const m=new THREE.Mesh(g,wwWallMat);m.castShadow=m.receiveShadow=!0;S.add(m);obs.push(m);return m}
const wwTint=(c,s)=>{const k=.82+.3*wwRnd(),sm=1-(s||0)*wwRnd();return[c[0]*k*sm,c[1]*k*sm,c[2]*k*sm]};
const wwPlaster=[.66,.6,.5],wwBrick=[.52,.28,.22],wwStone=[.5,.49,.46],wwWood=[.36,.26,.18],wwConc=[.52,.52,.5],wwSand=[.58,.5,.34],wwOlive=[.22,.26,.17],wwBurnt=[.12,.1,.08];
const wwRects=[];
// sala/casa em ruínas, alinhada aos eixos (door: n=-Z, s=+Z, e=+X, w=-X)
function wwRoom(b,cx,cz,w,d,hMax,o){const t=o.thick||.35,ruin=o.ruin==null?.5:o.ruin,winEvery=o.win||3;
const walls=[["n",cx,cz-d/2,w,0],["s",cx,cz+d/2,w,0],["w",cx-w/2,cz,d,1],["e",cx+w/2,cz,d,1]];
for(const wl of walls){const side=wl[0],px=wl[1],pz=wl[2],len=wl[3],vert=wl[4],n=Math.max(1,Math.round(len/1.2)),sw=len/n;
for(let i=0;i<n;i++){const u=-len/2+(i+.5)*sw,hasDoor=o.door===side&&Math.abs(u)<=.85,isWin=!hasDoor&&i>0&&i<n-1&&i%winEvery==1,corner=i==0||i==n-1;
let hh;if(ruin===0)hh=hMax;else hh=corner?hMax*(.75+.25*wwRnd()):(wwRnd()<ruin?hMax*(.9+.1*wwRnd()):hMax*(.15+.6*wwRnd()));
const sx=vert?t:sw*1.002,sz=vert?sw*1.002:t,x=vert?px:px+u,z=vert?pz+u:pz,c=wwTint(o.col,.35);
if(hasDoor){if(hh>2.5)wwPart(b,x,z,sx,sz,2.5,hh,c,!1)}
else if(isWin){wwPart(b,x,z,sx,sz,0,Math.min(hh,.95),c,!0);if(hh>2.2)wwPart(b,x,z,sx,sz,2.2,hh,c,!1)}
else wwPart(b,x,z,sx,sz,0,hh,c,!0)}}}
function wwHouse(b,cx,cz,w,d,floors,door,col){wwRoom(b,cx,cz,w,d,floors*3.1,{door:door,col:col,ruin:.55});
if(floors>1)wwPart(b,cx+(wwRnd()-.5)*w*.3,cz+(wwRnd()-.5)*d*.3,w*.5,d*.55,3,3.2,wwTint(wwWood,.3),!1);
for(let k=0;k<5;k++){const s=.4+.8*wwRnd();wwPart(b,cx+(wwRnd()-.5)*(w-2),cz+(wwRnd()-.5)*(d-2),s*1.4,s,0,.2+.5*wwRnd(),wwTint(wwStone,.5),!0)}
wwRects.push([cx,cz,w,d])}
function wwLine(b,x0,z0,x1,z1,t,hMax,col){const alongX=Math.abs(x1-x0)>=Math.abs(z1-z0),len=alongX?Math.abs(x1-x0):Math.abs(z1-z0),n=Math.max(1,Math.round(len/1.2)),sw=len/n;
for(let i=0;i<n;i++){const f=(i+.5)/n,x=x0+(x1-x0)*f,z=z0+(z1-z0)*f,hh=wwRnd()<.6?hMax*(.8+.2*wwRnd()):hMax*(.2+.4*wwRnd());wwPart(b,x,z,alongX?sw*1.002:t,alongX?t:sw*1.002,0,hh,wwTint(col,.4),!0)}}
function wwBunker(b,cx,cz){const W=9,D=6.5,H=2.6,T=.9,c=()=>wwTint(wwConc,.25),fz=cz+D/2-T/2,bz=cz-D/2+T/2,sideLen=D-2*T;
wwPart(b,cx-(W/2+.9)/2,fz,W/2-.9,T,0,H,c(),!0);wwPart(b,cx+(W/2+.9)/2,fz,W/2-.9,T,0,H,c(),!0);wwPart(b,cx,fz,1.8,T,0,1.25,c(),!0);wwPart(b,cx,fz,1.8,T,1.7,H,c(),!1);
wwPart(b,cx-(W/2+.8)/2,bz,W/2-.8,T,0,H,c(),!0);wwPart(b,cx+(W/2+.8)/2,bz,W/2-.8,T,0,H,c(),!0);wwPart(b,cx,bz,1.6,T,2.1,H,c(),!1);
wwPart(b,cx-W/2+T/2,cz,T,sideLen,0,H,c(),!0);wwPart(b,cx+W/2-T/2,cz,T,sideLen,0,H,c(),!0);wwPart(b,cx,cz,W,D,H,H+.6,c(),!1);
for(let i=-3;i<=3;i++)if(i)wwPart(b,cx+i*2.6,cz+D/2+5,1,1,0,.9,c(),!0)}
function wwTank(b,cx,cz,alongX){const col=()=>wwTint(wwBurnt,.3),box=(lx,lz,sl,sw,y0,y1,solid)=>{const px=alongX?cx+lx:cx+lz,pz=alongX?cz+lz:cz+lx;wwPart(b,px,pz,alongX?sl:sw,alongX?sw:sl,y0,y1,col(),solid)};
box(0,-1.5,6.6,.75,.15,1.05,!0);box(0,1.5,6.6,.75,.15,1.05,!0);box(0,0,6,2.4,.5,1.45,!0);box(-.3,0,2.4,2,1.45,2.25,!1);box(2.3,0,3.2,.22,1.65,1.87,!1)}
function wwSandWall(b,cx,cz,len,alongX,h){wwPart(b,cx,cz,alongX?len:.65,alongX?.65:len,0,h||1.2,wwTint(wwSand,.2),!0)}
function wwCrate(b,cx,cz,s,h){wwPart(b,cx,cz,s*1.3,s,0,h,wwTint(wwOlive,.2),!0)}
// ---- prédios inteiros de 1 a 3 andares ----
{const cols=[wwPlaster,wwBrick,wwStone,wwConc];wwPred.forEach(([cx,cz,w,d,fl,door],k)=>{const b=wwNew(),col=cols[k%4],t=.35;
for(const [side,px,pz,len,vert] of [["n",cx,cz-d/2,w,0],["s",cx,cz+d/2,w,0],["w",cx-w/2,cz,d,1],["e",cx+w/2,cz,d,1]]){const n=Math.round(len/1.2),sw=len/n;
for(let f=0;f<fl;f++)for(let i=0;i<n;i++){const u=-len/2+(i+.5)*sw,y=f*3.1,x=vert?px:px+u,z=vert?pz+u:pz,sx=vert?t:sw*1.002,sz=vert?sw*1.002:t,c=wwTint(col,.1),part=(a,e)=>wwPart(b,x,z,sx,sz,y+a,y+e,c,!f&&!a);
if(!f&&side===door&&Math.abs(u)<=.85)part(2.5,3.1);else if(i>0&&i<n-1&&i%2){part(0,.95);part(2.2,3.1)}else part(0,3.1)}}
for(let f=1;f<=fl;f++)wwPart(b,cx,cz,w+(f==fl?.6:0),d+(f==fl?.6:0),f*3.1-.1,f*3.1+.08,wwTint(wwWood,.15),!1);
wwMesh(b)})}
// ---- estruturas ----
// ---- campo central aberto: cobertura baixa (agachado) e alta (em pe) ----
{const b=wwNew(),cc=()=>wwTint(wwConc,.25);
// sacos de areia (1.1-1.2 m: agachado fica escondido)
wwSandWall(b,-9,-9,5,!0,1.2);wwSandWall(b,-11.5,-6.5,3,!1,1.2);
wwSandWall(b,9,9,5,!0,1.2);wwSandWall(b,11.5,6.5,3,!1,1.2);
wwSandWall(b,-6,8,4,!0,1.1);wwSandWall(b,6,-8,4,!0,1.1);
wwSandWall(b,0,14,5,!0,1.2);wwSandWall(b,0,-14,5,!0,1.2);
wwPart(b,-13.5,-3,1,4.2,0,2,cc(),!0);wwPart(b,13.5,3,1,4.2,0,2,cc(),!0);
wwPart(b,-4,-4,3.2,.9,0,1.7,cc(),!0);wwPart(b,4,4,3.2,.9,0,1.7,cc(),!0);
wwPart(b,-7,0,.9,3,0,1.5,cc(),!0);wwPart(b,7,0,.9,3,0,1.5,cc(),!0);
wwCrate(b,-3,11,1,.9);wwCrate(b,-4.4,12.2,1,.9);wwCrate(b,-3.6,11.6,.8,1.7);
wwCrate(b,3,-11,1,.9);wwCrate(b,4.4,-12.2,1,.9);wwCrate(b,3.6,-11.6,.8,1.7);
wwLine(b,-18,-14,-12,-14,.4,1.3,wwStone);wwLine(b,12,14,18,14,.4,1.3,wwStone);
wwMesh(b)}
// ---- casas pequenas em ruina (alem das 2 casas grandes de wwPred) ----
for(const r of[[-22,22,8,8,1,"e",wwBrick],[22,-22,8,8,1,"w",wwPlaster]]){const b=wwNew();wwHouse(b,r[0],r[1],r[2],r[3],r[4],r[5],r[6]);wwMesh(b)}
// ---- tanques destruidos no centro ----
for(const t of[[0,0,!0],[10,-9,!1]]){const b=wwNew();wwTank(b,t[0],t[1],t[2]);wwMesh(b)}
// ---- instanciados ----
const wwDummy=new THREE.Object3D();
function wwInst(geo,mat,list,cast,colorFn){if(!list.length)return null;const m=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((q,i)=>{wwDummy.position.set(q[0],q[1],q[2]);wwDummy.rotation.set(q[3]||0,q[4]||0,q[5]||0);wwDummy.scale.set(q[6]==null?1:q[6],q[7]==null?1:q[7],q[8]==null?1:q[8]);wwDummy.updateMatrix();m.setMatrixAt(i,wwDummy.matrix);if(colorFn)m.setColorAt(i,colorFn(i))});
m.instanceMatrix.needsUpdate=!0;if(m.instanceColor)m.instanceColor.needsUpdate=!0;m.castShadow=!!cast;m.receiveShadow=!0;m.frustumCulled=!1;S.add(m);return m}
// sacos de areia nas bordas das trincheiras
{const sb=[],cov=LOW?.12:.22;for(const s of wwSeg){const dx=s[2]-s[0],dz=s[3]-s[1],len=Math.hypot(dx,dz);if(len<.1)continue;const ux=dx/len,uz=dz/len;
for(let a=.3;a<len;a+=.6){if(wwRnd()>cov)continue;const side=wwRnd()<.5?-1:1,off=(2.45+.2*wwRnd())*side,px=s[0]+ux*a-uz*off,pz=s[1]+uz*a+ux*off;if(wwMask(px,pz)>.02)continue;
const y=wwH(px,pz),yaw=-Math.atan2(uz,ux)+(wwRnd()-.5)*.2;sb.push([px,y+.1,pz,0,yaw,0]);if(wwRnd()<.6)sb.push([px+ux*.3,y+.31,pz+uz*.3,0,yaw,0])}}
const c=new THREE.Color();wwInst(new THREE.BoxGeometry(.6,.22,.34),new THREE.MeshStandardMaterial({map:cT,roughness:1}),sb,!1,()=>c.setRGB(.55+.12*wwRnd(),.47+.1*wwRnd(),.32+.08*wwRnd()))}
// arame farpado
{const rows=[-26,26],stakes=[],wl=[],seen=[];
for(const rz of rows){let prev=null;for(let x=-MH+14;x<=MH-14;x+=3){const px=x+(wwRnd()-.5)*.6,pz=rz+(wwRnd()-.5)*.8;let ok=wwMask(px,pz)<.05;const y=wwH(px,pz);if(wwTrn>0||wwBurn>.15)ok=!1;
if(!ok){prev=null;continue}stakes.push([px,y,pz,0,0,0,1,1+.25*wwRnd(),1]);
if(prev&&Math.hypot(px-prev[0],pz-prev[2])<4.5){for(const hh of[.35,.7,1.05])wl.push(prev[0],prev[1]+hh,prev[2],px,y+hh,pz);wl.push(prev[0],prev[1]+.3,prev[2],px,y+1.05,pz,prev[0],prev[1]+1.05,prev[2],px,y+.3,pz)}prev=[px,y,pz]}}
const sg=new THREE.CylinderGeometry(.04,.05,1.2,5);sg.translate(0,.6,0);wwInst(sg,new THREE.MeshStandardMaterial({color:3150880,roughness:1}),stakes,!1);
const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(wl,3));S.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:1381653})))}
// ouriços anti-tanque
{const hg=[],hb=new THREE.BoxGeometry(2.2,.14,.14);for(const rz of[]){for(let x=-MH+20;x<MH-20;x+=11){const px=x+(wwRnd()-.5)*5,pz=rz+(wwRnd()-.5)*4;if(wwRnd()<.35||wwMask(px,pz)>.05)continue;const y=wwH(px,pz);if(wwTrn>0||wwBurn>.2)continue;
const a=wwRnd()*3;hg.push([px,y+.65,pz,.6+a,.3,.4],[px,y+.65,pz,-.8,a,.9],[px,y+.65,pz,.2,a*2,-.7])}}
wwInst(hb,new THREE.MeshStandardMaterial({color:5263440,roughness:.8,metalness:.3}),hg,!1)}
// troncos queimados
{const tr=[],br=[],N=LOW?10:18;let tries=0;while(tr.length<N&&tries++<6000){const px=(wwRnd()-.5)*2*(MH-12),pz=(wwRnd()-.5)*2*(MH-12);if(wwMask(px,pz)>.2)continue;const y=wwH(px,pz);if(wwTrn>0||wwBurn>.05)continue;
const h=2.5+wwRnd()*4.5,th=.7+wwRnd()*.6;tr.push([px,y,pz,0,wwRnd()*6,(wwRnd()-.5)*.08,th,h,th]);bx.push({x:px,z:pz,hx:.22*th,hz:.22*th,h:h});
for(let k=0;k<2;k++)br.push([px,y+h*(.55+.3*wwRnd()),pz,(wwRnd()-.5)*.6,wwRnd()*6.28,.8+wwRnd()*.5,1,.8+wwRnd()*1.2,1])}
const tg=new THREE.CylinderGeometry(.1,.24,1,6);tg.translate(0,.5,0);const bg=new THREE.CylinderGeometry(.03,.07,1,4);bg.translate(0,.5,0);const tm=new THREE.MeshStandardMaterial({color:1976353,roughness:1});wwInst(tg,tm,tr,!0);wwInst(bg,tm,br,!1)}
// entulho ao redor das ruínas
{const ru=[],N=LOW?60:140;for(let i=0;i<N;i++){const r=wwRects[i%wwRects.length],px=r[0]+(wwRnd()-.5)*(r[2]+7),pz=r[1]+(wwRnd()-.5)*(r[3]+7),s=.25+wwRnd()*.85;ru.push([px,wwH(px,pz)+s*.3,pz,wwRnd()*3,wwRnd()*3,wwRnd()*3,s*(.8+wwRnd()*.8),s*.6,s])}
const c=new THREE.Color();wwInst(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:1}),ru,!1,()=>{const k=.28+.25*wwRnd();return c.setRGB(k*1.05,k,k*.9)})}

// ---- amostragem do relevo (mesma malha que é desenhada) ----
function wwGS(x,z,arr){const f=(x+MH)/wwCell,g=(z+MH)/wwCell,ix=Math.floor(f),iz=Math.floor(g);if(ix<0||iz<0||ix>=wwSEG||iz>=wwSEG)return 0;const fx=f-ix,fz=g-iz,i=iz*(wwSEG+1)+ix;
return arr[i]*(1-fx)*(1-fz)+arr[i+1]*fx*(1-fz)+arr[i+wwSEG+1]*(1-fx)*fz+arr[i+wwSEG+2]*fx*fz}
let wwFeet=(x,z)=>wwGS(x,z,wwHG);
// ---- grama de verdade: tufos de lâminas, em volta do jogador ----
const wwGU={value:0};
const wwGrassGeo=(()=>{const P=[],Cc=[],N=[],I=[];for(let i=0;i<7;i++){const a=i/7*6.283+wwRnd()*.6,r=.04+.1*wwRnd(),cx=Math.cos(a)*r,cz=Math.sin(a)*r,h=.3+.32*wwRnd(),w=.03+.02*wwRnd(),dx=-Math.sin(a)*w,dz=Math.cos(a)*w,bd=.1+.12*wwRnd(),ox=Math.cos(a),oz=Math.sin(a),base=P.length/3;
P.push(cx-dx,0,cz-dz,cx+dx,0,cz+dz,cx-dx*.6+ox*bd*.35,h*.55,cz-dz*.6+oz*bd*.35,cx+dx*.6+ox*bd*.35,h*.55,cz+dz*.6+oz*bd*.35,cx+ox*bd,h,cz+oz*bd);
Cc.push(.07,.15,.04,.07,.15,.04,.2,.36,.08,.2,.36,.08,.44,.56,.18);for(let k=0;k<5;k++)N.push(0,1,0);I.push(base,base+1,base+2,base+1,base+3,base+2,base+2,base+3,base+4)}
const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));g.setAttribute("color",new THREE.Float32BufferAttribute(Cc,3));g.setIndex(I);return g})();
const wwGrassMat=new THREE.MeshStandardMaterial({vertexColors:!0,side:THREE.DoubleSide,roughness:1,metalness:0});
wwGrassMat.onBeforeCompile=sh=>{sh.uniforms.uTime=wwGU;sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nuniform float uTime;").replace("#include <begin_vertex>","#include <begin_vertex>\nfloat gph=instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;float gsw=(sin(uTime*1.8+gph)*.07+sin(uTime*3.1+gph*1.7)*.025)*position.y*position.y*3.;transformed.x+=gsw;transformed.z+=gsw*.6;")};
wwGrassMat.customProgramCacheKey=()=>"wwgrass";
const wwGCap=LOW?3500:21000,wwGR=LOW?26:40,wwGSp=LOW?.85:.5,wwGrass=new THREE.InstancedMesh(wwGrassGeo,wwGrassMat,wwGCap);wwGrass.frustumCulled=!1;wwGrass.count=0;S.add(wwGrass);
const wwGDummy=new THREE.Object3D();let wwGcx=1e9,wwGcz=1e9;
function wwGrassUpdate(){const px=C.position.x,pz=C.position.z;if(Math.abs(px-wwGcx)<6&&Math.abs(pz-wwGcz)<6)return;wwGcx=px;wwGcz=pz;
const s=wwGSp,i0=Math.floor((px-wwGR)/s),i1=Math.floor((px+wwGR)/s),j0=Math.floor((pz-wwGR)/s),j1=Math.floor((pz+wwGR)/s);let n=0;
for(let j=j0;j<=j1&&n<wwGCap;j++)for(let i=i0;i<=i1&&n<wwGCap;i++){let h=Math.imul(i,374761393)^Math.imul(j,668265263);h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;
const r1=(h&1023)/1023,r2=(h>>>10&1023)/1023,r3=(h>>>20&1023)/1023,x=(i+r1)*s,z=(j+r2)*s,d=Math.hypot(x-px,z-pz);if(d>wwGR)continue;if(r3>wwGS(x,z,wwGD))continue;
const sc=(.7+.8*((h>>>3&255)/255))*wwCl((wwGR-d)/(wwGR*.3),0,1);if(sc<.05)continue;
wwGDummy.position.set(x,wwGS(x,z,wwHG)-.03,z);wwGDummy.rotation.set(0,r1*37,0);wwGDummy.scale.set(sc,sc,sc);wwGDummy.updateMatrix();wwGrass.setMatrixAt(n++,wwGDummy.matrix)}
wwGrass.count=n;wwGrass.instanceMatrix.needsUpdate=!0}
// ---- florestas ----
function wwMerge(list){const P=[],N=[],U=[],Cc=[],I=[];let off=0;for(const it of list){const g=it.g,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv;
for(let i=0;i<pa.count;i++){P.push(pa.getX(i),pa.getY(i),pa.getZ(i));N.push(na.getX(i),na.getY(i),na.getZ(i));U.push(ua.getX(i),ua.getY(i));Cc.push(it.col[0],it.col[1],it.col[2])}
if(g.index){for(let i=0;i<g.index.count;i++)I.push(g.index.getX(i)+off)}else for(let i=0;i<pa.count;i++)I.push(i+off);off+=pa.count}
const m=new THREE.BufferGeometry();m.setAttribute("position",new THREE.Float32BufferAttribute(P,3));m.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));m.setAttribute("uv",new THREE.Float32BufferAttribute(U,2));m.setAttribute("color",new THREE.Float32BufferAttribute(Cc,3));m.setIndex(I);return m}
{const T=(g,x,y,z)=>{g.translate(x,y,z);return g},cyl=(a,b,h,seg)=>new THREE.CylinderGeometry(a,b,h,seg),
arvore=(alt,abre,folhas,verde,nivel=2,tam=1)=>{const L=[],up=new THREE.Vector3(0,1,0),R=()=>wwRnd()-.5,
leaf=p=>{const r=(.5+.3*wwRnd())*Math.sqrt(tam)*(folhas>2?1.1:.7),g=LOW?new THREE.OctahedronGeometry(r,0):new THREE.IcosahedronGeometry(r,0);g.scale(1,.8+.25*wwRnd(),1);g.rotateY(wwRnd()*6.28);g.translate(p.x+R()*.4,p.y+R()*.3,p.z+R()*.4);const k=1.05+.35*wwRnd();L.push({g:g,col:[Math.min(1,verde[0]*k),Math.min(1,verde[1]*k*1.15),Math.min(1,verde[2]*k)]})},
ramo=(p,dir,len,r,nivel)=>{const g=new THREE.CylinderGeometry(r*.5,r,len,nivel>1?6:3,1,!0);g.translate(0,len/2,0);g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up,dir)));g.translate(p.x,p.y,p.z);L.push({g:g,col:[.2,.15,.1]});
if(!nivel)return leaf(p.clone().addScaledVector(dir,len));if(1==nivel&&folhas>2)leaf(p.clone().addScaledVector(dir,len*.7));
for(let i=0;i<3;i++){const d=dir.clone().add(new THREE.Vector3(R(),R()*.7,R()).multiplyScalar(1.8*abre));d.y+=.2;ramo(p.clone().addScaledVector(dir,len*(i==2?1:.45+.25*i)),d.normalize(),len*(.6+.15*wwRnd()),r*.45,nivel-1)}};
const o=new THREE.Vector3;alt&&L.push({g:T(cyl(.1,.26,alt,7),0,alt/2,0),col:[.22,.16,.1]});
if(!alt)for(let i=0;i<7;i++)ramo(o.clone(),new THREE.Vector3(Math.cos(i*2.4)*abre,1,Math.sin(i*2.4)*abre).normalize(),.55+.3*wwRnd(),.03,nivel);else for(let i=0;i<5;i++){const a=i*2.4,y=alt*(.45+.13*i);ramo(o.clone().set(0,y,0),new THREE.Vector3(Math.cos(a)*abre,i==4?1.5:.6,Math.sin(a)*abre).normalize(),alt*(nivel?.42:.55)*(1-.07*i),.09,nivel)}
return wwMerge(L)},
F=LOW?11:24,TIPOS=[[5.8,.55,F,[.1,.24,.07]],[4,1.05,F,[.22,.34,.08]],[3,.8,F,[.3,.4,.1]],[6.5,.85,F,[.14,.28,.1]],[4.5,.9,2,[.38,.3,.08]]],
V=TIPOS.map(p=>[[],arvore(p[0],p[1],p[2],p[3],2,p[2]>2?1.9:1.3),arvore(p[0],p[1],p[2]>2?26:3,p[3],0,4)]),
moita=[[],arvore(0,1.2,LOW?24:45,[.17,.31,.08],1,1.3),null],
fm=new THREE.MeshStandardMaterial({vertexColors:!0,side:THREE.DoubleSide,roughness:1,metalness:0,flatShading:!0}),pl=[],bl=[],
forests=[[-190,-90,50],[190,-70,45],[-70,140,55],[60,160,50],[205,170,40],[-200,170,40],[-60,-215,30],[130,-225,25],[-215,-20,30],[215,40,30],[-95,-20,22],[90,-30,20]],sp=LOW?7:4.6;
const step=LOW?8:5,lim=MH-4,solid=bx.slice(),areas=wwRects.concat(wwPred),
livre=(x,z)=>Math.max(Math.abs(x),Math.abs(z))>MH-13&&!areas.some(r=>Math.abs(x-r[0])<r[2]/2+4&&Math.abs(z-r[1])<r[3]/2+4)&&!solid.some(o=>Math.abs(x-o.x)<o.hx+2&&Math.abs(z-o.z)<o.hz+2)&&!([-75,-45,-15,15,45,75].some(a=>Math.abs(x-a)<3.5)&&[-50,-25,0,25,50].some(a=>Math.abs(z-a)<3.5));
for(let gx=-lim;gx<=lim;gx+=step)for(let gz=-lim;gz<=lim;gz+=step){const px=gx+(wwRnd()-.5)*step*.8,pz=gz+(wwRnd()-.5)*step*.8;
if(!livre(px,pz))continue;const y=wwH(px,pz);if(wwTrn>0)continue;
const sc=.55+1.35*Math.pow(wwRnd(),1.5),h=sc*(.9+.25*wwRnd()),w=sc*(.85+.3*wwRnd()),q=[px,y-.05,pz,0,wwRnd()*6.28,0,w,h,w];V[wwRnd()<.08?4:Math.floor(4*wwRnd())][0].push(q);bx.push({x:px,z:pz,hx:.24*w,hz:.24*w,h:6*h})}
const c=new THREE.Color(),col=()=>{const k=.8+.35*wwRnd();return c.setRGB(k,k*(.9+.2*wwRnd()),k*.9)};for(let gx=-lim;gx<=lim;gx+=step)for(let gz=-lim;gz<=lim;gz+=step){const px=gx+(wwRnd()-.5)*step,pz=gz+(wwRnd()-.5)*step;
if(!livre(px,pz))continue;const y=wwH(px,pz);if(wwTrn>0)continue;const e=.6+.9*wwRnd();moita[0].push([px,y-.05,pz,0,wwRnd()*6.28,0,e,e*(.7+.4*wwRnd()),e])}
for(const[lista,perto,longe]of V.concat([moita])){const q={};for(const t of lista)(q[Math.floor(t[0]/40)+","+Math.floor(t[2]/40)]||=[]).push(t);
for(const g of[perto,longe])g&&(g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,6,0),48));
for(const k in q){const[i,j]=k.split(",").map(Number),lod=new THREE.LOD,cx=i*40+20,cz=j*40+20,cores=q[k].map(()=>col().clone());lod.position.set(cx,0,cz);
[perto,longe].forEach((g,n)=>{if(!g)return lod.addLevel(new THREE.Object3D,LOW?45:70);const m=new THREE.InstancedMesh(g,fm,q[k].length);q[k].forEach((t,a)=>{wwDummy.position.set(t[0]-cx,t[1],t[2]-cz);wwDummy.rotation.set(0,t[4],0);wwDummy.scale.set(t[6],t[7],t[8]);wwDummy.updateMatrix();m.setMatrixAt(a,wwDummy.matrix);m.setColorAt(a,cores[a])});m.receiveShadow=!1;lod.addLevel(m,n?(LOW?40:60):0)});S.add(lod)}}}
// ---- fumaça e fogo ----
const wwPl=[],wwGl=[];
function wwPlume(px,pz,n,sc){for(let i=0;i<n;i++){const m=new THREE.SpriteMaterial({map:tSmoke,color:i<2?1710618:2763306,transparent:!0,depthWrite:!1,opacity:Math.max(.12,.55-i*.05)}),s=new THREE.Sprite(m),y=3+i*9*sc;s.position.set(px,y,pz);s.scale.setScalar((8+i*6)*sc);S.add(s);wwPl.push({s:s,x:px,y:y,ph:wwRnd()*6.28,op:m.opacity,i:i})}}
for(const p of[[-30,-12],[30,12],[0,-34]])wwPlume(p[0],p[1],6,.8+wwRnd()*.3);
for(const p of[[0,0],[10,-9]]){wwPlume(p[0],p[1],5,.45);const m=new THREE.SpriteMaterial({map:tGlow,color:16743978,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending}),s=new THREE.Sprite(m);s.position.set(p[0],2.3,p[1]);s.scale.setScalar(5);S.add(s);wwGl.push({s:s,ph:wwRnd()*6})}
function wwUpdate(){const t=performance.now()/1e3;wwGU.value=t;wwGrassUpdate();for(const p of wwPl){p.s.position.x=p.x+Math.sin(t*.12+p.ph)*(1.5+p.i*1.6);p.s.material.opacity=p.op*(.85+.15*Math.sin(t*.3+p.ph))}
for(const g of wwGl){g.s.scale.setScalar(5*(1+.15*Math.sin(t*13+g.ph)+.1*Math.sin(t*7.3)));g.s.material.opacity=.8+.2*Math.sin(t*9+g.ph)}}
// ---- sombra que acompanha o jogador (mapa grande) ----
const wwShC=new THREE.Vector3(1e9,0,1e9);S.add(sun.target);
function wwShFollow(){const p=C.position;if(Math.hypot(p.x-wwShC.x,p.z-wwShC.z)>16){wwShC.set(Math.round(p.x/8)*8,0,Math.round(p.z/8)*8);sun.position.set(wwShC.x+25,50,wwShC.z+15);sun.target.position.copy(wwShC);sun.target.updateMatrixWorld();shDirty=1}}
let wwGy=0,wwBobY=0;

window.__w1=S.children.length;
