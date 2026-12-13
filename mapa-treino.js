/* ===== MODO TREINAMENTO (opcional) ===== */
(()=>{
const play=$('hPlay');if(!play)return;
const btn=document.createElement('button');btn.className='play gl';btn.id='hTrain';
btn.style.background='linear-gradient(#1f7a8c,#125563)';btn.style.boxShadow='none';
btn.innerHTML='<b style="font-size:min(22px,5vh)">TREINAMENTO</b><small>Ilha solo com alvos e munição infinita</small>';
play.after(btn);
let on=0,G=null,save=null,solid=[],hits=[],movers=[],timer=0,extra=[];
const mt=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
function mesh(geo,c,x,y,z){const m=new THREE.Mesh(geo,mt(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m}
function block(x,z,w,h,d,c){hits.push(mesh(new THREE.BoxGeometry(w,h,d),c,x,h/2,z));solid.push({x,z,hx:w/2,hz:d/2,h})}
function sign(txt,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#14323a';g.fillRect(0,0,512,128);g.fillStyle='#fff';g.font='bold 54px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,66);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.8),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));m.position.set(x,y,z);G.add(m)}
function palm(x,z){block(x,z,.35,3.6,.35,0x7a5a38);for(let i=0;i<6;i++){const a=i*1.047,l=mesh(new THREE.BoxGeometry(2,.06,.5),0x2f7d3a,x+Math.cos(a)*.9,3.55,z-Math.sin(a)*.9);l.rotation.set(0,a,-.28,'YXZ')}}
function build(){
 G=new THREE.Group();
 const disc=(r,c,y)=>{const m=mesh(new THREE.CircleGeometry(r,48),c,0,y,0);m.rotation.x=-Math.PI/2;m.castShadow=false;return m};
 disc(220,0x2b7fa8,-.04);hits.push(disc(38,0xd9c48c,-.01),disc(31,0x6f9a4a,0));
 /* norte: estande de tiro */
 block(0,5,14,1,.4,0x8a6a45);sign('Estande de tiro',0,2.6,5);
 for(const x of[-7,7])block(x,-10,.3,1.2,30,0x8a8a84);
 block(0,-28,15,3.2,.6,0x6d6a60);
 [[10,-5],[20,-15],[30,-25]].forEach(([d,z])=>sign(d+' m',-8.6,1.7,z));
 for(const[z,v,c]of[[-11,1.3,0xe8e2d0],[-21,2,0xf0b43c]]){
  const t=mesh(new THREE.CylinderGeometry(.45,.45,.08,24),c,0,1.4,z);t.rotation.x=Math.PI/2;
  const o=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.1,16),mt(0xc0282d));t.add(o);hits.push(t,o);movers.push({t,v,z})}
 /* leste: combate próximo */
 sign('Combate próximo',17,2.9,9);
 block(17,4,6,2.5,2.4,0xa8452f);block(25,-3,2.4,2.5,6,0x2f5f8a);block(16,-9,6,2.5,2.4,0x4d7a46);block(21,-2,1.4,1.1,1.4,0x8a6a45);
 /* oeste: movimentação em zigue-zague */
 sign('Movimentação',-19,2.9,11);
 for(let i=0;i<5;i++)block(i%2?-17:-22,7-i*4.5,6,1.4,.5,0xc9a15a);
 [[-27,14],[-12,22],[12,23],[28,13],[-26,-18],[24,-20],[0,-34]].forEach(p=>palm(...p));
 S.add(G);
 /* borda: impede entrar no mar */
 for(let i=0;i<64;i++){const a=i/64*6.2832;solid.push({x:Math.cos(a)*37.5,z:Math.sin(a)*37.5,hx:2,hz:2,h:3})}
}
function place(d,x,z){d.x0=x;d.z0=z;resetDM(d)}
function enter(){
 if(on)return;on=1;out.hidden=false;if(!G)build();else G.visible=true;
 const world=S.children.filter((o,i)=>i>=__w0&&i<__w1&&!o.isLight&&o.visible);world.push(fl);
 world.forEach(o=>o.visible=false);
 save={world,bx:bx.splice(0),obs:obs.splice(0),feet:wwFeet,upd:wwUpdate,x:DM[0].x0,z:DM[0].z0};
 for(const b of solid)bx.push(b);for(const m of hits)obs.push(m);BXN=-1;
 wwFeet=()=>0;
 wwUpdate=()=>{const s=performance.now()/1e3;for(const m of movers)m.t.position.x=Math.sin(s*m.v)*5};
 place(DM[0],-3,-5);
 for(const[x,z]of[[3,-15],[-2,-25],[21,7],[20,-13]]){const d=mkDM(x,z);d.wk=extra.length;DM.push(d);window.skAttach&&window.skAttach(d);dmSync(d);extra.push(d)}
 C.position.set(0,1.35,12);yaw=0;pitch=0;shDirty=1;
 timer=setInterval(()=>{hp=200;for(const w of WP)w.rs=w.res},500);
}
function leave(){
 if(!on)return;on=0;out.hidden=true;clearInterval(timer);G.visible=false;
 save.world.forEach(o=>o.visible=true);
 bx.splice(0,bx.length,...save.bx);obs.splice(0,obs.length,...save.obs);BXN=-1;
 wwFeet=save.feet;wwUpdate=save.upd;
 wnClear();dbClear();
 for(const d of extra){for(let i=DMS.length-1;i>=0;i--){const m=DMS[i];if(m.userData.dm===d){m.parent&&m.parent.remove(m);DMS.splice(i,1)}}
  S.remove(d.stump);d.gm&&S.remove(d.gm);holeReset(d);DM.splice(DM.indexOf(d),1)}
 extra=[];place(DM[0],save.x,save.z);respawn();shDirty=1;
}
let wants=0;
const out=document.createElement('button');out.textContent='Sair do treinamento';out.hidden=true;$('mgo').after(out);
out.onclick=()=>{leave();$('mgo').click()};
const start=window.__startGame;
btn.onclick=()=>{if(!window.AUTHED)return;wants=1;start()};
play.addEventListener('click',()=>{wants=0;leave()},true);
/* entra na ilha quando o menu inicial fecha */
new MutationObserver(()=>{if(wants&&$('home').style.display==='none'){wants=0;enter()}}).observe($('home'),{attributes:true,attributeFilter:['style']});
})();
