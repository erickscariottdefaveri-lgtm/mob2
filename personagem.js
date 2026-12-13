/* ===== Soldado skinnado (GLB embutido) =====
 * Liga a malha do soldado (14 ossos) aos pontos do ragdoll do jogo.
 * Se algo falhar, o jogo continua usando os corpos procedurais antigos. */
(function(){
'use strict';
const T=window.THREE;
if(!T||!window.CHAR_GLB_B64)return;
const NB=14;
let G=null,failed=false;
const pend=[];          // corpos esperando o GLB carregar
const all=new Set();    // corpos com skin
let SK_MAT=null,SK_MATH=null,SK_CH=null,SK_TEX=null;

/* ---------- leitura do GLB ---------- */
async function inflate(b64){
  const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  if(typeof DecompressionStream==='undefined')throw new Error('sem DecompressionStream');
  const ds=new DecompressionStream('gzip');
  const buf=await new Response(new Blob([bin]).stream().pipeThrough(ds)).arrayBuffer();
  return buf;
}
function skToast(e){try{const m=String(e&&e.message||e),d=document.createElement('div');
  d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#300;color:#fff;font:12px/1.35 sans-serif;padding:8px 10px;border-radius:8px;pointer-events:none';
  d.textContent='Personagem nao carregou: '+m+(/fetch|Failed|NetworkError/i.test(m)?' (abra pelo site do GitHub Pages, nao pelo arquivo do celular)':'');
  document.body.appendChild(d);setTimeout(()=>d.remove(),15000)}catch(x){}}
function parseGLB(buf){
  const dv=new DataView(buf);
  if(dv.getUint32(0,true)!==0x46546C67)throw new Error('GLB invalido');
  let off=12,json=null,bin=null;
  while(off<buf.byteLength){
    const len=dv.getUint32(off,true),typ=dv.getUint32(off+4,true);off+=8;
    if(typ===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,off,len)));
    else if(typ===0x004E4942)bin=buf.slice(off,off+len);
    off+=len;
  }
  const comp={5126:[Float32Array,4],5121:[Uint8Array,1],5123:[Uint16Array,2]};
  const ncomp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
  const read=i=>{
    const a=json.accessors[i],v=json.bufferViews[a.bufferView],[C]=comp[a.componentType],n=a.count*ncomp[a.type];
    return new C(bin,(v.byteOffset||0)+(a.byteOffset||0),n);
  };
  const ibm=read(json.skins[0].inverseBindMatrices).slice();
  const geoms=[];
  for(const m of json.meshes){
    const at=m.primitives[0].attributes,g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(read(at.POSITION).slice(),3));
    g.setAttribute('normal',new T.BufferAttribute(read(at.NORMAL).slice(),3));
    if(at.TEXCOORD_0)g.setAttribute('uv',new T.BufferAttribute(read(at.TEXCOORD_0).slice(),2));
    const c4=read(at.COLOR_0),n=c4.length/4,c3=new Float32Array(n*3);
    for(let i=0;i<n;i++){c3[3*i]=c4[4*i]/255;c3[3*i+1]=c4[4*i+1]/255;c3[3*i+2]=c4[4*i+2]/255}
    g.setAttribute('color',new T.BufferAttribute(c3,3));
    const j=read(at.JOINTS_0),j16=new Uint16Array(j.length);for(let i=0;i<j.length;i++)j16[i]=j[i];
    g.setAttribute('skinIndex',new T.BufferAttribute(j16,4));
    const w=read(at.WEIGHTS_0),wf=new Float32Array(w.length);for(let i=0;i<w.length;i++)wf[i]=w[i]/65535;
    g.setAttribute('skinWeight',new T.BufferAttribute(wf,4));
    g.setIndex(new T.BufferAttribute(read(m.primitives[0].indices).slice(),1));
    g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),3);
    geoms.push({name:m.name,g});
  }
  return {ibm,geoms};
}

/* ---------- pose de repouso (a partir das matrizes inversas do GLB) ---------- */
const IB=[],R0=[],Y0=[];
function prepRest(ibm){
  for(let b=0;b<NB;b++){
    const m=new T.Matrix4().fromArray(ibm,16*b);IB.push(m);
    const w=m.clone().invert(),r=w.clone();r.elements[12]=r.elements[13]=r.elements[14]=0;
    R0.push(r);Y0.push(new T.Vector3(w.elements[4],w.elements[5],w.elements[6]).normalize());
  }
}

/* ---------- materiais ---------- */
function mats(){
  if(SK_MAT)return;
  if(!SK_TEX){SK_TEX=new T.Texture();SK_TEX.flipY=false;SK_TEX.encoding=T.sRGBEncoding;SK_TEX.anisotropy=4;const im=new Image();im.onload=()=>{SK_TEX.image=im;SK_TEX.needsUpdate=true};im.src='agente_atlas.jpg'}
  SK_MAT=new T.MeshStandardMaterial({vertexColors:true,map:SK_TEX,roughness:.8,metalness:.05,side:T.FrontSide});
  SK_MATH=new T.MeshStandardMaterial({vertexColors:true,map:SK_TEX,roughness:.8,metalness:.05,side:T.DoubleSide});
  SK_MAT.skinning=SK_MATH.skinning=true;
  SK_CH=new T.MeshBasicMaterial({transparent:true,opacity:.6,depthTest:false,depthWrite:false});SK_CH.skinning=true;
}

/* ---------- criar / remover ---------- */
function build(d){
  mats();
  const bones=[],inv=[];
  for(let i=0;i<NB;i++){const b=new T.Bone();b.matrixAutoUpdate=false;bones.push(b);inv.push(IB[i].clone())}
  const skel=new T.Skeleton(bones,inv),root=new T.Group(),meshes={};
  for(const {name,g} of G.geoms){
    const m=new T.SkinnedMesh(g,name==='Head'?SK_MATH:SK_MAT);
    m.frustumCulled=false;m.castShadow=!d.__pb;m.receiveShadow=true;m.bind(skel,new T.Matrix4());
    root.add(m);meshes[name]=m;
  }
  root.userData.skin=1;
  (window.S||S).add(root);
  d.sk={root,bones,skel,body:meshes.Body,arms:meshes.Arms,head:meshes.Head,ch:0};
  all.add(d);
}
window.skAttach=function(d){
  if(!d||d.sk)return;
  if(failed)return;
  if(!G){pend.push(d);return}
  try{build(d);window.skSync(d)}catch(e){console.warn('[skin] falhou',e);d.sk=null}
};
window.skRemove=function(d){
  if(!d){return}
  const i=pend.indexOf(d);if(i>=0)pend.splice(i,1);
  if(!d.sk)return;
  try{d.sk.root.parent&&d.sk.root.parent.remove(d.sk.root);d.sk.skel.dispose&&d.sk.skel.dispose()}catch(e){}
  all.delete(d);d.sk=null;
};
window.skCarved=d=>!!(d&&d.hs&&d.hs.n>0);

/* ---------- furos REAIS no colete: o shader descarta os pixels da malha ---------- */
const NF=16;
function furoMat(sk){
  if(sk.fm)return;
  mats();
  const u={value:[]};for(let i=0;i<NF;i++)u.value.push(new T.Vector4(0,0,0,0));
  const m=SK_MAT.clone();m.skinning=true;m.side=T.DoubleSide;
  m.onBeforeCompile=sh=>{
    sh.uniforms.uFuro=u;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBind;').replace('#include <begin_vertex>','#include <begin_vertex>\nvBind=position;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vBind;\nuniform vec4 uFuro['+NF+'];')
      .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
      float borda=0.0;
      for(int i=0;i<${NF};i++){
        vec4 f=uFuro[i];if(f.w<=0.0)continue;
        vec3 q=vBind-f.xyz;float d=length(q);
        float r=f.w*(1.0+0.22*sin(q.x*900.0)*sin(q.y*1100.0)+0.14*sin(q.z*1300.0));
        if(d<r)discard;
        if(d<r*1.6)borda=max(borda,1.0-(d-r)/(r*0.6));
      }`)
      .replace('#include <dithering_fragment>',`#include <dithering_fragment>
      gl_FragColor.rgb=gl_FrontFacing?mix(gl_FragColor.rgb,vec3(0.02),borda*0.7):vec3(0.012,0.009,0.008);`);
  };
  m.customProgramCacheKey=()=>'furoColete';
  sk.fm=m;sk.fu=u;sk.fi=0;
  if(!sk.ch)sk.body.material=m;
}
/* acha onde a bala entra e sai na malha visivel e abre os dois furos */
window.skFuro=function(d,ponto,dir){
  const sk=d.sk;if(!sk)return null;
  const mesh=sk.body,g=mesh.geometry,pos=g.attributes.position,idx=g.index.array;
  mesh.updateMatrixWorld(true);
  const W=[],v=new T.Vector3();
  for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);mesh.boneTransform(i,v);W.push(v.clone().applyMatrix4(mesh.matrixWorld))}
  const ray=new T.Ray(ponto.clone().addScaledVector(dir,-.5),dir.clone().normalize()),hit=new T.Vector3(),hits=[];
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i],b=idx[i+1],c=idx[i+2];
    if(!ray.intersectTriangle(W[a],W[b],W[c],false,hit))continue;
    const t=hit.distanceTo(ray.origin);if(t>1.1)continue;
    const k=new T.Vector3();if(!T.Triangle.getBarycoord(hit,W[a],W[b],W[c],k))continue;
    const bind=new T.Vector3().fromBufferAttribute(pos,a).multiplyScalar(k.x)
      .addScaledVector(v.fromBufferAttribute(pos,b),k.y).addScaledVector(v.fromBufferAttribute(pos,c),k.z);
    hits.push({t,bind,p:hit.clone()});
  }
  if(!hits.length)return null;
  hits.sort((x,y)=>x.t-y.t);
  const ent=hits[0];let sai=ent;
  for(const h of hits)if(h.t-ent.t<.45)sai=h;
  furoMat(sk);
  const add=(q,r)=>{sk.fu.value[sk.fi++%NF].set(q.x,q.y,q.z,r)};
  add(ent.bind,.014);if(sai!==ent)add(sai.bind,.022);
  return{ent:ent.p,sai:sai.p};
};
window.skFuroReset=d=>{const sk=d&&d.sk;if(!sk||!sk.fu)return;for(const f of sk.fu.value)f.set(0,0,0,0);sk.fi=0};

/* ---------- ossos a partir de 15 pontos ---------- */
const FRm=new T.Matrix4(),Rb=new T.Matrix4(),Qm=new T.Matrix4(),Bm=new T.Matrix4(),QQ=new T.Quaternion();
const vFU=new T.Vector3(),vFR=new T.Vector3(),vFF=new T.Vector3(),vX=new T.Vector3(),vY=new T.Vector3(),vZ=new T.Vector3(),vD=new T.Vector3(),vA=new T.Vector3();
function pv(P,i,s,out){const p=P[i];return out.set(p.x,p.y,p.z)}
/* P: lista de 15 {x,y,z} em coordenadas de mundo.  sc: escala. */
function poseBones(sk,P,sc,headPos,headQuat){
  const E=(i)=>P[i];
  vFU.set(P[1].x-P[8].x,P[1].y-P[8].y,P[1].z-P[8].z);if(vFU.lengthSq()<1e-10)vFU.set(0,1,0);vFU.normalize();
  vFR.set(P[3].x-P[2].x,P[3].y-P[2].y,P[3].z-P[2].z);if(vFR.lengthSq()<1e-10)vFR.set(1,0,0);vFR.normalize();
  vFF.crossVectors(vFR,vFU);if(vFF.lengthSq()<1e-8)vFF.set(0,0,1);vFF.normalize();
  vX.crossVectors(vFU,vFF).normalize();
  Rb.makeBasis(vX,vFU,vFF);
  const set=(b,M,org)=>{
    const e=M.elements,o=sk.bones[b].matrixWorld.elements;
    for(let k=0;k<3;k++){o[k]=e[k]*sc;o[4+k]=e[4+k]*sc;o[8+k]=e[8+k]*sc}
    o[3]=o[7]=o[11]=0;o[12]=org.x;o[13]=org.y;o[14]=org.z;o[15]=1;
  };
  // torso
  set(0,Bm.multiplyMatrices(Rb,R0[0]),P[8]);
  // cabeca
  Qm.makeRotationFromQuaternion(headQuat);Bm.multiplyMatrices(Qm,R0[1]);
  set(1,Bm,headPos);
  // membros: [osso, inicio, fim, filhos extras (osso, origem)]
  const lim=[
    [2,2,4],[3,4,6],[5,3,5],[6,5,7],
    [8,9,11],[9,11,13],[11,10,12],[12,12,14]
  ];
  for(const [b,s,e] of lim){
    vD.set(P[e].x-P[s].x,P[e].y-P[s].y,P[e].z-P[s].z);
    if(vD.lengthSq()<1e-10)vD.copy(Y0[b]).applyMatrix4(Rb);
    vD.normalize();
    vA.copy(Y0[b]).applyMatrix4(Rb);
    QQ.setFromUnitVectors(vA,vD);Qm.makeRotationFromQuaternion(QQ);
    Bm.multiplyMatrices(Qm,Rb).multiply(R0[b]);
    set(b,Bm,P[s]);
    // osso filho que acompanha a rotacao (mao com antebraco, pe com canela)
    const ch=b===3?4:b===6?7:b===9?10:b===12?13:-1;
    if(ch>=0){
      Bm.multiplyMatrices(Qm,Rb).multiply(R0[ch]);
      set(ch,Bm,P[e]);
    }
  }
}

const hq=new T.Quaternion(),hp=new T.Vector3();
window.skSync=function(d){
  const sk=d.sk;if(!sk)return;
  try{
    for(const m of d.ms)m.m.visible=false;
    for(const o of d.jm)o.m.visible=false;
    if(d.ar)for(const o of d.ar)o.m.visible=false;
    d.nk.visible=false;d.nj.visible=false;
    const carved=window.skCarved(d);
    sk.head.visible=!carved;
    if(!d.__pdm)d.head.visible=carved;
    d.head.updateMatrix();
    hp.copy(d.head.position);hq.copy(d.head.quaternion);
    poseBones(sk,d.pts,1,hp,hq);
    const ch=window.__skCh;
    if(ch){SK_CH.color.copy(ch.color);}
    if(!!ch!==!!sk.ch){
      sk.ch=!!ch;
      for(const m of [sk.body,sk.arms,sk.head]){m.material=ch?SK_CH:(m===sk.head?SK_MATH:(m===sk.body&&sk.fm)||SK_MAT);m.renderOrder=ch?1000:0}
    }
  }catch(e){if(!sk.err){sk.err=1;console.warn('[skin] sync',e)}}
};

/* ---------- corpo em 3a pessoa do proprio jogador ---------- */
const PBPTS=[];for(let i=0;i<15;i++)PBPTS.push({x:0,y:0,z:0});
const tv=new T.Vector3(),tv2=new T.Vector3();
let pbS=null,pbOK=false;
function pbBuild(){
  if(pbS||!G)return;
  pbS={__pb:1};build(pbS);
  for(const m of [pbS.sk.body,pbS.sk.arms,pbS.sk.head]){m.castShadow=false;m.layers.enable(1)}
  pbS.sk.root.layers.enable(1);
  // esconde o corpo procedural (mantem a arma/luva PBG)
  for(const c of PBT.children)if(c!==PB3)c.visible=false;
  for(const l of PBL)for(const c of l.H.children){c.visible=false;for(const c2 of c.children)c2.visible=false}
  for(const c of PB3.children)if(c!==PBA&&c!==PBH)c.visible=false;
  for(const c of PBH.children)c.visible=false;
  for(const t of TPARM){t.u.visible=t.e.visible=t.f.visible=t.h.visible=false}
  pbOK=true;
}
window.skPB=function(){
  try{
    if(typeof PB==='undefined')return;
    if(!pbOK){pbBuild();if(!pbOK)return}
    const sk=pbS.sk;
    sk.root.visible=PB.visible;
    if(!PB.visible)return;
    PB.updateMatrixWorld(true);
    const P=PBPTS,R=REST;
    // torso/ombros/quadril/pescoço: pontos fixos no corpo
    for(const i of [0,1,2,3,8,9,10]){tv.set(R[i][0],R[i][1],R[i][2]||0);PB.localToWorld(tv);P[i].x=tv.x;P[i].y=tv.y;P[i].z=tv.z}
    // pernas (H quadril, K joelho)
    PBL.forEach((l,i)=>{
      l.H.updateWorldMatrix(true,false);
      const hi=9+i,ki=11+i,ai=13+i;
      tv.set(0,0,0);l.H.localToWorld(tv);P[hi].x=tv.x;P[hi].y=tv.y;P[hi].z=tv.z;
      tv.set(0,0,0);l.K.localToWorld(tv);P[ki].x=tv.x;P[ki].y=tv.y;P[ki].z=tv.z;
      tv.set(R[ai][0]-R[ki][0],R[ai][1]-R[ki][1],(R[ai][2]||0)-(R[ki][2]||0));l.K.localToWorld(tv);
      P[ai].x=tv.x;P[ai].y=tv.y;P[ai].z=tv.z;
    });
    // bracos / cabeca (so quando em 3a pessoa)
    const show3=PB3.visible;
    sk.arms.visible=true;sk.head.visible=true;
    if(show3){
      PBA.updateWorldMatrix(true,false);
      TPARM.forEach((a,i)=>{
        const si=2+i,ei=4+i,wi=6+i;
        tv.copy(a.S);PBA.localToWorld(tv);P[si].x=tv.x;P[si].y=tv.y;P[si].z=tv.z;
        tv.copy(a.e.position);PBA.localToWorld(tv);P[ei].x=tv.x;P[ei].y=tv.y;P[ei].z=tv.z;
        tv.copy(a.h.position);PBA.localToWorld(tv);P[wi].x=tv.x;P[wi].y=tv.y;P[wi].z=tv.z;
      });
      PBH.updateWorldMatrix(true,false);
      tv.set(0,.13,0);PBH.localToWorld(tv);hp.copy(tv);PBH.getWorldQuaternion(hq);
    }else{
      // 1a pessoa: braços/cabeça ficam escondidos (camera esta dentro do corpo)
      for(let i=4;i<8;i++){const r=R[i];tv.set(r[0],r[1],r[2]||0);PB.localToWorld(tv);P[i].x=tv.x;P[i].y=tv.y;P[i].z=tv.z}
      tv.set(0,1.73,0);PB.localToWorld(tv);hp.copy(tv);PB.getWorldQuaternion(hq);
    }
    P[0].x=hp.x;P[0].y=hp.y-.05;P[0].z=hp.z;
    poseBones(sk,P,PB.scale.x,hp,hq);
    sk.arms.visible=show3;sk.head.visible=show3;
  }catch(e){if(!window.__skPBerr){window.__skPBerr=1;console.warn('[skin] PB',e)}}
};

/* ---------- corpos criados antes deste script (ex.: boneco de teste principal) ---------- */
try{if(typeof DM!=='undefined')for(const d of DM)if(d&&!d.sk&&!d.rp)window.skAttach(d)}catch(e){console.warn('[skin] catch-up',e)}

/* ---------- carregamento ---------- */
(async()=>{
  try{
    const rs=await fetch('agente.glb');if(!rs.ok)throw new Error('GLB '+rs.status);const buf=await rs.arrayBuffer();
    const r=parseGLB(buf);prepRest(r.ibm);G=r;
    for(const d of pend.splice(0)){try{if(all.has(d))continue;build(d);window.skSync(d)}catch(e){console.warn('[skin] attach',e);skToast(e)}}
    window.__skReady=true;
  }catch(e){failed=true;console.warn('[skin] GLB indisponivel, usando corpos procedurais',e);skToast(e)}
})();
})();
