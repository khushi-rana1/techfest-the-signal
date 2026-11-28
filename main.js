(()=>{
const T=THREE,$=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{R=new T.WebGLRenderer({canvas:$('#gl'),antialias:true})}catch(e){document.body.classList.add('nogl');$('#load').remove();return}
R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new T.Scene();S.background=new T.Color(0x05071a);S.fog=new T.FogExp2(0x05071a,.005);
const C=new T.PerspectiveCamera(60,1,.1,600);
S.add(new T.AmbientLight(0x7788bb,.9));const sun=new T.PointLight(0xffc857,2.4,110);S.add(sun);
const kl=new T.DirectionalLight(0xffffff,.8);kl.position.set(5,8,10);S.add(kl);
const path=new T.CatmullRomCurve3([[0,0,40],[0,0,22],[14,4,-20],[-14,-3,-75],[12,7,-130],[-12,0,-185],[0,0,-235],[0,0,-290]].map(p=>new T.Vector3(...p)));
const wire=c=>new T.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.85});
const solid=(c,e=.2)=>new T.MeshStandardMaterial({color:c,roughness:.4,metalness:.6,emissive:c,emissiveIntensity:e});
const mesh=(g,m)=>new T.Mesh(g,m);
// stars
{const n=3000,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*260;a[i*3+1]=(Math.random()-.5)*160;a[i*3+2]=40-Math.random()*360}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));S.add(new T.Points(g,new T.PointsMaterial({color:0xcfd9ff,size:.7,sizeAttenuation:true})))}
// hero core
const core=new T.Group();core.add(mesh(new T.IcosahedronGeometry(5,1),wire(0xffc857)),mesh(new T.IcosahedronGeometry(3,0),solid(0xff5a36,.35)));
const rings=[0,1,2].map(i=>{const m=mesh(new T.TorusGeometry(7+i*1.6,.08,8,90),new T.MeshBasicMaterial({color:i?0xbfd9ff:0xffc857}));m.rotation.set(i*1.1,i*.7,0);core.add(m);return m});
core.position.set(0,0,0);S.add(core);
// stations
const hit=()=>mesh(new T.SphereGeometry(6.5,8,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
const st=[];
function station(key,t,side,g){g.add(hit());const p=path.getPointAt(t);g.position.set(p.x+side*9,p.y,p.z);g.userData={key,hv:0};S.add(g);st.push({g,t,key});return g}
// robotics
const rb=new T.Group();rb.add(mesh(new T.OctahedronGeometry(4,0),wire(0xff5a36)),mesh(new T.OctahedronGeometry(2,0),solid(0xff5a36,.4)));
const arms=new T.Group();for(let i=0;i<6;i++){const b=mesh(new T.BoxGeometry(1,1,2.4),solid(0xffc857,.25)),a=i/6*Math.PI*2;b.position.set(Math.cos(a)*6.2,Math.sin(a)*6.2,0);b.rotation.z=a;arms.add(b)}rb.add(arms);station('robotics',.22,-1,rb);
// ai
const N=1600,pa=new Float32Array(N*3),base=[];for(let i=0;i<N;i++){const y=1-i/(N-1)*2,r=Math.sqrt(1-y*y),a=i*2.39996;base.push([Math.cos(a)*r,y,Math.sin(a)*r]);pa.set(base[i].map(v=>v*5),i*3)}
const ag=new T.BufferGeometry();ag.setAttribute('position',new T.BufferAttribute(pa,3));
const ai=new T.Group(),aip=new T.Points(ag,new T.PointsMaterial({color:0xbfd9ff,size:.22}));ai.add(aip);station('ai',.42,1,ai);
// space
const sp=new T.Group(),pl=mesh(new T.SphereGeometry(3.6,32,32),solid(0x4a78ff,.18)),rg=mesh(new T.RingGeometry(5,7.2,64),new T.MeshBasicMaterial({color:0xffc857,side:T.DoubleSide,transparent:true,opacity:.6}));
rg.rotation.x=1.2;const mo=mesh(new T.SphereGeometry(.7,16,16),solid(0xeeeeff,.1));sp.add(pl,rg,mo);station('space',.62,-1,sp);
// hackathon
const hk=new T.Group(),K=4,cnt=K*K*K,im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),solid(0xffc857,.3),cnt);hk.add(im);station('hack',.8,1,hk);
const dm=new T.Object3D();
// portal
const gate=[];for(let i=0;i<14;i++){const m=mesh(new T.TorusGeometry(8-i*.15,.12,8,80),new T.MeshBasicMaterial({color:i%2?0xffc857:0xff5a36}));m.position.set(0,0,-238-i*3.4);S.add(m);gate.push(m)}
const INFO={robotics:['Robotics','Build, program and test machines that move. Competition details for the 30th edition will be announced on the official Techfest site.'],
ai:['AI','Models, data and intelligent systems. The zone line-up for the 30th edition will be announced on the official Techfest site.'],
space:['Space','Rockets, orbits and astronomy. Event details for the 30th edition will be announced on the official Techfest site.'],
hack:['Hackathon','Teams, deadlines and big ideas. Format and dates for the 30th edition will be announced on the official Techfest site.']};
// input
const mouse=new T.Vector2(),ray=new T.Raycaster(),m2={x:0,y:0};let hov=null;
addEventListener('pointermove',e=>{mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);m2.x=mouse.x;m2.y=mouse.y});
const root=o=>{while(o&&!(o.userData&&o.userData.key))o=o.parent;return o};
const panel=$('#panel');
function openP(k){const d=INFO[k];$('#pt').textContent=d[0];$('#pd').textContent=d[1];panel.hidden=false;$('#px').focus()}
$('#px').onclick=()=>{panel.hidden=true};addEventListener('keydown',e=>{if(e.key==='Escape')panel.hidden=true});
$('#gl').addEventListener('click',()=>{if(hov)openP(hov.userData.key)});
// sections and rail
const secs=[...document.querySelectorAll('.sec')],dots=[...document.querySelectorAll('.rail button')];
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.45});secs.forEach(s=>io.observe(s));
const maxS=()=>document.documentElement.scrollHeight-innerHeight;
dots.forEach((d,i)=>d.onclick=()=>scrollTo({top:maxS()*i/5,behavior:reduce?'auto':'smooth'}));
function resize(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?78:60;C.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
// loop
let cur=0,time=0,first=true;const tgt=new T.Vector3(),ahead=new T.Vector3(),look=new T.Vector3();
function tick(){requestAnimationFrame(tick);time+=.016;
const p=Math.min(Math.max(scrollY/Math.max(maxS(),1),0),1);cur+=(p-cur)*(reduce?1:.06);
const t=cur*.985;C.position.copy(path.getPointAt(t));ahead.copy(path.getPointAt(Math.min(t+.02,1)));
let w=0,best=null;st.forEach(s=>{const k=Math.exp(-Math.pow((cur-s.t)/.07,2));if(k>w){w=k;best=s}});
look.copy(ahead);if(best)look.lerp(best.g.position,w*.75);
C.position.x+=m2.x*1.6;C.position.y+=m2.y*1.0;C.lookAt(look);sun.position.copy(C.position);
// hover
ray.setFromCamera(mouse,C);const h=ray.intersectObjects(st.map(s=>s.g),true)[0];hov=h?root(h.object):null;$('#gl').style.cursor=hov?'pointer':'default';
st.forEach(s=>{const g=s.g,tg=g===hov?1:0;g.userData.hv+=(tg-g.userData.hv)*.1;g.scale.setScalar(1+g.userData.hv*.25)});
// animate objects
core.rotation.y+=.004;rings.forEach((r,i)=>{r.rotation.x+=.006*(i+1);r.rotation.y+=.004})
rb.rotation.y+=.01+rb.userData.hv*.06;arms.rotation.z-=.02;
const hv=ai.userData.hv;aip.rotation.y+=.003;const pos=ag.attributes.position;
for(let i=0;i<N;i+=1){const b=base[i],r=5+Math.sin(time*1.5+i*.05)*.35*(1+hv*2);pos.array[i*3]=b[0]*r;pos.array[i*3+1]=b[1]*r;pos.array[i*3+2]=b[2]*r}pos.needsUpdate=true;
pl.rotation.y+=.004;mo.position.set(Math.cos(time)*9,Math.sin(time*.7)*2,Math.sin(time)*9);rg.rotation.z+=.002;
let n=0;const o=(K-1)/2;for(let x=0;x<K;x++)for(let y=0;y<K;y++)for(let z=0;z<K;z++){const s=.45+.3*Math.sin(time*2+x+y+z)*(1+hk.userData.hv);dm.position.set((x-o)*1.9,(y-o)*1.9,(z-o)*1.9);dm.scale.setScalar(s);dm.updateMatrix();im.setMatrixAt(n++,dm.matrix)}
im.instanceMatrix.needsUpdate=true;hk.rotation.y+=.006;hk.rotation.x+=.003;
gate.forEach((m,i)=>{m.rotation.z+=.004*(i%2?1:-1)});
dots.forEach((d,i)=>d.classList.toggle('on',i===Math.round(cur*5)));
R.render(S,C);
if(first){first=false;setTimeout(()=>$('#load').classList.add('off'),500)}}
tick();
})();
