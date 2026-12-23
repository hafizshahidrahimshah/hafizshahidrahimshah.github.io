// 3D for the portfolio: objects on a doctor's desk, and a Rangrity bag that wears the visitor's drawing.
(()=>{
const T=THREE,PI=Math.PI,coarse=matchMedia("(pointer:coarse)").matches;
const C={blue:0x2fb5a5,navy:0x13201e,yel:0x53e0cf,pink:0xa6e987,white:0xdfe4f4,paper:0xe9edf9,vi:0x2fb5a5};
const make=(cv,fov,z)=>{const o={};const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"high-performance",preserveDrawingBuffer:!!self.SHOT});
 r.outputEncoding=T.sRGBEncoding;
 const s=new T.Scene(),c=new T.PerspectiveCamera(fov,1,.1,60);c.position.z=z;
 // Soft studio: light panels reflected in every surface
 const room=new T.Scene();room.add(new T.Mesh(new T.BoxGeometry(20,20,20),new T.MeshBasicMaterial({color:0x060c0b,side:T.BackSide})));
 for(const[x,y,q,w,h,k]of[[0,9.5,0,11,11,[1.5,1.9,1.8]],[-9,3,4,4,12,[.3,2.2,1.9]],[9,0,5,3,12,[1.3,2.2,.6]],[0,-3,9.500,9,3,[.4,1.4,1.2]],[0,2,-9.5,12,2,[1,1,1.3]]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(...k),side:T.DoubleSide}));m.position.set(x,y,q);m.lookAt(0,0,0);room.add(m)}
 const p=new T.PMREMGenerator(r);s.environment=p.fromScene(room,.04).texture;p.dispose();
 const l=new T.DirectionalLight(0xffffff,.95);l.position.set(-4,7,8);s.add(l);for(const[c,x]of[[0x53e0cf,-7],[0xa6e987,7]]){const q=new T.PointLight(c,1.6,30);q.position.set(x,1,5);s.add(q)}
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setPixelRatio(o.low?1:Math.min(devicePixelRatio||1,coarse?1.5:1.75));r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()};
 size();const ro=new ResizeObserver(size);ro.observe(cv);return Object.assign(o,{r,s,c,size})};
const mat=(color,o={})=>new T.MeshPhysicalMaterial({color:new T.Color(color).convertSRGBToLinear(),roughness:.28,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.62,...o});
const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,PI/2,PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,PI,PI*1.5);return s};
const slab=(w,h,d,r,m,b=.06)=>{const g=new T.ExtrudeGeometry(rr(w,h,r),{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:14});g.translate(0,0,-d/2);return new T.Mesh(g,m)};
const tex=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const tube=(p,r,m,n=90)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),n,r,12),m);
const rest=()=>new Promise(f=>setTimeout(f,16));
// Watches real frame times: first lowers the resolution, then gives up gracefully
const run=(cv,draw,v,fail)=>{let on=false,id=0,t0=performance.now(),last=0,n=0,sum=0,step=0,dead=false;const f=q=>{if(!on||dead)return;draw((q-t0)/1000);
  if(last&&q-last<1500&&++n>4)sum+=q-last;last=q;if(n===34){const a=sum/30;n=0;sum=0;if(a>30){if(step++===0){v.low=1;v.size()}else if(a>48){dead=true;fail();return}}}
  id=requestAnimationFrame(f)};
 const set=v=>{if(v&&!on&&!dead){on=true;last=0;id=requestAnimationFrame(f)}else if(!v){on=false;cancelAnimationFrame(id)}};let vis=false;
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;set(vis&&!document.hidden)}).observe(cv);document.addEventListener("visibilitychange",()=>set(vis&&!document.hidden))};

self.deskScene=async(cv,ready,fail)=>{const V=make(cv,26,18.6),{r,s,c}=V,all=new T.Group();s.add(all);
 const parts=[],put=(o,x,y,z,rx,ry,rz,sp,fl)=>{const g=new T.Group();g.add(o);g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.u={p:[x,y,z],r:[rx,ry,rz],sp,fl};all.add(g);parts.push(g);return g};
 const chrome=mat(0xdfe5f6,{metalness:1,roughness:.14,clearcoat:0,envMapIntensity:1.35}),navy=mat(C.navy,{roughness:.36});
 // Clipboard with a visit note
 const clip=new T.Group();clip.add(slab(3.7,4.9,.14,.3,mat(0x8ff0e2,{transparent:true,opacity:.34,roughness:.04,metalness:.1,envMapIntensity:1.8,depthWrite:false,emissive:0x157a6f,emissiveIntensity:.55})));
 const note=tex(720,960,(x,w,h)=>{x.fillStyle="#f3f5fd";x.fillRect(0,0,w,h);x.fillStyle="#131a3a";x.font="700 64px Gabarito,Trebuchet MS,sans-serif";x.fillText("Visit note",56,150);
  [["Subjective",[.9,.72]],["Objective",[.8,.5]],["Assessment",[.62]],["Plan",[.86,.66]]].reduce((y,[a,l],i)=>{x.fillStyle=["#2348d8","#e0567f","#d79a00","#2348d8"][i];x.font="700 38px Gabarito,Trebuchet MS,sans-serif";x.fillText(a,56,y);l.forEach((q,j)=>{x.fillStyle="#b9c4ec";x.beginPath();x.rect(56,y+26+j*40,608*q,18);x.fill()});return y+72+l.length*40+22},242)});
 const sheet=slab(3.2,4.25,.03,.12,mat(C.paper,{clearcoat:0,roughness:.7}),.012);sheet.position.set(0,-.16,.18);clip.add(sheet);
 const face=new T.Mesh(new T.PlaneGeometry(3.12,4.16),new T.MeshBasicMaterial({map:note}));face.position.set(0,-.16,.215);clip.add(face);
 const jaw=slab(1.5,.42,.2,.14,chrome,.05);jaw.position.set(0,2.2,.3);clip.add(jaw);const ring=new T.Mesh(new T.TorusGeometry(.3,.08,12,40),chrome);ring.position.set(0,2.62,.24);clip.add(ring);
 put(clip,.25,.15,-.5,-.12,-.42,.1,[.4,.5,-1.5],.1);
 await rest();
 // Stethoscope draped across the board
 const st=new T.Group();st.add(tube([[-1.15,2.5,.9],[-1.2,1.7,1.15],[-.95,.8,1.25],[-.5,.1,1.25],[-.15,-.45,1.2]],.105,navy),tube([[.95,2.5,.7],[1.0,1.7,1.05],[.75,.8,1.2],[.25,.1,1.25],[-.1,-.45,1.2]],.105,navy),
  tube([[-.12,-.35,1.2],[-.2,-1.1,1.2],[-.75,-1.85,1.25],[-1.7,-2.05,1.3],[-2.45,-1.5,1.35],[-2.5,-.65,1.4],[-2.05,-.15,1.45]],.125,navy,120));
 for(const[x,z,q]of[[-1.15,.9,.5],[.95,.7,-.5]]){const a=tube([[x,2.45,z],[x+q*.1,2.95,z],[x+q*.7,3.3,z-.05]],.06,chrome,30);st.add(a);const e=new T.Mesh(new T.SphereGeometry(.15,20,16),mat(C.pink));e.position.set(x+q*.78,3.33,z-.05);st.add(e)}
 const y=new T.Mesh(new T.SphereGeometry(.2,24,18),chrome);y.position.set(-.12,-.42,1.2);st.add(y);
 const head=new T.Group(),cyl=(a,b,h,m,q)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,56),m);o.rotation.x=PI/2;o.position.z=q;head.add(o)};cyl(.62,.62,.2,chrome,0);cyl(.68,.68,.09,mat(C.yel),.12);cyl(.55,.55,.05,mat(C.white,{roughness:.5}),.17);cyl(.3,.42,.22,chrome,-.2);head.position.set(-1.55,.15,1.6);head.rotation.set(-.1,.15,0);st.add(head);
 put(st,.35,.2,.1,0,-.3,.05,[-.8,-.2,2.2],.14);
 // Capsule
 const half=m=>{const p=[];for(let i=0;i<=16;i++){const a=i/16*PI/2;p.push(new T.Vector2(Math.sin(a)*.5+1e-4,-1.05-Math.cos(a)*.5+.5))}p.push(new T.Vector2(.5,0));return new T.Mesh(new T.LatheGeometry(p,44),m)};
 const cap=(a,b)=>{const g=new T.Group(),u=half(mat(a)),v=half(mat(b));v.rotation.x=PI;v.scale.setScalar(1.035);g.add(u,v);return g};
 put(cap(C.white,C.pink),3.25,-1.75,1.3,.4,.2,-.85,[2.6,-1.4,1],.3);const k2=cap(C.yel,C.blue);k2.scale.setScalar(.62);put(k2,-3.35,2.15,-.6,.3,0,.7,[-2.4,1.8,.5],.34);
 // Tablets
 const pill=(q,m)=>{const g=new T.Group(),p=[[0,-.17],[.5,-.17],[.62,-.1],[.66,0],[.62,.1],[.5,.17],[0,.17]].map(a=>new T.Vector2(a[0]*q,a[1]*q));g.add(new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p).getPoints(30),52),m));const l=new T.Mesh(new T.BoxGeometry(1.02*q,.03,.05*q),mat(0xffffff,{emissive:0xffffff,emissiveIntensity:.4}));l.position.y=.172*q;g.add(l);return g};
 put(pill(1,mat(C.yel,{emissive:0x1a9c8e,emissiveIntensity:.35})),1.95,-2.75,1.7,1.05,0,.35,[1,-2.2,1.6],.26);put(pill(.62,mat(C.white)),-3.2,-2.35,.9,1.2,.3,-.3,[-2,-1.6,1],.36);
 // Cross
 const cr=new T.Shape(),a=.24,b=.72;[[-a,b],[a,b],[a,a],[b,a],[b,-a],[a,-a],[a,-b],[-a,-b],[-a,-a],[-b,-a],[-b,a],[-a,a]].forEach((p,i)=>i?cr.lineTo(...p):cr.moveTo(...p));cr.closePath();
 const cg=new T.ExtrudeGeometry(cr,{depth:.26,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:6});cg.center();put(new T.Mesh(cg,mat(C.pink,{emissive:0x5fa83c,emissiveIntensity:.45})),3.35,2.15,-.2,.1,-.5,.2,[2.2,1.9,.8],.28);
 await rest();
 // Phone recording the visit
 const ph=new T.Group();ph.add(slab(1.5,2.7,.12,.26,navy));const sc=slab(1.34,2.52,.01,.2,mat(0x0f6f65,{roughness:.2}),.01);sc.position.z=.135;ph.add(sc);
 const bars=[];for(let i=0;i<6;i++){const m=new T.Mesh(new T.CylinderGeometry(.06,.06,1,14),mat(C.yel,{emissive:0x6b4d00,emissiveIntensity:.4}));m.position.set(-.45+i*.18,.2,.24);ph.add(m);bars.push(m)}const rec=new T.Mesh(new T.SphereGeometry(.17,24,18),mat(C.pink));rec.scale.z=.5;rec.position.set(0,-.85,.18);ph.add(rec);
 put(ph,2.55,.45,1.5,-.05,-.55,-.14,[2,.3,2],.18);
 let mx=0,my=0,tx=0,ty=0,sy=0;if(!coarse)addEventListener("pointermove",e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
 const paint=t=>{mx+=(tx-mx)*.12;my+=(ty-my)*.12;sy=Math.max(0,Math.min(1.2,scrollY/innerHeight));all.rotation.set(my*.3+sy*.1,mx*.55-sy*.5,0);const q=c.aspect<1?.86*Math.min(1,c.aspect+.12):Math.min(1,c.aspect*.92);all.scale.setScalar(q);
  parts.forEach((g,i)=>{const{p,r:w,sp,fl}=g.u,o=Math.sin(t*.9+i*1.3);g.position.set(p[0]+sp[0]*sy*.22,p[1]+sp[1]*sy*.04+o*fl*.5*Math.min(1,t),p[2]+sp[2]*sy*.5);g.rotation.set(w[0]+sy*.3+o*fl*.18*Math.min(1,t),w[1]+Math.sin(t*.6+i)*fl*.25*Math.min(1,t),w[2]+sy*fl)});
  bars.forEach((m,i)=>{m.scale.y=.28+.62*Math.abs(Math.sin(t*3.1+i*.9))+.1});r.render(s,c)};
 await rest();r.compile(s,c);await rest();paint(0);ready&&ready();if(!self.SHOT)run(cv,paint,V,()=>{fail();r.dispose()});return paint};

self.bagScene=(cv,art,box)=>{const V=make(cv,28,15.6),{r,s,c}=V,g=new T.Group();s.add(g);
 const cloth=document.createElement("canvas");cloth.width=cloth.height=1024;const x=cloth.getContext("2d"),map=new T.CanvasTexture(cloth);map.encoding=T.sRGBEncoding;map.anisotropy=8;
 const weave=document.createElement("canvas");weave.width=weave.height=1024;{const w=weave.getContext("2d");w.fillStyle="#f6f0e2";w.fillRect(0,0,1024,1024);w.globalAlpha=.07;w.fillStyle="#7a6a45";for(let i=0;i<1024;i+=6){w.fillRect(i,0,2,1024);w.fillRect(0,i,1024,2)}}
 const paint=()=>{x.globalCompositeOperation="source-over";x.drawImage(weave,0,0);x.globalCompositeOperation="multiply";x.drawImage(art,132,170,760,760);map.needsUpdate=true};paint();
 const shape=d=>{const q=new T.PlaneGeometry(4,4.5,28,28),p=q.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/2,v=p.getY(i)/2.25,e=(1-u*u)*(1-Math.pow(v,4));p.setZ(i,d*(.5*Math.pow(e,.6)+.05*Math.sin(u*7+v*3)*e*(1-v)));p.setX(i,p.getX(i)*(1-.035*(1-v)))}q.computeVertexNormals();return q};
 const cm=o=>new T.MeshStandardMaterial({roughness:.92,envMapIntensity:.75,side:T.DoubleSide,...o}),bag=new T.Group();bag.add(new T.Mesh(shape(1),cm({map,color:0xcfcfcf})),new T.Mesh(shape(-1),cm({color:new T.Color(0xf2ead8).convertSRGBToLinear()})));
 const hm=cm({color:new T.Color(0xe8492f).convertSRGBToLinear()});for(const z of[.1,-.1])bag.add(tube([[-.95,1.55,z*2.4],[-.95,1.95,z*2],[-.95,2.4,z],[-.8,3.15,z],[0,3.7,z],[.8,3.15,z],[.95,2.4,z],[.95,1.95,z*2],[.95,1.55,z*2.4]],.1,hm,70));
 bag.position.set(-.7,-.5,0);g.add(bag);
 const bt=new T.TextureLoader().load(box,()=>{first()});bt.encoding=T.sRGBEncoding;bt.anisotropy=8;const or=mat(0xe8492f,{clearcoat:.4,roughness:.45}),fr=new T.MeshPhysicalMaterial({map:bt,roughness:.5,clearcoat:.3,envMapIntensity:.5,color:0xd4d4d4}),bx=new T.Mesh(new T.BoxGeometry(2.5,2.34,1),[or,or,or,or,fr,fr]);bx.position.set(1.95,-1.6,1.3);bx.rotation.y=-.45;g.add(bx);
 let a=-.28,v=0,drag=false,lx=0,still=0;cv.addEventListener("pointerdown",e=>{drag=true;lx=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener("pointermove",e=>{if(!drag)return;v=(e.clientX-lx)*.011;a+=v;lx=e.clientX;still=0});const up=()=>{drag=false};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 const draw=t=>{if(!drag){a+=v;v*=.94;still++;if(still>90){const k=Math.round(a/(2*PI))*2*PI;a+=(k+Math.sin(t*.7)*.42-a)*.025}}g.rotation.set(.1,a,0);const q=Math.min(1,c.aspect*1.02);g.scale.setScalar(q);r.render(s,c)};
 const first=()=>draw(0);first();let slow=false;if(!self.SHOT)run(cv,draw,V,()=>{slow=true;a=-.28;g.rotation.y=a;r.render(s,c);cv.addEventListener("pointermove",()=>{if(drag){g.rotation.y=a;r.render(s,c)}})});return{paint:()=>{paint();if(slow)r.render(s,c)}}};
// A dotted Earth with light travelling from Lahore to every country I work with
self.globeScene=async(cv,places,lab,fail=()=>{})=>{const V=make(cv,30,10.2),{r,s,c}=V,w=new T.Group();s.add(w);s.environment=null;
 const R=2,ll=(la,lo,h=R)=>{const p=(90-la)*PI/180,t=(lo+180)*PI/180;return new T.Vector3(-h*Math.sin(p)*Math.cos(t),h*Math.cos(p),h*Math.sin(p)*Math.sin(t))};
 w.add(new T.Mesh(new T.SphereGeometry(R*.985,64,48),new T.MeshBasicMaterial({color:0x000106})));
 const rim=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,side:T.BackSide,depthWrite:false,vertexShader:"varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float i=pow(max(0.,.68-dot(n,vec3(0,0,1))),2.6);gl_FragColor=vec4(mix(vec3(.25,.88,.8),vec3(.5,.85,.45),.5)*i*.45,i*.5);}"});
 s.add(new T.Mesh(new T.SphereGeometry(R*1.12,64,48),rim));
 const b64=atob((await(await fetch("img/land.txt")).text()).trim()),u8=new Uint8Array(b64.length);for(let i=0;i<b64.length;i++)u8[i]=b64.charCodeAt(i);const raw=new Int16Array(u8.buffer),pos=new Float32Array(raw.length/2*3);
 for(let i=0;i<raw.length;i+=2){const v=ll(raw[i]/100,raw[i+1]/100,R*1.002);pos.set([v.x,v.y,v.z],i/2*3)}
 const dg=new T.BufferGeometry();dg.setAttribute("position",new T.BufferAttribute(pos,3));
 const dots=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{px:{value:r.getPixelRatio()}},vertexShader:"uniform float px;varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);f=clamp(dot(normalize((modelMatrix*vec4(position,0.)).xyz),vec3(0,0,1))*1.4+.35,0.,1.);gl_PointSize=2.5*px*(9./-m.z);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(vec3(.16,.45,.42),vec3(.6,1.,.92),f),(1.-smoothstep(.3,.5,d))*(.35+.65*f));}"});
 w.add(new T.Points(dg,dots));
 const home=ll(31.55,74.34),flow=[],pins=[];
 const pin=(v,col,k)=>{const m=new T.Mesh(new T.SphereGeometry(.03*k,16,12),new T.MeshBasicMaterial({color:col}));m.position.copy(v);w.add(m);const ring=new T.Mesh(new T.RingGeometry(.045*k,.06*k,40),new T.MeshBasicMaterial({color:col,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));ring.position.copy(v.clone().multiplyScalar(1.004));ring.lookAt(v.clone().multiplyScalar(2));w.add(ring);return ring};
 const hr=pin(home,0xa6e987,1.5);
 places.forEach((q,i)=>{const e=ll(q[1],q[2]),d=home.distanceTo(e),mid=home.clone().add(e).normalize().multiplyScalar(R+.25+d*.32);
  const cu=new T.QuadraticBezierCurve3(home,mid,e),u={t:{value:0},o:{value:i*.37},hi:{value:0}};
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:u,vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,o,hi;varying float x;void main(){float h=fract(t*.32+o);float g=smoothstep(.22,0.,abs(x-h));vec3 c=mix(vec3(.33,.88,.81),vec3(.65,.91,.53),x);gl_FragColor=vec4(c*(.22+hi*.7+g*1.6),1.);}"});
  w.add(new T.Mesh(new T.TubeGeometry(cu,64,.008,6),m));flow.push(u);pins.push({v:e,ring:pin(e,0x53e0cf,1),u});
 });
 // Labels follow their city and fade when it turns away
 lab.innerHTML=places.map(q=>`<span>${q[0]}</span>`).join("");const L=[...lab.children],tmp=new T.Vector3();
 let a=-2.1,b=.42,va=.0016,drag=false,lx=0,ly=0,goal=null,hi=-1;
 cv.addEventListener("pointerdown",e=>{drag=true;goal=null;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",e=>{if(!drag)return;va=(e.clientX-lx)*.006;a+=va;b=Math.max(-.6,Math.min(.9,b+(e.clientY-ly)*.004));lx=e.clientX;ly=e.clientY});
 const up=()=>{drag=false;va=Math.sign(va||1)*Math.min(Math.abs(va),.03)};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 const draw=t=>{if(goal!==null){let d=((goal[0]-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;a+=d*.06;b+=(goal[1]-b)*.06}else if(!drag){a+=va;va+=(.0016-va)*.02}
  w.rotation.set(b,a,0);const sc=1+Math.sin(t*3)*.25;hr.scale.setScalar(1.2+((t*.8)%1)*1.6);hr.material.opacity=1-((t*.8)%1);
  flow.forEach(u=>u.t.value=t);pins.forEach((p,i)=>{p.u.hi.value+=((hi===i?1:0)-p.u.hi.value)*.12;p.ring.scale.setScalar(hi===i?sc*1.6:1)});
  r.render(s,c);w.updateMatrixWorld();const W=cv.clientWidth,H=cv.clientHeight;
  pins.forEach((p,i)=>{tmp.copy(p.v).applyMatrix4(w.matrixWorld);const f=tmp.z/R;tmp.project(c);const el=L[i];el.style.transform=`translate(${(tmp.x*.5+.5)*W}px,${(-tmp.y*.5+.5)*H}px)`;el.style.opacity=hi===i?Math.max(0,Math.min(1,f*3)):0;el.classList.toggle("on",hi===i)})};
 draw(0);if(!self.SHOT)run(cv,draw,V,fail);
 // Turn a country to the front: its longitude to the middle, tilt toward its latitude
 return{focus:i=>{hi=i;if(i<0){goal=null;return}const q=places[i];goal=[-(q[2]+90)*PI/180,Math.max(-.5,Math.min(.8,q[1]*PI/180*.8))]},draw}};
})();
