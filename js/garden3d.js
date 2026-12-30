import * as THREE from "three";
const canvas=document.getElementById("gardenCanvas");
if(canvas){
 const wrap=canvas.parentElement,scene=new THREE.Scene();scene.background=new THREE.Color("#302735");
 const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,2.2,6);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 scene.add(new THREE.HemisphereLight(0xffe6ed,0x332638,2));
 const light=new THREE.DirectionalLight(0xffd5c5,3);light.position.set(3,5,4);scene.add(light);
 const bouquet=new THREE.Group();scene.add(bouquet);
 const green=new THREE.MeshStandardMaterial({color:0x315c42,roughness:.8}),red=new THREE.MeshStandardMaterial({color:0xb72e50,roughness:.55}),pink=new THREE.MeshStandardMaterial({color:0xe68b9c,roughness:.55});
 for(let i=0;i<7;i++){const x=(Math.random()-.5)*1.25,z=(Math.random()-.5)*.7,y=.15+Math.random()*.3;const stem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,1.7,8),green);stem.position.set(x,-.2,z);stem.rotation.z=(Math.random()-.5)*.45;bouquet.add(stem);const flower=new THREE.Group();flower.position.set(x,y+.7,z);for(let j=0;j<9;j++){const a=j*Math.PI*2/9,p=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),j%2?red:pink);p.scale.set(1,.48,.7);p.position.set(Math.cos(a)*.17,Math.sin(a)*.17,0);p.rotation.z=a;flower.add(p)}const core=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),new THREE.MeshStandardMaterial({color:0xf0c56b}));flower.add(core);bouquet.add(flower)}
 const butterfly=new THREE.Group();const wingMat=new THREE.MeshStandardMaterial({color:0xf0b7cb,side:THREE.DoubleSide,roughness:.5});for(const side of [-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),wingMat);w.scale.set(.8,1.35,.12);w.position.x=side*.2;butterfly.add(w)}const body=new THREE.Mesh(new THREE.CapsuleGeometry(.035,.28,4,8),new THREE.MeshStandardMaterial({color:0x27202a}));body.rotation.z=Math.PI/2;butterfly.add(body);scene.add(butterfly);
 let dragging=false,lastX=0,rot=0;wrap.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;wrap.setPointerCapture(e.pointerId)});wrap.addEventListener("pointerup",()=>dragging=false);wrap.addEventListener("pointermove",e=>{if(dragging){rot+=(e.clientX-lastX)*.009;lastX=e.clientX}});let zoom=6;wrap.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(4,Math.min(9,zoom+e.deltaY*.006))},{passive:false});
 function resize(){const w=wrap.clientWidth,h=wrap.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}window.addEventListener("resize",resize);resize();
 function animate(t){requestAnimationFrame(animate);bouquet.rotation.y=rot+Math.sin(t*.0003)*.12;bouquet.position.y=Math.sin(t*.001)*.06;camera.position.z=zoom;camera.lookAt(0,.1,0);butterfly.position.set(Math.sin(t*.001)*1.1,1.7+Math.sin(t*.002)*.2,.3);butterfly.rotation.y=Math.sin(t*.001)*.4;butterfly.rotation.z=Math.sin(t*.01)*.25;renderer.render(scene,camera)}animate(0);
}