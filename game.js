window.__boot=1;
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---- Wait for the server, then show the game ----
(async function connect(){let n=0;
 while(true){try{const c=new AbortController();setTimeout(()=>c.abort(),6000);const r=await fetch('/api/health',{signal:c.signal,cache:'no-store'});if(r.ok&&(await r.json()).ok)break}catch(e){}
  n++;if(n>=30)$('reload').style.display='inline-block';$('st').textContent=n<3?'Connecting to server…':'Waking up the server, please wait… ('+n+')';await new Promise(r=>setTimeout(r,2000))}
 $('st').textContent='Server connected ✔';$('sp').style.display='none';
 try{startGame();document.body.classList.add('ready')}catch(e){$('st').textContent='Graphics error: '+e.message+' - please reload';$('sp').style.display='none';$('reload').style.display='inline-block';return}
 $('help').style.display='block';$('go').style.display='inline-block'})();

function startGame(){
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.6:2));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputEncoding=THREE.sRGBEncoding;document.body.prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.3,3500);scene.fog=new THREE.FogExp2(0xe0b18a,.0019);
const SD=new THREE.Vector3(-.5,.3,-.8).normalize();
const skyU={n:{value:0},g:{value:0},t:{value:0}};scene.add(new THREE.Mesh(new THREE.SphereGeometry(1800,32,16),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,
vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform float n,g,t;varying vec3 p;float h21(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(q);q*=2.03;a*=.5;}return s;}void main(){vec3 d=normalize(p);float h=clamp(d.y,0.,1.);vec3 c=mix(vec3(.93,.68,.5),vec3(.22,.42,.7),pow(h,.4));vec3 s=normalize(vec3(-.5,.3,-.8));float sd=max(dot(d,s),0.);c+=vec3(1.,.6,.3)*pow(sd,6.)*.8+vec3(1.,.9,.7)*pow(sd,500.)*3.;if(d.y>.02){vec2 uv=d.xz/(d.y+.12)*1.3+vec2(t*.01,0.);float cl=smoothstep(.45,.75,fbm(uv));float lit=.55+.45*pow(sd,2.);vec3 cc=mix(vec3(.75,.55,.5),vec3(1.,.8,.6),lit);c=mix(c,cc,cl*smoothstep(.02,.25,d.y)*.85);}if(d.y<0.)c=mix(vec3(.93,.68,.5),vec3(.4,.32,.25),min(-d.y*5.,1.));c=mix(c,vec3(dot(c,vec3(.33)))*.75+vec3(.08),g);c=mix(c,c*vec3(.05,.07,.16)+vec3(0.,.005,.02),n);if(n>.5&&d.y>0.){float st=step(.9975,h21(floor(d.xz/(d.y+.05)*160.)));c+=vec3(st)*n*smoothstep(.05,.4,d.y);}gl_FragColor=vec4(c,1.);}'})));
const cubeRT=new THREE.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});const cc=new THREE.CubeCamera(1,3000,cubeRT);cc.position.set(0,2,0);cc.update(R,scene);
const hemi=new THREE.HemisphereLight(0xbcd4ff,0x7a6040,.7);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffcc99,1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:10,far:600});sun.shadow.bias=-.0005;scene.add(sun,sun.target);
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
function nz(x,w,h,n,a,s){for(let i=0;i<n;i++){const v=Math.random()*255|0;x.fillStyle=`rgba(${v},${v},${v},${a})`;x.fillRect(Math.random()*w,Math.random()*h,s*(.5+Math.random()),s*(.5+Math.random()))}}
const roadT=ctex(512,512,(x,w,h)=>{x.fillStyle='#3b3a3a';x.fillRect(0,0,w,h);nz(x,w,h,40000,.14,2);x.fillStyle='#2a2a2a';x.fillRect(170,0,40,h);x.fillRect(302,0,40,h);
 for(let i=0;i<2;i++){x.fillStyle=i?'#f2f2f2':'#222';x.fillRect(0,i*256,36,256);x.fillRect(w-36,i*256,36,256)}
 x.fillStyle='#e8e8e8';x.fillRect(52,0,7,h);x.fillRect(w-59,0,7,h);x.fillStyle='#f5c518';x.fillRect(250,0,5,h);x.fillRect(259,0,5,h)});
const dirtT=ctex(512,512,(x,w,h)=>{x.fillStyle='#9a7b4f';x.fillRect(0,0,w,h);for(let i=0;i<10000;i++){const g=Math.random();x.fillStyle=`hsl(${28+g*25},${30+g*25}%,${30+g*22}%)`;x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*4,2+Math.random()*4)}});dirtT.repeat.set(300,300);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshStandardMaterial({map:dirtT,bumpMap:dirtT,bumpScale:4,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
// Track
const P=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=300+90*Math.sin(3*a+1)+55*Math.cos(5*a);P.push(new THREE.Vector3(Math.cos(a)*r,0,Math.sin(a)*r))}
const curve=new THREE.CatmullRomCurve3(P,true),pts=curve.getSpacedPoints(800);pts.pop();const N=pts.length,DL=curve.getLength()/N,HW=9,pos=[],uv=[],idx=[],tan=[];
for(let i=0;i<N;i++)tan.push(pts[(i+1)%N].clone().sub(pts[(i-1+N)%N]).normalize());
let dist=0;for(let i=0;i<=N;i++){const p=pts[i%N],t=tan[i%N];pos.push(p.x+t.z*HW,.04,p.z-t.x*HW,p.x-t.z*HW,.04,p.z+t.x*HW);uv.push(0,dist/12,1,dist/12);dist+=DL;if(i<N){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));rg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));rg.setIndex(idx);rg.computeVertexNormals();
const road=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({map:roadT,bumpMap:roadT,bumpScale:2.5,roughness:.88,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));road.receiveShadow=true;scene.add(road);
const nrm=i=>new THREE.Vector3(-tan[i].z,0,tan[i].x);
const XR=[];
function farFromRoad(x,z,m){for(let j=0;j<N;j+=3)if((pts[j].x-x)**2+(pts[j].z-z)**2<m*m)return false;for(let a=0;a<XR.length;a++){const r=XR[a];for(let j=0;j<r.length;j++)if((r[j].x-x)**2+(r[j].z-z)**2<m*m)return false}return true}
const DS=[{k:'sum',x:0,z:1330,rad:380},{k:'dtn',x:-1090,z:-400,rad:190},{k:'hbr',x:1010,z:-585,rad:230}];
function ringAt(ang){let b=0,bd=9;for(let i=0;i<N;i+=2){const a=Math.atan2(pts[i].z,pts[i].x),d=Math.abs(Math.atan2(Math.sin(a-ang),Math.cos(a-ang)));if(d<bd){bd=d;b=i}}return b}
DS.forEach(d=>{const L=Math.hypot(d.x,d.z);d.dx=d.x/L;d.dz=d.z/L;const ri=ringAt(Math.atan2(d.z,d.x)),S=pts[ri];d.ri=ri;d.sx=S.x;d.sz=S.z;d.ex=d.x-d.dx*d.rad;d.ez=d.z-d.dz*d.rad;
 const len=Math.hypot(d.ex-d.sx,d.ez-d.sz),n=Math.ceil(len/8);d.link=[];for(let i=0;i<=n;i++)d.link.push({x:d.sx+(d.ex-d.sx)*i/n,z:d.sz+(d.ez-d.sz)*i/n});XR.push(d.link)});
// Trees (neem / palm style) and roadside shops
const COL=[],CIR=[];function addCol(x,z,hx,hz,a,h){COL.push({x,z,hx,hz,c:Math.cos(a),s:Math.sin(a),h})}
const tr=[];for(let n=0;n<1500&&tr.length<350;n++){const i=Math.random()*N|0,o=(HW+9+Math.random()*80)*(Math.random()<.5?-1:1),x=pts[i].x-tan[i].z*o,z=pts[i].z+tan[i].x*o;if(farFromRoad(x,z,HW+7))tr.push([x,z,.8+Math.random()*.9])}
const trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.25,.4,3.4,6),new THREE.MeshStandardMaterial({color:0x5a4030,roughness:1}),tr.length);
const crown=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.6,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,flatShading:true}),tr.length);
const m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),c3=new THREE.Color();
tr.forEach((t,i)=>{const s=t[2];m4.compose(new THREE.Vector3(t[0],1.7*s,t[1]),qq,new THREE.Vector3(s,s,s));trunk.setMatrixAt(i,m4);m4.compose(new THREE.Vector3(t[0],5.2*s,t[1]),qq,new THREE.Vector3(s,s*.85,s));crown.setMatrixAt(i,m4);crown.setColorAt(i,c3.setHSL(.24+Math.random()*.08,.5,.2+Math.random()*.1))});
trunk.castShadow=crown.castShadow=true;scene.add(trunk,crown);tr.forEach(t=>CIR.push({x:t[0],z:t[1],r:.5,h:9}));
const shopC=[0xe8a33d,0x3d8be8,0xd9534f,0x5cb85c,0xf0ead6,0xc77dff,0x00a99d,0xff8fa3];
const facs=shopC.map(col=>ctex(256,256,(x,w,h)=>{x.fillStyle='#'+col.toString(16).padStart(6,'0');x.fillRect(0,0,w,h);nz(x,w,h,3000,.07,2);
 for(let r=0;r<3;r++)for(let c=0;c<4;c++){x.fillStyle='#202a36';x.fillRect(18+c*58,16+r*60,36,40);x.fillStyle='rgba(255,210,122,.4)';x.fillRect(18+c*58,16+r*60,36,18);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(14+c*58,56+r*60,44,5)}
 x.fillStyle='#454545';x.fillRect(0,h-64,w,64);x.fillStyle='#5a5a5a';for(let i=0;i<w;i+=14)x.fillRect(i,h-64,2,64)}));
const names=['CHAI','MEDICAL','SWEETS','MOBILE','KIRANA','HOTEL','PAN SHOP','SALON','BAKERY','STORE'],signs=names.map((nm,i)=>ctex(256,64,(x,w,h)=>{x.fillStyle=['#b3202a','#1f6fb5','#f2b705','#1d8a4a'][i%4];x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(4,4,w-8,h-8);x.fillStyle=i%4==2?'#222':'#fff';x.font='bold 34px Arial';x.textAlign='center';x.fillText(nm,w/2,44)}));
for(let n=0;n<170;n++){const i=Math.random()*N|0,sd=Math.random()<.5?-1:1,o=(HW+7+Math.random()*9)*sd,x=pts[i].x-tan[i].z*o,z=pts[i].z+tan[i].x*o;if(!farFromRoad(x,z,HW+5))continue;
 const w=5+Math.random()*5,h=5+Math.random()*8,dp=6+Math.random()*3,m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dp),new THREE.MeshStandardMaterial({map:facs[n%shopC.length],bumpMap:facs[n%shopC.length],bumpScale:2,roughness:.85}));
 m.position.set(x,h/2,z);m.rotation.y=Math.atan2(sd*tan[i].z,-sd*tan[i].x);addCol(x,z,w/2,dp/2,m.rotation.y,h);m.receiveShadow=true;scene.add(m);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(w*.8,1.1),new THREE.MeshStandardMaterial({map:signs[n%10],emissive:0xffffff,emissiveMap:signs[n%10],emissiveIntensity:.35}));sg.position.set(0,-h/2+3.1,dp/2+.05);m.add(sg);
 const aw=new THREE.Mesh(new THREE.BoxGeometry(w*.9,.1,1.4),new THREE.MeshStandardMaterial({color:[0xd9534f,0x3d8be8,0xf4a300,0x5cb85c][n%4],roughness:.8}));aw.position.set(0,-h/2+2.5,dp/2+.7);m.add(aw);if(n%2==0){const wt=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1.4,10),new THREE.MeshStandardMaterial({color:0x151515,roughness:.7}));wt.position.set((Math.random()-.5)*w*.5,h/2+.7,(Math.random()-.5)*dp*.4);m.add(wt)}}
const ridgeM=[];function ridge(seed,hm,c1,c2,rad,hh){const t=ctex(1024,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=4){const y=h-18-hm*(.5+.5*Math.sin(i*.03682+seed)*Math.sin(i*.01841+seed*2))*(.65+.35*Math.sin(i*.09204+seed*3))-Math.sin(i*.24544+seed)*5;x.lineTo(i,y)}x.lineTo(w,h);x.fill()});
 const m=new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.BackSide,fog:false,depthWrite:false});ridgeM.push(m);const o=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,hh,64,1,true),m);o.position.y=hh/2-12;o.renderOrder=-10+ridgeM.length;scene.add(o)}
ridge(1,200,'#9c86a6','#d9a98a',1250,300);ridge(4,150,'#6d6679','#a8806c',950,220);
// Helpers
function bx(p,w,h,l,col,x,y,z,o={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.6},o)));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
// Bike
const bike=new THREE.Group(),lean=new THREE.Group();bike.add(lean);scene.add(bike);
const paint=new THREE.MeshPhysicalMaterial({color:0x1a1a1a,metalness:.7,roughness:.3,clearcoat:1,envMap:cubeRT.texture,envMapIntensity:1.2});
const chrome=new THREE.MeshStandardMaterial({color:0xdddddd,metalness:1,roughness:.2,envMap:cubeRT.texture}),blk=new THREE.MeshStandardMaterial({color:0x151515,roughness:.8});
function mk(g,m,x,y,z,p=lean){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o}
const spokeT=ctex(128,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#d8dbe0';x.lineWidth=3;for(let i=0;i<18;i++){const a=i/18*6.283;x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(a)*60,64+Math.sin(a)*60);x.stroke()}x.lineWidth=6;x.beginPath();x.arc(64,64,58,0,6.283);x.stroke();x.fillStyle='#d8dbe0';x.beginPath();x.arc(64,64,9,0,6.283);x.fill()}),spokeM=new THREE.MeshBasicMaterial({map:spokeT,transparent:true,alphaTest:.3,side:THREE.DoubleSide});
const wg=new THREE.CylinderGeometry(.33,.33,.12,24);wg.rotateZ(Math.PI/2);const rg2=new THREE.CylinderGeometry(.2,.2,.14,12);rg2.rotateZ(Math.PI/2);
const fw=new THREE.Group(),rw=new THREE.Group();[[fw,.62],[rw,-.62]].forEach(([g,z])=>{g.position.set(0,.33,z);lean.add(g);const tt=new THREE.Mesh(new THREE.TorusGeometry(.27,.065,10,28),blk);tt.rotation.y=Math.PI/2;tt.castShadow=true;g.add(tt);const sk=new THREE.Mesh(new THREE.CircleGeometry(.235,24),spokeM);sk.rotation.y=Math.PI/2;g.add(sk);mk(rg2,chrome,0,0,0,g)});
const fork=new THREE.Group();fork.position.set(0,.33,.62);lean.add(fork);fork.add(fw);fw.position.set(0,0,0);
mk(new THREE.BoxGeometry(.08,.85,.1),chrome,.14,.45,0,fork);mk(new THREE.BoxGeometry(.08,.85,.1),chrome,-.14,.45,0,fork).rotation.x=0;
const bar=mk(new THREE.BoxGeometry(.8,.05,.05),blk,0,.95,0,fork);mk(new THREE.CylinderGeometry(.14,.14,.1,16),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff0c0,emissiveIntensity:2}),0,.85,.18,fork).rotation.x=Math.PI/2;
mk(new THREE.BoxGeometry(.18,.3,.9),blk,0,.5,-.1);mk(new THREE.BoxGeometry(.45,.3,.7),paint,0,.95,.15);mk(new THREE.BoxGeometry(.3,.1,.8),new THREE.MeshStandardMaterial({color:0x3a2a1a,roughness:.9}),0,.84,-.55);
mk(new THREE.CylinderGeometry(.06,.05,.9,8),chrome,.2,.32,-.75).rotation.x=Math.PI/2+.1;
const tl=new THREE.MeshStandardMaterial({color:0x550000,emissive:0xff0000,emissiveIntensity:.8});mk(new THREE.BoxGeometry(.2,.1,.08),tl,0,.85,-1.08);
mk(new THREE.BoxGeometry(.32,.3,.5),new THREE.MeshStandardMaterial({color:0x888c94,metalness:.8,roughness:.4}),0,.45,.05);
mk(new THREE.BoxGeometry(.28,.18,.02),new THREE.MeshStandardMaterial({color:0xf5c518}),0,.62,-1.1);
mk(new THREE.BoxGeometry(.18,.04,.6),paint,0,.4,0,fork);
[-1,1].forEach(q=>{mk(new THREE.BoxGeometry(.2,.02,.1),chrome,q*.4,1.1,.05,fork);mk(new THREE.BoxGeometry(.02,.16,.02),chrome,q*.34,1.0,0,fork)});
[[0xff9933,.99],[0xffffff,.93],[0x138808,.87]].forEach(([c,y])=>mk(new THREE.BoxGeometry(.03,.05,.5),new THREE.MeshBasicMaterial({color:c}),.34,y-.35,-.75));
// Humans (articulated: head, torso, arms with elbows, legs with knees)
function human(c){const H=new THREE.Group(),M=x=>new THREE.MeshStandardMaterial({color:x,roughness:.85}),skin=M(c.skin),shirt=M(c.shirt),pants=M(c.pants),shoe=M(0x1a1a1a),hair=M(c.hair||0x111111),J={root:H};H.rotation.order='YXZ';
 const cy=(a,b,h,m,p,y)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,10),m);o.position.y=y;o.castShadow=!!c.sh;p.add(o);return o};
 const sp=(r,m,p,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=!!c.sh;p.add(o);return o};
 const hip=new THREE.Group();hip.position.y=.92;H.add(hip);J.hip=hip;cy(.17,.16,.14,pants,hip,0);
 const torso=new THREE.Group();hip.add(torso);J.torso=torso;cy(.2,.15,.52,shirt,torso,.28);cy(.055,.065,.1,skin,torso,.6);
 const head=new THREE.Group();head.position.y=.72;torso.add(head);J.head=head;
 sp(.1,skin,head,0,.04,0,.92,1.15,1.02);sp(.014,M(0x111111),head,.04,.07,.092,1,1,1);sp(.014,M(0x111111),head,-.04,.07,.092,1,1,1);sp(.02,skin,head,0,.03,.1,1,1,1);sp(.022,M(0x7a3b2e),head,0,-.03,.095,1.8,.3,.5);[-1,1].forEach(q=>sp(.02,M(c.hair||0x111111),head,q*.04,.105,.09,1.7,.25,.5));
 if(c.helmet){const hm=new THREE.MeshStandardMaterial({color:c.helmet,roughness:.25,metalness:.3}),hl=new THREE.Mesh(new THREE.SphereGeometry(.135,18,12,0,6.283,0,2.1),hm);hl.position.set(0,.06,-.01);hl.castShadow=true;head.add(hl);
  const v=new THREE.Mesh(new THREE.BoxGeometry(.2,.055,.05),new THREE.MeshStandardMaterial({color:0x111111,roughness:.1,metalness:.8}));v.position.set(0,.07,.115);head.add(v)}
 else sp(.108,hair,head,0,.075,-.02,1,.95,1.04);
 [-1,1].forEach(q=>{const k=q<0?'L':'R',sh=new THREE.Group();sh.position.set(q*.22,.5,0);torso.add(sh);J['s'+k]=sh;sp(.062,shirt,sh,0,0,0,1,1,1);cy(.05,.042,.3,shirt,sh,-.15);
  const el=new THREE.Group();el.position.y=-.3;sh.add(el);J['e'+k]=el;sp(.042,shirt,el,0,0,0,1,1,1);cy(.042,.034,.27,c.long?shirt:skin,el,-.135);sp(.045,skin,el,0,-.3,0,1,1.1,1);
  const hj=new THREE.Group();hj.position.set(q*.09,0,0);hip.add(hj);J['h'+k]=hj;cy(.082,.062,.43,pants,hj,-.215);
  const kn=new THREE.Group();kn.position.y=-.43;hj.add(kn);J['k'+k]=kn;sp(.062,pants,kn,0,0,0,1,1,1);cy(.062,.045,.42,pants,kn,-.21);
  const ft=new THREE.Mesh(new THREE.BoxGeometry(.09,.07,.26),shoe);ft.position.set(0,-.44,.05);ft.castShadow=!!c.sh;kn.add(ft)});
 if(c.dress)cy(.17,.3,.85,M(c.shirt),hip,-.42);return J}
const rd=human({skin:0xc68642,shirt:0x2d5fa8,pants:0x222a44,helmet:0xff9933,long:1,sh:1});rd.root.scale.setScalar(.95);lean.add(rd.root);
rd.hip.position.set(0,.9,-.32);rd.torso.rotation.x=.55;rd.hL.rotation.set(-1.15,0,-.12);rd.hR.rotation.set(-1.15,0,.12);rd.kL.rotation.x=rd.kR.rotation.x=1.25;
rd.sL.rotation.set(-1.35,0,-.3);rd.sR.rotation.set(-1.35,0,.3);rd.eL.rotation.x=rd.eR.rotation.x=.25;
const spot=new THREE.SpotLight(0xfff0d0,1.4,90,.5,.6);spot.position.set(0,.9,.8);spot.target.position.set(0,0,20);lean.add(spot,spot.target);
// Traffic
const colors=[0xe63946,0x1d70b8,0xf4a300,0x2a9d8f,0xffffff,0xff7f11,0x8d99ae];
const truckCols=['#e9a825','#2a9d8f','#d6453d','#3d7be0'];
function truckBox(g){const col=truckCols[Math.random()*4|0],rear=ctex(256,128,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<w;i+=32)x.fillRect(i,0,16,12);x.fillStyle='#111';x.font='bold 30px Arial';x.textAlign='center';x.fillText('HORN',w/2,52);x.fillText('OK PLEASE',w/2,90);x.fillStyle='#e22';x.fillRect(20,h-16,w-40,6)}),
 side=ctex(128,128,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(0,h*.55,w,8);x.fillStyle='#d33';x.fillRect(0,h*.55+14,w,8);x.fillStyle='#111';x.fillRect(0,h-14,w,14)}),
 mt=t=>new THREE.MeshStandardMaterial({map:t,roughness:.7}),pl=new THREE.MeshStandardMaterial({color:col,roughness:.7}),m=new THREE.Mesh(new THREE.BoxGeometry(2.5,2.6,4.8),[mt(side),mt(side),pl,pl,pl,mt(rear)]);m.position.set(0,2.1,-.8);m.castShadow=true;g.add(m)}
function busBody(g,w,l){const col=['#c8201e','#1f5fb5','#e0a800','#2a8a3c'][Math.random()*4|0],dest=['MG ROAD','RLY STATION','BUS DEPOT','AIRPORT','CITY CENTRE','MARKET'][Math.random()*6|0],
 side=ctex(512,128,(x,W,H)=>{x.fillStyle=col;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(0,H*.78,W,6);for(let i=0;i<7;i++){x.fillStyle='#161d26';x.fillRect(14+i*72,14,62,58);x.fillStyle='#e8c9a0';x.beginPath();x.arc(45+i*72,48,9,0,7);x.fill()}}),
 front=ctex(256,128,(x,W,H)=>{x.fillStyle=col;x.fillRect(0,0,W,H);x.fillStyle='#10161c';x.fillRect(16,34,W-32,70);x.fillStyle='#111';x.fillRect(16,6,W-32,24);x.fillStyle='#ffcc33';x.font='bold 20px Arial';x.textAlign='center';x.fillText(dest,W/2,25);x.fillStyle='#fff';x.fillRect(W/2-2,34,4,70)}),
 rear=ctex(256,128,(x,W,H)=>{x.fillStyle=col;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 34px Arial';x.textAlign='center';x.fillText(String(100+Math.random()*400|0),W/2,60);x.fillStyle='#10161c';x.fillRect(20,76,W-40,34)}),
 mt=t=>new THREE.MeshStandardMaterial({map:t,roughness:.6}),pl=new THREE.MeshStandardMaterial({color:col,roughness:.6}),m=new THREE.Mesh(new THREE.BoxGeometry(w,2.6,l),[mt(side),mt(side),pl,pl,mt(front),mt(rear)]);m.position.set(0,1.9,0);m.castShadow=true;g.add(m)}
function mkCow(){const g=new THREE.Group(),c=[0xf2efe6,0xb8895a,0x3a2f28][Math.random()*3|0];bx(g,.6,.7,1.7,c,0,.95,0);bx(g,.35,.4,.5,c,0,1.25,1.0);bx(g,.4,.08,.08,0xd8d2c0,0,1.5,1.0);[[-.2,.6],[.2,.6],[-.2,-.6],[.2,-.6]].forEach(a=>bx(g,.12,.7,.12,0x2a2420,a[0],.35,a[1]));g.userData={w:.7,l:1.8};scene.add(g);return g}
const wGeo={},tyM=new THREE.MeshStandardMaterial({color:0x151515,roughness:.9});
function wheelsFor(g,w,l,t){const big=t=='truck'||t=='bus',r=big?.5:t=='auto'?.3:(t=='thar'||t=='police'||t=='suv'||t=='pickup')?.42:.33,gm=wGeo[r]||(wGeo[r]=new THREE.CylinderGeometry(r,r,.25,14)),pos=t=='auto'?[[0,1.0],[-1,-.9],[1,-.9]]:[[-1,1],[1,1],[-1,-1],[1,-1]];
 pos.forEach(a=>{const o=new THREE.Mesh(gm,tyM);o.rotation.z=Math.PI/2;o.position.set(a[0]*(w/2),r,a[1]*(l/2-(big?1.2:.9)));g.add(o);const hb=new THREE.Mesh(wGeo['h'+r]||(wGeo['h'+r]=new THREE.CylinderGeometry(r*.55,r*.55,.27,10)),wGeo.hm||(wGeo.hm=new THREE.MeshStandardMaterial({color:0xb8bcc4,metalness:.9,roughness:.3})));hb.rotation.z=Math.PI/2;hb.position.copy(o.position);g.add(hb)})}
function sb(g,w,h,l,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o}
const glm_=new THREE.MeshStandardMaterial({color:0x0b1118,roughness:.1,metalness:.9,envMap:cubeRT.texture,envMapIntensity:1});
function paintM(c,bm){return bm||new THREE.MeshStandardMaterial({color:c,roughness:.35,metalness:.5,envMap:cubeRT.texture,envMapIntensity:.6})}
function suvBody(g,w,l,c,bm){const m=paintM(c,bm);sb(g,w,.75,l,m,0,.78,0);sb(g,w*.96,.2,l*.28,m,0,1.2,l*.34);sb(g,w*.95,.75,l*.6,glm_,0,1.5,-l*.1);sb(g,w*.96,.08,l*.62,m,0,1.9,-l*.1);sb(g,w*.8,.06,l*.5,new THREE.MeshStandardMaterial({color:0x222222}),0,1.97,-l*.1);sb(g,w,.14,.12,glm_,0,.5,l/2);sb(g,w,.14,.12,glm_,0,.5,-l/2);[-1,1].forEach(q=>sb(g,.12,.1,.2,m,q*(w/2+.08),1.2,.9))}
function pickupBody(g,w,l,c){const m=paintM(c);sb(g,w,.7,l,m,0,.75,0);sb(g,w*.95,.7,l*.35,glm_,0,1.4,l*.15);sb(g,w*.95,.08,l*.35,m,0,1.78,l*.15);[-1,1].forEach(q=>sb(g,.08,.5,l*.45,m,q*(w/2-.04),1.3,-l*.28));sb(g,w,.5,.08,m,0,1.3,-l/2+.04)}
function tempoBody(g,w,l,c){const m=paintM(c),wh=new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.6});sb(g,w,.4,l,new THREE.MeshStandardMaterial({color:0x222222}),0,.6,0);sb(g,w,1.2,1.2,m,0,1.2,l*.3);sb(g,w*.9,.5,.05,glm_,0,1.5,l*.3+.61);sb(g,w,1.2,l*.55,wh,0,1.2,-l*.17);sb(g,w+.02,.12,l*.55,m,0,1.82,-l*.17)}
function tractorBody(g,m,trolley){sb(g,1.0,.8,2.2,m,0,1.1,.9);sb(g,.9,.45,.9,m,0,1.55,-.3);sb(g,.7,.12,.7,new THREE.MeshStandardMaterial({color:0x222222}),0,2.0,-.3);sb(g,.14,.7,.14,new THREE.MeshStandardMaterial({color:0x222222}),.3,1.7,.7);
 const rw_=new THREE.CylinderGeometry(.75,.75,.45,16),fw_=new THREE.CylinderGeometry(.4,.4,.28,14);[-1,1].forEach(q=>{const a=new THREE.Mesh(rw_,tyM);a.rotation.z=Math.PI/2;a.position.set(q*.95,.75,-.3);g.add(a);const b=new THREE.Mesh(fw_,tyM);b.rotation.z=Math.PI/2;b.position.set(q*.7,.4,1.6);g.add(b)});
 if(trolley){sb(g,1.9,.2,3.0,new THREE.MeshStandardMaterial({color:0x3b3b3b}),0,.95,-2.7);sb(g,1.9,.6,3.0,new THREE.MeshStandardMaterial({color:0xd9b13b,roughness:1}),0,1.3,-2.7);[-1,1].forEach(q=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.3,12),tyM);t.rotation.z=Math.PI/2;t.position.set(q*1.0,.5,-2.9);g.add(t)})}}
function carBody(g,w,l,c,taxi,bm){const body=bm||new THREE.MeshStandardMaterial({color:taxi?0x151515:c,roughness:.35,metalness:.5,envMap:cubeRT.texture,envMapIntensity:.6}),roof=taxi?new THREE.MeshStandardMaterial({color:0xf2c200,roughness:.4}):body,gl=new THREE.MeshStandardMaterial({color:0x0b1118,roughness:.1,metalness:.9,envMap:cubeRT.texture,envMapIntensity:1});
 const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 add(new THREE.BoxGeometry(w,.5,l),body,0,.62,0);add(new THREE.BoxGeometry(w*.96,.18,l*.3),body,0,.93,l*.33);add(new THREE.BoxGeometry(w*.96,.2,l*.22),body,0,.92,-l*.4);
 const cb=new THREE.BoxGeometry(w*.9,.55,l*.5),p=cb.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*.82);p.setZ(i,p.getZ(i)*.78)}cb.computeVertexNormals();
 add(cb,gl,0,1.2,-.05);add(new THREE.BoxGeometry(w*.74,.07,l*.38),roof,0,1.5,-.05);
 if(taxi)add(new THREE.BoxGeometry(.5,.15,.2),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffaa,emissiveIntensity:.8}),0,1.62,-.05);
 add(new THREE.BoxGeometry(w,.12,.1),gl,0,.5,l/2);add(new THREE.BoxGeometry(w,.12,.1),gl,0,.5,-l/2);[-1,1].forEach(q=>add(new THREE.BoxGeometry(.12,.1,.2),body,q*(w/2+.08),1.0,.45));add(new THREE.BoxGeometry(.5,.14,.03),new THREE.MeshStandardMaterial({color:0xf5c518}),0,.55,-l/2-.02);add(new THREE.BoxGeometry(.5,.14,.03),new THREE.MeshStandardMaterial({color:0xf2f2f2}),0,.55,l/2+.02)}
function mkMoto(){const g=new THREE.Group(),c=[0x222222,0xc4122f,0x1d70b8,0x8d99ae][Math.random()*4|0];bx(g,.16,.4,.9,c,0,.55,0);bx(g,.3,.3,.5,c,0,.85,.15);bx(g,.28,.08,.7,0x222222,0,.78,-.4);
 const wg=wGeo.m||(wGeo.m=new THREE.CylinderGeometry(.3,.3,.1,12));[.55,-.55].forEach(z=>{const o=new THREE.Mesh(wg,tyM);o.rotation.z=Math.PI/2;o.position.set(0,.3,z);g.add(o)});
 const h=lite({skin:0xa9713a,shirt:[0xe8e0d0,0x3d8be8,0xd9534f,0x5cb85c,0xf4a300][Math.random()*5|0],pants:0x222a44,hair:0x111111});h.root.scale.setScalar(.9);h.hip.position.set(0,.82,-.25);h.torso.rotation.x=.4;h.hL.rotation.x=h.hR.rotation.x=-1.1;h.sL.rotation.x=h.sR.rotation.x=-1.2;g.add(h.root);
 g.userData={w:.7,l:1.9};scene.add(g);return g}
function mkVeh(type){if(type=='moto')return mkMoto();const g=new THREE.Group(),c=colors[Math.random()*colors.length|0];let w,l;
 if(type=='truck'){w=2.4;l=7;bx(g,w,.4,l,0x222222,0,.55,0);bx(g,2.3,2.6,1.9,c,0,1.9,2.4);truckBox(g);bx(g,2.2,.3,.1,0xffffff,0,2.4,3.38,{emissive:0xffffff,emissiveIntensity:.1})}
 else if(type=='bus'){w=2.5;l=10;bx(g,w,.4,l,0x222222,0,.5,0);busBody(g,w,l)}
 else if(type=='auto'){w=1.4;l=2.8;bx(g,w,.5,l,0x138808,0,.6,0);bx(g,w,1.1,1.6,0xf6c90e,0,1.35,-.3);bx(g,w+.05,.12,1.8,0x111111,0,1.95,-.3);bx(g,.5,.9,.6,0xf6c90e,0,1.1,1.1)}
 else if(type=='suv'){w=1.85;l=4.5;suvBody(g,w,l,c)}else if(type=='pickup'){w=1.8;l=4.8;pickupBody(g,w,l,c)}else if(type=='tempo'){w=1.5;l=3.9;tempoBody(g,w,l,c)}else if(type=='tractor'){w=2;l=6;tractorBody(g,new THREE.MeshStandardMaterial({color:0x2e8b2e,roughness:.6}),true)}else{w=1.7;l=type=='taxi'?4.2:3.8;carBody(g,w,l,c,type=='taxi')}
 if(type!='tractor')wheelsFor(g,w,l,type);
 bx(g,w*.7,.15,.08,0xff0000,0,.9,-l/2,{emissive:0xff0000,emissiveIntensity:.8});bx(g,w*.7,.15,.08,0xffffcc,0,.9,l/2,{emissive:0xffffaa,emissiveIntensity:1.6});g.userData={w,l};scene.add(g);return g}
const V=[];const types=['car','bus','auto','taxi','suv','truck','moto','car','pickup','tempo','moto','tractor','auto','taxi','suv','car'];
const lanes=[[3,9,1],[6.2,14,1],[-3,12,-1],[-6.2,16,-1]];
lanes.forEach((ln,li)=>{for(let j=0;j<14;j++){const f=(j*N/14+[50,95,130,170][li])%N;if(ln[2]>0&&(f>N-80||f<40))continue;const ty=types[(j*5+li*2)%types.length],m=mkVeh(ty);V.push({m,ty,f,dir:ln[2],sp:ln[1],off:ln[0],ph:Math.random()*6,w:m.userData.w,l:m.userData.l})}})
for(let k=0;k<8;k++){const m=mkCow();V.push({m,f:100+Math.random()*(N-200),dir:1,sp:0,off:(k%2?1:-1)*(8+Math.random()*1.2),ph:Math.random()*6,w:.7,l:1.8})}
// Extra scenery & effects
const lp=[];for(let i=0;i<N;i+=18)lp.push(i);
const pole=new THREE.InstancedMesh(new THREE.CylinderGeometry(.08,.12,7,6),new THREE.MeshStandardMaterial({color:0x555a60,metalness:.6,roughness:.5}),lp.length);
const lhead=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.15,1.4),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffd28a,emissiveIntensity:1.6}),lp.length);
lp.forEach((i,k)=>{const o=HW+2.2,x=pts[i].x+tan[i].z*o,z=pts[i].z-tan[i].x*o,qy=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.atan2(tan[i].x,tan[i].z));
 m4.compose(new THREE.Vector3(x,3.5,z),qq,new THREE.Vector3(1,1,1));pole.setMatrixAt(k,m4);m4.compose(new THREE.Vector3(x-tan[i].z*.9,7,z+tan[i].x*.9),qy,new THREE.Vector3(1,1,1));lhead.setMatrixAt(k,m4)});
pole.castShadow=true;scene.add(pole,lhead);
const bu=[];for(let n=0;n<2500&&bu.length<500;n++){const i=Math.random()*N|0,o=(HW+3+Math.random()*40)*(Math.random()<.5?-1:1),x=pts[i].x-tan[i].z*o,z=pts[i].z+tan[i].x*o;if(farFromRoad(x,z,HW+2.5))bu.push([x,z,.5+Math.random()*1.1])}
const bush=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,flatShading:true}),bu.length);
bu.forEach((b,i)=>{m4.compose(new THREE.Vector3(b[0],b[2]*.5,b[1]),qq,new THREE.Vector3(b[2]*1.3,b[2]*.7,b[2]*1.3));bush.setMatrixAt(i,m4);bush.setColorAt(i,c3.setHSL(.2+Math.random()*.1,.4,.18+Math.random()*.12))});bush.castShadow=true;scene.add(bush);
function sprT(a,b){return ctex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)})}
const cT=sprT('rgba(255,225,190,.9)','rgba(255,200,160,0)');
const clouds=[];for(let i=0;i<0;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cT,fog:false,depthWrite:false,transparent:true,opacity:.5+Math.random()*.3})),a=Math.random()*6.28,r=900+Math.random()*300;sp.position.set(Math.cos(a)*r,260+Math.random()*260,Math.sin(a)*r);sp.scale.set(500+Math.random()*400,140+Math.random()*90,1);scene.add(sp);clouds.push(sp)}
const sunG=new THREE.Sprite(new THREE.SpriteMaterial({map:sprT('rgba(255,210,150,1)','rgba(255,150,60,0)'),fog:false,depthWrite:false,transparent:true,blending:THREE.AdditiveBlending}));sunG.position.copy(SD).multiplyScalar(1500);sunG.scale.set(900,900,1);scene.add(sunG);
const DN=90,dg=new THREE.BufferGeometry(),dp=new Float32Array(DN*3).fill(-100),dv=new Float32Array(DN*3),dl=new Float32Array(DN);dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dpts=new THREE.Points(dg,new THREE.PointsMaterial({map:sprT('rgba(200,170,130,.8)','rgba(200,170,130,0)'),size:2.4,transparent:true,depthWrite:false,opacity:.5}));dpts.frustumCulled=false;scene.add(dpts);let dk=0;
function dust(dt){const em=(!on&&car.v>3)?1:(car.thr>.6&&car.v<10?.5:0)||(vp.k=='car'&&!foot&&Math.abs(car.vl)>3?.9:0)||(health<40&&!foot?.5:0);if(em)dk+=dt*60*em;while(dk>=1){dk--;const i=(Math.random()*DN)|0;dp[i*3]=car.x-Math.sin(car.h)*.7+(Math.random()-.5)*.5;dp[i*3+1]=.2;dp[i*3+2]=car.z-Math.cos(car.h)*.7+(Math.random()-.5)*.5;dv[i*3]=(Math.random()-.5)*1.5;dv[i*3+1]=.8+Math.random();dv[i*3+2]=(Math.random()-.5)*1.5;dl[i]=1}
 for(let i=0;i<DN;i++)if(dl[i]>0){dl[i]-=dt*.9;dp[i*3]+=dv[i*3]*dt;dp[i*3+1]+=dv[i*3+1]*dt;dp[i*3+2]+=dv[i*3+2]*dt;if(dl[i]<=0)dp[i*3+1]=-100}dg.attributes.position.needsUpdate=true}
const mm=$('mm').getContext('2d');
let mapMode=0;const MMV=[{s:.12,c:0},{s:.034,c:0},{s:.3,c:1}];
function drawMM(){const m=MMV[mapMode],cx=m.c?car.x:0,cz=m.c?car.z:0,S=m.s,X=x=>60+(x-cx)*S,Z=z=>60+(z-cz)*S;mm.clearRect(0,0,120,120);mm.save();mm.beginPath();mm.arc(60,60,60,0,7);mm.clip();
 mm.strokeStyle='#fffb';mm.lineWidth=2.5;mm.beginPath();for(let i=0;i<=N;i+=8){const p=pts[i%N];i?mm.lineTo(X(p.x),Z(p.z)):mm.moveTo(X(p.x),Z(p.z))}mm.closePath();mm.stroke();
 mm.strokeStyle='#fff9';mm.lineWidth=1.5;DS.forEach(d=>{mm.beginPath();mm.moveTo(X(d.sx),Z(d.sz));mm.lineTo(X(d.ex),Z(d.ez));mm.stroke()});
 mm.strokeStyle='#e0b050';mm.beginPath();for(let k=0;k<MR.length;k+=6){k?mm.lineTo(X(MR[k].x),Z(MR[k].z)):mm.moveTo(X(MR[k].x),Z(MR[k].z))}mm.stroke();
 const bs=Math.max(S*190,4);mm.fillStyle='rgba(150,160,190,.55)';mm.fillRect(X(DT.x)-bs,Z(DT.z)-bs,bs*2,bs*2);mm.fillStyle='rgba(60,140,200,.6)';mm.fillRect(X(HB.x)-bs,Z(HB.z)-bs,bs*2,bs*2);
 if(S>=.1){mm.fillStyle='#ff6a00';V.forEach(o=>mm.fillRect(X(o.m.position.x)-1,Z(o.m.position.z)-1,2,2))}
 EVT.forEach(e=>{mm.fillStyle=totalStars()>=e.req?e.col:'#6b7280';mm.fillRect(X(e.x)-2,Z(e.z)-2,4,4)});PS.forEach(q=>{mm.fillStyle='#3b82f6';mm.fillRect(X(q.x)-3,Z(q.z)-3,6,6)});mm.fillStyle='#38bdf8';POL.forEach(c=>mm.fillRect(X(c.x)-2,Z(c.z)-2,4,4));mm.fillStyle='#4ade80';mm.beginPath();mm.arc(X(car.x),Z(car.z),4,0,7);mm.fill();mm.restore()}

function flash(){$('fl').style.opacity=1;setTimeout(()=>$('fl').style.opacity=0,120)}
// Pedestrians (walk along the roadside, some cross the road)
function animWalk(h,p,a){a=a===undefined?1:a;const w=Math.sin(p)*a;h.hL.rotation.x=w*.6;h.hR.rotation.x=-w*.6;h.kL.rotation.x=Math.max(0,-w)*.8;h.kR.rotation.x=Math.max(0,w)*.8;h.sL.rotation.x=-w*.5;h.sR.rotation.x=w*.5;h.torso.rotation.y=w*.08;h.hip.position.y=.92+Math.abs(Math.cos(p))*.02}
function lite(c){const H=new THREE.Group(),M=x=>new THREE.MeshStandardMaterial({color:x,roughness:.85}),skin=M(c.skin),shirt=M(c.shirt),pants=M(c.pants),J={root:H};H.rotation.order='YXZ';
 const cy=(a,b,h,m,p,y)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,7),m);o.position.y=y;p.add(o);return o};
 const hip=new THREE.Group();hip.position.y=.92;H.add(hip);J.hip=hip;const torso=new THREE.Group();hip.add(torso);J.torso=torso;cy(.2,.15,.6,shirt,torso,.3);
 const head=new THREE.Group();head.position.y=.74;torso.add(head);J.head=head;const hd=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),skin);hd.position.y=.04;hd.scale.set(.92,1.15,1);head.add(hd);
 const hr=new THREE.Mesh(new THREE.SphereGeometry(.115,10,8,0,6.283,0,1.7),M(c.hair||0x111111));hr.position.set(0,.06,-.01);head.add(hr);
 [-1,1].forEach(q=>{const k=q<0?'L':'R',sh=new THREE.Group();sh.position.set(q*.22,.5,0);torso.add(sh);J['s'+k]=sh;cy(.05,.04,.5,shirt,sh,-.25);J['e'+k]=new THREE.Group();
  const hj=new THREE.Group();hj.position.set(q*.09,0,0);hip.add(hj);J['h'+k]=hj;cy(.075,.055,.85,pants,hj,-.42);J['k'+k]=new THREE.Group()});
 if(c.dress)cy(.17,.3,.85,M(c.shirt),hip,-.42);return J}
const pm=[];for(let n=0;n<1500&&pm.length<160;n++){const i=Math.random()*N|0,o=(HW+6+Math.random()*50)*(Math.random()<.5?-1:1),x=pts[i].x-tan[i].z*o,z=pts[i].z+tan[i].x*o;if(farFromRoad(x,z,HW+4))pm.push([x,z,.8+Math.random()*.5])}
const pTr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.14,.22,7,6),new THREE.MeshStandardMaterial({color:0x7a5c3a,roughness:1}),pm.length),pLf=new THREE.InstancedMesh(new THREE.ConeGeometry(2.4,1.1,7),new THREE.MeshStandardMaterial({color:0x2f7d32,roughness:.9,flatShading:true}),pm.length*2);
pm.forEach((q,i)=>{const sc=q[2];m4.compose(new THREE.Vector3(q[0],3.5*sc,q[1]),qq,new THREE.Vector3(sc,sc,sc));pTr.setMatrixAt(i,m4);m4.compose(new THREE.Vector3(q[0],7.1*sc,q[1]),qq,new THREE.Vector3(sc*1.1,sc*.45,sc*1.1));pLf.setMatrixAt(i*2,m4);m4.compose(new THREE.Vector3(q[0],7.5*sc,q[1]),qq,new THREE.Vector3(sc*.7,sc*.6,sc*.7));pLf.setMatrixAt(i*2+1,m4)});pTr.castShadow=pLf.castShadow=true;scene.add(pTr,pLf);pm.forEach(q=>CIR.push({x:q[0],z:q[1],r:.4,h:9}));
const ZEB=[0,1,2,3,4,5].map(k=>((k*N/6+100)%N)|0);
const PD=[],pc=[0xe8e0d0,0x3d8be8,0xd9534f,0x5cb85c,0xf4a300,0xc77dff,0xffffff,0x8d6e63,0x2a9d8f,0xe76f51];
function mkNPC(k,x,z,hdg){const dress=k%3==1,col=pc[k%pc.length],h=(x===undefined&&k<16?human:lite)({skin:[0xc68642,0xa9713a,0xd8a066,0x8d5a2b][k%4],shirt:k%11==5?0xb59b5e:col,pants:k%11==5?0x5a4a30:dress?col:[0x222a44,0xd2c4a0,0x333333,0x6b4f3a][k%4],hair:0x111111,dress});h.root.scale.setScalar(k%7==3?.62+Math.random()*.1:.94+Math.random()*.1);scene.add(h.root);
 const p={h,sc:h.root.scale.x,kx:0,kz:0,home:x===undefined?null:[x,z],st:'idle',crowd:true,fall:0,tm:0,ph:Math.random()*2,wp:Math.random()*6,hdg:hdg||0,f:0,cross:false,side:1,dir:1};if(x!==undefined)h.root.position.set(x,0,z);h.root.rotation.y=p.hdg;PD.push(p);return p}
for(let k=0;k<30;k++){const p=mkNPC(k);p.crowd=false;p.st='walk';p.cross=k%3==0;p.f=p.cross?ZEB[((k/3)|0)%ZEB.length]:120+Math.random()*(N-240)|0;p.side=k%2?1:-1;p.dir=Math.random()<.5?1:-1}
for(let c=0;c<14;c++){const i=60+Math.random()*(N-120)|0,sd=c%2?1:-1,o=(HW+8)*sd,cx=pts[i].x-tan[i].z*o,cz=pts[i].z+tan[i].x*o;if(!farFromRoad(cx,cz,HW+3))continue;
 bx(scene,2,.12,1.6,[0xd9534f,0x3d8be8,0xf4a300][c%3],cx,2.2,cz);bx(scene,.08,2.2,.08,0x555555,cx,1.1,cz);bx(scene,1.6,.9,1.2,0x8a5a2b,cx,.5,cz);
 for(let k=0;k<7;k++){const a=Math.random()*6.28,r=1.6+Math.random()*4,px=cx+Math.cos(a)*r,pz=cz+Math.sin(a)*r;mkNPC(c*7+k,px,pz,Math.atan2(cx-px,cz-pz))}}
const pf=human({skin:0xc68642,shirt:0x2d5fa8,pants:0x222a44,hair:0x111111,long:1,sh:1});pf.root.visible=false;pf.wp=0;scene.add(pf.root);
// Weather: Sunset / Night / Rain
const WS=[{n:'Sunset',fog:0xe0b18a,fd:.0019,hm:.7,hc:0xbcd4ff,su:1.9,sc:0xffcc99,ex:1.15,nt:0,g:0,sp:1.4,lp:1.6,gr:1,pe:1.2},
{n:'Night',fog:0x0b1020,fd:.0032,hm:.45,hc:0x6677aa,su:.25,sc:0x7788bb,ex:1.5,nt:1,g:0,sp:6,lp:5,gr:1,pe:.15},
{n:'Rain',fog:0x7d848c,fd:.0042,hm:.6,hc:0xaab4c0,su:.5,sc:0xdde4ee,ex:1.1,nt:0,g:1,sp:2.4,lp:2.5,gr:.75,pe:.5}];
const RN=1400,rp=new Float32Array(RN*6);for(let i=0;i<RN;i++){const x=(Math.random()-.5)*60,y=Math.random()*25,z=(Math.random()-.5)*60;rp.set([x,y,z,x,y+.7,z],i*6)}
const rg3=new THREE.BufferGeometry();rg3.setAttribute('position',new THREE.BufferAttribute(rp,3));
const rainL=new THREE.LineSegments(rg3,new THREE.LineBasicMaterial({color:0xaabbcc,transparent:true,opacity:.4}));rainL.frustumCulled=false;rainL.visible=false;scene.add(rainL);
function rain(dt){if(!rainL.visible)return;for(let i=0;i<RN;i++){const j=i*6;let y=rp[j+1]-dt*45;if(y<0){y=22+Math.random()*3;rp[j]=(Math.random()-.5)*60;rp[j+2]=(Math.random()-.5)*60}rp[j+1]=y;rp[j+4]=y+.7;rp[j+3]=rp[j];rp[j+5]=rp[j+2]}rg3.attributes.position.needsUpdate=true;rainL.position.set(cam.position.x,0,cam.position.z)}
let wx=0,grip=1;
function setW(i){wx=i;const w=WS[i];scene.fog.color.setHex(w.fog);scene.fog.density=w.fd;hemi.intensity=w.hm;hemi.color.setHex(w.hc);sun.intensity=w.su;sun.color.setHex(w.sc);R.toneMappingExposure=w.ex;skyU.n.value=w.nt;skyU.g.value=w.g;spot.intensity=w.sp;lhead.material.emissiveIntensity=w.lp;grip=w.gr;paint.envMapIntensity=w.pe;sunG.visible=i==0;rainL.visible=i==2;clouds.forEach(c=>c.visible=i!=1);
 const rm=road.material;rm.roughness=i==2?.3:.88;rm.envMap=i==2?cubeRT.texture:null;rm.envMapIntensity=.6;rm.needsUpdate=true;$('wb').textContent=w.n;ridgeM.forEach(m=>m.color.setScalar([1,.12,.55][i]));glM.opacity=[.2,1,.55][i];glM.size=[4,7,5][i];skyM.emissiveIntensity=[.05,1.3,.3][i];skyM.color.setScalar([1,.22,.6][i])}
// On-foot mode: get off the bike, walk/run, punch people (knock-out, no gore)
function knock(p,dx,dz,pw){pw=pw||4;p.st='down';p.tm=3;p.kx=(dx||0)*pw;p.kz=(dz||0)*pw;p.vy=Math.min(7,1.5+pw*.25);p.ty=.01;p.air=true;p.roll=(Math.random()-.5)*1.2}
function witness(x,z,ex){PD.forEach(q=>{if(q===ex||q.st=='down'||q.st=='gone'||q.st=='vanish')return;const dx=q.h.root.position.x-x,dz=q.h.root.position.z-z;if(dx*dx+dz*dz<196)flee(q,x,z)})}
function respawn(p){const R_=p.h.root;R_.scale.setScalar(p.sc);R_.rotation.x=0;R_.rotation.z=0;R_.position.y=0;p.fall=0;p.ty=0;p.air=false;R_.visible=true;if(p.home){R_.position.set(p.home[0],0,p.home[1]);p.st='idle';p.crowd=true}else{p.st='walk';p.crowd=false}}
function flee(p,px,pz){p.st='flee';p.tm=4;const q=p.h.root.position;let dx=q.x-px,dz=q.z-pz;const l=Math.hypot(dx,dz)||1;p.fx=dx/l;p.fz=dz/l}
function hit(){const P=pf.root.position,fx=Math.sin(hp),fz=Math.cos(hp);let got=0;
 PD.forEach(p=>{const q=p.h.root.position,dx=q.x-P.x,dz=q.z-P.z,d=Math.hypot(dx,dz);if(p.st=='down')return;
  if(d<1.8&&(dx*fx+dz*fz)/(d||1)>.2){knock(p,fx,fz);got++;kos++;$('ko').textContent=kos;wantedUp()}else if(d<9)flee(p,P.x,P.z)});
 if(got){msg('KNOCKED OUT!');shake=.25;if(AC)thud()}}
function punch(){if(!foot||pt>0)return;pt=.4;punched=false}
function footStep(dt){const tg=(keys.left?1:0)-(keys.right?1:0);hp+=tg*2.4*dt;const want=keys.up?4.4:keys.down?-1.6:0;fs+=(want-fs)*Math.min(1,dt*6);
 const P=pf.root.position;P.x+=Math.sin(hp)*fs*dt;P.z+=Math.cos(hp)*fs*dt;pf.root.rotation.y=hp;pf.wp+=dt*Math.abs(fs)*2.4;animWalk(pf,pf.wp,Math.min(1.4,Math.abs(fs)/3));
 if(pt>0){pt-=dt;const k=Math.sin((1-Math.max(pt,0)/.4)*Math.PI);pf.sR.rotation.x=-1.7*k;pf.eR.rotation.x=-.3*k;pf.torso.rotation.y=-.4*k;if(!punched&&pt<.28){punched=true;hit()}}}
function toggleFoot(){if(!started)return;
 if(!foot){if(car.v>3){msg('STOP FIRST');return}if(heli&&car.y>gy(car.x,car.z)+1){msg('LAND FIRST');return}foot=true;car.v=0;const rx=-Math.cos(car.h),rz=Math.sin(car.h),off=vp.k=='bike'?1.3:heli?4:2.6;pf.root.position.set(car.x+rx*off,0,car.z+rz*off);pfS.y=gy(pf.root.position.x,pf.root.position.z);pfS.gp=pfS.y;pfS.air=0;pfS.vy=0;hp=car.h;fs=0;pf.root.visible=true;rd.root.visible=false;$('pn').style.display='flex';$('ob').textContent='GET ON';uiFoot(true)}
 else{if(ent)return;const P=pf.root.position;let tgt=null,bd=1e9;{const dx=P.x-car.x,dz=P.z-car.z,d2=dx*dx+dz*dz;if(d2<=9){tgt={kind:'own',x:car.x,z:car.z};bd=d2}}
  for(let i=0;i<V.length;i++){const o=V[i];if(o.dead||!o.ty||!o.m.visible)continue;const dx=P.x-o.m.position.x,dz=P.z-o.m.position.z,d2=dx*dx+dz*dz;if(d2<=17&&d2<bd){bd=d2;tgt={kind:'veh',o,x:o.m.position.x,z:o.m.position.z}}}
  if(!tgt){msg('GO NEAR A VEHICLE');return}ent={t:.5,tgt}}}

// ===== Vehicles, world, phone cheats, police, multiplayer =====
const VP={def:{k:'bike',wh:.25,M:280,L:1.3,fm:1600,pw:26000,dg:.36,br:3000,ms:.36,sk:.04,sf:1},
splendor:{k:'bike',wh:.55,M:200,L:1.2,fm:1100,pw:13000,dg:.34,br:2600,ms:.4,sk:.045,sf:.9,col:0x3a5ba8},
bullet:{k:'bike',wh:.15,M:360,L:1.45,fm:1750,pw:24000,dg:.38,br:3200,ms:.32,sk:.04,sf:.5,col:0x1f3a2a},
ninja:{k:'bike',wh:.7,M:260,L:1.4,fm:2500,pw:80000,dg:.3,br:3600,ms:.34,sk:.035,sf:2.4,col:0x7fd400},
thar:{k:'car',M:1750,L:2.4,fm:9500,pw:95000,dg:.9,br:12000,ms:.5,sk:.015,sf:.7,col:0x2e5d3a},
auto:{k:'car',M:650,L:2.0,fm:2600,pw:11000,dg:.75,br:5000,ms:.55,sk:.03,sf:.8,col:0x138808},
police:{k:'car',M:2000,L:2.8,fm:10500,pw:110000,dg:.95,br:13000,ms:.5,sk:.014,sf:.75,col:0xf2f2f2},
tank:{k:'car',M:14000,L:3.2,fm:60000,pw:260000,dg:50,br:60000,ms:.35,sk:.01,sf:.35,col:0x5b6b3a,tank:1},
heli:{k:'heli',M:1500,L:2,fm:0,pw:0,dg:0,br:0,ms:0,sk:0,sf:.3,col:0xc0392b},
swift:{k:'car',wh:0,M:900,L:2.4,fm:5200,pw:55000,dg:.6,br:8000,ms:.52,sk:.02,sf:1.2,col:0xd3202f},
scorpio:{k:'car',M:1950,L:2.7,fm:9500,pw:100000,dg:.95,br:12500,ms:.5,sk:.015,sf:.75,col:0x1a1a1a},
tractor:{k:'car',M:3500,L:2.2,fm:14000,pw:27000,dg:4,br:9000,ms:.45,sk:.02,sf:.5,col:0x2e8b2e},
bus:{k:'car',M:9000,L:5.5,fm:22000,pw:88000,dg:4,br:30000,ms:.35,sk:.012,sf:.45,col:0xc8201e},
coupe:{k:'car',gr:1.05,M:1250,L:2.5,fm:7500,pw:90000,dg:.55,br:11000,ms:.55,sk:.016,sf:1.3,col:0xe63946},
muscle:{k:'car',gr:.95,M:1650,L:2.8,fm:11000,pw:160000,dg:.7,br:12000,ms:.5,sk:.015,sf:.8,col:0x1d4ed8},
rally:{k:'car',gr:1.15,M:1300,L:2.45,fm:8500,pw:110000,dg:.62,br:11000,ms:.58,sk:.014,sf:1.1,col:0xf59e0b},
hyper:{k:'car',gr:1.1,M:1400,L:2.7,fm:12500,pw:260000,dg:.5,br:15000,ms:.52,sk:.012,sf:1.8,col:0x111827}};
const VN={splendor:'Splendor',bullet:'Royal Enfield Bullet',ninja:'Ninja H2R',thar:'Mahindra Thar',auto:'Auto Rickshaw',police:'Police SUV',tank:'Army Tank',heli:'Helicopter',swift:'Maruti Swift',scorpio:'Mahindra Scorpio',tractor:'Tractor',bus:'City Bus',coupe:'Racer Coupe',muscle:'Muscle V8',rally:'Rally Hatch',hyper:'Hyper GT'};
const CH={'9000':'splendor','9999':'bullet','3000':'ninja','9090':'thar','8370':'auto','100':'police','4040':'tank','8000':'heli','9191':'swift','9292':'scorpio','7070':'tractor','5555':'bus'};
let myId=null,netT=0,statT=0,sock=null,moon=false;const GH={},POL=[],pfS={y:0,vy:0,gp:0,g:0,air:0,jump:0,sk:false},custom={color:null,neon:false,ncol:0x00e5ff};
// ---- world: runway, control tower, mega-ramps, median divider, safehouse
const RAMPS=[];
function addRamp(x,z,a,len,w,h){RAMPS.push({x,z,a,len,w,h});const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(len,0);sh.lineTo(len,h);sh.lineTo(0,0);
 const g=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xd9b13b,roughness:.7}));m.position.set(x,0,z);m.rotation.y=a-Math.PI/2;m.castShadow=m.receiveShadow=true;scene.add(m)}
addRamp(-110,70,Math.PI/2,30,14,9);addRamp(110,-70,-Math.PI/2,30,14,9);addRamp(0,-110,0,30,14,9);
function gy(x,z){let g=0;for(let i=0;i<RAMPS.length;i++){const r=RAMPS[i],dx=x-r.x,dz=z-r.z,u=dx*Math.sin(r.a)+dz*Math.cos(r.a),w=dx*Math.cos(r.a)-dz*Math.sin(r.a);if(u>=0&&u<=r.len&&Math.abs(w)<=r.w/2)g=Math.max(g,r.h*u/r.len)}return Math.max(g,mtH(x,z))}
function inRW(x,z){return (Math.abs(x)<150&&Math.abs(z)<14)||onExtra(x,z)}
const rwT=ctex(1024,128,(x,w,h)=>{x.fillStyle='#2b2b2e';x.fillRect(0,0,w,h);nz(x,w,h,6000,.1,2);x.fillStyle='#eee';for(let i=60;i<w-60;i+=90)x.fillRect(i,h/2-3,50,6);x.fillRect(0,6,w,4);x.fillRect(0,h-10,w,4);for(let k=0;k<6;k++){x.fillRect(16,20+k*16,50,8);x.fillRect(w-66,20+k*16,50,8)}});
const rwy=new THREE.Mesh(new THREE.PlaneGeometry(300,28),new THREE.MeshStandardMaterial({map:rwT,bumpMap:rwT,bumpScale:2,roughness:.9}));rwy.rotation.x=-Math.PI/2;rwy.position.y=.04;rwy.receiveShadow=true;scene.add(rwy);
bx(scene,3,16,3,0xdedede,-130,8,-26);addCol(-130,-26,1.5,1.5,0,16);bx(scene,7,2.4,7,0x223344,-130,17,-26,{metalness:.8,roughness:.1});bx(scene,24,6,12,0xb8bcc4,-90,3,-30);addCol(-90,-30,12,6,0,6.5);bx(scene,26,.5,14,0x8a8f98,-90,6.2,-30);
const med=new THREE.InstancedMesh(new THREE.BoxGeometry(.7,.45,4.9),new THREE.MeshStandardMaterial({color:0xb9b9b4,roughness:.9}),Math.floor(N/2));
for(let i=0,k=0;k<Math.floor(N/2);i+=2,k++){const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.atan2(tan[i].x,tan[i].z));m4.compose(new THREE.Vector3(pts[i].x,.25,pts[i].z),q,new THREE.Vector3(1,1,1));med.setMatrixAt(k,m4)}med.receiveShadow=true;scene.add(med);
{const n0=nrm(0),hx=pts[0].x+n0.x*(HW+16),hz=pts[0].z+n0.z*(HW+16),ha=Math.atan2(n0.x,n0.z)+Math.PI;
 const hs=bx(scene,12,5,9,0xe9d8b4,hx,2.5,hz);hs.rotation.y=ha;addCol(hx,hz,6,4.5,ha,5.5);const rf=bx(scene,13,.6,10,0x8a3b2e,hx,5.3,hz);rf.rotation.y=ha;
 const dw=bx(scene,5,.06,HW+8,0x3a3a3d,pts[0].x+n0.x*(HW+4.5),.05,pts[0].z+n0.z*(HW+4.5));dw.rotation.y=ha;bx(scene,3.6,3,.2,0x9aa3ad,hx-Math.sin(ha)*0,2,hz).rotation.y=ha}
// ---- vehicle models
const neon=new THREE.Mesh(new THREE.PlaneGeometry(2.4,5.2),new THREE.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));neon.rotation.x=-Math.PI/2;neon.position.y=.06;neon.visible=false;bike.add(neon);
bike.add(spot,spot.target);
const canopy=new THREE.Mesh(new THREE.SphereGeometry(4,16,8,0,6.283,0,1.5),new THREE.MeshStandardMaterial({color:0xff6a00,side:THREE.DoubleSide,roughness:.8}));canopy.visible=false;scene.add(canopy);
let vehG=null,vehPaint=[],rotor=null,beac=[],bikeX=[];
const darkM=new THREE.MeshStandardMaterial({color:0x14181d,roughness:.7}),glassM=new THREE.MeshStandardMaterial({color:0x0b1118,roughness:.1,metalness:.9,envMap:cubeRT.texture,envMapIntensity:1});
function pmat(c){const m=new THREE.MeshStandardMaterial({color:c,roughness:.35,metalness:.5});vehPaint.push(m);return m}
function vb(g,w,h,l,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o}
function policeModel(g,m){vb(g,1.85,.85,4.3,m,0,.95,0);vb(g,1.7,.7,2.4,glassM,0,1.65,-.2);vb(g,1.75,.1,2.2,m,0,2.05,-.2);vb(g,1.87,.16,4.32,new THREE.MeshStandardMaterial({color:0x1a3fb5}),0,.95,0);vb(g,1.9,.28,.2,darkM,0,.55,2.15);vb(g,1.9,.28,.2,darkM,0,.55,-2.15);
 const r=vb(g,.5,.14,.28,new THREE.MeshStandardMaterial({color:0xff0000,emissive:0xff0000,emissiveIntensity:1}),-.35,2.18,-.2),b=vb(g,.5,.14,.28,new THREE.MeshStandardMaterial({color:0x2255ff,emissive:0x2255ff,emissiveIntensity:1}),.35,2.18,-.2);wheelsFor(g,1.85,4.3,'police');return[r,b]}
function buildVeh(n){const g=new THREE.Group();vehPaint=[];rotor=null;beac=[];
 if(n=='thar'){const m=pmat(VP.thar.col);vb(g,1.9,.8,3.8,m,0,.95,0);vb(g,1.8,.3,1.2,m,0,1.5,1.2);vb(g,1.7,.8,1.6,glassM,0,1.5,-.5);vb(g,1.75,.08,1.5,darkM,0,1.95,-.5);vb(g,2,.3,.2,darkM,0,.55,1.95);vb(g,2,.3,.2,darkM,0,.55,-1.95);
  [-.55,.55].forEach(x=>vb(g,.35,.35,.1,new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff2cc,emissiveIntensity:1.5}),x,1.1,1.92));const sp=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,14),tyM);sp.rotation.x=Math.PI/2;sp.position.set(0,1.1,-2.05);g.add(sp);wheelsFor(g,1.9,3.8,'thar')}
 else if(n=='auto'){const m=pmat(VP.auto.col);vb(g,1.4,.5,2.8,m,0,.6,0);vb(g,1.4,1.1,1.6,new THREE.MeshStandardMaterial({color:0xf6c90e,roughness:.6}),0,1.35,-.3);vb(g,1.45,.12,1.8,darkM,0,1.95,-.3);vb(g,.5,.9,.6,new THREE.MeshStandardMaterial({color:0xf6c90e}),0,1.1,1.1);wheelsFor(g,1.4,2.8,'auto')}
 else if(n=='police'){beac=policeModel(g,pmat(0xf2f2f2))}
 else if(n=='tank'){const m=pmat(VP.tank.col);vb(g,2.6,.9,5.6,m,0,1.0,0);[-1.55,1.55].forEach(x=>vb(g,.7,.9,6,darkM,x,.55,0));const t=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.2,.7,14),m);t.position.y=1.8;t.castShadow=true;g.add(t);const br=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,3.6,10),darkM);br.rotation.x=Math.PI/2;br.position.set(0,1.85,2.6);g.add(br)}
 else if(n=='coupe'||n=='muscle'||n=='rally'||n=='hyper'){const pm=pmat(VP[n].col);carBody(g,1.8,4.2,0,false,pm);if(n!='muscle'){sb(g,1.7,.07,.5,darkM,0,1.58,-1.95);[-.7,.7].forEach(x=>sb(g,.06,.3,.06,darkM,x,1.42,-1.95))}if(n=='muscle'||n=='rally')sb(g,.5,.07,.9,darkM,0,1.0,.95);if(n=='muscle'||n=='hyper')sb(g,.3,.012,4,new THREE.MeshStandardMaterial({color:0xf2f2f2}),0,1.545,0);if(n=='hyper')sb(g,1.9,.06,.4,darkM,0,.42,2.05);wheelsFor(g,1.8,4.2,'car')}
 else if(n=='swift'){carBody(g,1.7,3.8,0,false,pmat(VP.swift.col));wheelsFor(g,1.7,3.8,'car')}
 else if(n=='scorpio'){suvBody(g,1.85,4.5,0,pmat(VP.scorpio.col));wheelsFor(g,1.85,4.5,'suv')}
 else if(n=='tractor'){tractorBody(g,pmat(VP.tractor.col),false)}
 else if(n=='bus'){busBody(g,2.5,10);wheelsFor(g,2.5,10,'bus')}
 else if(n=='heli'){const m=pmat(VP.heli.col),b=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),m);b.scale.set(1.1,1,2.1);b.position.y=1.7;b.castShadow=true;g.add(b);vb(g,.35,.35,3.6,m,0,1.9,-3.2);vb(g,.08,1.1,.7,m,0,2.4,-4.9);
  const cp=new THREE.Mesh(new THREE.SphereGeometry(.85,12,10),glassM);cp.scale.set(1.05,.9,1.3);cp.position.set(0,1.85,1);g.add(cp);[-.8,.8].forEach(x=>{vb(g,.07,.07,3.2,darkM,x,.25,0);vb(g,.07,.9,.07,darkM,x,.7,.9);vb(g,.07,.9,.07,darkM,x,.7,-.9)});
  rotor=new THREE.Group();rotor.position.y=2.95;vb(rotor,7,.05,.3,darkM,0,0,0);vb(rotor,.3,.05,7,darkM,0,0,0);g.add(rotor)}
 return g}
function applyPaint(){const c=custom.color;if(vp.k=='bike')paint.color.setHex(c!=null?c:(vp.col||0x1a1a1a));else if(c!=null)vehPaint.forEach(m=>m.color.setHex(c));neon.material.color.setHex(custom.ncol);neon.visible=custom.neon}
function setVeh(n){vname=n;vp=VP[n];L=vp.L;M=vp.M;heli=vp.k=='heli';if(vehG){bike.remove(vehG);vehG=null}bikeX.forEach(o=>lean.remove(o));bikeX=[];const bk=vp.k=='bike';lean.visible=bk;
 if(n=='ninja'){bikeX.push(mk(new THREE.BoxGeometry(.5,.45,.7),paint,0,.95,.75),mk(new THREE.BoxGeometry(.4,.3,.05),glassM,0,1.25,.62))}
 if(n=='bullet'){const e=mk(new THREE.CylinderGeometry(.07,.07,1,8),chrome,-.22,.4,-.6);e.rotation.x=Math.PI/2;bikeX.push(e)}
 if(!bk){vehG=buildVeh(n);bike.add(vehG)}rd.root.visible=bk&&!foot;applyPaint();car.lean=0;car.vl=0;if(ev)evFail('Event cancelled');if(heli)chute=false;$('jp').textContent=vp.k=='car'?'DRIFT':'JUMP'}
function spawnVeh(n){const wasH=heli,hh=foot?hp:car.h,fz=foot?6:0,px=foot?pf.root.position.x:car.x,pz=foot?pf.root.position.z:car.z;car.x=px+Math.sin(hh)*fz;car.z=pz+Math.cos(hh)*fz;car.h=hh;
 if(foot||wasH||n=='heli'){car.y=gy(car.x,car.z);car.vy=0;car.air=0;car.gp=car.y}if(foot){car.v=0}setVeh(n)}
// ---- vertical physics (ramps, jumps, gravity, parachute) + stunts
function stuntAdd(n){addCoins(Math.max(1,n/100|0));stunts+=n;$('sc').textContent=stunts;msg('STUNT +'+n)}
function vertStep(o,x,z,dt,sp){const g=gy(x,z),rise=(g-o.gp)/Math.max(dt,.001);o.gp=g;o.g=g;
 if(o.air>0||o.y>g+.05){o.vy-=GR*dt;if(chute&&o===mov()){o.sk=true;if(o.vy<-9)o.vy=-9}o.y+=o.vy*dt;o.air=(o.air||0)+dt;
  if(o.y<=g){o.y=g;if(o.air>.8&&!o.sk)stuntAdd(Math.round(o.air*Math.max(sp,8)*10));o.air=0;o.vy=0;o.sk=false;if(o===mov())chute=false}}
 else{o.y=g;o.vy=rise;if(o.jump){o.vy=o.jump;o.jump=0;o.air=.001}}}
function mov(){return foot?pfS:car}
function skyfall(){const o=mov();o.y=300;o.vy=0;o.air=.001;o.sk=true;chute=!heli;msg('SKYFALL!')}
function flyStep(dt){const g=gy(car.x,car.z),up=keys.jump?1:0,dn=keys.nit?1:0,air=car.y>g+.5;car.vy+=((up-dn)*14-car.vy)*Math.min(1,dt*1.6);car.y=Math.max(g,car.y+car.vy*dt);if(car.y<=g+.01&&car.vy<0)car.vy=0;car.air=0;car.gp=g;
 const want=keys.up?46:keys.down?-10:0;car.v+=(want*(air?1:.1)-car.v)*Math.min(1,dt*.7);const yaw=((keys.left?1:0)-(keys.right?1:0))*1.3*(air?1:0);car.h+=yaw*dt;car.steer+=(yaw-car.steer)*Math.min(1,dt*3);
 car.x+=Math.sin(car.h)*car.v*dt;car.z+=Math.cos(car.h)*car.v*dt;car.pitch=car.v/46*.2;car.lean=-car.steer*.3;car.rpm=2500+(air?1500:0)+Math.abs(car.vy)*80;car.thr=air?.5:0}
// ---- wanted level + police pursuit
function setStars(){$('stars').textContent=stars?'★'.repeat(stars)+'☆'.repeat(5-stars):''}
function mkPol(){const g=new THREE.Group(),b=policeModel(g,new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.4,metalness:.4}));scene.add(g);return{g,b,x:0,z:0,h:0,v:0}}
const PS=[],POLQ=[];
function stationSign(){return ctex(256,64,(x,w,h)=>{x.fillStyle='#10306b';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 34px Arial';x.textAlign='center';x.fillText('POLICE',w/2,44);x.fillStyle='#ef4444';x.fillRect(0,0,w,6);x.fillStyle='#3b82f6';x.fillRect(0,h-6,w,6)})}
function mkStation(x,z,a,name){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=a;scene.add(g);const wm=new THREE.MeshStandardMaterial({color:0xdfe6ee,roughness:.8});
 sb(g,22,6,12,wm,0,3,0);sb(g,22.4,.6,12.4,new THREE.MeshStandardMaterial({color:0x1d3f87}),0,6.2,0);const st=stationSign(),sg=new THREE.Mesh(new THREE.PlaneGeometry(10,2.5),new THREE.MeshStandardMaterial({map:st,emissive:0xffffff,emissiveMap:st,emissiveIntensity:.5}));sg.position.set(0,5,6.05);g.add(sg);
 [-6,6].forEach(px=>{sb(g,5,3.4,.3,darkM,px,1.7,6.05)});sb(g,.3,3,.3,darkM,0,6.9,0);sb(g,1.2,.8,.1,new THREE.MeshStandardMaterial({color:0xff9933}),.7,8,0);
 [-1,1].forEach(q=>sb(g,.8,.4,.8,new THREE.MeshStandardMaterial({color:q<0?0xff0000:0x2255ff,emissive:q<0?0xff0000:0x2255ff,emissiveIntensity:1.2}),q*9,6.7,0));
 addCol(x,z,11,6,a,6.5);PS.push({x,z,a,name,ex:x+Math.sin(a)*14,ez:z+Math.cos(a)*14})}
{let placed=false;for(const i of [60,75,45,90,30,110,130,150]){if(placed)break;const n=nrm(i),o=HW+17,x=pts[i].x+n.x*o,z=pts[i].z+n.z*o;if(collide(x,z,13,0))continue;mkStation(x,z,Math.atan2(tan[i].z,-tan[i].x),'Ring Road Police Station');placed=true}
 if(!placed){const x=pts[60].x+nrm(60).x*40,z=pts[60].z+nrm(60).z*40;mkStation(x,z,Math.atan2(tan[60].z,-tan[60].x),'Ring Road Police Station')}
 const dd=DS[1],pd=dloc(dd,-176,55);mkStation(pd.x,pd.z,Math.atan2(dd.dx,dd.dz),'Downtown Police Station');const hd=DS[2],ph=dloc(hd,-190,-45);mkStation(ph.x,ph.z,Math.atan2(hd.dx,hd.dz),'Harbour Police Station')}
function nearestStation(){let b=PS[0],bd=1e12;const px=foot?pf.root.position.x:car.x,pz=foot?pf.root.position.z:car.z;PS.forEach(q=>{const d=(q.x-px)**2+(q.z-pz)**2;if(d<bd){bd=d;b=q}});return b}
function spawnPol(){const need=Math.min(stars,4)-POL.length-POLQ.length,st=nearestStation();for(let i=0;i<need;i++)POLQ.push({t:2.5+(POLQ.length+POL.length)*2.2,st})}
function wantedUp(){stars=Math.min(5,stars+1);esc=0;setStars();spawnPol();if(stars==1)msg('WANTED! Police dispatched')}
function clearWanted(){POL.forEach(c=>scene.remove(c.g));POL.length=0;POLQ.length=0;stars=0;esc=0;setStars();msg('WANTED LEVEL CLEARED')}
function launchPol(q){const c=mkPol(),st=q.st;c.x=st.ex+(Math.random()-.5)*4;c.z=st.ez+(Math.random()-.5)*4;c.h=st.a;c.v=0;c.stuck=0;c.g.position.set(c.x,gy(c.x,c.z),c.z);c.g.rotation.y=c.h;POL.push(c);msg('POLICE LEAVING '+st.name.toUpperCase())}
function policeStep(dt,mx,mz){for(let i=POLQ.length-1;i>=0;i--){POLQ[i].t-=dt;if(POLQ[i].t<=0){const q=POLQ.splice(i,1)[0];if(POL.length<Math.min(stars,4))launchPol(q)}}
 if(!POL.length)return;let near=1e9;const sp=foot?fs:car.v,vx=foot?Math.sin(hp)*fs:Math.sin(car.h)*car.v,vz=foot?Math.cos(hp)*fs:Math.cos(car.h)*car.v;
 POL.forEach(c=>{const dx=mx+vx*.6-c.x,dz=mz+vz*.6-c.z,d=Math.hypot(mx-c.x,mz-c.z);near=Math.min(near,d);let want=Math.atan2(dx,dz);
  for(let i=0;i<V.length;i++){const o=V[i];if(o.dead)continue;const ox=o.m.position.x-c.x,oz=o.m.position.z-c.z;if(ox*ox+oz*oz<225){const f=ox*Math.sin(c.h)+oz*Math.cos(c.h),l=ox*Math.cos(c.h)-oz*Math.sin(c.h);if(f>0&&Math.abs(l)<2.5)want+=(l>0?-1:1)*.7}}
  if(c.ft>0){c.ft-=dt;want=c.fh}else if(collide(c.x+Math.sin(c.h)*9,c.z+Math.cos(c.h)*9,1.6,0)){const l=collide(c.x+Math.sin(c.h+.7)*9,c.z+Math.cos(c.h+.7)*9,1.6,0),r=collide(c.x+Math.sin(c.h-.7)*9,c.z+Math.cos(c.h-.7)*9,1.6,0);if(!c.fd)c.fd=Math.random()<.5?1:-1;c.fh=c.h+((l&&!r)?-1:(r&&!l)?1:c.fd)*.9;c.ft=1.1;want=c.fh}
  let e=want-c.h;e=Math.atan2(Math.sin(e),Math.cos(e));c.h+=clamp(e,-2.4*dt,2.4*dt);const tv=Math.min(55,Math.max(8,sp+(d>20?18:d>8?4:0)));c.v+=clamp(tv-c.v,-25*dt,13*dt);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;
  const w=collide(c.x,c.z,1.4,0);if(w){c.x+=w.nx*(w.pen+.02);c.z+=w.nz*(w.pen+.02);c.v*=.85;const tx=-w.nz,tz=w.nx,dr=(Math.sin(c.h)*tx+Math.cos(c.h)*tz)>=0?1:-1;let e2=Math.atan2(tx*dr,tz*dr)-c.h;e2=Math.atan2(Math.sin(e2),Math.cos(e2));c.h+=e2*.5}
  c.stuck=(c.v<2.5&&d>25)?c.stuck+dt:0;if(c.stuck>3){const q=nearestStation();c.x=q.ex;c.z=q.ez;c.h=q.a;c.v=0;c.stuck=0}
  c.g.position.set(c.x,gy(c.x,c.z),c.z);c.g.rotation.y=c.h;const fl=(T*8)%2<1;c.b[0].material.emissiveIntensity=fl?2.5:.1;c.b[1].material.emissiveIntensity=fl?.1:2.5;
  if(d<2.6&&mov().y<gy(mx,mz)+3&&cd<=0){cd=1.2;if(foot){msg('BUSTED!');clearWanted();return}car.v*=.5;shake=.5;damage(6);msg('RAMMED!');flash();if(AC)thud()}});
 if(near>130)esc+=dt;else esc=0;if(esc>=15)clearWanted()}
// ---- phone dialer + cheat codes
function beep(f,d,t,v){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.value=v||.08;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
const DESC={'9000':['Splendor','Light commuter bike. Easy to ride, pops wheelies. About 120 km/h.'],'9999':['Royal Enfield Bullet','Heavy cruiser with a deep thump. Stable, about 140 km/h.'],'3000':['Ninja H2R','Superbike with a high-pitched whine. Very fast (230 km/h), big wheelies.'],'9090':['Mahindra Thar','4x4 SUV. Strong grip, good off-road, about 170 km/h.'],'8370':['Auto Rickshaw','Three-wheeler. Slow but nimble in traffic, about 85 km/h.'],'100':['Police SUV','Flashing beacons. Hold H for the siren. About 175 km/h.'],'4040':['Army Tank','Crushes traffic. Slow (60 km/h) but unstoppable.'],'8000':['Helicopter','Space = up, Shift = down, W = forward, A/D = turn.'],'9191':['Maruti Swift','Small quick hatchback. Light and agile, about 160 km/h.'],'9292':['Mahindra Scorpio','Big tough SUV. Stable at speed, about 170 km/h.'],'7070':['Tractor','Heavy farm tractor. Slow (70 km/h) with huge pulling power.'],'5555':['City Bus','Long local bus. Heavy, wide turns, about 100 km/h.'],'000':['Garage','Change your vehicle paint colour and neon underglow.'],'7112':['Moon gravity','Toggle low gravity: float after every jump.'],'1112':['Slow motion','Toggle slow motion.'],'1215':['Super jump','Toggle high jumps on foot.'],'9':['Night mode','Toggle night: headlights and street lamps on.'],'1120':['Skyfall','Drop from 300 m with a parachute.']};
function descUpdate(){const d=DESC[dial];$('pdesc').textContent=d?d[0]+': '+d[1]:(dial?'Unknown number':'Tap a code below or type it')}
{const h=$('hints');h.textContent='';Object.keys(DESC).forEach(c=>{const b=document.createElement('button');b.className='chip';b.textContent=c+' '+DESC[c][0];b.onclick=()=>{dial=c;$('pnum').textContent=c;descUpdate()};h.appendChild(b)})}
let dial='';
function openPhone(o){phoneOpen=o;$('phone').style.display=o?'flex':'none';if(o){dial='';descUpdate();$('pnum').textContent='';$('pmsg').textContent='Dial a code, then press CALL';keys.up=keys.down=keys.left=keys.right=keys.hn=0}}
function dig(d){if(dial.length<8){dial+=d;$('pnum').textContent=dial;descUpdate();beep(600+(d.charCodeAt(0)%10)*70,.09)}}
function cheat(c){if(CH[c]){spawnVeh(CH[c]);return{ok:1,msg:VN[CH[c]]+' delivered'}}
 if(c=='000'){$('garage').style.display='block';return{ok:1,msg:'Garage opened'}}
 if(c=='7112'){moon=!moon;GR=moon?1.62:9.81;return{ok:1,msg:'Moon gravity '+(moon?'ON':'OFF')}}
 if(c=='1112'){ts=ts==1?.35:1;return{ok:1,msg:'Slow motion '+(ts<1?'ON':'OFF')}}
 if(c=='1215'){jv=jv>6?5.2:18;return{ok:1,msg:'Super jump '+(jv>6?'ON':'OFF')}}
 if(c=='9'){setW(wx==1?0:1);return{ok:1,msg:'Night mode '+(wx==1?'ON':'OFF')}}
 if(c=='1120'){skyfall();return{ok:1,msg:'Skyfall!'}}
 return{ok:0,msg:'Number not in service'}}
function call(){const c=dial;if(!c)return;$('pmsg').textContent='Calling '+c+'…';beep(440,.35);setTimeout(()=>beep(480,.35),420);
 setTimeout(()=>{const r=cheat(c);$('pmsg').textContent=r.msg;beep(r.ok?880:200,.25,r.ok?'sine':'sawtooth');if(r.ok)setTimeout(()=>openPhone(false),700);dial='';$('pnum').textContent=''},900)}
function phoneKey(e){if(!phoneOpen)return false;if(/^(Digit|Numpad)\d$/.test(e.code))dig(e.code.slice(-1));else if(e.code=='Enter'||e.code=='NumpadEnter')call();else if(e.code=='Backspace'){dial=dial.slice(0,-1);$('pnum').textContent=dial;descUpdate()}else if(e.code=='Escape'||e.code=='KeyP')openPhone(false);e.preventDefault();return true}
['1','2','3','4','5','6','7','8','9','*','0','#'].forEach(d=>{const b=document.createElement('button');b.textContent=d;b.onclick=()=>dig(d);$('pad').appendChild(b)});
$('ph').onclick=()=>openPhone(true);$('pclose').onclick=()=>openPhone(false);$('pcall').onclick=call;
$('gcol').oninput=e=>{custom.color=parseInt(e.target.value.slice(1),16);applyPaint()};$('gneon').oninput=e=>{custom.ncol=parseInt(e.target.value.slice(1),16);applyPaint()};$('gon').onchange=e=>{custom.neon=e.target.checked;applyPaint()};$('gclose').onclick=()=>$('garage').style.display='none';
// ---- multiplayer (socket.io) + per-frame effects
function tagSprite(name){const t=ctex(256,64,(x,w,h)=>{x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,8,w,48);x.fillStyle='#fff';x.font='bold 30px Arial';x.textAlign='center';x.fillText(name,w/2,44)});const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(4,1,1);sp.position.y=3.6;return sp}
function ghostFor(v,f){const g=new THREE.Group(),tv={thar:'suv',scorpio:'suv',swift:'car',auto:'auto',tractor:'tractor',bus:'bus'};
 if(f){const h=lite({skin:0xc68642,shirt:0x2d5fa8,pants:0x222a44,hair:0x111111});g.add(h.root)}
 else if(v=='police')policeModel(g,new THREE.MeshStandardMaterial({color:0xf2f2f2}));
 else if(v=='tank'){vb(g,2.6,.9,5.6,new THREE.MeshStandardMaterial({color:0x5b6b3a}),0,1,0);vb(g,1.8,.6,1.8,new THREE.MeshStandardMaterial({color:0x5b6b3a}),0,1.8,0)}
 else if(v=='heli'){vb(g,1.8,1.6,4,new THREE.MeshStandardMaterial({color:0xc0392b}),0,1.7,0);vb(g,7,.05,.3,darkM,0,2.9,0)}
 else if(tv[v]){const o=mkVeh(tv[v]);scene.remove(o);g.add(o)}
 else{const o=mkMoto();scene.remove(o);g.add(o)}
 return g}
let lbData=[],onlineN=1;function showLB(){$('lb2').textContent='ONLINE '+onlineN+(lbData.length?': '+lbData.slice(0,3).map(x=>x.name+' '+x.ko+'KO '+x.stunts+'pts').join(' · '):'')}
function netInit(){if(typeof io==='undefined')return;try{sock=io();sock.on('hello',d=>{myId=d.id;showLB()});
 sock.on('world',w=>{let n=0;for(const id in w){n++;if(id===myId)continue;const q=w[id];let g=GH[id];if(!g||g.v!==q.v||g.f!==q.f){if(g)scene.remove(g.m);g={m:ghostFor(q.v,q.f),t:null,v:q.v,f:q.f};g.m.add(tagSprite(q.n||'Rider'));scene.add(g.m);g.m.position.set(q.x,q.y,q.z);GH[id]=g}g.t=q}
  for(const id in GH)if(!w[id]){scene.remove(GH[id].m);delete GH[id]}onlineN=Math.max(1,n);showLB()});
 sock.on('lb',l=>{lbData=l;showLB()})}catch(e){sock=null}}
const gv=new THREE.Vector3();
function fx(dt){evFx(dt);sparkStep(dt);setS('hpf','width',(health|0)+'%');const nw=performance.now();fpsN++;if(nw-fpsT>1500){const fps=fpsN*1000/(nw-fpsT);fpsN=0;fpsT=nw;$('qb').textContent=QL[qual].n+' '+Math.round(fps)+' fps';if(autoQ&&started&&fps<30&&qual<3){if(++lowN>=2){qual++;applyQ();lowN=0;msg('Quality lowered for smoother play')}}else lowN=0}skyU.t.value=T;glowStep();beam.visible=wx!=0&&!heli&&!foot;beam.material.opacity=[0,.14,.1][wx];setS('sl','opacity',''+(Math.round(Math.min(.55,Math.max(0,((foot?0:car.v)-22)/30)+(keys.nit&&nitro>.02&&!foot?.2:0))*20)/20));beac.forEach((m,i)=>{m.material.emissiveIntensity=(((T*8)%2<1)==(i==0))?2.5:.1});if(rotor)rotor.rotation.y+=dt*(heli&&!foot?(car.y>.5?45:14):2);
 const o=mov(),px=foot?pf.root.position.x:car.x,pz=foot?pf.root.position.z:car.z;canopy.visible=chute&&o.y>2;canopy.position.set(px,o.y+3.5,pz);setS('nf','width',(nitro*100|0)+'%');
 netT+=dt;if(sock&&netT>.1){netT=0;sock.emit('state',{x:px,y:o.y,z:pz,h:foot?hp:car.h,v:vname,c:custom.color!=null?custom.color:(vp.col||0),f:foot?1:0})}
 statT+=dt;if(sock&&statT>2){statT=0;sock.emit('stat',{ko:kos,stunts,stars})}
 for(const id in GH){const g=GH[id],t=g.t;if(t){g.m.position.lerp(gv.set(t.x,t.y,t.z),.2);g.m.rotation.y=t.h}}}
// ---- stage 3 visuals: glow lights, headlight beam, power lines, billboards
const GLN=360,glP=new Float32Array(GLN*3).fill(-999),glC=new Float32Array(GLN*3),glG=new THREE.BufferGeometry();glG.setAttribute('position',new THREE.BufferAttribute(glP,3));glG.setAttribute('color',new THREE.BufferAttribute(glC,3));
const glM=new THREE.PointsMaterial({map:sprT('rgba(255,255,255,1)','rgba(255,255,255,0)'),size:4,sizeAttenuation:true,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.2,fog:false}),glow=new THREE.Points(glG,glM);glow.frustumCulled=false;scene.add(glow);
lp.forEach((i,k)=>{const o=HW+2.2,x=pts[i].x+tan[i].z*o-tan[i].z*.9,z=pts[i].z-tan[i].x*o+tan[i].x*.9;glP[k*3]=x;glP[k*3+1]=6.9;glP[k*3+2]=z;glC[k*3]=1;glC[k*3+1]=.8;glC[k*3+2]=.5});
function glowStep(){let i=lp.length;const put=(x,y,z,r,g,b)=>{if(i>=GLN)return;const k=i*3;glP[k]=x;glP[k+1]=y;glP[k+2]=z;glC[k]=r;glC[k+1]=g;glC[k+2]=b;i++};
 for(let a=0;a<V.length;a++){const o=V[a];if(o.dead||!o.m.visible||!o.sp)continue;const p=o.m.position,sx=Math.sin(o.h),sz=Math.cos(o.h),hl=o.l/2;put(p.x+sx*hl,.85,p.z+sz*hl,1,.95,.7);put(p.x-sx*hl,.85,p.z-sz*hl,1,.1,.05)}
 if(!heli){const sx=Math.sin(car.h),sz=Math.cos(car.h);put(car.x+sx*L*.8,car.y+.85,car.z+sz*L*.8,1,.95,.7);put(car.x-sx*L*.8,car.y+.85,car.z-sz*L*.8,1,.1,.05)}
 const fl2=(T*8)%2<1;POL.forEach(c=>{put(c.x,2.4,c.z,fl2?1:.1,.05,fl2?.05:1);put(c.x+Math.sin(c.h)*2.2,.9,c.z+Math.cos(c.h)*2.2,1,.95,.7)});
 for(;i<GLN;i++)glP[i*3+1]=-999;glG.attributes.position.needsUpdate=true;glG.attributes.color.needsUpdate=true}
const beam=new THREE.Mesh(new THREE.ConeGeometry(2.4,12,20,1,true),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));beam.rotation.x=-Math.PI/2;beam.position.set(0,.85,7.2);beam.visible=false;bike.add(beam);
{const pl=[];for(let i=4;i<N;i+=10)pl.push(i);
 const poleM=new THREE.InstancedMesh(new THREE.CylinderGeometry(.1,.14,9,6),new THREE.MeshStandardMaterial({color:0x6b6358,roughness:1}),pl.length),armM=new THREE.InstancedMesh(new THREE.BoxGeometry(2.4,.12,.12),new THREE.MeshStandardMaterial({color:0x4a4640,roughness:1}),pl.length),wv=[];
 const tops=pl.map(i=>{const o=-(HW+3.2);return{x:pts[i].x-tan[i].z*o,z:pts[i].z+tan[i].x*o,a:Math.atan2(tan[i].x,tan[i].z),nx:-tan[i].z,nz:tan[i].x}});
 tops.forEach((t,k)=>{const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),t.a);m4.compose(new THREE.Vector3(t.x,4.5,t.z),qq,new THREE.Vector3(1,1,1));poleM.setMatrixAt(k,m4);m4.compose(new THREE.Vector3(t.x,8.6,t.z),q,new THREE.Vector3(1,1,1));armM.setMatrixAt(k,m4);
  const u=tops[(k+1)%tops.length];for(const off of [-.9,0,.9]){let px=t.x+t.nx*off,pz=t.z+t.nz*off,py=8.55;for(let sg=1;sg<=8;sg++){const f=sg/8,qx=t.x+(u.x-t.x)*f+t.nx*off,qz=t.z+(u.z-t.z)*f+t.nz*off,qy=8.55-1.2*4*f*(1-f);wv.push(px,py,pz,qx,qy,qz);px=qx;pz=qz;py=qy}}});
 poleM.castShadow=true;scene.add(poleM,armM);const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wv,3));scene.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x1a1a1a})))}
{const ads=['VISIT INCREDIBLE INDIA','CHAI POINT - FRESH & HOT','SWEETS SINCE 1962','FAST DATA 5G','HORN OK PLEASE','DRIVE SAFE'],cols=['#ff9933','#138808','#1f6fb5','#b3202a','#6b3fa0','#f2b705'];
 const adT=ads.map((t,i)=>ctex(512,160,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,cols[i]);g.addColorStop(1,'#222');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.textAlign='center';const sp=t.length>16?t.indexOf(' ',10):-1;x.font='bold 46px Arial';x.fillText(sp>0?t.slice(0,sp):t,w/2,sp>0?70:96);x.font='bold 34px Arial';if(sp>0)x.fillText(t.slice(sp+1),w/2,118)}));
 for(let n=0;n<18;n++){const i=(n*44+20)%N,sd=n%2?1:-1,o=(HW+9)*sd,x=pts[i].x-tan[i].z*o,z=pts[i].z+tan[i].x*o;if(!farFromRoad(x,z,HW+6))continue;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(sd*tan[i].z,-sd*tan[i].x);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(10,3.2),new THREE.MeshStandardMaterial({map:adT[n%6],emissive:0xffffff,emissiveMap:adT[n%6],emissiveIntensity:.3}));bd.position.set(0,6,.2);g.add(bd);
  bx(g,10.4,3.6,.2,0x222222,0,6,0);bx(g,.3,6,.3,0x555555,-3,3,0);bx(g,.3,6,.3,0x555555,3,3,0);scene.add(g)}}
// ---- stage 4: zebra crossings, city skyline, auto quality
{const zm=new THREE.InstancedMesh(new THREE.BoxGeometry(.6,.03,3.6),new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.8}),ZEB.length*14);let k=0;
 ZEB.forEach(i=>{const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.atan2(tan[i].x,tan[i].z)),nx=-tan[i].z,nz=tan[i].x;for(let j=0;j<14;j++){const o=-8.3+j*1.28;m4.compose(new THREE.Vector3(pts[i].x+nx*o,.06,pts[i].z+nz*o),q,new THREE.Vector3(1,1,1));zm.setMatrixAt(k++,m4)}});zm.receiveShadow=true;scene.add(zm)}
const winT=ctex(128,256,(x,w,h)=>{x.fillStyle='#2a3040';x.fillRect(0,0,w,h);for(let r=0;r<20;r++)for(let c=0;c<8;c++){x.fillStyle=Math.random()<.45?'#ffd98a':'#161b26';x.fillRect(6+c*15,8+r*12,9,7)}});
const skyM=new THREE.MeshStandardMaterial({map:winT,emissive:0xffffff,emissiveMap:winT,emissiveIntensity:.05,roughness:.9,fog:false,color:0xb8bfd0}),sky3=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),skyM,110);
for(let k=0;k<110;k++){const a=Math.random()*6.283,r=520+Math.random()*130,w=18+Math.random()*34,hh=50+Math.random()*150;m4.compose(new THREE.Vector3(Math.cos(a)*r,hh/2-2,Math.sin(a)*r),qq,new THREE.Vector3(w,hh,w*(.7+Math.random()*.6)));sky3.setMatrixAt(k,m4)}scene.add(sky3);
let fpsN=0,fpsT=performance.now(),lowN=0;const autoQ=!navigator.webdriver;
// ---- tilt steering, foot UI, landscape
function uiFoot(on){$('gas').textContent=on?'▲':'GAS';$('brk').textContent=on?'▼':'BRAKE';$('nt').style.display=on?'none':'';$('hn').style.display=on?'none':'';$('jp').textContent=on?'JUMP':(vp.k=='car'?'DRIFT':'JUMP')}
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null||!tiltMode)return;let ax=a.x,ay=a.y;if(IOS){ax=-ax;ay=-ay}
 const ang=((screen.orientation&&screen.orientation.angle!=null?screen.orientation.angle:(window.orientation||0))+360)%360;let sx,sy;
 if(ang==90){sx=-ay;sy=ax}else if(ang==270){sx=ay;sy=-ax}else if(ang==180){sx=-ax;sy=-ay}else{sx=ax;sy=ay}
 const phi=Math.atan2(-sx,sy);tPhi=phi;if(tCal){tN=phi;tCal=false}let d=phi-tN;d=Math.atan2(Math.sin(d),Math.cos(d));let v=Math.abs(d)<.06?0:clamp((d-Math.sign(d)*.06)/.45,-1,1);if(tiltMode==2)v=-v;
 tiltX+=(v-tiltX)*.35;if(!joyOn){keys.left=tiltX<-.3?1:0;keys.right=tiltX>.3?1:0}}
addEventListener('devicemotion',onMotion);
$('tb').onclick=async()=>{if(tiltMode==0){try{if(typeof DeviceMotionEvent!=='undefined'&&DeviceMotionEvent.requestPermission){const r=await DeviceMotionEvent.requestPermission();if(r!=='granted'){msg('Tilt not allowed');return}}}catch(e){}tiltMode=1;tCal=true;$('tb').textContent='Tilt: on';msg('Hold the phone how you like, then tilt to steer')}
 else if(tiltMode==1){tiltMode=2;$('tb').textContent='Tilt: flipped'}else{tiltMode=0;tiltX=0;if(!joyOn)keys.left=keys.right=0;$('tb').textContent='Tilt: off'}};
$('rotx').onclick=()=>$('rot').classList.add('hide');$('pname').value=(()=>{try{return localStorage.getItem('pn')||''}catch(e){return ''}})();
// ---- stage 5: solid buildings/trees + damage, sparks, skid marks, easy controls
let health=100,bcd=0,ctl=matchMedia('(pointer:coarse)').matches?1:0,skI=0,skT=0;
function collide(x,z,r,hy){let best=null;
 for(let i=0;i<COL.length;i++){const b=COL[i];if(hy>b.h)continue;const dx=x-b.x,dz=z-b.z;if(dx*dx+dz*dz>(b.hx+b.hz+r+2)*(b.hx+b.hz+r+2))continue;const lx=dx*b.c-dz*b.s,lz=dx*b.s+dz*b.c,ox=Math.abs(lx)-(b.hx+r),oz=Math.abs(lz)-(b.hz+r);
  if(ox<0&&oz<0){let nl=0,nm=0,pen;if(ox>oz){nl=Math.sign(lx)||1;pen=-ox}else{nm=Math.sign(lz)||1;pen=-oz}if(!best||pen>best.pen)best={nx:nl*b.c+nm*b.s,nz:-nl*b.s+nm*b.c,pen,t:'b'}}}
 for(let i=0;i<CIR.length;i++){const q=CIR[i];if(hy>q.h)continue;const dx=x-q.x,dz=z-q.z;if(Math.abs(dx)>3||Math.abs(dz)>3)continue;const d=Math.hypot(dx,dz);if(d<q.r+r){const pen=q.r+r-d;if(!best||pen>best.pen)best={nx:d?dx/d:1,nz:d?dz/d:0,pen,t:'c'}}}
 return best}
function damage(n){if(foot)return;health=Math.max(0,health-n);if(health<=0){msg('WRECKED!');flash();health=100;reset()}}
const spP=new Float32Array(180).fill(-100),spV=new Float32Array(180),spL=new Float32Array(60),spG=new THREE.BufferGeometry();let spI=0;spG.setAttribute('position',new THREE.BufferAttribute(spP,3));
const spts=new THREE.Points(spG,new THREE.PointsMaterial({map:sprT('rgba(255,210,90,1)','rgba(255,120,0,0)'),size:1.3,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));spts.frustumCulled=false;scene.add(spts);
function sparks(x,y,z,n){for(let k=0;k<n;k++){const i=spI++%60;spP[i*3]=x;spP[i*3+1]=y;spP[i*3+2]=z;spV[i*3]=(Math.random()-.5)*9;spV[i*3+1]=2+Math.random()*5;spV[i*3+2]=(Math.random()-.5)*9;spL[i]=.7}}
function sparkStep(dt){for(let i=0;i<60;i++)if(spL[i]>0){spL[i]-=dt;spV[i*3+1]-=14*dt;spP[i*3]+=spV[i*3]*dt;spP[i*3+1]+=spV[i*3+1]*dt;spP[i*3+2]+=spV[i*3+2]*dt;if(spL[i]<=0)spP[i*3+1]=-100}spG.attributes.position.needsUpdate=true}
const skidM=new THREE.InstancedMesh(new THREE.PlaneGeometry(.18,1.1),new THREE.MeshBasicMaterial({color:0x111111,transparent:true,opacity:.55,depthWrite:false}),240);
for(let i=0;i<240;i++){m4.compose(new THREE.Vector3(0,-50,0),qq,new THREE.Vector3(0,0,0));skidM.setMatrixAt(i,m4)}skidM.frustumCulled=false;scene.add(skidM);
function skidMark(x,z,h){const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2,h,0,'YXZ'));m4.compose(new THREE.Vector3(x,.07,z),q,new THREE.Vector3(1,1,1));skidM.setMatrixAt(skI++%240,m4);skidM.instanceMatrix.needsUpdate=true}
function worldHit(dt){bcd-=dt;skT-=dt;{const fx0=Math.sin(car.h),fz0=Math.cos(car.h),slp=clamp((gy(car.x+fx0*2,car.z+fz0*2)-gy(car.x-fx0*2,car.z-fz0*2))/4,-.6,.6);car.sp+=(Math.atan(car.y>car.g+.3?0:slp)-car.sp)*Math.min(1,dt*8)}
 if(foot){const P=pf.root.position,c=collide(P.x,P.z,.35,pfS.y);if(c){P.x+=c.nx*(c.pen+.01);P.z+=c.nz*(c.pen+.01);if(fs>3&&bcd<=0){bcd=.5;msg('OUCH!');shake=.2;if(AC)thud()}fs*=.4}return}
 const rr=vp.k=='bike'?.55:vp.tank?1.5:heli?1.4:(vname=='bus'||vname=='tractor')?1.4:1.05,c=collide(car.x,car.z,rr,car.y);
 if(c){car.x+=c.nx*(c.pen+.02);car.z+=c.nz*(c.pen+.02);const fxv=Math.sin(car.h),fzv=Math.cos(car.h),imp=-(fxv*c.nx+fzv*c.nz)*car.v;
  if(imp>0){car.vl*=.3;car.v*=Math.max(.1,1-imp/Math.max(car.v,1)*.95);const tx=-c.nz,tz=c.nx,dir=(fxv*tx+fzv*tz)>=0?1:-1;let e=Math.atan2(tx*dir,tz*dir)-car.h;e=Math.atan2(Math.sin(e),Math.cos(e));car.h+=e*.3}
  if(imp>3&&bcd<=0){bcd=.5;crashes++;$('cr').textContent=crashes;msg(imp>12?'BIG CRASH!':c.t=='b'?'HIT THE BUILDING!':'HIT A TREE!');flash();shake=Math.min(.9,imp*.05);sparks(car.x-c.nx*rr,.6,car.z-c.nz*rr,Math.min(20,imp*1.5|0));if(AC)thud();damage(Math.round(imp*(vp.tank?.4:1.6)))}}
 if(!heli&&on&&car.y<=car.g+.1&&skT<=0&&((car.brk>.7&&car.v>12)||Math.abs(car.lean)>.55||car.wh>.4||Math.abs(car.vl)>2.5)){skT=.04;const fx_=Math.sin(car.h),fz_=Math.cos(car.h),back=L*.45;
  if(vp.k=='bike')skidMark(car.x-fx_*back,car.z-fz_*back,car.h);else{const rx=-Math.cos(car.h),rz=Math.sin(car.h);skidMark(car.x-fx_*back+rx*.8,car.z-fz_*back+rz*.8,car.h);skidMark(car.x-fx_*back-rx*.8,car.z-fz_*back-rz*.8,car.h)}}}
function assist(dt,nv,gnd){if(!(on&&nv>6&&gnd&&!joyX&&!tiltX&&!keys.left&&!keys.right))return;const t=tan[idxN],th=Math.atan2(t.x,t.z);let e=Math.atan2(Math.sin(th-car.h),Math.cos(th-car.h));
 if(Math.abs(e)<1){const p=pts[idxN],o=(car.x-p.x)*(-t.z)+(car.z-p.z)*t.x,el=(Math.sign(o)||1)*4.6-o;if(Math.abs(o)>1.5&&Math.abs(o)<9)e-=clamp(el*.06,-.3,.3);car.h+=clamp(e,-.6,.6)*1.7*dt}
 else if(Math.abs(e)>2.14){e=e>0?e-Math.PI:e+Math.PI;car.h+=clamp(e,-.6,.6)*1.7*dt}}
const CL=['Pro','Easy','Easy+Auto'];$('eb').textContent='Controls: '+CL[ctl];document.body.classList.toggle('easy',ctl>0);
$('eb').onclick=()=>{ctl=(ctl+1)%3;$('eb').textContent='Controls: '+CL[ctl];document.body.classList.toggle('easy',ctl>0);msg(ctl==0?'Pro controls':ctl==1?'Easy: lane assist + gentler steering':'Easy + auto-gas (cruise). Hold BRAKE to stop')};
// ---- stage 7: drifting, events, stars & coins, garage
const SAVE=(()=>{try{const v=JSON.parse(localStorage.getItem('fd_save')||'null');if(v&&v.up)return v}catch(e){}return{coins:0,stars:{},cars:['swift'],up:{e:0,t:0,n:0}}})();
function saveG(){try{localStorage.setItem('fd_save',JSON.stringify(SAVE))}catch(e){}}
function totalStars(){let n=0;for(const k in SAVE.stars)n+=SAVE.stars[k];return n}
const _c={};function setT(id,v){if(_c[id]!==v){_c[id]=v;$(id).textContent=v}}function setS(id,p,v){const k=id+p;if(_c[k]!==v){_c[k]=v;$(id).style[p]=v}}let fN=0;
function updCoins(){setT('cn',SAVE.coins);setT('tsr',totalStars())}
function addCoins(n){SAVE.coins+=n;saveG();updCoins()}
const drift={t:0,pts:0,mult:1,idle:0};
function slip(dt,nv,psi,gnd){const vl0=car.vl||0;let vf=nv*Math.cos(psi)-vl0*Math.sin(psi),vl=nv*Math.sin(psi)+vl0*Math.cos(psi);const hb=keys.jump&&!heli?1:0,mu=(on?1.15:.7)*grip*(vp.gr||1)*(1+.08*SAVE.up.t),lim=mu*GR*dt*(hb?.4:1)*(1-.2*car.brk);
 if(gnd){vl-=clamp(vl*Math.min(1,9*dt),-lim,lim);if(hb&&nv>6)vf*=1-.35*dt}if(ctl>0&&Math.abs(vl)>5&&!hb)vl*=1-1.2*dt;car.vl=vl;return Math.max(0,vf)}
function bankDrift(){const p=Math.round(drift.pts);if(p>150){addCoins(Math.max(1,p/120|0));msg('DRIFT +'+p)}drift.pts=0;drift.t=0;drift.mult=1;drift.idle=0}
function driftStep(dt){const sp=Math.abs(car.v),el=$('drift');if(foot||heli||vp.k!='car'){drift.pts=0;drift.t=0;el.textContent='';return}
 const d=car.y<=car.g+.15&&sp>8&&Math.abs(car.vl)>2.2;
 if(d){drift.t+=dt;drift.idle=0;drift.mult=Math.min(5,1+Math.floor(drift.t/2));const gain=dt*sp*Math.abs(car.vl)*drift.mult*1.2;drift.pts+=gain;if(ev&&ev.e.type=='drift'&&Math.hypot(car.x-ev.e.x,car.z-ev.e.z)<ev.e.zr)ev.score+=gain}
 else if(drift.pts>0){drift.idle+=dt;if(drift.idle>.7)bankDrift()}
 el.textContent=drift.pts>0?'DRIFT x'+drift.mult+'  '+Math.round(drift.pts):''}
// near misses (always rewarded, counted in Near-miss events)
const nmT={};
function nearMiss(dt){for(const k in nmT)nmT[k]-=dt;if(Math.abs(car.v)<18||car.y>2)return;for(let i=0;i<V.length;i++){const o=V[i];if(o.dead||!o.sp||!o.m.visible)continue;const dx=car.x-o.m.position.x,dz=car.z-o.m.position.z;if(dx*dx+dz*dz>36)continue;
  const lz=dx*Math.sin(o.h)+dz*Math.cos(o.h),lx=dx*Math.cos(o.h)-dz*Math.sin(o.h),gap=Math.abs(lx)-o.w/2-.6;if(Math.abs(lz)<o.l/2+1.5&&gap>0&&gap<1.6&&(nmT[i]||0)<=0){nmT[i]=4;addCoins(3);msg('NEAR MISS! +3');if(ev&&ev.e.type=='near')ev.score++}}}
// ---- stage 8: Summit Pass (real terrain + hairpins), link roads, Downtown, Harbour
function sm(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const MC=DS[0],MX0=MC.x-420,MZ0=MC.z-420,MCS=6,MG=140,MTH=new Float32Array((MG+1)*(MG+1));
const MW=[[0,-380],[0,-300],[160,-250],[-160,-190],[160,-130],[-140,-70],[130,-10],[-100,45],[80,95],[-50,135],[0,160]].map(a=>new THREE.Vector3(MC.x+a[0],0,MC.z+a[1]));
const mcurve=new THREE.CatmullRomCurve3(MW,false),MRL=mcurve.getLength(),MR=mcurve.getSpacedPoints(Math.ceil(MRL/4)).map((p,i,A)=>({x:p.x,z:p.z,e:110*i/(A.length-1),s:i*MRL/(A.length-1)}));
for(let j=0;j<=MG;j++)for(let i=0;i<=MG;i++){const x=MX0+i*MCS,z=MZ0+j*MCS,rho=Math.hypot(x-MC.x,z-(MC.z+40));let h=125*Math.pow(Math.max(0,1-rho/340),1.4)*(1+.06*Math.sin(x*.05)*Math.cos(z*.04));
 let bd=1e9,be=0;for(let k=0;k<MR.length;k++){const d=(MR[k].x-x)**2+(MR[k].z-z)**2;if(d<bd){bd=d;be=MR[k].e}}const w=1-sm(7,26,Math.sqrt(bd));MTH[j*(MG+1)+i]=Math.max(0,h*(1-w)+be*w)}
function mtH(x,z){const fx=(x-MX0)/MCS,fz=(z-MZ0)/MCS;if(fx<0||fz<0||fx>=MG||fz>=MG)return 0;const i=Math.floor(fx),j=Math.floor(fz),u=fx-i,v=fz-j,G1=MG+1,a=MTH[j*G1+i],b=MTH[j*G1+i+1],c=MTH[(j+1)*G1+i],d=MTH[(j+1)*G1+i+1];return a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v}
function mtSlope(){const fx=Math.sin(car.h),fz=Math.cos(car.h);return clamp((mtH(car.x+fx*2,car.z+fz*2)-mtH(car.x-fx*2,car.z-fz*2))/4,-.6,.6)}
{const pos=[],col=[],idx=[],G1=MG+1,cG=new THREE.Color(0x4f6b2f),cR=new THREE.Color(0x7d7468),cc=new THREE.Color();
 for(let j=0;j<=MG;j++)for(let i=0;i<=MG;i++){const h=MTH[j*G1+i];pos.push(MX0+i*MCS,h,MZ0+j*MCS);cc.copy(cG).lerp(cR,sm(35,105,h)*.9+Math.random()*.08);col.push(cc.r,cc.g,cc.b)}
 for(let j=0;j<MG;j++)for(let i=0;i<MG;i++){const a=j*G1+i,b=a+1,c=a+G1,d=c+1;if(Math.max(MTH[a],MTH[b],MTH[c],MTH[d])<.05)continue;idx.push(a,c,b,b,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const tm=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));tm.receiveShadow=true;scene.add(tm)}
function ribbon(S,half,hf){const pos=[],uv=[],idx=[];let d=0;for(let i=0;i<S.length;i++){const p=S[i],q=S[Math.min(i+1,S.length-1)],o=S[Math.max(i-1,0)];let tx=q.x-o.x,tz=q.z-o.z;const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;const y=hf(p.x,p.z)+.06;
  pos.push(p.x+tz*half,y,p.z-tx*half,p.x-tz*half,y,p.z+tx*half);uv.push(0,d/12,1,d/12);if(i<S.length-1){d+=Math.hypot(S[i+1].x-p.x,S[i+1].z-p.z);const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:roadT,bumpMap:roadT,bumpScale:2.5,roughness:.88,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;scene.add(m);return m}
ribbon(MR,6.5,mtH);DS.forEach(d=>ribbon(d.link,9,()=>0));
function dloc(d,u,v){return{x:d.x+d.dx*u-d.dz*v,z:d.z+d.dz*u+d.dx*v}}
function onExtra(x,z){
 for(let i=0;i<3;i++){const d=DS[i],ax=d.sx,az=d.sz,bx_=d.ex,bz=d.ez,vx=bx_-ax,vz=bz-az,t=clamp(((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz),0,1),px=ax+vx*t,pz=az+vz*t;if((x-px)*(x-px)+(z-pz)*(z-pz)<64)return true}
 const fx=(x-MX0)/MCS,fz=(z-MZ0)/MCS;if(fx>0&&fz>0&&fx<MG&&fz<MG){for(let k=0;k<MR.length;k++){const dx=MR[k].x-x,dz=MR[k].z-z;if(dx*dx+dz*dz<42)return true}}
 for(let i=1;i<3;i++){const d=DS[i],dx=x-d.x,dz=z-d.z,u=dx*d.dx+dz*d.dz,v=-dx*d.dz+dz*d.dx;
  if(i==1){if(Math.abs(v)<=150&&u>=-150&&u<=150){const gu=Math.abs(u/75-Math.round(u/75))*75,gv=Math.abs(v/75-Math.round(v/75))*75;if(gu<7||gv<7)return true}}
  else if(u>=-230&&u<=118&&Math.abs(v)<=150)return true}
 return false}
function line(d,u0,v0,u1,v1,w){const n=Math.max(2,Math.ceil(Math.hypot(u1-u0,v1-v0)/8)),S=[];for(let i=0;i<=n;i++)S.push(dloc(d,u0+(u1-u0)*i/n,v0+(v1-v0)*i/n));return ribbon(S,w,()=>0)}
const DT=DS[1],HB=DS[2],gA=Math.atan2(DT.dx,DT.dz),hA=Math.atan2(HB.dx,HB.dz);
// downtown: street grid + 64 towers (solid)
for(const k of [-150,-75,0,75,150]){line(DT,k,-150,k,150,7);line(DT,-150,k,150,k,7)}line(DT,-190,0,-150,0,7);
{const n=64,im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),skyM,n),cc=new THREE.Color();let q=0;
 for(const bu of [-112.5,-37.5,37.5,112.5])for(const bv of [-112.5,-37.5,37.5,112.5])for(const [ou,ov] of [[-15,-15],[15,-15],[-15,15],[15,15]]){const u=bu+ou,v=bv+ov,p=dloc(DT,u,v),h=28+Math.random()*60+110*Math.max(0,1-Math.hypot(u,v)/230)*Math.random();
  const qt=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),gA);m4.compose(new THREE.Vector3(p.x,h/2,p.z),qt,new THREE.Vector3(26,h,26));im.setMatrixAt(q,m4);im.setColorAt(q++,cc.setHSL(.58,.12,.62+Math.random()*.2));addCol(p.x,p.z,13,13,gA,h)}
 scene.add(im)}
// harbour: yard, containers, quay wall, water, cranes
line(HB,-230,0,70,0,7);line(HB,-110,-150,-110,150,7);line(HB,0,-150,0,150,7);
{const rows=[-105,-97,-89,-81,-73,-65,55,63,71,79,87],pal=[0xc0392b,0x2980b9,0x27ae60,0xf39c12,0x7f8c8d,0x8e44ad,0xe67e22,0x16a085],list=[];
 rows.forEach(u=>{for(let v=-140;v<=140;v+=14){if(Math.abs(v)<22)continue;const st=1+Math.floor(Math.random()*3);for(let k=0;k<st;k++)list.push([u,v,k]);const p=dloc(HB,u,v);addCol(p.x,p.z,1.3,6.2,hA+Math.PI/2,st*2.5)}});
 const im=new THREE.InstancedMesh(new THREE.BoxGeometry(2.5,2.45,12),new THREE.MeshStandardMaterial({roughness:.7,metalness:.3}),list.length),cc=new THREE.Color(),qt=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),hA+Math.PI/2);
 list.forEach((a,i)=>{const p=dloc(HB,a[0],a[1]);m4.compose(new THREE.Vector3(p.x,1.25+a[2]*2.5,p.z),qt,new THREE.Vector3(1,1,1));im.setMatrixAt(i,m4);im.setColorAt(i,cc.setHex(pal[(Math.random()*pal.length)|0]))});im.castShadow=false;scene.add(im);
 const wc=dloc(HB,320,0),water=new THREE.Mesh(new THREE.PlaneGeometry(800,400),new THREE.MeshStandardMaterial({color:0x1d6fa5,roughness:.15,metalness:.5,envMap:cubeRT.texture,envMapIntensity:.8,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 water.rotation.order='YXZ';water.rotation.x=-Math.PI/2;water.rotation.y=hA;water.position.set(wc.x,.05,wc.z);scene.add(water);
 const qw=dloc(HB,118,0);addCol(qw.x,qw.z,.6,400,hA+Math.PI/2,1.4);const qm=bx(scene,1.2,1.4,800,0x9a9a94,qw.x,.7,qw.z);qm.rotation.y=hA+Math.PI/2;
 [-60,60].forEach(v=>{const a=dloc(HB,108,v-10),b=dloc(HB,108,v+10);[a,b].forEach(p=>{const l=bx(scene,1,34,1,0xd9534f,p.x,17,p.z);addCol(p.x,p.z,.5,.5,0,34)});const t=dloc(HB,108,v),bm=bx(scene,3,2.5,30,0xd9534f,t.x,34,t.z);bm.rotation.y=hA;const bm2=bx(scene,3,1.5,50,0xd9534f,t.x+HB.dx*20,36,t.z+HB.dz*20);bm2.rotation.y=hA+Math.PI/2*0})}
// minimap: tap to cycle (ring / whole world / local)
// events
const EVT=[
{id:'r1',name:'Coast Sprint',type:'race',idx:90,len:420,rivals:[24,27,30],req:0,col:'#ef4444'},
{id:'t1',name:'Highway Dash',type:'trial',idx:330,cps:5,gap:42,limit:40,req:0,col:'#22c55e'},
{id:'n1',name:'Close Calls',type:'near',idx:560,limit:60,th:[4,8,14],req:0,col:'#facc15'},
{id:'d1',name:'Drift Zone: Apron',type:'drift',x:0,z:48,zr:42,limit:60,th:[1500,4000,8000],req:0,col:'#a855f7'},
{id:'c1',name:'Cone Slalom',type:'cones',x:-148,z:0,limit:40,th:[36,30,25],req:0,col:'#fb923c'},
{id:'j1',name:'Mega Jump A',type:'jump',x:-150,z:70,th:[35,55,80],req:0,col:'#ec4899'},
{id:'s1',name:'Speed Trap',type:'camera',idx:380,gate:430,th:[130,170,210],req:3,col:'#06b6d4'},
{id:'r2',name:'Highway Duel',type:'race',idx:200,len:520,rivals:[29,32,35,37],req:3,col:'#ef4444'},
{id:'t2',name:'Sunset Rush',type:'trial',idx:690,cps:6,gap:40,limit:40,req:6,col:'#22c55e'},
{id:'n2',name:'Traffic Weave',type:'near',idx:480,limit:60,th:[7,14,22],req:6,col:'#facc15'},
{id:'d2',name:'Drift Zone: North',type:'drift',x:0,z:-48,zr:42,limit:60,th:[3000,7000,12000],req:9,col:'#a855f7'},
{id:'j2',name:'Mega Jump B',type:'jump',x:150,z:-70,th:[45,70,95],req:9,col:'#ec4899'},
{id:'h4',name:'Harbour Drift',type:'drift',x:dloc(HB,0,0).x,z:dloc(HB,0,0).z,zr:45,limit:60,th:[2000,5000,9000],req:3,col:'#a855f7'},
{id:'h3',name:'Downtown Dash',type:'trial',x:dloc(DT,-120,0).x,z:dloc(DT,-120,0).z,cp:[[-75,0],[0,0],[0,75],[75,75],[75,0],[150,0]].map(a=>dloc(DT,a[0],a[1])),limit:45,req:3,col:'#22c55e'},
{id:'h1',name:'Summit Climb',type:'trial',x:MR[8].x,z:MR[8].z,cp:[.12,.3,.48,.66,.84,1].map(f=>MR[Math.floor((MR.length-1)*f)]),limit:150,req:6,col:'#22c55e'},
{id:'h2',name:'Hairpin Drift',type:'drift',x:MW[3].x,z:MW[3].z,zr:50,limit:60,th:[2500,6000,11000],req:6,col:'#a855f7'}];
EVT.forEach(e=>{if(e.idx!==undefined){e.x=pts[e.idx].x;e.z=pts[e.idx].z}});
function evTag(text,col){const t=ctex(512,96,(x,w,h)=>{x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,8,w,80);x.fillStyle=col;x.font='bold 38px Arial';x.textAlign='center';x.fillText(text,w/2,62)});const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(14,2.6,1);return sp}
EVT.forEach(e=>{const g=new THREE.Group(),c=new THREE.Color(e.col);e.bm=new THREE.MeshBasicMaterial({color:e.col,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.5,50,16,1,true),e.bm);beam.position.y=25;g.add(beam);const ring=new THREE.Mesh(new THREE.TorusGeometry(5,.35,8,28),new THREE.MeshBasicMaterial({color:e.col,fog:false}));ring.rotation.x=Math.PI/2;ring.position.y=.4;g.add(ring);
 const tg=evTag(e.name+(e.req?'  ('+e.req+'★)':''),e.col);tg.position.y=9;g.add(tg);g.position.set(e.x,gy(e.x,e.z),e.z);scene.add(g);e.g=g});
let ev=null,evCd=0,evRes=0,cpM=null;const RV=[],CN=[];
function evOpen(e){return totalStars()>=e.req}
function mkCp(){if(cpM)return cpM;cpM=new THREE.Mesh(new THREE.TorusGeometry(5,.5,8,24),new THREE.MeshBasicMaterial({color:0x22c55e,fog:false}));cpM.rotation.x=Math.PI/2;cpM.position.y=1;scene.add(cpM);return cpM}
function startEvent(e){ev={e,t:0,score:0,cp:0,cd:e.type=='race'?3:0,pd:0,li:idxN,pen:0,air0:null,hit:0};msg(e.name+'!');
 if(e.type=='race'){ev.len=e.len*DL;ev.rv=e.rivals.map((sp,k)=>{const m=mkVeh('car');return{m,s:0,sp,off:[2.5,5,7.5,-2.5][k%4]}});ev.rv.forEach(r=>RV.push(r))}
 if(e.type=='trial'){ev.cpp=e.cp?e.cp:[];if(!e.cp)for(let k=1;k<=e.cps;k++){const q=pts[(e.idx+k*e.gap)%N];ev.cpp.push({x:q.x,z:q.z})}ev.ncp=ev.cpp.length;mkCp().visible=true}
 if(e.type=='cones'){ev.cn=[];for(let k=0;k<12;k++){const m=new THREE.Mesh(new THREE.ConeGeometry(.35,.8,8),new THREE.MeshStandardMaterial({color:0xff7a1a,roughness:.6}));m.position.set(e.x+18+k*16,.4,(k%2?5:-5));m.castShadow=true;scene.add(m);ev.cn.push({m,hit:false,vx:0,vz:0})}}
 if(e.type=='drift'){ev.zr=new THREE.Mesh(new THREE.TorusGeometry(e.zr,.4,6,48),new THREE.MeshBasicMaterial({color:0xa855f7,fog:false}));ev.zr.rotation.x=Math.PI/2;ev.zr.position.set(e.x,.3,e.z);scene.add(ev.zr)}
 if(e.type=='camera'){ev.gx=pts[e.gate].x;ev.gz=pts[e.gate].z}}
function evClean(){if(!ev)return;(ev.rv||[]).forEach(r=>{scene.remove(r.m);const i=RV.indexOf(r);if(i>=0)RV.splice(i,1)});(ev.cn||[]).forEach(c=>scene.remove(c.m));if(ev.zr)scene.remove(ev.zr);if(cpM)cpM.visible=false}
function evEnd(st,txt){const e=ev.e,first=!(SAVE.stars[e.id]>0);if(st>(SAVE.stars[e.id]||0))SAVE.stars[e.id]=st;const coins=st?st*120+(first?150:0):0;addCoins(coins);evClean();
 $('evres').innerHTML='<b>'+e.name+'</b><br>'+(st?'<span style="color:#fbbf24;font-size:26px">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</span>':'<span style="color:#f87171">FAILED</span>')+'<br>'+txt+(coins?'<br>+'+coins+' coins':'');$('evres').style.display='block';evRes=5;ev=null;evCd=4;updCoins()}
function evFail(t){if(!ev)return;evEnd(0,t||'Failed')}
const sc3=(v,th,low)=>{let n=0;for(let i=0;i<3;i++)if(low?v<=th[i]:v>=th[i])n++;return n};
function evStep(dt){const mx=foot?pf.root.position.x:car.x,mz=foot?pf.root.position.z:car.z;nearMiss(dt);
 if(!ev){if(evCd>0){evCd-=dt;return}if(foot||heli||car.y>gy(car.x,car.z)+2||!started)return;for(const e of EVT){if(evOpen(e)&&Math.hypot(mx-e.x,mz-e.z)<7){startEvent(e);break}}return}
 const e=ev.e;ev.t+=dt;if(foot||heli){evFail('Event cancelled');return}const b=$('evb');let line='';
 if(e.type=='race'){ev.cd-=dt;if(ev.cd>0)line=e.name+'  '+Math.ceil(ev.cd)+'...';else{
   const d=((idxN-ev.li+N+N/2)%N)-N/2;ev.li=idxN;ev.pd+=d*DL;let fin=0;ev.rv.forEach(r=>{r.s+=r.sp*dt*(.97+.06*Math.sin(ev.t*.7+r.sp));if(r.s>=ev.len)fin++;const f=((ev.e.idx+r.s/DL)%N+N)%N,i=Math.floor(f),q=pts[i],t=tan[i];r.m.position.set(q.x-t.z*r.off,0,q.z+t.x*r.off);r.m.rotation.y=Math.atan2(t.x,t.z)});
   const ahead=ev.rv.filter(r=>r.s>ev.pd).length;line=e.name+'   P'+(ahead+1)+'/'+(ev.rv.length+1)+'   '+Math.max(0,ev.len-ev.pd|0)+' m';
   if(ev.pd>=ev.len){const rank=1+ev.rv.filter(r=>r.s>=ev.len).length;evEnd(rank==1?3:rank==2?2:rank==3?1:0,'Finished '+rank+'/'+(ev.rv.length+1));return}
   if(ev.t>150){evFail('Out of time');return}}}
 else if(e.type=='trial'){const q=ev.cpp[ev.cp];cpM.position.set(q.x,gy(q.x,q.z)+1,q.z);if(Math.hypot(mx-q.x,mz-q.z)<10){ev.cp++;msg('Checkpoint '+ev.cp+'/'+ev.ncp);if(ev.cp>=ev.ncp){cpM.visible=false;const st=ev.t<=e.limit*.7?3:ev.t<=e.limit*.85?2:ev.t<=e.limit?1:0;evEnd(st,'Time '+ev.t.toFixed(1)+' s');return}}
  line=e.name+'  CP '+ev.cp+'/'+ev.ncp+'   '+ev.t.toFixed(1)+' / '+e.limit+' s';if(ev.t>e.limit*1.3){evFail('Too slow');return}}
 else if(e.type=='near'||e.type=='drift'){const rem=e.limit-ev.t;line=e.name+'   '+(e.type=='near'?'Near misses '+ev.score:'Score '+Math.round(ev.score))+'   '+Math.max(0,rem).toFixed(0)+' s';if(rem<=0){const st=sc3(ev.score,e.th);evEnd(st,e.type=='near'?ev.score+' near misses':Math.round(ev.score)+' points');return}}
 else if(e.type=='cones'){ev.cn.forEach(c=>{if(c.hit){c.m.position.x+=c.vx*dt;c.m.position.z+=c.vz*dt;c.m.position.y=Math.max(.4,c.m.position.y+ (c.vy=(c.vy||5)-14*dt)*dt);return}if(Math.hypot(mx-c.m.position.x,mz-c.m.position.z)<1.5){c.hit=true;ev.pen+=2;c.vx=Math.sin(car.h)*9;c.vz=Math.cos(car.h)*9;c.vy=5;msg('CONE! +2 s')}});
  const tt=ev.t+ev.pen,last=ev.cn[11].m.position.x;line=e.name+'   '+tt.toFixed(1)+' s  (+'+ev.pen+' penalty)';if(mx>last+8){const st=sc3(tt,e.th,true);evEnd(st,'Time '+tt.toFixed(1)+' s');return}if(ev.t>e.limit*2||mx<e.x-30){evFail('Course abandoned');return}}
 else if(e.type=='camera'){line=e.name+'   Hit the camera gate fast!   '+Math.max(0,30-ev.t).toFixed(0)+' s';if(Math.hypot(mx-ev.gx,mz-ev.gz)<9){const kmh=Math.abs(car.v)*3.6;evEnd(sc3(kmh,e.th),'Speed '+Math.round(kmh)+' km/h');flash();return}if(ev.t>30){evFail('Missed the camera');return}}
 else if(e.type=='jump'){line=e.name+'   Take the ramp!';if(!ev.air0&&car.air>.3)ev.air0={x:car.x,z:car.z};if(ev.air0&&car.air===0){const dd=Math.hypot(car.x-ev.air0.x,car.z-ev.air0.z);evEnd(sc3(dd,e.th),'Distance '+Math.round(dd)+' m');return}if(ev.t>25){evFail('No jump');return}}
 b.style.display='block';b.textContent=line}
function evFx(dt){if(!ev)$('evb').style.display='none';if(evRes>0){evRes-=dt;if(evRes<=0)$('evres').style.display='none'}
 EVT.forEach(e=>{const open=evOpen(e);e.bm.opacity=open?.28:.1;e.g.visible=!ev||ev.e!==e;e.g.rotation.y+=dt*.4});updCoins()}
// ---- garage / shop
const SHOP=[{id:'swift',n:'Maruti Swift',p:0,req:0},{id:'coupe',n:'Racer Coupe',p:1500,req:0},{id:'muscle',n:'Muscle V8',p:3000,req:3},{id:'rally',n:'Rally Hatch',p:4500,req:6},{id:'hyper',n:'Hyper GT',p:9000,req:9}];
function shopUI(){const el=$('shopl');el.textContent='';const row=(txt,btn,fn,dis)=>{const d=document.createElement('div');d.className='sr';const sp=document.createElement('span');sp.textContent=txt;d.appendChild(sp);const b=document.createElement('button');b.textContent=btn;b.disabled=!!dis;b.onclick=fn;d.appendChild(b);el.appendChild(d)};
 $('shopt').textContent='Coins '+SAVE.coins+'   ·   Stars '+totalStars();
 SHOP.forEach(c=>{const own=SAVE.cars.includes(c.id);if(own)row(c.n+'  (owned)','Drive',()=>{spawnVeh(c.id);showShop(false)});else if(totalStars()<c.req)row(c.n+'  '+c.p+' coins','Needs '+c.req+'★',()=>{},true);else row(c.n+'  '+c.p+' coins','Buy',()=>{if(SAVE.coins>=c.p){SAVE.coins-=c.p;SAVE.cars.push(c.id);saveG();updCoins();msg(c.n+' bought!');shopUI()}else msg('Not enough coins')},SAVE.coins<c.p)});
 [['e','Engine power'],['t','Tyre grip'],['n','Nitro tank']].forEach(([k,n])=>{const lv=SAVE.up[k],cost=300*(lv+1);row(n+'  level '+lv+'/5',lv>=5?'MAX':cost+' coins',()=>{if(SAVE.coins>=cost&&lv<5){SAVE.coins-=cost;SAVE.up[k]++;saveG();updCoins();shopUI()}else msg('Not enough coins')},lv>=5||SAVE.coins<cost)})}
function showShop(o){$('shop').style.display=o?'block':'none';if(o)shopUI()}
$('mm').onclick=()=>{mapMode=(mapMode+1)%3};$('gb').onclick=()=>showShop($('shop').style.display!='block');$('shopx').onclick=()=>showShop(false);updCoins();
// ---- enter vehicles (own or any traffic vehicle)
let ent=null;const MAPV={car:'swift',taxi:'swift',suv:'scorpio',pickup:'thar',auto:'auto',bus:'bus',truck:'bus',tractor:'tractor',moto:'splendor',tempo:'auto'};
function ejectDriver(x,z,h){let p=PD.find(q=>q.st=='gone');if(!p&&PD.length<190)p=mkNPC(PD.length%17,x,z,0);if(!p)return;const R_=p.h.root;R_.visible=true;R_.scale.setScalar(p.sc);R_.rotation.x=0;R_.rotation.z=0;p.fall=0;p.ty=0;p.air=false;R_.position.set(x-Math.cos(h)*1.6,0,z+Math.sin(h)*1.6);p.st='flee';p.crowd=true;p.tm=6;p.fx=Math.sin(h-1.2);p.fz=Math.cos(h-1.2)}
function finishEnter(tg){foot=false;pf.root.visible=false;$('pn').style.display='none';$('ob').textContent='GET OFF';
 if(tg.kind=='veh'){const o=tg.o,prof=MAPV[o.ty]||'swift';car.x=o.m.position.x;car.z=o.m.position.z;car.h=o.h;car.v=Math.max(0,o.sp||0);car.vl=0;car.y=gy(car.x,car.z);car.gp=car.y;car.vy=0;car.air=0;o.dead=true;o.rt=90;o.m.visible=false;setVeh(prof);ejectDriver(car.x,car.z,o.h);wantedUp();msg('You took a '+(VN[prof]||prof)+'!')}
 rd.root.visible=vp.k=='bike';uiFoot(false)}
function entStep(dt){const P=pf.root.position,tg=ent.tgt;ent.t-=dt;if(tg.kind=='veh'){tg.x=tg.o.m.position.x;tg.z=tg.o.m.position.z}const k=Math.min(1,dt*9);P.x+=(tg.x-P.x)*k;P.z+=(tg.z-P.z)*k;pf.root.rotation.y=Math.atan2(tg.x-P.x,tg.z-P.z);pf.wp+=dt*7;animWalk(pf,pf.wp,.9);pf.root.scale.setScalar(Math.max(.2,ent.t/.5*.25+.75));
 if(ent.t<=0){pf.root.scale.setScalar(1);const t=ent;ent=null;finishEnter(t.tgt)}}
// ---- Indian-style radio: original music synthesised live (ragas, tabla, dhol, sitar, flute, voice) - no audio files
const RAGA={bhairavi:[0,1,3,5,7,8,10],yaman:[0,2,4,6,7,9,11],kafi:[0,2,3,5,7,9,10],khamaj:[0,2,4,5,7,9,10]};
const RST=[
{n:'Desi Beats FM',bpm:118,raga:'khamaj',sa:55,dhol:'D..d..D.d..D..d.',tab:'t.T.t.Tt.T.t.Tt',clap:'....K.......K...',bass:[0,-1,-1,0,-1,-1,4,-1,0,-1,-1,0,-1,4,-1,-1],lead:'sitar',seed:11,drone:0},
{n:'Raga Classical',bpm:64,raga:'yaman',sa:52,dhol:'',tab:'G.T.T.G.t.T.T.G.',clap:'',bass:[],lead:'voice',seed:23,drone:1},
{n:'Punjabi Dhol',bpm:106,raga:'kafi',sa:57,dhol:'D.dDD.dD.dDD.d.D',tab:'..t...T...t.T...',clap:'..K...K...K...K.',bass:[0,-1,0,-1,-1,0,-1,4,0,-1,0,-1,-1,0,-1,-1],lead:'tumbi',seed:37,drone:0},
{n:'Bollywood Lo-fi',bpm:84,raga:'bhairavi',sa:53,dhol:'',tab:'G...t...G..tt...',clap:'',bass:[0,-1,-1,-1,-1,-1,-1,-1,4,-1,-1,-1,-1,-1,-1,-1],lead:'flute',seed:41,drone:1,pad:1},
{n:'Trending: Desi Phonk',bpm:132,raga:'bhairavi',sa:50,dhol:'B..B..B..D.B.B..',tab:'',clap:'....S.......S...',hat:'H.H.H.HHH.H.H.HH',bass:[0,-1,-1,0,-1,-1,-1,0,-1,-1,0,-1,-1,-1,3,-1],lead:'bell',seed:51,drone:0,b808:1},
{n:'Trending: Punjabi Trap',bpm:140,raga:'kafi',sa:52,dhol:'D.....D...D.....',tab:'',clap:'....K.......K...',hat:'HHH.H.HHH.H.HHH.',bass:[0,-1,-1,-1,0,-1,-1,-1,-1,-1,4,-1,-1,0,-1,-1],lead:'tumbi',seed:63,drone:0,b808:1},
{n:'Trending: Bollywood EDM Remix',bpm:128,raga:'khamaj',sa:57,dhol:'B...B...B...B...',tab:'',clap:'....K.......K...',hat:'..H...H...H...H.',bass:[0,-1,0,-1,0,-1,4,-1,0,-1,0,-1,4,-1,3,-1],lead:'sitar',seed:71,drone:0},
{n:'Trending: Garba Dandiya',bpm:140,raga:'khamaj',sa:55,dhol:'D.d.D.d.D.d.D.dd',tab:'t.t.t.t.t.t.t.t.',clap:'K..K..K.K..K..K.',bass:[],lead:'tumbi',seed:83,drone:0}];
function rng(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function genMelody(st,variant){const R=rng(st.seed*100+variant),sc=RAGA[st.raga],ev=[],len=128;let deg=2,step=0;
 while(step<len){let d=1+((R()*3)|0);if(R()<.18)d=4;if(st.lead=='voice')d=4+((R()*5)|0);if(R()<.15&&step%16!=0){step+=d;continue}
  deg+=(R()<.5?-1:1)*(1+(R()<.3?1:0));deg=Math.max(-2,Math.min(9,deg));if(step%32>=28)deg=[0,4,7][(R()*3)|0];
  const oct=Math.floor(deg/7),idx=((deg%7)+7)%7;ev.push({step,deg,len:Math.min(d,len-step),m:st.sa+12+sc[idx]+12*oct});step+=d}
 return ev}
function melMap(ev){const m=new Array(128);ev.forEach(e=>m[e.step]=e);return m}
const rad={i:0,st:null,bus:null,musG:null,nb:null,next:0,step:0,notes:0,vol:.6,mel:null,variant:0,tg:0};
function mtof(m){return 440*Math.pow(2,(m-69)/12)}
function rEnv(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)}
function rOsc(type,f,t,dur,v,bus,filt,att){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);let n=o;if(filt){const q=AC.createBiquadFilter();q.type=filt[0];q.frequency.setValueAtTime(filt[1],t);if(filt[2])q.frequency.exponentialRampToValueAtTime(filt[2],t+dur);q.Q.value=filt[3]||1;o.connect(q);n=q}n.connect(g);g.connect(bus);rEnv(g,t,att||.005,dur,v);o.start(t);o.stop(t+dur+(att||0)+.08);return o}
function rNoise(t,dur,v,bus,ft,ff){const sr=AC.createBufferSource();sr.buffer=rad.nb;const q=AC.createBiquadFilter();q.type=ft;q.frequency.value=ff;const g=AC.createGain();sr.connect(q);q.connect(g);g.connect(bus);rEnv(g,t,.002,dur,v);sr.start(t,Math.random()*.5);sr.stop(t+dur+.05)}
function sitar(f,t,d,v,bus){const o=rOsc('sawtooth',f*1.03,t,d,v,bus,['lowpass',4200,700,3]);o.frequency.exponentialRampToValueAtTime(f,t+.06);rOsc('sawtooth',f*1.004,t,d,v*.6,bus,['lowpass',3000,600,2]);rOsc('square',f*2,t,d*.5,v*.18,bus,['bandpass',2400,2400,4])}
function flute(f,t,d,v,bus){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='sine';o.frequency.value=f;l.frequency.value=5.2;lg.gain.value=f*.012;l.connect(lg);lg.connect(o.frequency);o.connect(g);g.connect(bus);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.08);g.gain.setTargetAtTime(0,t+d*.8,.08);o.start(t);l.start(t);o.stop(t+d+.5);l.stop(t+d+.5);rNoise(t,d*.8,v*.12,bus,'bandpass',f*2)}
function voice(f,t,d,v,bus){const o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),g=AC.createGain();o.type='sawtooth';o.frequency.value=f;l.frequency.value=5.5;lg.gain.value=f*.02;l.connect(lg);lg.connect(o.frequency);
 [[800,8,1],[1150,10,.6],[2800,12,.25]].forEach(fm=>{const q=AC.createBiquadFilter(),gg=AC.createGain();q.type='bandpass';q.frequency.value=fm[0];q.Q.value=fm[1];gg.gain.value=fm[2];o.connect(q);q.connect(gg);gg.connect(g)});
 g.connect(bus);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.9,t+.12);g.gain.setTargetAtTime(0,t+d*.75,.1);o.start(t);l.start(t);o.stop(t+d+.6);l.stop(t+d+.6)}
function tumbi(f,t,d,v,bus){rOsc('triangle',f*2,t,Math.min(d,.35),v,bus,['bandpass',f*4,f*3,4]);rOsc('square',f*2.01,t,.12,v*.4,bus)}
function drum(c,t,bus){switch(c){
 case 'D':{const o=rOsc('sine',75,t,.35,.9,bus);o.frequency.exponentialRampToValueAtTime(45,t+.3);rNoise(t,.06,.3,bus,'bandpass',300);break}
 case 'd':rNoise(t,.05,.35,bus,'highpass',2500);rOsc('triangle',190,t,.08,.3,bus);break;
 case 'T':rOsc('sine',720,t,.1,.5,bus);rNoise(t,.02,.15,bus,'highpass',3000);break;
 case 't':rOsc('sine',1050,t,.12,.35,bus);break;
 case 'G':{const o=rOsc('sine',110,t,.3,.7,bus);o.frequency.exponentialRampToValueAtTime(70,t+.25);break}
 case 'K':rNoise(t,.12,.4,bus,'bandpass',1500);break;
 case 'B':{const o=rOsc('sine',120,t,.3,.95,bus);o.frequency.exponentialRampToValueAtTime(48,t+.12);break}
 case 'S':rNoise(t,.14,.5,bus,'highpass',1800);rOsc('triangle',210,t,.1,.35,bus);break;
 case 'H':rNoise(t,.03,.18,bus,'highpass',7000);break;
 case 'C':rOsc('square',540,t,.18,.25,bus,['bandpass',800,800,2]);rOsc('square',800,t,.18,.25,bus,['bandpass',800,800,2])}}
function bell(f,t,d,v,bus){rOsc('square',f*2,t,.28,v*.5,bus,['bandpass',f*5,f*3,3]);rOsc('square',f*3,t,.2,v*.3,bus,['bandpass',f*6,f*4,3])}
function radioStep(step,t){const st=rad.st,bus=rad.bus,s=step&15,bar=step>>4,beat=60/st.bpm/4,sc=RAGA[st.raga];
 for(const p of [st.dhol,st.tab,st.clap,st.hat||'']){const c=p[s];if(c&&c!='.'){drum(c,t,bus);rad.notes++}}
 const b=st.bass[s];if(b!==undefined&&b>=0){{const fr=mtof(st.sa-12+sc[((b%7)+7)%7]+12*Math.floor(b/7));if(st.b808){const o=rOsc('sine',fr,t,beat*3,.75,bus);o.frequency.exponentialRampToValueAtTime(fr*.85,t+beat*2.6)}else rOsc('triangle',fr,t,beat*3,.45,bus,['lowpass',500,200,1])}rad.notes++}
 if(st.drone&&s==0&&(bar&1)==0){const sa=mtof(st.sa-12);rOsc('sawtooth',sa,t,beat*30,.12,bus,['lowpass',700,500,1],1.2);rOsc('sawtooth',sa*1.5,t,beat*30,.08,bus,['lowpass',800,500,1],1.2)}
 if(st.pad&&s==0&&bar%2==0)[0,2,4].forEach(d=>rOsc('sawtooth',mtof(st.sa+sc[d]),t,beat*28,.07,bus,['lowpass',900,600,1],1.5));
 const e=rad.mel[step%128];if(e){const f=mtof(e.m),d=e.len*beat*.95,v=.32;if(st.lead=='sitar')sitar(f,t,d*1.6,v,bus);else if(st.lead=='flute')flute(f,t,d*1.5,v,bus);else if(st.lead=='voice')voice(f,t,d*1.6,v,bus);else if(st.lead=='bell')bell(f,t,d,v,bus);else tumbi(f,t,d,v,bus);rad.notes++}
 if((step+1)%128==0){rad.variant++;rad.mel=melMap(genMelody(st,rad.variant%3))}}
function radioTick(){if(!AC||!rad.st||!started||!rad.musG)return;const now=AC.currentTime;if(rad.next<now-.3)rad.next=now+.05;let g=0;while(rad.next<now+.45&&g++<12){radioStep(rad.step,rad.next);rad.next+=60/rad.st.bpm/4;rad.step++}
 rad.tg=rad.vol*(foot?.5:1)*.55;rad.musG.gain.setTargetAtTime(rad.tg,now,.2)}
function radioInit(){if(rad.musG||!AC)return;rad.musG=AC.createGain();rad.musG.gain.value=0;rad.musG.connect(AC.destination);const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;rad.nb=b;setInterval(radioTick,70)}
function radioSet(i){rad.i=i;try{localStorage.setItem('fd_radio',i)}catch(e){}
 if(rad.bus&&AC){const ob=rad.bus;ob.gain.setTargetAtTime(0,AC.currentTime,.05);setTimeout(()=>{try{ob.disconnect()}catch(e){}},700)}rad.bus=null;
 if(!i||!AC||!rad.musG){rad.st=null;$('mu').textContent='♪ Radio: off';return}
 rad.st=RST[i-1];rad.bus=AC.createGain();rad.bus.connect(rad.musG);rad.step=0;rad.next=AC.currentTime+.1;rad.variant=0;rad.mel=melMap(genMelody(rad.st,0));$('mu').textContent='♪ '+rad.st.n;msg('♪ '+rad.st.n)}
$('mu').onclick=()=>radioSet((rad.i+1)%(RST.length+1));
// ---- virtual joystick (analog steering) + graphics quality
let joyOn=false,tiltX=0,tiltMode=0,tN=0,tPhi=0,tCal=false,roam=false,joyX=0,qual=matchMedia('(pointer:coarse)').matches?2:1,lodD2=14400,lodV=62500;
(function(){const j=$('joy'),k=$('knob');let act=null;
 function upd(e){const r=j.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
  k.style.transform='translate('+(dx*32)+'px,'+(dy*32)+'px)';joyX=Math.abs(dx)>.12?dx:0;keys.left=dx<-.3?1:0;keys.right=dx>.3?1:0;if(foot){keys.up=dy<-.35?1:0;keys.down=dy>.35?1:0}}
 function end(){act=null;joyOn=false;joyX=0;keys.left=keys.right=0;if(foot){keys.up=0;keys.down=0}k.style.transform='translate(0,0)'}
 j.addEventListener('pointerdown',e=>{act=e.pointerId;joyOn=true;j.setPointerCapture(e.pointerId);upd(e)});
 j.addEventListener('pointermove',e=>{if(act===e.pointerId)upd(e)});
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>j.addEventListener(ev,end))})();
const QL=[{n:'Ultra',pr:Math.min(devicePixelRatio,2),sm:3072,a:14400,b:62500},{n:'High',pr:Math.min(devicePixelRatio,1.5),sm:2048,a:9000,b:40000},{n:'Medium',pr:Math.min(devicePixelRatio,1.1),sm:1024,a:6000,b:25000},{n:'Low',pr:.85,sm:1024,a:3600,b:14000}];
function applyQ(){const q=QL[qual];R.setPixelRatio(q.pr);R.setSize(innerWidth,innerHeight);if(sun.shadow.mapSize.x!==q.sm){sun.shadow.mapSize.set(q.sm,q.sm);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}sun.castShadow=qual<3;trunk.castShadow=crown.castShadow=pTr.castShadow=pLf.castShadow=qual==0;lodD2=q.a;lodV=q.b;glow.visible=qual<3;$('qb').textContent=q.n}
$('qb').onclick=()=>{qual=(qual+1)%4;applyQ()};
// State
const car={x:pts[0].x+nrm(0).x*4,z:pts[0].z+nrm(0).z*4,h:Math.atan2(tan[0].x,tan[0].z),v:0,steer:0,thr:0,brk:0,lean:0,pitch:0,wr:0,rpm:1000,gear:0,wh:0,vl:0,sp:0,y:0,vy:0,gp:0,g:0,air:0,jump:0};
let L=1.3,M=280,vp=VP.def,vname='def',heli=false,nitro=1,GR=9.81,ts=1,chute=false,stunts=0,stars=0,esc=0,phoneOpen=false,jv=5.2;let foot=false,hp=0,fs=0,pt=0,punched=false,kos=0,shake=0,keys={},idxN=0,on=true,mode=0,started=false,lap=1,lt=0,best=null,half=false,crashes=0,cd=0,camP=new THREE.Vector3(),T=0;
function reset(){const i=idxN,n=nrm(i);car.x=pts[i].x+n.x*4;car.z=pts[i].z+n.z*4;car.h=Math.atan2(tan[i].x,tan[i].z);car.v=0;car.vl=0;car.steer=0;car.lean=0;car.y=0;car.vy=0;car.air=0;car.gp=0;cd=2;if(ev)evFail('Event cancelled')}
function msg(t){const m=$('msg');m.textContent=t;m.style.opacity=1;setTimeout(()=>m.style.opacity=0,900)}
function step(dt){T+=dt;if(ent)entStep(dt);else if(foot){footStep(dt);if(keys.jump&&pfS.air===0&&pfS.y<=pfS.g+.05)pfS.jump=jv;vertStep(pfS,pf.root.position.x,pf.root.position.z,dt,Math.abs(fs));pf.root.position.y=pfS.y}const v=car.v;if(heli&&!foot)flyStep(dt);if(!heli){
 const auto=ctl==2&&!heli&&!foot&&!keys.down&&!keys.jump&&car.v<Math.min(22,Math.cbrt(vp.pw/Math.max(vp.dg,.1))*.6);car.thr+=((!foot&&(keys.up||auto)?1:0)-car.thr)*Math.min(1,dt*8);car.brk+=((foot||keys.down||(keys.jump&&!heli&&vp.k!='car')?1:0)-car.brk)*Math.min(1,dt*10);
 const tg=foot?0:(joyX||tiltX||((keys.right?1:0)-(keys.left?1:0)));car.steer+=(tg-car.steer)*Math.min(1,dt*(tg?5:9));
 const gnd=car.y<=car.g+.15,sl_=mtSlope(),nit=keys.nit&&nitro>.02&&!foot;if(nit)nitro-=dt*.25/(1+.2*SAVE.up.n);else nitro=Math.min(1,nitro+dt*.08);let F=gnd?car.thr*Math.min(vp.fm*(1+.05*SAVE.up.e),vp.pw*(1+.08*SAVE.up.e)/Math.max(v,2))*(nit?1.7:1):0;F-=gnd?M*GR*sl_*.9:0;const res=vp.dg*v*v+(on?90:1100)*(vp.tank?.2:1)+(gnd?car.brk*vp.br*grip:0);
 let nv=v+F/M*dt;nv=Math.max(0,nv-res/M*dt);if(car.brk>.3&&keys.down&&v<.3)nv=0;
 const ms=vp.ms*grip*(ctl>0?.85:1)/(1+nv*nv*vp.sk),yaw=-nv/L*Math.tan(car.steer*ms)*((keys.jump&&vp.k=='car'&&!heli)?1.3:1);car.h+=yaw*dt;if(ctl>0)assist(dt,nv,gnd);if(vp.k=='car')nv=slip(dt,nv,yaw*dt,gnd);
 const tl=Math.atan(Math.abs(nv*yaw)/9.81)*Math.sign(-yaw)*(vp.k=='bike'?1:-.12);car.lean+=(clamp(tl,-.8,.8)-car.lean)*Math.min(1,dt*7);
 car.pitch+=(clamp(-(nv-v)/dt*.006,-.07,.07)-car.pitch)*Math.min(1,dt*8);car.wh+=((vp.wh&&gnd&&car.thr>.85&&nv<16&&!foot?vp.wh*(1-nv/16):0)-car.wh)*Math.min(1,dt*3);car.v=nv;
 car.x+=Math.sin(car.h)*nv*dt;car.z+=Math.cos(car.h)*nv*dt;if(vp.k=='car'){car.x+=-Math.cos(car.h)*car.vl*dt;car.z+=Math.sin(car.h)*car.vl*dt}else car.vl=0;car.wr+=nv/.33*dt;
 const th=[0,6,12,19,27,34];let g=0;for(let i=0;i<6;i++)if(nv>=th[i])g=i;car.gear=g;const hi=th[g+1]||Math.max(40,Math.cbrt(vp.pw/Math.max(vp.dg,.1)));car.rpm=Math.max(1100,1800+(nv-th[g])/(hi-th[g])*5200)*(car.thr>.1||nv>1?1:.9);vertStep(car,car.x,car.z,dt,car.v)}
 worldHit(dt);driftStep(dt);evStep(dt);
 // road
 let bd=1e9,bi=idxN;for(let j=-25;j<=25;j++){const i=(idxN+j+N)%N,d=(pts[i].x-car.x)**2+(pts[i].z-car.z)**2;if(d<bd){bd=d;bi=i}}
 if(bd>3600){for(let i=0;i<N;i+=2){const d=(pts[i].x-car.x)**2+(pts[i].z-car.z)**2;if(d<bd){bd=d;bi=i}}}
 if(bi<80&&idxN>N-80&&half&&bd<2500){lap++;half=false;fin(lt);if(best===null||lt<best)best=lt;lt=0}if(bi>N/2&&bi<N-80)half=true;idxN=bi;roam=bd>1600;on=bd<(HW+.8)**2||inRW(car.x,car.z);if(bd>3600000){reset();msg('BACK ON ROAD')}
 // traffic
 cd-=dt;const mx=foot?pf.root.position.x:car.x,mz=foot?pf.root.position.z:car.z,my=foot?pfS.y:car.y;V.forEach(o=>{if(o.dead){o.rt-=dt;if(o.rt<=0)o.dead=false;else{o.m.visible=false;return}}o.f=(o.f+o.dir*o.sp/DL*dt+N)%N;const i=Math.floor(o.f),j=(i+1)%N,a=o.f-i,p=pts[i].clone().lerp(pts[j],a),t=tan[i],ox=-t.z,oz=t.x,off=o.off+Math.sin(T*.5+o.ph)*.25;
  o.m.position.set(p.x+ox*off,0,p.z+oz*off);o.h=Math.atan2(t.x*o.dir,t.z*o.dir);o.m.rotation.y=o.h;
  const dx=mx-o.m.position.x,dz=mz-o.m.position.z,lz=dx*Math.sin(o.h)+dz*Math.cos(o.h),lx=dx*Math.cos(o.h)-dz*Math.sin(o.h);
  o.m.visible=dx*dx+dz*dz<lodV;if(my<3&&cd<=0&&Math.abs(lx)<o.w/2+.4&&Math.abs(lz)<o.l/2+.9){if(vp.tank&&!foot){o.dead=true;o.rt=25;o.m.visible=false;msg('CRUSHED!');shake=.3;if(AC)thud();return}cd=1.5;car.v*=.2;crashes++;damage(10);$('cr').textContent=crashes;msg(foot?'OUCH!':'CRASH!');flash();shake=.5;if(AC)thud()}})
 let relN=0;PD.forEach(p=>{const R_=p.h.root,P=R_.position;let mv=0;
 if(p.st=='gone'){p.tm-=dt;R_.visible=false;if(p.tm<=0)respawn(p);return}
 if(p.st=='vanish'){p.tm-=dt;R_.scale.setScalar(Math.max(.001,p.sc*p.tm/.7));if(p.tm<=0){p.st='gone';p.tm=20;R_.visible=false}return}
 if(p.st=='down'){p.tm-=dt;p.fall=Math.min(1,p.fall+dt*(p.air?2.2:4));P.x+=p.kx*dt;P.z+=p.kz*dt;if(p.air){p.vy-=GR*dt;p.ty+=p.vy*dt;if(p.ty<=0){p.ty=0;p.air=false;p.vy=0;p.kx*=.35;p.kz*=.35}}else{p.kx*=.88;p.kz*=.88}if(p.tm<=0){p.st='vanish';p.tm=.7}}else if(p.fall>0)p.fall=Math.max(0,p.fall-dt*2);
 if(p.st=='flee'){p.tm-=dt;P.x+=p.fx*3.8*dt;P.z+=p.fz*3.8*dt;p.hdg=Math.atan2(p.fx,p.fz);R_.rotation.y=p.hdg;mv=2.2;if(p.tm<=0){p.st='idle';p.crowd=true}}
 else if(p.st=='walk'){const i=Math.floor(p.f)%N,t=tan[i],ox=-t.z,oz=t.x,pp=pts[i];let off,hd;
  if(p.cross){const w=(T*.045+p.ph)%2,d=w<1?1:-1,tri=w<1?w:2-w;off=-(HW+1.8)+tri*2*(HW+1.8);hd=Math.atan2(ox*d,oz*d)}else{p.f=(p.f+p.dir*1.3/DL*dt+N)%N;off=p.side*(HW+2.2);hd=Math.atan2(t.x*p.dir,t.z*p.dir)}
  P.x=pp.x+ox*off;P.z=pp.z+oz*off;R_.rotation.y=hd;mv=1}
 else if(p.st=='wander'){p.tm2-=dt;if(p.tm2<=0){p.hdg+=(Math.random()-.5)*2;p.tm2=3+Math.random()*5}P.x+=Math.sin(p.hdg)*1.2*dt;P.z+=Math.cos(p.hdg)*1.2*dt;R_.rotation.y=p.hdg;mv=1}else if(p.st=='idle')R_.rotation.y=p.hdg;
 let dxm=mx-P.x,dzm=mz-P.z,d2=dxm*dxm+dzm*dzm;
 if(roam&&relN<3&&d2>22500&&(p.crowd||p.st=='wander')&&p.st!='down'&&p.st!='gone'&&p.st!='vanish'){let tx=0,tz=0,okp=false;for(let tt=0;tt<3&&!okp;tt++){const a=Math.random()*6.283,r=30+Math.random()*80;tx=mx+Math.cos(a)*r;tz=mz+Math.sin(a)*r;okp=farFromRoad(tx,tz,14)}if(okp){relN++;P.x=tx;P.z=tz;P.y=0;p.st='wander';p.crowd=true;p.tm2=1;p.hdg=Math.random()*6.283;dxm=mx-P.x;dzm=mz-P.z;d2=dxm*dxm+dzm*dzm}}
 R_.visible=d2<lodD2;
 if(d2<4900&&p.st!='down'&&p.fall==0){p.wp+=dt*3.4*mv;animWalk(p.h,p.wp,mv);if(!mv)p.h.torso.rotation.y=Math.sin(T*.7+p.ph*5)*.2}
 R_.rotation.x=-1.5*p.fall;R_.rotation.z=(p.roll||0)*p.fall;P.y=((p.st=='wander'||p.st=='down')?gy(P.x,P.z):0)+.12*p.fall+(p.ty||0);
 if(!foot&&my<3&&cd<=0&&d2<.9&&p.st!='down'){cd=.6;const sp0=Math.abs(car.v);car.v*=vp.tank?.9:.06;car.vl*=.2;crashes++;$('cr').textContent=crashes;msg('HIT A PERSON!');flash();shake=.5;knock(p,Math.sin(car.h),Math.cos(car.h),Math.min(12,Math.max(3,sp0*.5)));witness(P.x,P.z,p);kos++;$('ko').textContent=kos;wantedUp();if(AC)thud()}})
 policeStep(dt,mx,mz)}
async function fin(t){try{const r=await fetch('/api/scores',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Rider',time:+t.toFixed(1)})});const s=await r.json();$('lb').innerHTML='TOP: '+s.slice(0,3).map(x=>fmt(x.time)).join(' · ')}catch(e){}}
// Audio
let AC,o1,o2,fl,gn,hn1,hn2,hg,rainG,sirO,sirG,windG,windF,sqG;
function audio(){if(AC)return;AC=new(window.AudioContext||window.webkitAudioContext)();o1=AC.createOscillator();o1.type='sawtooth';o2=AC.createOscillator();o2.type='square';fl=AC.createBiquadFilter();fl.type='lowpass';gn=AC.createGain();gn.gain.value=0;
 o1.connect(fl);o2.connect(fl);fl.connect(gn);gn.connect(AC.destination);o1.start();o2.start();hg=AC.createGain();hg.gain.value=0;hn1=AC.createOscillator();hn2=AC.createOscillator();hn1.type=hn2.type='square';hn1.frequency.value=420;hn2.frequency.value=520;hn1.connect(hg);hn2.connect(hg);hg.connect(AC.destination);hn1.start();hn2.start();const nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;const ns=AC.createBufferSource();ns.buffer=nb;ns.loop=true;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;rainG=AC.createGain();rainG.gain.value=0;ns.connect(hp);hp.connect(rainG);rainG.connect(AC.destination);ns.start();sirO=AC.createOscillator();sirO.type='sawtooth';sirG=AC.createGain();sirG.gain.value=0;sirO.connect(sirG);sirG.connect(AC.destination);sirO.start();const mkN=(ty,fr)=>{const s2=AC.createBufferSource();s2.buffer=nb;s2.loop=true;const f2=AC.createBiquadFilter();f2.type=ty;f2.frequency.value=fr;const g2=AC.createGain();g2.gain.value=0;s2.connect(f2);f2.connect(g2);g2.connect(AC.destination);s2.start();return[g2,f2]};[windG,windF]=mkN('lowpass',500);[sqG]=mkN('bandpass',1900)}
function thud(){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=70;g.gain.setValueAtTime(.3,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.4);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.4)}
function snd(){if(!AC)return;const f=car.rpm/60*1.5*vp.sf;o1.frequency.value=f;o2.frequency.value=f*.5;fl.frequency.value=400+car.thr*1200+car.rpm*.08;gn.gain.value=.04+car.thr*.05;hg.gain.value=keys.hn&&vname!='police'?.06:0;rainG.gain.value=wx==2?.07:0;sirG.gain.value=(stars>0||(vname=='police'&&keys.hn))?.05:0;sirO.frequency.value=((T*1.6)%1<.5)?680:900;const spd=foot?Math.abs(fs):car.v;windG.gain.value=Math.min(.14,spd/55*.14);windF.frequency.value=300+spd*16;sqG.gain.value=(!foot&&car.y<=car.g+.2&&((car.brk>.8&&car.v>10)||(Math.abs(car.lean)>.6&&car.v>8)))?.05:0}
// Input
const km={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyH:'hn',ShiftLeft:'nit',ShiftRight:'nit',Space:'jump'};
addEventListener('keydown',e=>{if(phoneKey(e))return;if(e.code=='KeyP')openPhone(true);if(km[e.code]){keys[km[e.code]]=1;e.preventDefault()}if(e.code=='KeyC')mode=(mode+1)%3;if(e.code=='KeyR')reset();if(e.code=='KeyT')setW((wx+1)%3);if(e.code=='KeyM')radioSet((rad.i+1)%(RST.length+1));if(e.code=='BracketRight')rad.vol=Math.min(1,rad.vol+.1);if(e.code=='BracketLeft')rad.vol=Math.max(0,rad.vol-.1);if(e.code=='KeyG')showShop($('shop').style.display!='block');if(e.code=='KeyF')toggleFoot();if(e.code=='KeyE')punch()});
addEventListener('keyup',e=>{if(km[e.code])keys[km[e.code]]=0});
[['gas','up'],['brk','down'],['hn','hn'],['jp','jump'],['nt','nit']].forEach(([id,k])=>{const el=$(id);el.addEventListener('pointerdown',e=>{keys[k]=1;el.classList.add('on');el.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>el.addEventListener(ev,()=>{keys[k]=0;el.classList.remove('on')}))});
addEventListener('mousedown',e=>{if(e.button==0&&foot&&!phoneOpen&&e.target===R.domElement)punch()});$('ob').onclick=toggleFoot;$('pn').onclick=punch;$('wb').onclick=()=>setW((wx+1)%3);$('cb').onclick=()=>mode=(mode+1)%3;$('rs').onclick=reset;$('go').onclick=()=>{{const nm=($('pname').value||'').trim().slice(0,14);if(nm){try{localStorage.setItem('pn',nm)}catch(e){}if(sock)sock.emit('join',nm)}}try{if(matchMedia('(pointer:coarse)').matches){const el=document.documentElement,pr=el.requestFullscreen?el.requestFullscreen():null;if(pr&&pr.then)pr.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}}catch(e){}started=true;cd=2;$('ov').style.display='none';audio();AC&&AC.resume();radioInit();radioSet(+(()=>{try{const v=localStorage.getItem('fd_radio');return v===null?1:v}catch(e){return 1}})())};
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
const fmt=t=>Math.floor(t/60)+':'+(t%60).toFixed(1).padStart(4,'0');let last=performance.now();const fwd=new THREE.Vector3(),tmp=new THREE.Vector3();
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,1/30)*ts;last=now;if(started){step(dt);lt+=dt;snd();dust(dt)}
 bike.position.set(car.x,car.y,car.z);bike.rotation.y=car.h;lean.rotation.set(car.pitch-car.wh-car.sp,0,car.lean);if(vehG)vehG.rotation.set(car.pitch-car.sp,0,car.lean);fw.rotation.x=rw.rotation.x=car.wr;fork.rotation.y=-car.steer*.35;rd.torso.rotation.y=-car.steer*.2;rd.head.rotation.y=car.steer*.15;rd.torso.rotation.z=-car.lean*.3;tl.emissiveIntensity=car.brk>.2?3:.8;
 const F=foot?{x:pf.root.position.x,z:pf.root.position.z,h:hp,y:pfS.y}:car;fwd.set(Math.sin(F.h),0,Math.cos(F.h));const v=car.v;
 if(mode==1&&!foot){tmp.set(0,1.55,-.1);lean.localToWorld(tmp);cam.position.copy(tmp);camP.copy(tmp);cam.lookAt(F.x+fwd.x*20,1.3,F.z+fwd.z*20);cam.rotation.z+=-car.lean*.5;cam.fov=78+v*.2}
 else{const d=mode?8.5:5,h=mode?3.4:2.1;tmp.set(F.x-fwd.x*d,(F.y||0)+h,F.z-fwd.z*d);if(!started)camP.copy(tmp);camP.lerp(tmp,1-Math.exp(-dt*6));cam.position.copy(camP);cam.lookAt(F.x+fwd.x*4,(F.y||0)+1.2,F.z+fwd.z*4);cam.fov=62+clamp(v*.3,0,16)}
 {const k=shake+(v>25?(v-25)*.002:0);cam.position.x+=(Math.random()-.5)*k;cam.position.y+=(Math.random()-.5)*k;shake=Math.max(0,shake-dt*1.5)}cam.updateProjectionMatrix();sun.position.set(F.x+SD.x*250,SD.y*250,F.z+SD.z*250);sun.target.position.set(F.x,0,F.z);
 const kmh=(foot?Math.abs(fs):v)*3.6;setT('kmh',Math.round(kmh));setT('gear',foot?'ON FOOT':kmh<2?'N':car.gear+1);setS('rf','width',(clamp((car.rpm-1000)/6500*100,0,100)|0)+'%');
 setT('lap',lap);setT('t',fmt(lt));setT('best',best===null?'--':fmt(best));if((fN++&3)==0)drawMM();rain(dt);fx(dt);R.render(scene,cam)}
applyQ();netInit();requestAnimationFrame(frame)}
