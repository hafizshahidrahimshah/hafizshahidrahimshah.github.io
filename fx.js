// Effects layer: smooth scroll, the liquid hero, glass parallax, ambient light, cursor
(()=>{
const $=id=>document.getElementById(id),calm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(pointer:fine)").matches;
const G=window.gsap,ST=window.ScrollTrigger;
// smooth scrolling that stays in step with the scroll-driven animations
if(!calm&&window.Lenis){const l=new Lenis({lerp:.11,smoothWheel:true,anchors:{offset:-20}});window.__lenis=l;
 if(G&&ST){l.on("scroll",ST.update);G.ticker.add(t=>l.raf(t*1000));G.ticker.lagSmoothing(0)}else{const f=t=>{l.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}}
// liquid colour behind the hero (WebGL, half resolution, paused when off screen)
{const cv=$("mesh"),gl=cv&&cv.getContext("webgl",{antialias:false,premultipliedAlpha:false});
 if(gl){const vs=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,
 fs=`precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
 float b(vec2 p,vec2 c,float s){vec2 d=p-c;return exp(-dot(d,d)/s);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 uv=gl_FragCoord.xy/r;float k=r.x/r.y;vec2 p=vec2(uv.x*k,uv.y);
 p+=.06*vec2(sin(p.y*3.1+t*.35),cos(p.x*2.7-t*.3));
 float A=b(p,vec2(.18*k+.08*sin(t*.21)+m.x*.05,.78+.08*cos(t*.17)),.045);
 float B=b(p,vec2(.86*k+.07*cos(t*.16)+m.x*.05,.42+.1*sin(t*.23)-m.y*.04),.05);
 float C=b(p,vec2(.55*k+.18*sin(t*.12),-.02+.1*cos(t*.14)),.06);
 float D=b(p,vec2(.08*k+.05*cos(t*.19),.12+.06*sin(t*.2)),.03);
 vec3 col=vec3(.953,.953,.945);
 col=mix(col,vec3(.42,.86,.8),A*.42);col=mix(col,vec3(.7,.9,.6),B*.36);col=mix(col,vec3(.55,.85,.8),C*.22);
 col+=(h(gl_FragCoord.xy+t)-.5)*.018;gl_FragColor=vec4(col,1.);}`;
 const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s},pg=gl.createProgram();
 gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);gl.useProgram(pg);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pg,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const ur=gl.getUniformLocation(pg,"r"),ut=gl.getUniformLocation(pg,"t"),um=gl.getUniformLocation(pg,"m");
 let on=true,mx=0,my=0,tx=0,ty=0,last=0;const t0=performance.now();
 const size=()=>{const q=cv.getBoundingClientRect();cv.width=Math.max(2,q.width*.5|0);cv.height=Math.max(2,q.height*.5|0);gl.viewport(0,0,cv.width,cv.height)};size();addEventListener("resize",size);
 addEventListener("pointermove",e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
 new IntersectionObserver(es=>{on=es[0].isIntersecting}).observe(cv);
 const draw=n=>{requestAnimationFrame(draw);if(!on||n-last<30)return;last=n;mx+=(tx-mx)*.05;my+=(ty-my)*.05;gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,calm?6:(n-t0)/1000);gl.uniform2f(um,mx,my);gl.drawArrays(gl.TRIANGLES,0,3)};
 requestAnimationFrame(draw);cv.classList.add("on")}}
// glass pieces around the headline drift against the mouse
if(fine&&!calm){const F=[...document.querySelectorAll(".float")];let x=0,y=0,cx=0,cy=0;addEventListener("pointermove",e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5},{passive:true});
 const go=()=>{cx+=(x-cx)*.06;cy+=(y-cy)*.06;F.forEach(f=>{const d=+f.dataset.d||1;f.style.translate=`${-cx*24*d}px ${-cy*18*d}px`});requestAnimationFrame(go)};go()}
// headline: each word rises out of its own line
if(G&&!calm){const h=document.querySelector(".hero h1");h.querySelectorAll("span").forEach(s=>{s.innerHTML=s.textContent.split(" ").map(w=>`<i class="wd"><b>${w}</b></i>`).join(" ")});
 G.timeline({delay:.1}).from(".av",{scale:.6,opacity:0,duration:.8,ease:"back.out(1.7)"}).from(".nt",{y:-30,rotate:-30,opacity:0,duration:.7,ease:"back.out(2)"},"-=.4")
 .from(".hero h1 .wd b",{yPercent:110,duration:.9,stagger:.045,ease:"power4.out"},"-=.5").from(".sub,.cta",{y:20,opacity:0,duration:.7,stagger:.1,ease:"power3.out"},"-=.5")
 .from(".float",{y:40,opacity:0,scale:.9,duration:.9,stagger:.1,ease:"power3.out"},"-=.7").from(".topbar",{y:-16,opacity:0,duration:.6},"<");
 // panels settle into place as they arrive
 if(ST)G.utils.toArray(".slab,#logos,.built,.easel,.said p").forEach(el=>G.fromTo(el,{scale:.94,y:50},{scale:1,y:0,ease:"none",scrollTrigger:{trigger:el,start:"top 100%",end:"top 60%",scrub:true}}));}
// coloured light behind each scene's glass panel
document.querySelectorAll(".scene .vis").forEach((v,i)=>{v.insertAdjacentHTML("afterbegin",`<i class="orb oa"></i><i class="orb ob"></i>`)});
// the film lights the panel around it with its own colours
{const v=document.querySelector("#film video"),c=$("amb");if(v&&c){const x=c.getContext("2d");let on=false;new IntersectionObserver(es=>{on=es[0].isIntersecting}).observe(c);
 const f=()=>{if(on&&!v.paused&&v.readyState>1){x.drawImage(v,0,0,c.width,c.height)}requestAnimationFrame(f)};
 v.addEventListener("loadeddata",()=>{try{x.drawImage(v,0,0,c.width,c.height)}catch(e){}});f()}}
})();
