import * as THREE from 'three';
const root=document.getElementById('game'),scene=new THREE.Scene();
scene.background=new THREE.Color(0x91cce0);scene.fog=new THREE.Fog(0x91cce0,45,145);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,250);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power'});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.shadowMap.enabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;root.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xcceeff,0x806044,2));
const sun=new THREE.DirectionalLight(0xffe0a6,2);sun.position.set(-25,45,25);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:1});
function box(w,h,d,x,y,z,c){let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
let ground=new THREE.Mesh(new THREE.PlaneGeometry(220,220),mat(0xc99b62));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
box(220,.12,17,0,.08,0,0x353b40);box(17,.12,220,0,.09,0,0x353b40);
for(let i=-100;i<=100;i+=8){box(.18,.03,.7,0,.17,i,0xf5d879);box(.7,.03,.18,i,.17,0,0xf5d879)}
box(220,.25,2.4,0,.2,10,0xb8a28a);box(220,.25,2.4,0,.2,-10,0xb8a28a);
box(2.4,.25,220,10,.2,0,0xb8a28a);box(2.4,.25,220,-10,.2,0,0xb8a28a);
const colors=[0xf0b66d,0xe7d5ad,0xd76f4d,0x8eb3a0,0xf2d18c,0xc6a1bd,0xd8d8c8];
function building(x,z,w,d,h,c){let g=new THREE.Group(),body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));body.position.y=h/2;g.add(body);
let roof=new THREE.Mesh(new THREE.BoxGeometry(w+.3,.35,d+.3),mat(0x9a5540));roof.position.y=h+.17;g.add(roof);
for(let y=1.4;y<h-.3;y+=1.65)for(let xx=-w/2+.8;xx<w/2-.3;xx+=1.5){let win=new THREE.Mesh(new THREE.BoxGeometry(.65,.75,.08),mat(0x385c70));win.position.set(xx,y,d/2+.045);g.add(win)}
g.position.set(x,0,z);scene.add(g)}
for(let x=-48;x<=48;x+=16)for(let z=-48;z<=48;z+=16){if(Math.abs(x)<13||Math.abs(z)<13)continue;building(x,z,7+Math.random()*3,7+Math.random()*3,5+Math.random()*12,colors[Math.floor(Math.random()*colors.length)])}
function palm(x,z){let g=new THREE.Group(),tr=new THREE.Mesh(new THREE.CylinderGeometry(.22,.36,4,7),mat(0x81502e));tr.position.y=2;g.add(tr);
for(let i=0;i<7;i++){let a=i*Math.PI*2/7,l=new THREE.Mesh(new THREE.ConeGeometry(.34,3,5),mat(0x287b43));l.position.set(Math.cos(a)*1.05,4.1,Math.sin(a)*1.05);l.rotation.z=-Math.cos(a)*.8;l.rotation.x=Math.sin(a)*.8;g.add(l)}g.position.set(x,0,z);scene.add(g)}
[[-13,-14],[13,-14],[-13,14],[13,14],[-23,8],[23,-8],[-35,-20],[35,20]].forEach(p=>palm(...p));
const player=new THREE.Group();scene.add(player);const skin=mat(0x8b4e2e),shirt=mat(0x2676c9),pants=mat(0x26334a),shoe=mat(0x17191d);
function sphere(r,x,y,z,m,sx=1,sy=1,sz=1){let o=new THREE.Mesh(new THREE.SphereGeometry(r,14,12),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;player.add(o);return o}
let torso=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.75,4,8),shirt);torso.position.y=1.55;player.add(torso);
sphere(.39,0,2.45,0,skin,1,1.12,1);sphere(.4,0,2.72,-.02,mat(0x171312),1,.55,1);
const legs=[],arms=[];
for(let x of [-.23,.23]){let l=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.65,3,7),pants);l.position.set(x,.63,0);player.add(l);legs.push(l);let f=new THREE.Mesh(new THREE.BoxGeometry(.28,.16,.42),shoe);f.position.set(x,.17,.1);player.add(f)}
for(let x of [-.57,.57]){let a=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.62,3,7),skin);a.position.set(x,1.55,0);player.add(a);arms.push(a)}
player.position.set(0,0,4);
function car(x,z,c){let g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(2.2,.65,3.6),mat(c));b.position.y=.65;g.add(b);
let cab=new THREE.Mesh(new THREE.BoxGeometry(1.65,.8,1.8),mat(0x8bb5c9));cab.position.set(0,1.32,-.25);g.add(cab);
for(let xx of [-1,1])for(let zz of [-1.15,1.15]){let w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.2,12),mat(0x171717));w.rotation.z=Math.PI/2;w.position.set(xx,.38,zz);g.add(w)}g.position.set(x,0,z);scene.add(g)}
car(5,5,0xd84b3e);car(-5,-5,0xe7c34f);car(5,-7,0x3d8b68);
let mx=0,my=0,running=false,jumpV=0,onGround=true,walkT=0,active=false;
const stick=document.getElementById('stick'),nub=document.getElementById('nub');
function move(e){let r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy)||1,max=43;if(len>max){dx=dx/len*max;dy=dy/len*max}mx=dx/max;my=dy/max;nub.style.transform=`translate(${dx}px,${dy}px)`}
stick.addEventListener('pointerdown',e=>{active=true;stick.setPointerCapture(e.pointerId);move(e)});stick.addEventListener('pointermove',e=>{if(active)move(e)});
function stop(){active=false;mx=my=0;nub.style.transform='translate(0,0)'}stick.addEventListener('pointerup',stop);stick.addEventListener('pointercancel',stop);
const run=document.getElementById('run');run.addEventListener('pointerdown',()=>running=true);run.addEventListener('pointerup',()=>running=false);run.addEventListener('pointerleave',()=>running=false);
document.getElementById('jump').addEventListener('pointerdown',()=>{if(onGround){jumpV=7;onGround=false}});
addEventListener('keydown',e=>{if(e.key==='Shift')running=true;if(e.key===' '&&onGround){jumpV=7;onGround=false}});addEventListener('keyup',e=>{if(e.key==='Shift')running=false});
const clock=new THREE.Clock(),offset=new THREE.Vector3(0,6.2,10.5);
function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.04),speed=running?8:4.5,dir=new THREE.Vector3(-mx,0,-my);
if(dir.lengthSq()>.02){dir.normalize();player.position.addScaledVector(dir,speed*dt);player.rotation.y=Math.atan2(dir.x,dir.z);walkT+=dt*(running?13:8);legs[0].rotation.x=Math.sin(walkT)*.65;legs[1].rotation.x=-Math.sin(walkT)*.65;arms[0].rotation.x=-Math.sin(walkT)*.4;arms[1].rotation.x=Math.sin(walkT)*.4}
else{legs.forEach(l=>l.rotation.x=THREE.MathUtils.damp(l.rotation.x,0,8,dt));arms.forEach(a=>a.rotation.x=THREE.MathUtils.damp(a.rotation.x,0,8,dt))}
player.position.x=THREE.MathUtils.clamp(player.position.x,-95,95);player.position.z=THREE.MathUtils.clamp(player.position.z,-95,95);
if(!onGround){player.position.y+=jumpV*dt;jumpV-=18*dt;if(player.position.y<=0){player.position.y=0;jumpV=0;onGround=true}}
camera.position.lerp(player.position.clone().add(offset),1-Math.pow(.001,dt));camera.lookAt(player.position.clone().add(new THREE.Vector3(0,1.5,0)));
document.getElementById('status').textContent=`Explora a cidade · ${Math.round(player.position.distanceTo(new THREE.Vector3()))} m do centro`;renderer.render(scene,camera)}
animate();addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
