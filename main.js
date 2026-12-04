import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const canvas=document.querySelector('#space');
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x05070e,.025);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);camera.position.set(0,0,9);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;
scene.add(new THREE.AmbientLight(0x8da9c8,1.1));
const key=new THREE.PointLight(0xb9ff46,65,30);key.position.set(4,3,5);scene.add(key);
const blue=new THREE.PointLight(0x477dff,45,25);blue.position.set(-5,-2,2);scene.add(blue);
const group=new THREE.Group();scene.add(group);
const planetGeo=new THREE.IcosahedronGeometry(2.05,5);
const planetMat=new THREE.MeshStandardMaterial({color:0x263b50,metalness:.82,roughness:.24,wireframe:false});
const planet=new THREE.Mesh(planetGeo,planetMat);group.add(planet);
const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(2.09,2),new THREE.MeshBasicMaterial({color:0xb9ff46,wireframe:true,transparent:true,opacity:.14}));group.add(wire);
const halo=new THREE.Mesh(new THREE.TorusGeometry(2.8,.012,8,180),new THREE.MeshBasicMaterial({color:0xb9ff46,transparent:true,opacity:.75}));halo.rotation.set(.8,.25,.2);group.add(halo);
const halo2=new THREE.Mesh(new THREE.TorusGeometry(3.15,.008,8,180),new THREE.MeshBasicMaterial({color:0x6d92ff,transparent:true,opacity:.5}));halo2.rotation.set(1.2,.4,.9);group.add(halo2);
const moon=new THREE.Mesh(new THREE.SphereGeometry(.34,32,32),new THREE.MeshStandardMaterial({color:0xb9ff46,metalness:.6,roughness:.2,emissive:0x314c12}));scene.add(moon);
const starsGeo=new THREE.BufferGeometry(),pts=[];for(let i=0;i<1800;i++){pts.push((Math.random()-.5)*45,(Math.random()-.5)*28,(Math.random()-.5)*25)}
starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xaec5db,size:.025,transparent:true,opacity:.8}));scene.add(stars);
let mx=0,my=0,scroll=0;addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2;document.querySelector('.cursor-glow').style.left=e.clientX+'px';document.querySelector('.cursor-glow').style.top=e.clientY+'px'});
addEventListener('scroll',()=>{scroll=scrollY/Math.max(1,document.body.scrollHeight-innerHeight);});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();planet.rotation.y=t*.12;planet.rotation.x=Math.sin(t*.18)*.08;wire.rotation.y=-t*.08;halo.rotation.z=t*.08;halo2.rotation.x=1.2+Math.sin(t*.2)*.12;moon.position.set(Math.cos(t*.34)*3.8,Math.sin(t*.34)*1.3,Math.sin(t*.34)*1.2);group.position.x+=(mx*.65-group.position.x)*.025;group.position.y+=(-my*.35-scroll*1.2-group.position.y)*.025;camera.position.x+=(mx*.18-camera.position.x)*.02;camera.position.y+=(-my*.12-camera.position.y)*.02;camera.lookAt(0,0,0);stars.rotation.y=t*.006;renderer.render(scene,camera)}
animate();
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('[data-tilt]').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});card.addEventListener('pointerleave',()=>card.style.transform='')});
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});reveal.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.frontier,.intro-head,.parallax-copy,.launch h2').forEach(el=>reveal.observe(el));
