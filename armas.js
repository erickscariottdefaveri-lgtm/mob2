const GC={};function bg(t,e,o){
const n=[t,e,o].join(),a=GC[n];if(a)return a;const r=Math.min(.004,.2*Math.min(t,e,o)),s=new THREE.Shape,i=(t-2*r)/2,c=(e-2*r)/2;s.moveTo(-i,-c),s.lineTo(i,-c),
s.lineTo(i,c),s.lineTo(-i,c),s.closePath();const l=new THREE.ExtrudeGeometry(s,{depth:o-2*r,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:1,steps:1
});return l.translate(0,0,-(o/2-r)),l.setAttribute("uv2",l.attributes.uv),GC[n]=l}function B(t,e,o,n,a,r,s,i,c=0,l=0){const d=new THREE.Mesh(bg(e,o,n),M[i])
;return d.position.set(a,r,s),d.rotation.x=c,d.rotation.z=l,t.add(d),d}function Cy(t,e,o,n,a,r,s,i){
const c=new THREE.Mesh(new THREE.CylinderGeometry(i||e,e,o,14),M[s]);return c.rotation.x=Math.PI/2,c.position.set(n,a,r),t.add(c),c}function arms(t,e,o,n,a){
const r=new THREE.Group,s=new THREE.Group;B(r,.065,.065,.1,-.01,o,e,"glove"),B(r,.086,.082,.22,-.07,o-.07,e+.27,"armor",-.18,.2),
B(r,.075,.07,.45,-.07,o-.07,e+.27,"cloth",-.18,.2),B(s,.055,.07,.08,0,a,n,"glove"),B(s,.086,.082,.22,.09,a-.08,n+.28,"armor",-.15,-.2),
B(s,.075,.07,.45,.09,a-.08,n+.28,"cloth",-.15,-.2),t.add(r,s),t.userData.lh=r,t.userData.rh=s,t.userData.gr=[0,a,n],t.userData.gl=[-.01,o,e]}const WP=[{k:"m4",
f:"m4a1",n:"M4A1 5.56x45",mag:30,res:150,rpm:780,dmg:30,auto:1,rec:.011,spr:.012,rl:2.3,pel:1,sh:.5,mz:[0,.012,-.66],fl:.22,sm:2,sa:.02,cy:0,len:.85},{k:"gl",
f:"glock17",n:"Glock 17 9x19",mag:17,res:85,rpm:420,dmg:26,auto:0,rec:.02,spr:.01,rl:1.6,pel:1,sh:.6,mz:[0,.024,-.12],fl:.12,sm:1,sa:.04,cy:0,len:.2},{k:"sg",
f:"remington870",n:"Remington 870 12ga",mag:8,res:32,rpm:70,dmg:15,auto:0,rec:.07,spr:.06,rl:3,pel:8,sh:1.5,mz:[0,.02,-.65],fl:.4,sm:5,sa:.08,cy:330,len:1.05},{
k:"sn",f:"m24",n:"M24 7.62x51",mag:5,res:25,rpm:48,dmg:120,auto:0,rec:.05,spr:.002,rl:3.2,pel:1,zoom:1,sh:1.8,mz:[0,.02,-.9],fl:.5,sm:5,sa:.08,cy:550,len:1.2
}],WT={gun:{m4:3.4,gl:.9,sg:3.6,sn:5.2},rd:{m4:.012,gl:.012,sg:.035,sn:.025},LIGHT:10,HEAVY:40,SPD:.3,JMP:.25,SWP:.1,REC:.1,
body:[5,12,3,3,2.2,2.2,1,1,14,6,6,4.5,4.5,1.5,1.5]};WP.forEach(t=>{t.kg=WT.gun[t.k],t.wb=1+.12*(t.kg-2.5)});const wLoad=()=>{let t=0
;for(const e of WP)t+=e.kg+((e.am||0)+(e.rs||0))*WT.rd[e.k];return t
},wEnc=()=>Math.max(0,Math.min(1,(wLoad()-WT.LIGHT)/(WT.HEAVY-WT.LIGHT))),wRec=t=>Math.max(.6,Math.min(1.25,1.3-WT.REC*t.kg)),mk=[(t,e)=>{
B(t,.052,.07,.3,0,.02,0,"metal"),B(t,.046,.065,.2,0,-.045,.04,"metal"),B(t,.026,.012,.32,0,.062,-.01,"steel"),Cy(t,.034,.3,0,.01,-.26,"poly"),
B(t,.012,.012,.3,0,.045,-.26,"steel"),B(t,.012,.012,.3,0,-.02,-.26,"steel"),Cy(t,.011,.18,0,.012,-.5,"steel"),Cy(t,.017,.06,0,.012,-.63,"metal"),
B(t,.007,.045,.007,0,.07,-.44,"metal"),B(t,.024,.03,.05,0,.08,.1,"metal"),B(t,.032,.1,.045,0,-.12,.1,"poly",-.3),B(t,.01,.018,.07,0,-.085,.04,"metal"),
Cy(t,.017,.2,0,0,.25,"metal"),B(t,.04,.095,.13,0,-.02,.34,"poly"),e.userData.mag=B(t,.032,.16,.065,0,-.14,-.01,"poly",.18),
e.userData.sl=B(t,.012,.02,.04,.03,.04,.02,"steel"),arms(e,-.26,-.015,.1,-.115)},(t,e)=>{e.userData.sl=B(t,.034,.042,.2,0,.022,0,"metal"),
B(t,.029,.028,.17,0,-.012,.01,"poly"),B(t,.033,.115,.055,0,-.075,.07,"poly",-.14),B(t,.01,.013,.05,0,-.04,-.01,"poly"),Cy(t,.007,.025,0,.024,-.108,"steel"),
B(t,.006,.012,.008,0,.049,-.09,"steel"),B(t,.018,.01,.012,0,.049,.09,"steel"),e.userData.mag=B(t,.036,.012,.06,0,-.138,.08,"poly",-.14),arms(e,0,-.04,.065,-.07)
},(t,e)=>{Cy(t,.016,.56,0,.02,-.36,"steel"),Cy(t,.014,.46,0,-.022,-.3,"metal"),B(t,.046,.075,.2,0,0,0,"metal"),
e.userData.sl=B(t,.042,.05,.17,0,-.03,-.27,"wood"),B(t,.044,.1,.26,0,-.035,.3,"wood",.1),B(t,.034,.07,.06,0,-.07,.1,"wood",-.2),
B(t,.01,.018,.06,0,-.05,.04,"metal"),B(t,.006,.012,.006,0,.036,-.63,"steel"),B(t,.018,.006,.4,0,.04,-.25,"metal"),arms(e,-.27,-.035,.1,-.075)},(t,e)=>{
Cy(t,.014,.62,0,.02,-.52,"steel"),Cy(t,.019,.06,0,.02,-.85,"metal"),B(t,.042,.062,.3,0,0,0,"metal"),B(t,.048,.08,.52,0,-.045,.1,"od"),
B(t,.046,.12,.2,0,-.05,.33,"od",.12),Cy(t,.022,.32,0,.085,-.04,"metal"),Cy(t,.031,.07,0,.085,-.22,"metal"),Cy(t,.027,.05,0,.085,.14,"metal"),
Cy(t,.026,.004,0,.085,-.256,"glass"),B(t,.014,.03,.03,0,.05,-.1,"metal"),B(t,.014,.03,.03,0,.05,.05,"metal")
;const o=B(t,.06,.012,.012,.045,.015,.06,"steel"),n=new THREE.Mesh(new THREE.SphereGeometry(.011,8,6),M.steel);n.position.x=.03,o.add(n),e.userData.sl=o,
B(t,.03,.04,.1,0,-.07,.04,"metal"),arms(e,-.18,-.05,.17,-.08)}];function scr(t,e,o,n,a){
Cy(t,.0035,.003,e,o,n,"steel").rotation.set("z"==a?Math.PI/2:0,0,"x"==a?Math.PI/2:0)}function rail(t,e,o,n,a,r,s){
for(let i=0;i<r;i++)B(t,.03,.007,a/r*.5,e,o,n-a*i/r,s||"steel")}function ser(t,e,o,n,a,r,s,i){for(let c=0;c<s;c++)B(t,a,r,.0015,e,o,n+c*i,"dark")}
function ribs(t,e,o,n,a,r){for(let s=0;s<a;s++)B(t,e,.004,o,0,n+s*r,0,"metal")}const DET=[(t,e)=>{rail(t,0,.071,.14,.3,12),rail(t,0,.052,-.12,.3,12,"metal"),
ribs(e.userData.mag,.034,.067,-.065,6,.026),B(t,.003,.03,.075,.0265,.03,.04,"dark"),B(t,.036,.004,.03,0,.012,-.63,"dark"),B(t,.004,.036,.03,0,.012,-.63,"dark"),
B(t,.02,.025,.03,0,.018,-.42,"steel"),B(t,.004,.012,.022,-.027,-.02,.05,"steel"),B(t,.005,.022,.008,0,-.07,.045,"steel"),
B(t,.004,.04,.012,.012,.072,-.44,"metal"),B(t,.004,.04,.012,-.012,.072,-.44,"metal"),B(t,.05,.012,.07,0,-.095,0,"metal")
;for(const e of[[.027,.02,-.05,"x"],[.027,-.04,.08,"x"],[.027,.02,.1,"x"],[0,0,.34,"y"]])scr(t,...e)},(t,e)=>{ser(t,0,.024,.05,.0355,.028,6,.007),
ser(t,0,.024,-.07,.0355,.028,3,.007),B(t,.004,.012,.045,.0175,.03,0,"dark"),B(t,.005,.018,.008,0,-.032,.015,"steel")
;for(let e=0;e<3;e++)B(t,.0345,.004,.054,0,-.052-.02*e,.075,"dark",-.14);B(t,.03,.006,.03,0,-.028,-.055,"metal"),B(t,.012,.006,.004,0,.054,.098,"dark"),
scr(t,.0175,.02,.07,"x")},(t,e)=>{B(t,.003,.03,.06,.0235,.012,0,"dark"),B(t,.03,.003,.06,0,-.04,.05,"dark"),Cy(t,.021,.016,0,.02,-.58,"steel"),
Cy(t,.017,.03,0,-.022,-.56,"steel"),B(t,.046,.1,.01,0,-.035,.435,"dark",.1);for(let e=0;e<6;e++)B(t,.0435,.03,.002,0,-.03,.02*e-.34,"dark")
;B(t,.01,.01,.012,0,.04,.03,"red"),B(t,.005,.018,.008,0,-.06,.045,"steel"),scr(t,.024,.02,-.05,"x"),scr(t,.024,.02,.06,"x"),scr(t,0,.0375,0,"y")},(t,e)=>{
Cy(t,.01,.02,0,.113,-.04,"metal").rotation.set(0,0,0),Cy(t,.01,.02,.034,.085,-.04,"metal").rotation.set(0,0,Math.PI/2),Cy(t,.025,.01,0,.085,-.1,"steel"),
Cy(t,.025,.01,0,.085,.05,"steel"),Cy(t,.022,.004,0,.085,.166,"glass"),Cy(t,.012,.12,0,.015,.12,"steel"),B(t,.03,.012,.12,0,-.1,.04,"metal"),
B(t,.021,.004,.012,0,.02,-.84,"dark"),B(t,.004,.021,.012,0,.02,-.86,"dark"),B(t,.04,.02,.2,0,0,.31,"od"),B(t,.048,.125,.015,0,-.05,.435,"dark",.12),
scr(t,.022,.02,-.05,"x"),scr(t,.022,.02,.1,"x"),scr(t,0,.032,0,"y")}],LT=(t,e,o,n,a,r)=>{
const s=new THREE.Mesh(new THREE.LatheGeometry(e.map(t=>new THREE.Vector2(t[0],t[1])),20),M[r]);return s.rotation.x=Math.PI/2,s.position.set(o,n,a),t.add(s),s
},drop=(t,...e)=>e.sort((t,e)=>e-t).forEach(e=>t.remove(t.children[e])),DET2=[(t,e)=>{drop(t,7,12),
LT(t,[[0,-.6],[.0175,-.6],[.0175,-.62],[.0145,-.62],[.0145,-.634],[.0175,-.634],[.0175,-.66],[.0145,-.66],[.0145,-.672],[.0175,-.672],[.0175,-.69],[.0125,-.7],[0,-.7]].reverse(),0,.012,0,"metal"),
LT(t,[[0,.15],[.0195,.15],[.0195,.18],[.0175,.2],[.0175,.34],[0,.34]],0,0,0,"metal"),
[-.115,-.4].forEach(e=>LT(t,[[.03,-.012],[.039,-.012],[.039,.012],[.03,.012]],0,.01,e,"steel")),B(t,.043,.098,.012,0,-.02,.41,"rubber")},null,null,(t,e)=>{
drop(t,7,6,5,1),
LT(t,[[0,-.254],[.026,-.254],[.031,-.25],[.031,-.19],[.027,-.17],[.022,-.15],[.022,.1],[.0245,.108],[.0285,.12],[.0285,.134],[.027,.14],[.027,.164],[0,.164]],0,.085,0,"metal"),
LT(t,[[0,-.82],[.016,-.82],[.02,-.825],[.02,-.875],[.017,-.88],[0,-.88]].reverse(),0,.02,0,"steel"),B(t,.044,.122,.012,0,-.05,.446,"rubber",.12)
}],vm=new THREE.Group;vm.position.set(.2,-.22,-.45),C.add(vm),WP.forEach((t,e)=>{const o=new THREE.Group,n=new THREE.Group;o.add(n),o.userData.gun=n,mk[e](n,o),
DET[e](n,o),DET2[e]&&DET2[e](n,o);const a=o.userData;a.sl&&(a.sl.userData.z0=a.sl.position.z),a.mag&&(a.mag.userData.y0=a.mag.position.y),o.visible=!1,
vm.add(o),t.g=o,t.am=t.mag,t.rs=t.res,THREE.GLTFLoader&&(new THREE.GLTFLoader).load(PATH.models+t.f+".glb",e=>{
const n=e.scene,r=(new THREE.Box3).setFromObject(n),s=r.getSize(new THREE.Vector3),i=r.getCenter(new THREE.Vector3),c=t.len/(Math.max(s.x,s.y,s.z)||1)
;n.scale.setScalar(c),n.position.sub(i.multiplyScalar(c)),a.gun.visible=!1,o.add(n),n.traverse(t=>{t.isMesh&&(t.frustumCulled=!1)}),
e.animations&&e.animations.length&&(a.mx=new THREE.AnimationMixer(n),a.mx.clipAction(e.animations.find(t=>/idle/i.test(t.name))||e.animations[0]).play())
},void 0,()=>console.warn("[armas] "+PATH.models+t.f+".glb ausente: modelo procedural mantido"))});const mf=new THREE.Group;[0,Math.PI/2].forEach(t=>{
const e=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tGlow,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,fog:!1
}));e.rotation.y=t,mf.add(e)}),mf.visible=!1,vm.add(mf);const ml=new THREE.PointLight(16755285,0,6);vm.add(ml);
