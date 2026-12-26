"use client";
import { useEffect, useRef } from "react";

/*
 * The hero scene: slow dusk light with drops of clear glass that bend whatever
 * is behind them, photograph included. The photograph stays an ordinary <img>
 * under the canvas, so the page is complete without WebGL.
 */
const FRAG = `precision highp float;
uniform vec2 R; uniform float T, D, S; uniform vec4 P; uniform float K; uniform float A; uniform sampler2D I; uniform vec3 B[5];
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 dusk(vec2 p){
  vec2 u=p/S; vec2 c=(P.xy+P.zw*.5)/S; float t=T*.05;
  vec2 q=u+.16*vec2(sin(u.y*2.6+t*1.7),cos(u.x*2.1-t*1.3));
  q+=.09*vec2(sin(q.y*4.7-t*2.1+1.),cos(q.x*4.1+t*1.6));
  float fold=.5+.5*sin(q.x*3.1+q.y*4.3+2.*sin(q.x*1.7-q.y*1.2+t)+t);
  vec2 g=(q-c)/(.18+P.zw*.62/S);
  float glow=exp(-dot(g,g)*.62);
  vec3 col=mix(vec3(.135,.065,.17),vec3(.255,.13,.30),fold);
  col=mix(col,vec3(.50,.29,.52),glow*(.45+.4*fold));
  float low=exp(-pow(length((u-c-vec2(-.05,.42))*vec2(.9,1.25)),2.)*3.2);
  col=mix(col,vec3(.93,.60,.50),low*(.42+.36*fold));
  float hi=exp(-pow(length(u-c-vec2(.34,-.42)),2.)*4.);
  col=mix(col,vec3(.62,.60,.90),hi*.5);
  return col;
}
float box(vec2 p){vec2 q=abs(p-P.xy-P.zw*.5)-P.zw*.5+K;return length(max(q,0.))+min(max(q.x,q.y),0.)-K;}
vec3 photo(vec2 p){
  vec2 u=clamp((p-P.xy)/P.zw,0.,1.)-.5; float a=P.z/P.w;
  if(a>A) u.y*=A/a; else u.x*=a/A;
  return texture2D(I,u+.5).rgb;
}
vec3 scene(vec2 p){float e=smoothstep(-.8*D,.8*D,box(p));return e>.999||A==0.?dusk(p):mix(photo(p),dusk(p),e);}
float drops(vec2 p){
  float d=1e5;
  for(int i=0;i<5;i++){float e=length(p-B[i].xy)-B[i].z;float k=.10*S;float h=max(k-abs(d-e),0.)/k;d=min(d,e)-h*h*k*.25;}
  return d;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float d=drops(p), b=box(p), out_=smoothstep(-.8*D,.8*D,b);
  if(A==0.) out_=1.;
  vec4 c=vec4(dusk(p)*out_,out_);
  float sh=.34*exp(-max(drops(p-vec2(.012,.045)*S),0.)/(.035*S));
  c=vec4(c.rgb*(1.-sh),1.-(1.-c.a)*(1.-sh));
  if(d<D){
    vec2 e=vec2(1.5*D,0.);
    vec2 n=vec2(drops(p+e.xy)-drops(p-e.xy),drops(p+e.yx)-drops(p-e.yx))/(3.*D);
    float r=.105*S, t=clamp(1.+d/r,0.,1.), z=sqrt(max(1.-t*t,0.));
    vec2 o=-n*pow(t,2.6)*.17*S;
    vec3 g=vec3(scene(p+o*.93).r,scene(p+o).g,scene(p+o*1.08).b);
    vec3 N=normalize(vec3(n*t,z+.08));
    float f=pow(1.-N.z,3.);
    g=mix(g,vec3(1.,.96,.98),.05+.30*f*smoothstep(.5,-1.,n.y+n.x*.5));
    g*=1.-.22*smoothstep(.1,1.,n.y)*t*t;
    vec3 L=normalize(vec3(-.55,-.72,.62));
    float sp=pow(max(dot(N,L),0.),70.)+.35*pow(max(dot(N,normalize(vec3(.5,.75,.5))),0.),26.);
    g+=vec3(1.,.97,.95)*sp;
    g+=.55*smoothstep(3.2*D,0.,abs(d+1.6*D))*smoothstep(.25,-1.,n.y+.4*n.x);
    c=mix(c,vec4(g,1.),smoothstep(D*.7,-D*.7,d));
  }
  c.rgb+=(rnd(p)-.5)/170.*c.a;
  gl_FragColor=c;
}`;

/** Drops: centre as a share of the photograph's box, radius as a share of its height, and drift. */
const DROPS = [
  [-0.03, 0.8, 0.17, 0.02, 0.31, 0],
  [0.2, 0.95, 0.085, 0.045, 0.43, 2],
  [-0.17, 0.57, 0.05, 0.035, 0.37, 4],
  [0.99, 0.13, 0.095, 0.022, 0.29, 1],
  [0.9, 0.29, 0.036, 0.03, 0.47, 3],
];

export function Dusk() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const host = cv.parentElement!;
    const img = host.querySelector<HTMLImageElement>(".hero-pic img");
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl || !img) return;
    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.bindAttribLocation(pr, 0, "a");
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    const [uR, uT, uD, uS, uP, uK, uA, uB] = ["R", "T", "D", "S", "P", "K", "A", "B"].map(u);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ratio = Math.min(devicePixelRatio || 1, 1.5);
    let box = [0, 0, 1, 1, 0];
    let aspect = 0;
    let [raf, last, slow, visible, dead] = [0, 0, 0, true, false];
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };

    const measure = () => {
      const pic = host.querySelector<HTMLElement>(".hero-pic")!;
      cv.width = Math.round(host.clientWidth * ratio);
      cv.height = Math.round(host.clientHeight * ratio);
      gl.viewport(0, 0, cv.width, cv.height);
      const [a, b] = [host.getBoundingClientRect(), pic.getBoundingClientRect()];
      box = [b.left - a.left, b.top - a.top, b.width, b.height, parseFloat(getComputedStyle(pic).borderTopLeftRadius) || 0].map((v) => v * ratio);
      draw(performance.now());
    };
    const draw = (now: number) => {
      const t = still ? 8 : now / 1000;
      const [x, y, w, h, k] = box;
      lean.x += (lean.tx - lean.x) * 0.05;
      lean.y += (lean.ty - lean.y) * 0.05;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, t);
      gl.uniform1f(uD, Math.max(1, ratio));
      gl.uniform1f(uS, h * 1.15);
      gl.uniform4f(uP, x, y, w, h);
      gl.uniform1f(uK, k);
      gl.uniform1f(uA, aspect);
      gl.uniform3fv(uB, DROPS.flatMap(([cx, cy, r, amp, sp, ph], i) => [
        x + cx * w + (Math.sin(t * sp + ph) * amp + lean.x * 0.03 * (1 + i * 0.3)) * h,
        y + cy * h + (Math.cos(t * sp * 0.8 + ph) * amp + lean.y * 0.03 * (1 + i * 0.3)) * h,
        r * h,
      ]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      raf = visible && !still && !dead ? requestAnimationFrame(loop) : 0;
      if (now - last < 30) return;
      // A device that cannot keep up gets fewer pixels, then a still picture.
      if (last && now - last > 70 && now - last < 1000 && ++slow === 12) {
        slow = 0;
        if (ratio > 0.8) { ratio *= 0.66; measure(); } else dead = true;
      }
      last = now;
      draw(now);
    };
    const wake = () => { if (!raf && visible && !still && !dead) { last = 0; raf = requestAnimationFrame(loop); } };
    const load = () => {
      if (dead || !img.naturalWidth) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      aspect = img.naturalWidth / img.naturalHeight;
      measure();
      cv.dataset.on = "";
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lean.tx = (e.clientX / innerWidth) * 2 - 1;
      lean.ty = (e.clientY / innerHeight) * 2 - 1;
    };
    const lost = () => { dead = true; delete cv.dataset.on; };
    const ro = new ResizeObserver(measure);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
    ro.observe(host);
    io.observe(host);
    if (img.complete) load();
    img.addEventListener("load", load);
    host.addEventListener("pointermove", move);
    cv.addEventListener("webglcontextlost", lost);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      img.removeEventListener("load", load);
      host.removeEventListener("pointermove", move);
      cv.removeEventListener("webglcontextlost", lost);
    };
  }, []);
  return <canvas ref={ref} className="dusk" aria-hidden="true" />;
}
