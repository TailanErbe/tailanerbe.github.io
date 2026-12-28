import{a as e,i as t,o as n}from"./folego.B9HbDDgY.js";import{t as r}from"./tema.1pAT-eKm.js";var i=`/_astro/grao.CDRKNDnw.webp`,a=`/_astro/papel.BUpIS1wQ.webp`,o=7,s=4,c=8,l=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,u=`#version 300 es
precision highp float;
uniform sampler2D uAntes;
uniform vec2 uGrade, uDe, uAte, uVel;
uniform float uForca, uDt, uHora;
out vec4 sai;
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade;
  vec2 t = 1.0 / uGrade;
  // a luz é levada pelo empurrão, espalha um pouco e apaga devagar
  vec2 v = texture(uAntes, uv).xy;
  vec4 c = texture(uAntes, uv - v * uDt * 0.35 / (uGrade * ${o}.0));
  vec4 perto = texture(uAntes, uv + vec2(t.x, 0.0)) + texture(uAntes, uv - vec2(t.x, 0.0)) + texture(uAntes, uv + vec2(0.0, t.y)) + texture(uAntes, uv - vec2(0.0, t.y));
  c = mix(c, perto * 0.25, 1.0 - exp(-uDt * 10.0));
  // a fumaça anda sozinha: vai com o empurrão, faz voltas e demora mais para sumir
  vec2 g = gl_FragCoord.xy * 0.085;
  vec2 volta = vec2(sin(g.y * 1.3 + uHora * 0.9 + sin(g.x * 0.7)) + 0.6 * sin(g.y * 2.9 - uHora * 1.3), sin(g.x * 1.2 - uHora * 0.8 + sin(g.y * 0.8)) + 0.6 * sin(g.x * 2.7 + uHora * 1.1)) * 26.0;
  vec2 daqui = uv - (v * 0.22 + volta + vec2(0.0, -16.0)) * uDt / (uGrade * ${o}.0);
  c.w = mix(texture(uAntes, daqui).w, perto.w * 0.25, 1.0 - exp(-uDt * 3.0)) * exp(-uDt * 1.25);
  c.xy *= exp(-uDt * 3.4);
  c.z *= exp(-uDt * 2.1);
  // o mouse anda em linha entre um quadro e outro, então a esteira não tem buraco
  vec2 p = gl_FragCoord.xy * ${o}.0;
  vec2 ab = uAte - uDe;
  float h = clamp(dot(p - uDe, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0);
  vec2 d = p - uDe - ab * h;
  float s = exp(-dot(d, d) / 1900.0) * uForca;
  c.xy = mix(c.xy, uVel, s);
  c.z += (1.0 - c.z) * s;
  c.w += (1.0 - c.w) * exp(-dot(d, d) / 3400.0) * uForca * 0.8;
  sai = c;
}`,d=`#version 300 es
precision highp float;
uniform sampler2D uCampo;
uniform vec2 uTela;
uniform int uColunas;
uniform float uTudo;
uniform vec4 uOnda[${s}];
const float L = 56.0;
void main() {
  vec2 a = vec2(gl_InstanceID % uColunas, gl_InstanceID / uColunas) * L;
  vec2 c = a + L * 0.5;
  float vivo = uTudo;
  for (int i = 0; i < 5; i++) {
    vec2 q = c + (i < 4 ? vec2(i & 1, i >> 1) * L - L * 0.5 : vec2(0.0));
    vec4 f = textureLod(uCampo, q / uTela, 3.0);
    vivo += step(0.0016, f.z + f.w);
  }
  for (int i = 0; i < ${s}; i++) {
    if (uOnda[i].w < 0.001) continue;
    float longe = length(c - uOnda[i].xy) - uOnda[i].z;
    float e = max(abs(longe) - L * 0.71, 0.0) / (34.0 + uOnda[i].z * 0.07);
    vivo += step(0.004, exp(-e * e * (longe < 0.0 ? 0.16 : 1.0)) * uOnda[i].w);
  }
  vec2 p = a + vec2(gl_VertexID & 1, gl_VertexID >> 1) * L;
  gl_Position = vivo > 0.0 ? vec4(p.x / uTela.x * 2.0 - 1.0, 1.0 - p.y / uTela.y * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 0.0, 1.0);
}`,f=`#version 300 es
precision highp float;
uniform sampler2D uPapel, uGrao, uCampo;
uniform vec2 uTela, uTexel;
uniform float uDpr, uHora, uClaro;
uniform vec4 uOnda[${s}];
out vec4 cor;
float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f *= f * (3.0 - 2.0 * f);
  return mix(mix(acaso(i), acaso(i + vec2(1.0, 0.0)), f.x), mix(acaso(i + vec2(0.0, 1.0)), acaso(i + 1.0), f.x), f.y);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 uv = p / uTela;
  vec4 f = texture(uCampo, uv);
  float alto = f.w;
  vec2 rampa = vec2(texture(uCampo, uv + vec2(uTexel.x * 1.5, 0.0)).w - texture(uCampo, uv - vec2(uTexel.x * 1.5, 0.0)).w, texture(uCampo, uv + vec2(0.0, uTexel.y * 1.5)).w - texture(uCampo, uv - vec2(0.0, uTexel.y * 1.5)).w);
  // as dobras escorregam com o empurrão e contornam o relevo; a onda passa por baixo delas
  vec2 anda = f.xy * 0.017 + rampa * 46.0;
  for (int i = 0; i < ${s}; i++) {
    if (uOnda[i].w < 0.001) continue;
    vec2 r = p - uOnda[i].xy;
    float longe = length(r);
    float e = (longe - uOnda[i].z) / (34.0 + uOnda[i].z * 0.07);
    float g = exp(-e * e * (e < 0.0 ? 0.3 : 1.0)) * uOnda[i].w;
    anda += r / max(longe, 1.0) * g * 15.0;
  }
  vec2 q = p - anda;
  float escala = max(uTela.x / 1920.0, uTela.y / 1200.0);
  vec2 folha = (q - uTela * 0.5) / (vec2(1920.0, 1200.0) * escala) + 0.5;
  float v = texture(uPapel, folha).r;
  // retícula: pontinhos de impressão que só aparecem nas manchas mais escuras
  float mancha = texture(uPapel, folha * 0.5 + 0.21, 4.5).r;
  float trama = cos((q.x + q.y) * 0.785) * cos((q.x - q.y) * 0.785);
  v += trama * 0.055 * smoothstep(0.2, 0.13, mancha);
  vec4 g = texture(uGrao, q / 220.0);
  v = mix(v, g.r, g.a);
  float base = mix(0.1059 + v * 0.1, 0.8958 - v * 0.25, uClaro);
  // fumaça: fios que sobem e se enrolam, desenhados com a mesma retícula do papel
  float veu = 0.0;
  if (alto > 0.01) {
    vec2 s = q * 0.0098 + vec2(uHora * 0.07, uHora * 0.3);
    vec2 w = vec2(ruido(s * 1.4 + 7.0), ruido(s * 1.4 - 3.0)) - 0.5;
    float fio = ruido(s + w * 2.2) * 0.6 + ruido(s * 2.4 + w * 3.4 + 11.0) * 0.4;
    veu = smoothstep(0.0, 0.9, alto) * smoothstep(0.16, 0.86, fio + alto * 0.22) * (0.78 + 0.22 * trama);
  }
  base += (veu * 0.014 + (rampa.x * 0.6 - rampa.y) * 0.01) * mix(1.0, -1.7, uClaro);
  cor = vec4(base * mix(vec3(1.0, 0.997, 0.992), vec3(1.0, 1.0, 0.996), uClaro), 1.0);
}`,p=`#version 300 es
precision highp float;
uniform sampler2D uCampo;
uniform vec2 uTela;
uniform ivec2 uGrade;
uniform float uDpr;
uniform vec4 uOnda[${s}];
out float vA;
out float vR;
float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  ivec2 celula = ivec2(gl_VertexID % uGrade.x, gl_VertexID / uGrade.x);
  vec2 c = (vec2(celula) + 0.5) * ${o}.0;
  vec4 f = texelFetch(uCampo, celula, 0);
  float v = f.z;
  vec2 anda = f.xy * 0.011;
  for (int i = 0; i < ${s}; i++) {
    if (uOnda[i].w < 0.001) continue;
    vec2 r = c - uOnda[i].xy;
    float longe = length(r);
    // a frente da onda é curta; atrás dela os pontos apagam aos poucos
    float e = (longe - uOnda[i].z) / (26.0 + uOnda[i].z * 0.07);
    float g = exp(-e * e * (e < 0.0 ? 0.16 : 1.0)) * uOnda[i].w;
    v += g;
    anda += r / max(longe, 1.0) * g * 9.0;
  }
  // cada ponto acende um pouco antes ou depois do vizinho, sempre crescendo e sumindo aos poucos
  float comeco = acaso(vec2(celula)) * 0.5;
  float t = smoothstep(comeco, comeco + 0.5, v);
  vA = t * 0.5;
  vR = (0.35 + 0.98 * t) * uDpr;
  gl_PointSize = 2.0 * vR + 2.0;
  vec2 q = c + anda;
  gl_Position = t > 0.02 ? vec4(q.x / uTela.x * 2.0 - 1.0, 1.0 - q.y / uTela.y * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 0.0, 1.0);
}`,m=`#version 300 es
precision highp float;
in float vA;
in float vR;
uniform float uClaro;
out vec4 cor;
void main() {
  float d = length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0);
  cor = vec4(mix(vec3(0.96, 0.94, 0.91), vec3(0.12), uClaro), 1.0) * vA * mix(1.0, 1.25, uClaro) * clamp(vR + 0.5 - d, 0.0, 1.0);
}`,h=[],g=(e,t,n=1)=>h.forEach(r=>r(e,t,n)),_=e=>h.push(e),v=(e,t)=>t*1.12*(1-Math.exp(-e*.6)),y=matchMedia(`(prefers-reduced-motion: reduce)`),b=null;addEventListener(`pointerdown`,e=>b=e.button===0?{x:e.clientX,y:e.clientY}:null,{capture:!0}),addEventListener(`pointercancel`,()=>b=null,{capture:!0}),addEventListener(`pointerup`,e=>{b&&!y.matches&&Math.hypot(e.clientX-b.x,e.clientY-b.y)<7&&!getSelection()?.toString()&&g(e.clientX,e.clientY),b=null},{capture:!0});async function x(h){let g=h.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!g||!(g.getExtension(`EXT_color_buffer_float`)||g.getExtension(`EXT_color_buffer_half_float`)))return;let b=g;t(b);let x=b.getExtension(`KHR_parallel_shader_compile`);function S(e,t){let n=b.createProgram();for(let[r,i]of[[b.VERTEX_SHADER,e],[b.FRAGMENT_SHADER,t]]){let e=b.createShader(r);b.shaderSource(e,i),b.compileShader(e),b.attachShader(n,e)}return b.linkProgram(n),{p:n,u:{}}}let C=[S(l,u),S(d,f),S(p,m)];for(;x&&!b.isContextLost()&&!C.every(({p:e})=>b.getProgramParameter(e,x.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,24));for(let{p:e,u:t}of C){if(!b.getProgramParameter(e,b.LINK_STATUS))return;for(let n=b.getProgramParameter(e,b.ACTIVE_UNIFORMS)-1;n>=0;n--){let r=b.getActiveUniform(e,n).name.replace(`[0]`,``);t[r]=b.getUniformLocation(e,r)}}let[w,T,E]=C;b.bindVertexArray(b.createVertexArray()),b.blendFunc(b.ONE,b.ONE_MINUS_SRC_ALPHA),b.clearColor(0,0,0,0);let D=2;function O(e,t,n=!1){let r=b.createTexture(),i=new Image;return i.onload=()=>{b.bindTexture(b.TEXTURE_2D,r),b.texImage2D(b.TEXTURE_2D,0,n?b.R8:b.RGBA,n?b.RED:b.RGBA,b.UNSIGNED_BYTE,i),b.generateMipmap(b.TEXTURE_2D);for(let e of[b.TEXTURE_WRAP_S,b.TEXTURE_WRAP_T])b.texParameteri(b.TEXTURE_2D,e,t);b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR_MIPMAP_LINEAR),L=!0,--D||J()},i.src=e,r}let k=O(a,b.MIRRORED_REPEAT,!0),A=O(i,b.REPEAT),j=1,M=1,N=1,P=1,F=0,I=0,L=!0,R=[];function z(){j=h.clientWidth,M=h.clientHeight,N=Math.min(devicePixelRatio||1,2)*P,h.width=Math.round(j*N),h.height=Math.round(M*N),L=!0;let[e,t]=[Math.ceil(j/o),Math.ceil(M/o)];if(e!==F||t!==I){[F,I]=[e,t];for(let e of R.splice(0))b.deleteTexture(e.tex),b.deleteFramebuffer(e.fb);for(let r=0;r<2;r++){let r=b.createTexture();b.bindTexture(b.TEXTURE_2D,r),b.texStorage2D(b.TEXTURE_2D,4,b.RGBA16F,e,t);for(let e of[b.TEXTURE_WRAP_S,b.TEXTURE_WRAP_T])b.texParameteri(b.TEXTURE_2D,e,b.CLAMP_TO_EDGE);b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR_MIPMAP_NEAREST),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR);let i=b.createFramebuffer();b.bindFramebuffer(b.FRAMEBUFFER,i),b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,r,0),n(b,r,4),R.push({tex:r,fb:i})}}}let B={x:0,y:0,x0:0,y0:0,vx:0,vy:0,dentro:!1},V=0,H=0,U=[],W=new Float32Array(16),G=!1,K=0,q=0;function J(){G||D||(G=!0,K=0,requestAnimationFrame(X))}let Y=e(e=>{P=e,z()},J);function X(e){Y.comeca(e,K);let t=K?Math.min(.034,Math.max(.001,(e-K)/1e3)):1/120;K=e;let n=Math.hypot(j,M);W.fill(0);for(let e=U.length-1;e>=0;e--){let r=U[e];r.t+=t;let i=v(r.t,n),a=Math.min(1,Math.max(0,(1.02-i/n)/.62)),o=.95*r.forca*a*a*(3-2*a)*Math.min(1,r.t*9);r.t>.5&&o<=.01?U.splice(e,1):W.set([r.x,r.y,i,o],e*4)}let[r,i]=[B.x-B.x0,B.y-B.y0],a=Math.hypot(r,i),o=0;if(B.dentro&&a>.01&&a<500){let e=1-Math.exp(-t*20);B.vx+=(Math.max(-2200,Math.min(2200,r/t))-B.vx)*e,B.vy+=(Math.max(-2200,Math.min(2200,i/t))-B.vy)*e,o=1-Math.exp(-t*42*Math.min(1,a/t/800)),V=4.2}V-=t;let[s,l]=R,u=w.u;b.bindFramebuffer(b.FRAMEBUFFER,l.fb),b.viewport(0,0,F,I),b.disable(b.BLEND),b.useProgram(w.p),b.bindTexture(b.TEXTURE_2D,s.tex),b.uniform2f(u.uGrade,F,I),b.uniform2f(u.uDe,B.x0,B.y0),b.uniform2f(u.uAte,B.x,B.y),b.uniform2f(u.uVel,B.vx,B.vy),b.uniform1f(u.uForca,o),b.uniform1f(u.uDt,t),b.uniform1f(u.uHora,H=(H+t)%1e3),b.drawArrays(b.TRIANGLES,0,3),R.reverse(),B.x0=B.x,B.y0=B.y,b.bindFramebuffer(b.FRAMEBUFFER,null),b.viewport(0,0,h.width,h.height);let d=U.length>0||V>0,f=T.u;b.useProgram(T.p),[R[0].tex,k,A].forEach((e,t)=>{b.activeTexture(b.TEXTURE0+t),b.bindTexture(b.TEXTURE_2D,e)}),b.activeTexture(b.TEXTURE0),b.generateMipmap(b.TEXTURE_2D),b.uniform1i(f.uCampo,0),b.uniform1i(f.uPapel,1),b.uniform1i(f.uGrao,2),b.uniform2f(f.uTela,j,M),b.uniform2f(f.uTexel,1/F,1/I),b.uniform1f(f.uDpr,N),b.uniform1f(f.uHora,H),b.uniform1f(f.uClaro,q),b.uniform4fv(f.uOnda,W);let p=Math.ceil(F/c);b.uniform1i(f.uColunas,p),b.uniform1f(f.uTudo,+!!L),b.drawArraysInstanced(b.TRIANGLE_STRIP,0,4,p*Math.ceil(I/c)),L=!1,d&&(b.enable(b.BLEND),b.useProgram(E.p),b.uniform2f(E.u.uTela,j,M),b.uniform2i(E.u.uGrade,F,I),b.uniform1f(E.u.uDpr,N),b.uniform1f(E.u.uClaro,q),b.uniform4fv(E.u.uOnda,W),b.drawArrays(b.POINTS,0,F*I)),!D&&!h.classList.contains(`pronto`)&&h.classList.add(`pronto`),d?requestAnimationFrame(X):G=!1,Y.acaba(d)}z(),new ResizeObserver(()=>{z(),J()}).observe(h),r(e=>{q=e,L=!0,J()}),addEventListener(`pointermove`,e=>{e.pointerType!==`mouse`||y.matches||(B.dentro||([B.x0,B.y0]=[e.clientX,e.clientY]),[B.x,B.y,B.dentro]=[e.clientX,e.clientY,!0],J())}),document.documentElement.addEventListener(`pointerleave`,()=>B.dentro=!1),h.addEventListener(`webglcontextlost`,()=>h.classList.remove(`pronto`)),_((e,t,n=1)=>{y.matches||(U.unshift({x:e,y:t,t:0,forca:n}),U.length=Math.min(U.length,s),J())})}export{a,v as i,x as n,g as r,_ as t};