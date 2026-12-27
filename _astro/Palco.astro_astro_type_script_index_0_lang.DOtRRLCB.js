import{n as e,t}from"./aparece.B8kJb5D9.js";import{t as n}from"./folha.D0eEQFIY.js";import{a as r,i,r as a,t as o}from"./fundo.B2FcKo7p.js";import{i as s,r as c,t as l}from"./folego.DxJrmBwH.js";import{t as u}from"./tema.1pAT-eKm.js";import{n as d}from"./idioma.2Bg6S8Fd.js";var f=`#version 300 es
in vec2 a;
uniform vec2 uTela, uCentro, uTam;
uniform float uRot, uFolga, uCurva, uDobra;
out vec2 vP;
void main() {
  vec2 p = a * (uTam + 2.0 * uFolga);
  vP = p;
  vec2 n = clamp(p / (uTam * 0.5), -1.2, 1.2);
  p.y *= 1.0 + uCurva * (1.0 - n.x * n.x);
  p.x *= 1.0 + uCurva * 0.45 * (1.0 - n.y * n.y);
  p.y += uDobra * uTam.y * (n.x * n.x - 0.33);
  float s = sin(uRot), c = cos(uRot);
  vec2 q = uCentro + vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  gl_Position = vec4(q.x / uTela.x * 2.0 - 1.0, 1.0 - q.y / uTela.y * 2.0, 0.0, 1.0);
}`,p=`#version 300 es
precision highp float;
in vec2 vP;
uniform vec2 uTam, uMouse;
uniform vec3 uCor, uTinta;
uniform float uRaio, uAberra, uHalo, uPronta, uVideo;
uniform sampler2D uImg, uVid;
out vec4 cor;
float caixa(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
vec3 ler(vec2 uv) {
  if (uVideo > 0.999) return texture(uVid, uv).rgb;
  vec3 c = mix(uCor, texture(uImg, uv, -0.5).rgb, uPronta);
  return uVideo > 0.001 ? mix(c, texture(uVid, uv).rgb, uVideo) : c;
}
void main() {
  float d = caixa(vP, uTam * 0.5, uRaio);
  float aa = max(fwidth(d), 0.001);
  float dentro = clamp(0.5 - d / aa, 0.0, 1.0);
  vec2 uv = vP / uTam + 0.5;
  vec2 o = vec2(0.0, uAberra) + (uv - 0.5) * abs(uAberra) * 0.9;
  vec3 c = ler(uv);
  if (abs(uAberra) > 0.0002) c = vec3(ler(uv + o).r, c.g, ler(uv - o).b);
  // vidro: as beiradas perdem um pouco de luz
  vec2 n = vP / (uTam * 0.5);
  c *= 1.0 - 0.13 * smoothstep(0.74, 1.05, length(n * n));
  float anel = smoothstep(aa * 1.4, 0.0, abs(d - 7.5) - 0.8) * uHalo;
  vec2 m = vP - uMouse;
  anel *= 0.3 + 0.9 * exp(-dot(m, m) / (uTam.y * uTam.y * 0.22));
  float t = dentro;
  cor = vec4(clamp(c, 0.0, 1.0) * t + uTinta * anel * (1.0 - t), max(t, anel * (1.0 - t)));
}`,m=`#version 300 es
in vec3 a;
in vec3 n;
in float f;
uniform mat3 uGiro;
uniform vec2 uTela, uCentro;
uniform float uLado;
out vec3 vN;
out vec2 vUv;
out float vF;
void main() {
  vec3 q = uGiro * a;
  vN = uGiro * n;
  vUv = vec2(a.x + 0.5, 0.5 - a.y);
  vF = f;
  float w = 1.0 - q.z * 0.32;
  vec2 c = vec2(uCentro.x / uTela.x * 2.0 - 1.0, 1.0 - uCentro.y / uTela.y * 2.0);
  gl_Position = vec4(c * w + q.xy * uLado * 2.0 / uTela, 0.0, w);
}`,ee=`#version 300 es
precision highp float;
in vec3 vN;
in vec2 vUv;
in float vF;
uniform sampler2D uImg;
uniform vec3 uCor;
uniform vec2 uLuz;
uniform float uPronta;
out vec4 cor;
// um estúdio simples: janela grande no alto e um filete de cada lado
vec3 estudio(vec3 r) {
  float janela = smoothstep(0.25, 0.75, r.y + r.x * 0.25);
  float filete = smoothstep(0.72, 0.96, r.x) * 0.75 + smoothstep(0.8, 0.98, -r.x) * 0.45;
  return vec3(0.05, 0.047, 0.045) + janela * vec3(0.98, 0.95, 0.9) + filete * vec3(0.8, 0.82, 0.86);
}
void main() {
  vec3 n = normalize(vN);
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float fres = 0.04 + 0.96 * pow(1.0 - clamp(n.z, 0.0, 1.0), 4.0);
  vec3 base = mix(uCor, texture(uImg, vUv).rgb, uPronta);
  // reflexo que corre pela frente quando a peça inclina ou o mouse passa por cima
  float faixa = vUv.x * 0.8 + vUv.y * 0.6 - 0.1 - n.x * 2.4 + n.y * 1.2 - uLuz.x * 0.42 - uLuz.y * 0.3;
  float brilho = smoothstep(0.34, 0.3, abs(faixa)) * 0.09 + smoothstep(0.05, 0.02, abs(faixa - 0.46)) * 0.07;
  vec3 frente = base * (0.9 + 0.1 * n.z) + brilho + estudio(r) * fres * 0.6;
  vec3 lado = base * 0.32 + estudio(r) * (0.3 + 0.55 * fres);
  cor = vec4(mix(lado, frente, vF), 1.0);
}`,h=28,te=14;function g(){let e=.11,t=.075,n=.022,r=[];for(let e=0;e<4;e++){let t=(e===0||e===3?1:-1)*.39,n=(e<2?1:-1)*.39;for(let i=0;i<=9;i++){let a=(e+i/9)*Math.PI/2;r.push([t,n,Math.cos(a),Math.sin(a)])}}let i=[],a=[],o=r.length,s=[[n,t,0,1,1],[n,t,.38,.92,0],[0,.053,.95,.3,0],[0,-.053,.95,-.3,0],[n,-.075,.38,-.92,0],[n,-.075,0,-1,0]];for(let[t,n,a,o,c]of s)for(let[s,l,u,d]of r)i.push(s+u*(e-t),l+d*(e-t),n,u*a,d*a,o,c);for(let e=0;e<s.length-1;e++)for(let t=0;t<o;t++){let n=(t+1)%o,[r,i,s,c]=[e*o+t,e*o+n,(e+1)*o+t,(e+1)*o+n];a.push(r,s,i,i,s,c)}for(let[e,n,r,c]of[[0,t,1,1],[s.length-1,-.075,-1,0]]){let t=i.length/7;i.push(0,0,n,0,0,r,c);for(let n=0;n<o;n++){let i=(n+1)%o;r>0?a.push(t,e*o+n,e*o+i):a.push(t,e*o+i,e*o+n)}}return{v:new Float32Array(i),ind:new Uint16Array(a)}}function _(e){let t=e.getContext(`webgl2`,{antialias:devicePixelRatio<1.8,alpha:!0,premultipliedAlpha:!0,depth:!1,powerPreference:`high-performance`});if(!t)return null;let n=t.getExtension(`KHR_parallel_shader_compile`);function r(e,n,r){let i=t.createProgram();for(let[r,a]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,n]]){let e=t.createShader(r);t.shaderSource(e,a),t.compileShader(e),t.attachShader(i,e)}return r.forEach((e,n)=>t.bindAttribLocation(i,n,e)),t.linkProgram(i),{p:i,u:{}}}let i=r(f,p,[`a`]),a=r(m,ee,[`a`,`n`,`f`]),o=!1,s=(async()=>{for(;n&&!t.isContextLost()&&![i,a].every(({p:e})=>t.getProgramParameter(e,n.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,12));for(let{p:e,u:n}of[i,a]){if(!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e)||`shader`);for(let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS)-1;r>=0;r--){let i=t.getActiveUniform(e,r).name.replace(`[0]`,``);n[i]=t.getUniformLocation(e,i)}}o=!0})(),c=t.createVertexArray();t.bindVertexArray(c);let l=new Float32Array(870),u=[];for(let e=0;e<=te;e++)for(let t=0;t<=h;t++){let n=e*29+t;l.set([t/h-.5,e/te-.5],n*2),t<h&&e<te&&u.push(n,n+1,n+h+1,n+1,n+h+2,n+h+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(u),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let d=t.createVertexArray();t.bindVertexArray(d);let _=g();t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,_.v,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,_.ind,t.STATIC_DRAW);for(let[e,n,r]of[[0,3,0],[1,3,12],[2,1,24]])t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,28,r);t.bindVertexArray(null),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0),t.frontFace(t.CCW);let v=t.getExtension(`EXT_texture_filter_anisotropic`);function y(){let e=t.createTexture();t.bindTexture(t.TEXTURE_2D,e),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4));for(let e of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,e,t.CLAMP_TO_EDGE);return t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),{tex:e,pronta:0,carregou:!1}}function b(e,n){t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),v&&t.texParameterf(t.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,8),e.carregou=!0}let x=y();function S(e){t.bindTexture(t.TEXTURE_2D,x.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e)}let C=1,w=1,T=1,E=1;function ne(t,n){C=t,w=n,T=Math.min(devicePixelRatio||1,2)*E,e.width=Math.round(t*T),e.height=Math.round(n*T)}function D(e){E=e,ne(C,w)}function O(n){if(!o)return;t.viewport(0,0,e.width,e.height),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(i.p),t.bindVertexArray(c);let r=i.u;t.uniform2f(r.uTela,C,w),t.uniform1i(r.uImg,0),t.uniform1i(r.uVid,1),t.uniform3f(r.uTinta,n.tinta[0],n.tinta[1],n.tinta[2]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,x.tex),t.activeTexture(t.TEXTURE0);for(let e of n.cartoes)t.bindTexture(t.TEXTURE_2D,e.img.tex),t.uniform2f(r.uCentro,e.x,e.y),t.uniform2f(r.uTam,e.w,e.h),t.uniform1f(r.uRot,e.rot),t.uniform1f(r.uFolga,e.halo>.004?14:2),t.uniform1f(r.uCurva,e.curva),t.uniform1f(r.uDobra,e.dobra),t.uniform1f(r.uAberra,e.aberra),t.uniform1f(r.uHalo,e.halo),t.uniform2f(r.uMouse,e.mx,e.my),t.uniform1f(r.uRaio,Math.min(18,e.w*.034)),t.uniform3f(r.uCor,e.cor[0],e.cor[1],e.cor[2]),t.uniform1f(r.uPronta,e.img.pronta),t.uniform1f(r.uVideo,e.video),t.drawElements(t.TRIANGLES,u.length,t.UNSIGNED_SHORT,0);if(n.pecas.length){t.useProgram(a.p),t.bindVertexArray(d),t.enable(t.CULL_FACE);let e=a.u;t.uniform2f(e.uTela,C,w),t.uniform1i(e.uImg,0);for(let r of n.pecas){let[n,i,a,o,s,c]=[Math.sin(r.tx),Math.cos(r.tx),Math.sin(r.ty),Math.cos(r.ty),Math.sin(-r.rot),Math.cos(-r.rot)];t.uniformMatrix3fv(e.uGiro,!1,[c*o-s*n*a,s*o+c*n*a,-i*a,-s*i,c*i,n,c*a+s*n*o,s*a-c*n*o,i*o]),t.bindTexture(t.TEXTURE_2D,r.img.tex),t.uniform2f(e.uCentro,r.x,r.y),t.uniform1f(e.uLado,r.lado),t.uniform2f(e.uLuz,r.luz[0],r.luz[1]),t.uniform3f(e.uCor,r.cor[0],r.cor[1],r.cor[2]),t.uniform1f(e.uPronta,r.img.pronta),t.drawElements(t.TRIANGLES,_.ind.length,t.UNSIGNED_SHORT,0)}t.disable(t.CULL_FACE)}t.bindVertexArray(null)}return{montado:s,medida:ne,afinar:D,pintar:O,novaTextura:y,porImagem:b,porQuadro:S}}var v=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),y=function(e){return`/`+e},b={},x={},S=function(e){return e.pathname.endsWith(`.css`)},C=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},w=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=y(t,n);let r=s(t),i=S(r);return C(b,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?x[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:v,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete x[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(x[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},{t:T,ir:E}=d(location.pathname),ne=e=>{let t=e.length===4?[...e.slice(1)].map(e=>e+e).join(``):e.slice(1);return[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255)},D=(e,t,n)=>Math.min(n,Math.max(t,e)),O=(e,t,n)=>e+(t-e)*n,k=(e,t,n)=>{let r=D((n-e)/(t-e),0,1);return r*r*(3-2*r)},A=class{p;alvo;k;c;v=0;constructor(e,t,n,r){this.p=e,this.alvo=t,this.k=n,this.c=r}anda(e,t=this.k,n=this.c){return this.v+=((this.alvo-this.p)*t-this.v*n)*e,this.p+=this.v*e,Math.abs(this.alvo-this.p)<4e-4&&Math.abs(this.v)<.002?(this.p=this.alvo,this.v=0,!1):!0}ja(e=this.alvo){this.p=this.alvo=e,this.v=0}};function j(r){let i=e=>r.querySelector(e),o=i(`.estagio`),s=i(`.roda`),l=i(`.foto`),d=l.querySelector(`img`),f=i(`.nome`),p=[...f.querySelectorAll(`i`)],m=i(`.cargo`),ee=i(`.titulo`),h=i(`.centro`),te=[...r.querySelectorAll(`.fita`)].map((e,t)=>({el:e,m:new A(0,0,150-t*19,21-t*1.6)})),g=i(`.ver-video`),v=i(`.saiba-mais`),y=i(`.ver-projeto`),b=i(`.nomes`),x=i(`.alvo`),S=[...r.querySelectorAll(`.nomes a`)],C=i(`.aviso`),j=document.querySelector(`.assinatura`),re=document.querySelector(`.menu`),M=document.querySelector(`.idioma`),N=JSON.parse(i(`[data-itens]`).textContent),P=N.length,F=matchMedia(`(prefers-reduced-motion: reduce)`);document.documentElement.classList.add(`com-roda`);let I=null,L=1,R=1,ie=1,z=24,B=!0,ae=1,oe=1,V={w0:1,w1:1,x0:0,x1:0,y0:0,y1:0,dx:0,dy:0,ang:0},H={lado:1,x0:0,x1:0,y0:0,y1:0,dx:0,dy:0,ang:0},U={x:0,y:0,w:1,h:1,lado:1,sobe:0},se=i(`.regua`),ce=0,le=0,ue=!1,de=NaN,W=e=>e<=1?e*ae:ae+(e-1)*oe,fe=e=>D(e<=ae?e/ae:1+(e-ae)/oe,0,P),G=()=>r.offsetTop,pe=[...h.querySelectorAll(`.t-linha span`)],me=[...h.querySelectorAll(`.t-nome span`)];function he(){h.style.removeProperty(`--nome`);let[e,t]=[me[0].clientWidth,Math.max(...me.map(e=>e.scrollWidth))];t>e&&h.style.setProperty(`--nome`,`${parseFloat(getComputedStyle(me[0]).fontSize)*(e-1)/t}px`),h.style.setProperty(`--linhas`,`1`);let n=Math.max(...pe.map(e=>e.scrollHeight));h.style.setProperty(`--linhas`,String(Math.max(2,Math.round(n/parseFloat(getComputedStyle(pe[1]).lineHeight)))))}function ge(){L=o.clientWidth,ie=o.clientHeight,R=se.offsetHeight||ie,z=parseFloat(getComputedStyle(o).paddingLeft),B=L/R>1.12&&(L>=760||R<=480),ae=R*.9,oe=Math.max(230,R*.34),r.style.height=`${W(P)+R*.3+ie}px`;let e=h.style;if(B){let t=Math.min(L,R*2.1);z+=(L-t)/2;let n=t*.045,r=L<700;V.w0=Math.min(t*.38,R*.72),V.w1=Math.min(t*(r?.5:.57),R*1.16),V.x0=z+V.w0/2,V.x1=z+V.w1/2,V.y0=V.y1=R*.5+(R<=480?22:0),V.dx=V.w0*.25,V.dy=Math.max(R*.475,V.w0*.76),V.ang=.62,H.lado=Math.min(R*.23,t*.122),H.x0=r?L+H.lado*2:L-z-H.lado*1.72,H.x1=r?H.x0:L-z-H.lado*.5,H.y0=H.y1=V.y0,H.dx=H.lado*1.28,H.dy=R*.385,H.ang=.78;let i=Math.min(innerWidth/100,R/50);U.w=parseFloat(getComputedStyle(l).width)||54.9*i,U.h=ie,U.lado=Math.max(U.w,U.h),U.sobe=Math.min(.035*U.lado,U.lado-U.h),ce=0,e.left=`${z+V.w0+n}px`,e.top=`${V.y0}px`;let a=r?L-z:H.x0-H.lado*.62,o=r?L-z:H.x1-H.lado*.66;e.width=`${Math.min(a-(z+V.w0+n),(o-(z+V.w1+n))/.86)-8}px`,he();let[s,c]=[V.x0-V.dx+V.w0*.41+18,H.x0+H.dx-H.lado*.57-18],u=Math.min(864,c-s);b.style.left=`${D(L/2,s+u/2,c-u/2)}px`,b.style.width=`${u}px`}else{V.w0=Math.min(L-2*z,R*.54)*.98,V.w1=Math.min(L-16,V.w0*1.12),H.lado=Math.min(R*.125,L*.28,230),e.width=`${L-2*z}px`,he();let[t,n]=[V.w0*.625,h.offsetHeight],r=R-62,i=t+n+H.lado*1.1,a=D((r-i)/4,12,R*.05),o=62+Math.max(4,(r-i-2*a)*.42);ce=(V.w1-V.w0)*.625+6,V.x0=V.x1=L/2,V.y0=o+t/2,V.y1=V.y0+(V.w1-V.w0)*.3125,V.dx=L*.9,V.dy=R*.04,V.ang=.3,H.x0=H.x1=L/2,H.y0=o+t+n+2*a+H.lado*.55,H.y1=H.y0+ce,H.dx=L*.44,H.dy=H.lado*.62,H.ang=.42,U.w=L,U.h=ee.offsetTop,U.lado=Math.max(U.w,U.h),U.sobe=D(.77*U.lado-U.h,0,.2*U.lado),e.left=`${z}px`,e.top=`${o+t+a}px`}U.x=U.w/2,le=Math.min(U.w/2,M.offsetLeft-14-re.offsetWidth/2-innerWidth/2),U.y=U.h/2,I?.medida(L,ie),xe=-1}let K=new A(0,0,62,11.4),q=new A(0,0,84,15),J=new A(0,0,130,20),_e=new A(0,0,380,17),Y=0,ve=!1,ye=!0,be=!0,xe=-1,Se=-1,X={x:-999,y:-999,dentro:!1},Ce={x:0,y:0},we=3,Te=[.96,.94,.91],Ee=()=>{if(!B)return 0;let e=K.p;return R*.045*(k(P-1,P,e)-k(.4,1,e)*(1-k(1,2,e)))*(1-q.p)};function De(e){let t=q.p,n=k(0,1,Math.abs(e)),r=1-.14*Math.min(1,Math.abs(K.v)/7);return B?{x:O(V.x0,O(V.x0,V.x1,t),1-n)-V.dx*e*e-t*n*L*.012,y:V.y0+Ee()+V.dy*e*(1+.07*t),rot:e*V.ang,escala:O(1,.7,n)*r}:{x:V.x0+V.dx*e*(1+.12*t),y:O(V.y0,V.y1,t)-V.dy*e*e,rot:-e*V.ang,escala:O(1,.8,n)*r}}function Oe(e){let t=q.p,n=1-k(.15,1,K.p);return B?{x:O(H.x0,H.x1,t)+H.dx*e*e+n*(L-H.x0+H.lado),y:H.y0+Ee()+H.dy*e,rot:-e*H.ang,escala:O(1,.8,Math.min(1,Math.abs(e)))}:{x:H.x0+H.dx*e,y:O(H.y0,H.y1,t)+H.dy*e*e+n*(R-H.y0+H.lado),rot:e*H.ang,escala:O(1,.8,Math.min(1,Math.abs(e)))}}function ke(){let e=K.p,t=Math.round(e*5e3)+q.p*1e6+(F.matches?.5:0);if(t!==xe){xe=t;let n=e>=1.04;if(l.style.visibility=n?`hidden`:`visible`,!n){let t=k(0,1,e),n=De(-e-1.25*k(.25,1,e)),r=O(1,V.w0*.625*1.12*n.escala/U.lado,t),i=n.x+(U.x-V.x0)*(1-t),a=n.y+(U.y-V.y0)*(1-t),o=(U.lado-U.w)/2*(1-t),s=U.sobe*(1-t),c=(U.lado-U.h-U.sobe)*(1-t),u=(U.lado-2*o)*r/U.w,f=(U.lado-s-c)*r/U.h,p=14*k(0,.4,e);l.style.transform=`translate(${i-U.x}px,${a-U.y}px) rotate(${n.rot}rad) scale(${u},${f})`,l.style.borderRadius=`${p/u}px / ${p/f}px`,d.style.transform=`scale(${1/u},${1/f}) translateY(${(c-s)/2*r}px) scale(${r})`}p.forEach((t,n)=>{let r=k(.015+n*.022,.2+n*.022,e);t.style.transform=r?`translateY(${-112*r}%)`:``}),f.style.visibility=e>.45?`hidden`:``;let r=k(.42,.72,e);j.style.setProperty(`--sobe`,`${(1-r)*110}%`),j.style.visibility=r>0?`visible`:``;let i=!B||e>(ue?.03:.07);(i!==ue||le!==de)&&([ue,de]=[i,le],re.style.setProperty(`--menu-x`,i?`0px`:`${le}px`));let a=1-k(0,.38,e);m.style.opacity=String(a),m.style.transform=`translateY(${-R*.09*(1-a)}px)`,m.style.visibility=a>.01?`visible`:`hidden`;let o=k(.5,1,e),s=q.p;h.style.opacity=String(o),h.style.visibility=o>.01?`visible`:`hidden`,h.style.transform=B?`translate(${(V.w1-V.w0)*s}px,calc(-50% + ${Ee()}px)) scale(${1-.14*s})`:`translateY(${ce*s}px)`,b.style.opacity=String(o*(1-D(s,0,1)))}for(let e of te)e.el.style.transform=`translateY(${-e.m.p*100/(P+1)}%)`}let Ae=()=>({tex:null,pronta:0,carregou:!1}),je=N.map(e=>({cor:ne(e.cor),corPeca:ne(e.corPeca),cartao:Ae(),peca:Ae()})),Me=()=>new Promise(e=>{let t=()=>Math.abs(K.v)<.5&&Math.abs(q.v)<.05?e():setTimeout(t,50);t()});async function Ne(e,t,n,r=!1){if(e.carregou)return;let i;try{i=await createImageBitmap(await(await fetch(t)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{i=new Image,i.src=t,await i.decode()}await Me(),I.porImagem(e,i,n,r),`close`in i&&i.close(),Q()}let Pe=[],Fe=null,Ie=!1,Z=0;function Le(e){if(Pe[e])return Pe[e];let t=document.createElement(`video`);return t.muted=!0,t.loop=!0,t.playsInline=!0,t.preload=`auto`,t.src=N[e].video,t.addEventListener(`error`,()=>{N[e].video=``,ze()===e&&(q.alvo&&Ve(),He(e))}),Pe[e]=t}function Re(e){let t=t=>`requestVideoFrameCallback`in e?e.requestVideoFrameCallback(t):requestAnimationFrame(t),n=()=>{Fe===e&&(e.readyState>1&&(Ie=!0,Q()),t(n))};t(n)}let ze=()=>D(Math.round(K.p),0,P)-1;function Be(){let e=ze();if(e<0||q.alvo||!N[e].video)return;q.alvo=1,F.matches&&q.ja();let t=Le(e);Fe=t,Z=0,t.currentTime=0,t.play().catch(()=>{}),Re(t),o.classList.add(`aberta`),g.classList.add(`fecha`),g.setAttribute(`aria-label`,`${T(`Fechar o vídeo`,`Close the video`)}: ${N[e].nome}`),x.setAttribute(`aria-label`,`${T(`Fechar o vídeo`,`Close the video`)}: ${N[e].nome}`),Q()}function Ve(){q.alvo&&(q.alvo=0,F.matches&&q.ja(),o.classList.remove(`aberta`),g.classList.remove(`fecha`),He(ze()),Q())}function He(e){if(e<0)return;g.setAttribute(`aria-label`,`${T(`Ver o vídeo`,`Watch the video`)}: ${N[e].nome}`),x.setAttribute(`aria-label`,`${T(`Ver o vídeo`,`Watch the video`)}: ${N[e].nome}`),g.hidden=!N[e].video,x.classList.toggle(`sem-video`,!N[e].video),v.href=E(`/${N[e].slug}/`),v.setAttribute(`aria-label`,`${T(`Saiba mais`,`Learn more`)}: ${N[e].nome}`);let{projeto:t}=N[e];y.classList.toggle(`sem`,!t),t&&(y.href=t,y.setAttribute(`aria-label`,T(`Ver o projeto ${N[e].nome}, em outra aba`,`View ${N[e].nome}, in a new tab`)))}let Ue=1,We=0,Ge=0,Ke=!1,qe=0,Je=()=>document.documentElement.matches(`.trocando, .coberta, .chegando`);function Ye(){let e=scrollY-G();e!==We&&(Ue=e>We?1:-1),We=e,Y=fe(e);let t=qe;if(qe=e-W(P),qe!==t&&Math.max(qe,t)>0&&Q(),!(Math.abs(e-W(K.alvo))<1.5)){if(q.alvo&&Math.abs(Y-Math.round(K.p))>.07&&Ve(),Je())Xe(Math.round(Y));else{let e=Y-Math.round(Y);K.alvo=Math.round(Y)+Math.sign(e)*.5*Math.abs(2*e)**1.5}clearTimeout(Ge),Ge=window.setTimeout(Ze,130),Q()}}function Xe(e){K.ja(e),te.forEach(t=>t.m.ja(e))}function Ze(){if(Ke||ve){Ge=window.setTimeout(Ze,130);return}if(scrollY-G()>W(P)+2){K.alvo=P,Q();return}let e=D(Ue>0?Math.ceil(Y-.12):Math.floor(Y+.12),0,P);K.alvo=e,Qe(W(e)),Q()}function Qe(e){Math.abs(scrollY-G()-e)<1||(We=e,Y=fe(e),scrollTo({top:G()+e,behavior:`instant`}))}function $e(e){let t=D(e,0,P);q.alvo&&t!==Math.round(K.p)&&Ve(),Ue=t>K.p?1:-1,K.alvo=t,clearTimeout(Ge),Qe(W(t)),Q()}let et=!1,tt=0;function Q(){!et&&be&&(et=!0,tt=0,requestAnimationFrame(rt))}let nt=c(e=>I?.afinar(e),Q);function rt(e){if(!be){et=!1;return}nt.comeca(e,tt);let t=tt?D((e-tt)/1e3,.001,.034):1/120;tt=e;let n=!1;if(F.matches)K.ja(Math.round(K.alvo)),q.ja(),te.forEach(e=>e.m.ja(K.p));else{n=K.anda(t,ve?190:void 0,ve?25:void 0)||n,n=q.anda(t)||n,n=_e.anda(t)||n;for(let e of te)e.m.alvo=K.p,n=e.m.anda(t)||n}let r=n||K.p<.3;r!==ye&&o.classList.toggle(`solta`,ye=r);let i=ze();i!==Se&&(Se=i,S.forEach((e,t)=>e.classList.toggle(`na-frente`,t===i)),He(i),o.classList.toggle(`na-foto`,i<0),i>=0&&(C.textContent=`${N[i].nome}, ${i+1} ${T(`de`,`of`)} ${P}`));let a=i+1-K.p,s=De(a),c=O(V.w0,V.w1,q.p)*+s.escala,l=c*.625,[u,d]=[Math.sin(-s.rot),Math.cos(-s.rot)],[f,p]=[X.x-s.x,X.y-s.y],[m,ee]=[f*d-p*u,f*u+p*d],h=X.dentro&&i>=0&&Math.abs(m)<c/2+6&&Math.abs(ee)<l/2+6;J.alvo=h&&!q.alvo?1:0,n=J.anda(t)||n;let g=Oe(a),[_,v]=[(X.x-g.x)/(H.lado*.54),(X.y-g.y)/(H.lado*.54)],[y,b]=X.dentro&&i>=0&&Math.abs(a)<.1&&Math.abs(_)<1&&Math.abs(v)<1?[_,v]:[0,0];Ce.x+=(y-Ce.x)*Math.min(1,t*9),Ce.y+=(b-Ce.y)*Math.min(1,t*9),Math.abs(y-Ce.x)+Math.abs(b-Ce.y)>.004&&(n=!0),Fe&&(Ie&&Fe.readyState>=2?(I?.porQuadro(Fe),Ie=!1,q.alvo&&(Z=Math.min(1,Z+t*9))):q.alvo&&Z>0&&(Z=Math.min(1,Z+t*9)),!q.alvo&&q.p<.12&&(Z=Math.max(0,Z-t*5),n=!0,Z||(Fe.pause(),Fe=null))),we&&(we--,n=!0);let w=[],E=[],[ne,A]=[D(K.v*.021,-.13,.13),D(K.v*.0017,-.012,.012)],j=[...N.keys()].map(e=>({j:e,k:e+1-K.p})).filter(e=>Math.abs(e.k)<2.1);j.sort((e,t)=>Math.abs(t.k)-Math.abs(e.k));let re=B?0:F.matches?+(qe>8):k(0,R*.15,qe);for(let{j:e,k:r}of j){let a=De(r),o=e===i,s=o?q.p:0,c=O(V.w0,V.w1,s)*a.escala,l=je[e];for(let e of[l.cartao,l.peca])e.carregou&&e.pronta!==1&&(e.pronta=Je()?1:Math.min(1,e.pronta+t*4),n=!0);w.push({x:a.x,y:a.y,w:c,h:c*.625,rot:a.rot,curva:.045+.03*(o?J.p:0)-.012*s,dobra:B?-ne:0,aberra:A,halo:o?J.p:0,mx:m,my:ee,cor:l.cor,img:l.cartao,video:o?Z:0});let u=Oe(r<0?r-re*1.2:r),[d,f]=o?[Ce.x,Ce.y]:[0,0];E.push({x:u.x,y:u.y,lado:H.lado*u.escala*(o?1-.3*_e.p:1),rot:u.rot,tx:D(K.v*.075,-.95,.95)+.05+f*.05+(o?_e.p*.9:0),ty:d*.05-.065,luz:[d,f],cor:l.corPeca,img:l.peca})}if(ke(),I?.pintar({cartoes:w,pecas:E,tinta:Te}),!n||Math.abs(K.v)<.3){let e=O(V.w0,V.w1,q.alvo),t=O(V.x0,V.x1,q.alvo),n=O(V.y0+Ee(),V.y1,q.alvo);x.style.width=`${e}px`,x.style.height=`${e*.625}px`,x.style.transform=`translate(${t-e/2}px,${n-e*.3125}px)`,x.style.visibility=i>=0?`visible`:`hidden`}n?requestAnimationFrame(rt):(et=!1,ot(i)),nt.acaba(n)}let it=-1,at=0;function ot(e){e===it||e<0||(it=e,clearTimeout(at),navigator.connection?.saveData||(at=window.setTimeout(()=>ze()===e&&N[e].video&&Le(e),450)))}let $={x:0,y:0,q:0,andou:0,toque:!1},st=!1;o.addEventListener(`pointerdown`,e=>{st=!1,e.button!==0||K.p<.5||e.target.closest(`.centro,.nomes`)||($={x:e.clientX,y:e.clientY,q:Y,andou:0,toque:e.pointerType!==`mouse`},ve=!0)}),addEventListener(`pointermove`,e=>{if(e.pointerType===`mouse`){let t=o.getBoundingClientRect(),[n,r]=[e.clientX-t.left,e.clientY-t.top];X.dentro=r>=0&&r<=R,X.x=n,X.y=r,be&&K.p>.5&&Q()}if(!ve)return;let t=B?e.clientY-$.y:e.clientX-$.x;if($.andou=Math.max($.andou,Math.hypot(e.clientX-$.x,e.clientY-$.y)),$.andou<6||$.toque&&B)return;st=!0,o.classList.add(`puxando`),q.alvo&&Ve();let n=D($.q-t/(B?V.dy:V.dx),.51,P);Ue=n>Y?1:-1,Qe(W(n)),Y=n,K.alvo=n,Q()});let ct=e=>{if(!ve)return;if(ve=!1,o.classList.remove(`puxando`),st){Ze();return}if(e.type===`pointercancel`||$.andou>6||e.target.closest?.(`a,button`))return;let t=o.getBoundingClientRect(),[n,r]=[e.clientX-t.left,e.clientY-t.top];for(let e of[-1,1,0]){let t=Math.round(K.p)+e;if(t<1||t>P)continue;let i=De(e),a=Oe(e),o=Math.hypot(n-a.x,r-a.y)<H.lado*a.escala*.62;if(!(!o&&Math.hypot(n-i.x,r-i.y)>V.w0*i.escala*.45)){o&&(_e.v=13),e?$e(t):q.alvo?Ve():Be();return}}q.alvo&&Ve()};addEventListener(`pointerup`,ct),addEventListener(`pointercancel`,ct),document.documentElement.addEventListener(`pointerleave`,()=>X.dentro=!1);let lt=e=>{st||(e.detail||a(V.x0,V.y0),q.alvo?Ve():Be())};x.addEventListener(`click`,lt),g.addEventListener(`click`,lt),S.forEach((e,t)=>{let n=0;e.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&(n=window.setTimeout(()=>$e(t+1),60))}),e.addEventListener(`pointerleave`,()=>clearTimeout(n)),e.addEventListener(`focus`,()=>e.matches(`:focus-visible`)&&$e(t+1))}),addEventListener(`keydown`,e=>{!be||e.altKey||e.ctrlKey||e.metaKey||(e.key===`Escape`&&q.alvo&&(a(V.x1,V.y1),Ve()),K.alvo<.5||e.target.closest(`input,textarea`)||(e.key===`ArrowRight`&&$e(Math.round(K.alvo)+1),e.key===`ArrowLeft`&&$e(Math.max(1,Math.round(K.alvo)-1))))}),addEventListener(`touchstart`,()=>Ke=!0,{passive:!0});for(let e of[`touchend`,`touchcancel`])addEventListener(e,()=>Ke=!1,{passive:!0});addEventListener(`scroll`,Ye,{passive:!0}),new IntersectionObserver(e=>{be=e[e.length-1].isIntersecting,be?Q():(q.alvo&&Ve(),Fe?.pause(),Xe(Math.round(Y)),ke())}).observe(o),u(e=>{Te=[.96,.94,.91].map(t=>O(t,.12,e)),Q()}),new ResizeObserver(()=>{if(o.clientWidth===L&&o.clientHeight===ie&&se.offsetHeight===R)return;let e=scrollY-G()<W(P)+2;ge(),ut&&e&&Qe(W(Math.round(K.alvo))),Q()}).observe(o);let ut=!1;function dt(){ge(),ut=!0,We=scrollY-G(),Y=fe(We),Xe(Math.round(Y)),clearTimeout(Ge),Ge=window.setTimeout(Ze,130),ke(),Q()}dt(),document.fonts.status!==`loaded`&&document.fonts.ready.then(dt);async function ft(){I=_(s)??(await w(async()=>{let{criarPintorDePapel:e}=await import(`./roda-papel.CJ2868JD.js`);return{criarPintorDePapel:e}},[])).criarPintorDePapel(s);for(let e of je)for(let t of[e.cartao,e.peca])Object.assign(t,I.novaTextura());I.medida(L,ie);let t=e=>Math.abs(e+1-Math.max(1,K.p)),n=[...N.keys()].sort((e,n)=>t(e)-t(n)),r=V.w0*Math.min(devicePixelRatio||1,2)>1e3,i=e=>Promise.all([Ne(je[e].cartao,r?N[e].grande:N[e].pequeno,V.w1),Ne(je[e].peca,N[e].peca,H.lado,!0)]).catch(()=>{}),a=K.alvo>.5?3:1,o=Promise.all(n.slice(0,a).map(i));o.then(async()=>{document.documentElement.matches(`.chegando`)&&await e().then(()=>new Promise(e=>setTimeout(e,300)));for(let e of n.slice(a))await i(e)}),await I.montado,K.p||=.0012,we=3,Q(),a>1&&await o}n(t.then(ft))}var re=`/_astro/tinta.D2tILodf.webp`,M=7,N=4,P=16,F=18,I=290,L=`3.2`,R=2.8,ie=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,z=`#version 300 es
precision highp float;
uniform sampler2D uAntes;
uniform vec2 uGrade, uCanto, uDe, uAte, uVel;
uniform float uForca, uPerto, uLargo, uDt;
out vec4 sai;
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade;
  vec2 t = 1.0 / uGrade;
  vec4 c = texture(uAntes, uv - texture(uAntes, uv).xy * uDt * 0.35 / (uGrade * ${M}.0));
  vec4 perto = texture(uAntes, uv + vec2(t.x, 0.0)) + texture(uAntes, uv - vec2(t.x, 0.0)) + texture(uAntes, uv + vec2(0.0, t.y)) + texture(uAntes, uv - vec2(0.0, t.y));
  c = mix(c, perto * 0.25, 1.0 - exp(-uDt * 10.0));
  c.xy *= exp(-uDt * 3.4);
  c.z *= exp(-uDt * 2.2);
  // o mouse anda em linha entre um quadro e outro, então o rastro não tem buraco
  vec2 p = uCanto + gl_FragCoord.xy * ${M}.0;
  vec2 ab = uAte - uDe;
  vec2 d = p - uDe - ab * clamp(dot(p - uDe, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0);
  c.xy = mix(c.xy, uVel, exp(-dot(d, d) / 1900.0) * uForca);
  c.z += max(0.0, exp(-dot(d, d) / uLargo) * uPerto - c.z) * (1.0 - exp(-uDt * 22.0));
  sai = c;
}`,B=`#version 300 es
precision highp float;
uniform vec4 uCaixa[${P}], uEstado[${P}], uQuadro;
uniform vec2 uTexel;
out vec2 vCasa, vAqui, vMapa;
flat out vec2 vFaixa;
void main() {
  vec2 k = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec4 c = uCaixa[gl_InstanceID], e = uEstado[gl_InstanceID];
  vCasa = c.xy + k * c.zw;
  vAqui = vCasa + vec2(0.0, e.x);
  vMapa = vec2(e.y, 0.0) + k * c.zw * uTexel;
  vFaixa = e.zw;
  vec2 q = (vAqui - uQuadro.xy) / uQuadro.zw;
  gl_Position = vec4(q.x * 2.0 - 1.0, 1.0 - q.y * 2.0, 0.0, 1.0);
}`,ae=`#version 300 es
precision highp float;
uniform sampler2D uLetras, uPapel, uTinta, uCampo;
uniform vec4 uArea, uOnda[${N}];
uniform vec2 uTexel, uNome;
uniform float uDpr, uFino, uClaro, uSeca, uMiudo;
in vec2 vCasa, vAqui, vMapa;
flat in vec2 vFaixa;
out vec4 cor;
float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
// a textura da tinta, lida em pé e deitada para a repetição não aparecer: 0 é a média, 1 é um desvio
float ruido(vec2 p) {
  return (texture(uTinta, p / 256.0).r + texture(uTinta, p.yx / 278.0 + 0.37).r - 0.863) * 5.0;
}
void main() {
  // fora da faixa da palavra a letra já foi embora
  if (vAqui.y < vFaixa.x || vAqui.y > vFaixa.y) discard;

  // quanto a tinta está aberta e para onde o papel foi empurrado: as mesmas contas de fundo.ts
  vec4 f = texture(uCampo, (vAqui - uArea.xy) / uArea.zw);
  float abre = f.z;
  vec2 anda = f.xy * 0.011;
  for (int i = 0; i < ${N}; i++) {
    if (uOnda[i].w <= 0.0) continue;
    vec2 r = vAqui - uOnda[i].xy;
    float longe = length(r);
    float e = (longe - uOnda[i].z) / (26.0 + uOnda[i].z * 0.07);
    float g = exp(-e * e * (e < 0.0 ? 0.16 : 1.0)) * uOnda[i].w;
    abre += g;
    anda += r / max(longe, 1.0) * g * 9.0;
  }
  // só os pontos soltos são empurrados. Eles correm com o papel, e o contorno cede pouco: a letra não tomba
  anda *= smoothstep(0.2, 0.55, abre) * min(1.0, 12.0 / max(length(anda), 0.001));
  vec2 cede = anda * 0.2;

  // o ponto da malha mais perto; cada um abre um pouco antes ou depois do vizinho, como no papel
  vec2 q = vAqui - anda;
  vec2 celula = floor(q / ${M}.0);
  vec2 centro = (celula + 0.5) * ${M}.0;
  float d = length(q - centro);
  float comeco = acaso(celula) * 0.22;
  float aberta = smoothstep(comeco, comeco + 0.72, abre);

  // a borda: o contorno da letra, um pouco borrado, cortado de novo com o ruído da tinta
  vec2 p = (vCasa - cede - uNome) * uMiudo;
  vec2 m = vMapa - cede * uTexel;
  float n = ruido(p);
  float largo = ruido(p * 0.19 + 211.0);
  vec2 treme = vec2(ruido(p * 0.7 + vec2(71.0, 13.0)), ruido(p * 0.7 + vec2(19.0, 157.0))) * 0.07 * uFino;
  vec3 v = vec3(0.55, -0.55, 0.0) * uFino;
  float borrada = 0.25 * (texture(uLetras, m + (treme + v.xx) * uTexel).r + texture(uLetras, m + (treme + v.yx) * uTexel).r + texture(uLetras, m + (treme + v.xy) * uTexel).r + texture(uLetras, m + (treme + v.yy) * uTexel).r);
  float letra = mix(texture(uLetras, m).r, clamp((borrada - 0.5 + n * 0.05 * uFino) * 2.1 + 0.5, 0.0, 1.0), uSeca);

  // o papel que a tinta pegou: o mesmo do fundo, bem reduzido, para as dobras virarem ruguinhas. Elas só mudam
  // o tom; quem tira tinta são as pintas, sempre miúdas
  vec2 folha = p * ${L} / vec2(1920.0, 1200.0) + vec2(0.13, 0.41);
  vec2 lado = vec2(1.6 / 1920.0, 1.6 / 1200.0);
  float relevo = texture(uPapel, folha + lado).r - texture(uPapel, folha - lado).r;
  float falha = 0.85 * smoothstep(3.05, 3.6, n + 0.2 * largo);
  float grao = acaso(floor((vCasa - cede) * uDpr / ceil(uDpr / 1.5)) + 7.0);
  grao *= grao * mix(0.12, 0.09, uClaro);
  float cobre = 1.0 - uSeca * min(0.94, falha + grao);
  float tom = (0.012 * n + 0.008 * largo - clamp(relevo, -0.09, 0.09) * 0.7) * uSeca;

  // aberta, a tinta vira ponto: primeiro furinhos entre eles, depois cada um encolhe até o tamanho da malha.
  // na beira da letra sobram pontos inteiros, e não pedaços cortados pelo contorno
  float raio = mix(5.7, 1.75, aberta) + (aberta > 0.0 ? n * 0.12 : 0.0);
  float dentro = smoothstep(0.2, 0.62, textureLod(uLetras, m + (centro + anda - vAqui) * uTexel, 2.6 + log2(uDpr)).r);
  float preso = letra * clamp((raio - d) * uDpr + 0.5, 0.0, 1.0);
  float solto = dentro > 0.1 ? clamp((raio * sqrt(dentro) - d) * uDpr + 0.5, 0.0, 1.0) : 0.0;
  float a = mix(preso, solto, smoothstep(0.35, 0.7, aberta)) * cobre;

  // as cores são as de nome.css
  vec3 base = mix(vec3(0.855, 0.808, 0.733), vec3(0.133, 0.114, 0.098), uClaro);
  cor = vec4(base * (1.0 + tom * mix(1.0, -1.0, uClaro)), 1.0) * a;
}`,oe=matchMedia(`(prefers-reduced-motion: reduce)`),V=matchMedia(`(any-hover: hover) and (any-pointer: fine)`),H=()=>Math.min(devicePixelRatio||1,3),U=e=>`${e.fontWeight} ${e.fontSize} ${e.fontFamily}`,se=async e=>createImageBitmap(await(await fetch(e)).blob());function ce(e){let t=e.closest(`.estagio`),n=document.createElement(`canvas`);n.setAttribute(`aria-hidden`,`true`);let a=n.getContext(`webgl2`,{antialias:!1,depth:!1});if(!a)return;let c=a,d=!!(c.getExtension(`EXT_color_buffer_float`)||c.getExtension(`EXT_color_buffer_half_float`)),f=c.getExtension(`KHR_parallel_shader_compile`);function p(e,t){let n=c.createProgram();for(let[r,i]of[[c.VERTEX_SHADER,e],[c.FRAGMENT_SHADER,t]]){let e=c.createShader(r);c.shaderSource(e,i),c.compileShader(e),c.attachShader(n,e)}return c.linkProgram(n),n}async function m(e){for(;f&&!c.isContextLost()&&!c.getProgramParameter(e,f.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,12));if(!c.getProgramParameter(e,c.LINK_STATUS))throw Error(`nome: a placa não montou o programa`);let t={},n=c.getProgramParameter(e,c.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=c.getActiveUniform(e,r).name.replace(`[0]`,``);t[n]=c.getUniformLocation(e,n)}return{p:e,u:t}}function ee(e,t){let n=c.createTexture();c.bindTexture(c.TEXTURE_2D,n),c.texImage2D(c.TEXTURE_2D,0,c.R8,c.RED,c.UNSIGNED_BYTE,e),c.generateMipmap(c.TEXTURE_2D);for(let e of[c.TEXTURE_WRAP_S,c.TEXTURE_WRAP_T])c.texParameteri(c.TEXTURE_2D,e,t);return c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),n}let h=1,te=1,g=1,_=100,v=0,y=0,b={x:0,y:0,l:1,a:1},x={x:0,y:0},S={x:0,y:0},C={x:1,y:1},w=[...e.querySelectorAll(`i`)].slice(0,P).map(e=>({el:e,alto:0,topo:0,pe:0})),T=new Float32Array(64),E=new Float32Array(64),ne=null,D=!0;function O({el:e,alto:t}){if(!D)return(parseFloat(e.style.transform.slice(11))||0)/100*t;let n=getComputedStyle(e).transform;return n===`none`?0:new DOMMatrixReadOnly(n).m42}let k=[];function A(){let r=t.getBoundingClientRect();[h,te]=[r.width,r.height],g=H();let i=getComputedStyle(e);_=parseFloat(i.fontSize);let a=document.createElement(`b`);a.style.cssText=`display:inline-block;width:0;height:0`,w[0].el.append(a);let o=a.getBoundingClientRect().bottom-w[0].el.getBoundingClientRect().top;a.remove();let l=document.createElement(`canvas`).getContext(`2d`,{alpha:!1,willReadFrequently:!0}),u=U(i);l.font=u;let[d,f]=[0,0],p=w.map(e=>{let t=e.el.getBoundingClientRect(),n=e.el.parentElement.getBoundingClientRect();[e.alto,e.topo,e.pe]=[t.height,n.top-r.top,n.bottom-r.top];let i=e.el.textContent,a=l.measureText(i),[s,c]=[t.left-r.left,t.top-r.top-O(e)+o],u=Math.floor((s-a.actualBoundingBoxLeft-F)*g),p=Math.floor((c-a.actualBoundingBoxAscent-F)*g),m=Math.ceil((s+a.actualBoundingBoxRight+F)*g),ee=Math.ceil((c+a.actualBoundingBoxDescent+F)*g),h=d;return d+=m-u,f=Math.max(f,ee-p),{texto:i,x:s,y:c,x0:u,y0:p,x1:m,y1:ee,u:h}});[l.canvas.width,l.canvas.height]=[d,f],l.font=u,l.fillStyle=`#fff`,p.forEach((e,t)=>{l.setTransform(g,0,0,g,e.u-e.x0,-e.y0),l.fillText(e.texto,e.x,e.y),T.set([e.x0,e.y0,e.x1-e.x0,e.y1-e.y0].map(e=>e/g),t*4),E[t*4+1]=e.u/d}),ne&&c.deleteTexture(ne),ne=ee(l.canvas,c.CLAMP_TO_EDGE),[C.x,C.y]=[g/d,g/f];let[m,D]=[Math.min(...p.map(e=>e.x0)),Math.min(...p.map(e=>e.y0))];n.width=Math.max(...p.map(e=>e.x1))-m,n.height=Math.max(...p.map(e=>e.y1))-D,Object.assign(b,{x:m/g,y:D/g,l:n.width/g,a:n.height/g});let A=e.getBoundingClientRect();Object.assign(S,{x:A.left-r.left,y:A.top-r.top}),n.style.cssText=`left:${b.x-S.x}px;top:${b.y-S.y}px;width:${b.l}px;height:${b.a}px`,x.x=Math.floor(b.x/M)*M,x.y=Math.floor(b.y/M)*M;let[j,re]=[Math.ceil((b.x+b.l-x.x)/M),Math.ceil((b.y+b.a-x.y)/M)];if(j!==v||re!==y){[v,y]=[j,re];for(let e of k.splice(0))c.deleteTexture(e.tex),c.deleteFramebuffer(e.fb);for(let e=0;e<2;e++){let e=c.createTexture();c.bindTexture(c.TEXTURE_2D,e),c.texStorage2D(c.TEXTURE_2D,1,c.RGBA16F,v,y);for(let e of[c.TEXTURE_WRAP_S,c.TEXTURE_WRAP_T])c.texParameteri(c.TEXTURE_2D,e,c.CLAMP_TO_EDGE);for(let e of[c.TEXTURE_MIN_FILTER,c.TEXTURE_MAG_FILTER])c.texParameteri(c.TEXTURE_2D,e,c.LINEAR);let t=c.createFramebuffer();c.bindFramebuffer(c.FRAMEBUFFER,t),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e,0),s(c,e),k.push({tex:e,fb:t})}}}let j={x:0,y:0,x0:0,y0:0,vx:0,vy:0,dentro:!1,perto:0},L=[],ce=new Float32Array(16),le=0,ue=+!!oe.matches,de=0,W=!1,fe=0,G=()=>e.style.visibility===`hidden`;async function pe(){let a=Promise.all([m(p(ie,z)),m(p(B,ae))]),s=document.fonts.load(U(getComputedStyle(e)).split(`,`)[0],e.textContent),[f,P,[F,pe]]=await Promise.all([se(r),se(re),a,s]),me=[ee(f,c.MIRRORED_REPEAT),ee(P,c.REPEAT)];f.close(),P.close(),c.bindVertexArray(c.createVertexArray()),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA);function he(){if(G())return;w.forEach((e,t)=>{let n=O(e);E[t*4]=n,E[t*4+2]=n?e.topo:-1e5,E[t*4+3]=n?e.pe:1e5});let{u:e}=pe;c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,n.width,n.height),c.clear(c.COLOR_BUFFER_BIT),c.enable(c.BLEND),c.useProgram(pe.p),[k[0].tex,ne,...me].forEach((e,t)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,e)}),c.activeTexture(c.TEXTURE0),c.uniform1i(e.uCampo,0),c.uniform1i(e.uLetras,1),c.uniform1i(e.uPapel,2),c.uniform1i(e.uTinta,3),c.uniform4fv(e.uCaixa,T),c.uniform4fv(e.uEstado,E),c.uniform4fv(e.uOnda,ce),c.uniform4f(e.uQuadro,b.x,b.y,b.l,b.a),c.uniform4f(e.uArea,x.x,x.y,v*M,y*M),c.uniform2f(e.uNome,S.x,S.y),c.uniform1f(e.uMiudo,I/_),c.uniform2f(e.uTexel,C.x,C.y),c.uniform1f(e.uDpr,g),c.uniform1f(e.uFino,Math.min(1,.35+_/440)),c.uniform1f(e.uClaro,le),c.uniform1f(e.uSeca,ue),c.drawArraysInstanced(c.TRIANGLE_STRIP,0,4,w.length)}function ge(e){let[t,n]=[j.x-j.x0,j.y-j.y0];Math.hypot(t,n)>500&&([t,n,j.x0,j.y0]=[0,0,j.x,j.y]);let r=Math.hypot(t,n),i=1-Math.exp(-e*20);r>.01&&(j.vx+=(Math.max(-2200,Math.min(2200,t/e))-j.vx)*i,j.vy+=(Math.max(-2200,Math.min(2200,n/e))-j.vy)*i),j.perto+=(+j.dentro-j.perto)*(1-Math.exp(-e*9));let[a,o]=k,{u:s}=F;c.bindFramebuffer(c.FRAMEBUFFER,o.fb),c.viewport(0,0,v,y),c.disable(c.BLEND),c.useProgram(F.p),c.bindTexture(c.TEXTURE_2D,a.tex),c.uniform2f(s.uGrade,v,y),c.uniform2f(s.uCanto,x.x,x.y),c.uniform2f(s.uDe,j.x0,j.y0),c.uniform2f(s.uAte,j.x,j.y),c.uniform2f(s.uVel,j.vx,j.vy),c.uniform1f(s.uForca,1-Math.exp(-e*42*Math.min(1,r/e/800))),c.uniform1f(s.uPerto,j.perto),c.uniform1f(s.uLargo,(_*.33)**2),c.uniform1f(s.uDt,e),c.drawArrays(c.TRIANGLES,0,3),k.reverse(),[j.x0,j.y0]=[j.x,j.y]}function K(e){let t=Math.hypot(h,te);ce.fill(0);for(let n=L.length-1;n>=0;n--){let r=L[n];r.t+=e;let a=i(r.t,t),o=Math.min(1,Math.max(0,(1.02-a/t)/.62)),s=.95*r.forca*o*o*(3-2*o)*Math.min(1,r.t*9);r.t>.5&&s<=.01?L.splice(n,1):ce.set([r.x,r.y,a,s],n*4)}}function q(){let[n,r]=[e.getBoundingClientRect(),t.getBoundingClientRect()];return g!==H()||Math.hypot(n.left-r.left-S.x,n.top-r.top-S.y)>.5}function J(){W||(W=!0,fe=0,q()&&A(),requestAnimationFrame(_e))}function _e(e){l(e,fe);let t=fe?Math.min(.034,Math.max(.001,(e-fe)/1e3)):1/120;fe=e,K(t),d&&de>0&&ge(t),de-=t,ue=Math.min(1,ue+t/.6),he(),!G()&&(L.length||de>0||ue<1||D)?requestAnimationFrame(_e):W=!1}Promise.allSettled(w.flatMap(e=>e.el.getAnimations().map(e=>e.finished))).then(()=>{D=!1,J()}),A(),u(e=>{le=e,he()}),e.append(n),e.classList.add(`impresso`),J();let Y=!0;new ResizeObserver(()=>{Y||(A(),he()),Y=!1}).observe(e.closest(`.titulo`));let ve=G(),ye=new MutationObserver(()=>{ve&&!G()&&(de=R,J()),ve=G(),he()});for(let t of[e,...w.map(e=>e.el)])ye.observe(t,{attributes:!0,attributeFilter:[`style`]});addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`||oe.matches)return;j.dentro||([j.x,j.y]=[e.clientX,e.clientY]),W||([j.x0,j.y0]=[j.x,j.y]),[j.x,j.y,j.dentro]=[e.clientX,e.clientY,!0];let t=_*.8;Math.max(j.x,j.x0)>b.x-t&&Math.min(j.x,j.x0)<b.x+b.l+t&&Math.max(j.y,j.y0)>b.y-t&&Math.min(j.y,j.y0)<b.y+b.a+t&&!G()&&(de=R,J())}),document.documentElement.addEventListener(`pointerleave`,()=>{j.dentro&&(j.dentro=!1,G()||(de=R,J()))}),o((e,t,n=1)=>{oe.matches||!V.matches||G()||(L.unshift({x:e,y:t,t:0,forca:n}),L.length=Math.min(L.length,N),J())}),n.addEventListener(`webglcontextlost`,()=>{e.classList.remove(`impresso`),n.remove()})}pe().catch(()=>{})}j(document.querySelector(`.palco`)),t.then(()=>ce(document.querySelector(`.nome`)));