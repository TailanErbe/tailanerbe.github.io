import{n as e,t}from"./aparece.C-gjKY7d.js";import{t as n}from"./folha.C0fDgbXi.js";import{a as r,i,r as a,t as o}from"./fundo.SRBkgNBr.js";import{a as s,n as c,o as l,r as u,t as d}from"./folego.B9HbDDgY.js";import{t as f}from"./marca.BQt9Zo-Q.js";import{t as p}from"./tema.1pAT-eKm.js";import{t as m}from"./visita.5sKd6-xi.js";import{n as h}from"./idioma.2Bg6S8Fd.js";var ee=`#version 300 es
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
}`,te=`#version 300 es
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
}`,ne=`#version 300 es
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
}`,g=`#version 300 es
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
}`,_=28,v=14;function y(){let e=.11,t=.075,n=.022,r=[];for(let e=0;e<4;e++){let t=(e===0||e===3?1:-1)*.39,n=(e<2?1:-1)*.39;for(let i=0;i<=9;i++){let a=(e+i/9)*Math.PI/2;r.push([t,n,Math.cos(a),Math.sin(a)])}}let i=[],a=[],o=r.length,s=[[n,t,0,1,1],[n,t,.38,.92,0],[0,.053,.95,.3,0],[0,-.053,.95,-.3,0],[n,-.075,.38,-.92,0],[n,-.075,0,-1,0]];for(let[t,n,a,o,c]of s)for(let[s,l,u,d]of r)i.push(s+u*(e-t),l+d*(e-t),n,u*a,d*a,o,c);for(let e=0;e<s.length-1;e++)for(let t=0;t<o;t++){let n=(t+1)%o,[r,i,s,c]=[e*o+t,e*o+n,(e+1)*o+t,(e+1)*o+n];a.push(r,s,i,i,s,c)}for(let[e,n,r,c]of[[0,t,1,1],[s.length-1,-.075,-1,0]]){let t=i.length/7;i.push(0,0,n,0,0,r,c);for(let n=0;n<o;n++){let i=(n+1)%o;r>0?a.push(t,e*o+n,e*o+i):a.push(t,e*o+i,e*o+n)}}return{v:new Float32Array(i),ind:new Uint16Array(a)}}function b(e){let t=e.getContext(`webgl2`,{antialias:devicePixelRatio<1.8,alpha:!0,premultipliedAlpha:!0,depth:!1,powerPreference:`high-performance`});if(!t)return null;let n=t.getExtension(`KHR_parallel_shader_compile`);function r(e,n,r){let i=t.createProgram();for(let[r,a]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,n]]){let e=t.createShader(r);t.shaderSource(e,a),t.compileShader(e),t.attachShader(i,e)}return r.forEach((e,n)=>t.bindAttribLocation(i,n,e)),t.linkProgram(i),{p:i,u:{}}}let i=r(ee,te,[`a`]),a=r(ne,g,[`a`,`n`,`f`]),o=!1,s=(async()=>{for(;n&&!t.isContextLost()&&![i,a].every(({p:e})=>t.getProgramParameter(e,n.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,12));for(let{p:e,u:n}of[i,a]){if(!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e)||`shader`);for(let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS)-1;r>=0;r--){let i=t.getActiveUniform(e,r).name.replace(`[0]`,``);n[i]=t.getUniformLocation(e,i)}}o=!0})(),c=t.createVertexArray();t.bindVertexArray(c);let l=new Float32Array(870),d=[];for(let e=0;e<=v;e++)for(let t=0;t<=_;t++){let n=e*29+t;l.set([t/_-.5,e/v-.5],n*2),t<_&&e<v&&d.push(n,n+1,n+_+1,n+1,n+_+2,n+_+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(d),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let f=t.createVertexArray();t.bindVertexArray(f);let p=y();t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,p.v,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,p.ind,t.STATIC_DRAW);for(let[e,n,r]of[[0,3,0],[1,3,12],[2,1,24]])t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,28,r);t.bindVertexArray(null),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0),t.frontFace(t.CCW);let m=t.getExtension(`EXT_texture_filter_anisotropic`);function h(){let e=t.createTexture();t.bindTexture(t.TEXTURE_2D,e),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4));for(let e of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,e,t.CLAMP_TO_EDGE);return t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),{tex:e,pronta:0,carregou:!1}}function b(e,n){t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),m&&t.texParameterf(t.TEXTURE_2D,m.TEXTURE_MAX_ANISOTROPY_EXT,8),e.lados=[n.width,n.height],e.carregou=!0}function x(e){e.carregou&&=(e.tex=u(t,e.tex,...e.lados),!1)}let S=h();function C(e){t.bindTexture(t.TEXTURE_2D,S.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e)}let w=1,re=1,T=1,ie=1;function E(t,n){w=t,re=n,T=Math.min(devicePixelRatio||1,2)*ie,e.width=Math.round(t*T),e.height=Math.round(n*T)}function ae(e){ie=e,E(w,re)}function D(n){if(!o)return;t.viewport(0,0,e.width,e.height),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(i.p),t.bindVertexArray(c);let r=i.u;t.uniform2f(r.uTela,w,re),t.uniform1i(r.uImg,0),t.uniform1i(r.uVid,1),t.uniform3f(r.uTinta,n.tinta[0],n.tinta[1],n.tinta[2]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,S.tex),t.activeTexture(t.TEXTURE0);for(let e of n.cartoes)t.bindTexture(t.TEXTURE_2D,e.img.tex),t.uniform2f(r.uCentro,e.x,e.y),t.uniform2f(r.uTam,e.w,e.h),t.uniform1f(r.uRot,e.rot),t.uniform1f(r.uFolga,e.halo>.004?14:2),t.uniform1f(r.uCurva,e.curva),t.uniform1f(r.uDobra,e.dobra),t.uniform1f(r.uAberra,e.aberra),t.uniform1f(r.uHalo,e.halo),t.uniform2f(r.uMouse,e.mx,e.my),t.uniform1f(r.uRaio,Math.min(18,e.w*.034)),t.uniform3f(r.uCor,e.cor[0],e.cor[1],e.cor[2]),t.uniform1f(r.uPronta,e.img.pronta),t.uniform1f(r.uVideo,e.video),t.drawElements(t.TRIANGLES,d.length,t.UNSIGNED_SHORT,0);if(n.pecas.length){t.useProgram(a.p),t.bindVertexArray(f),t.enable(t.CULL_FACE);let e=a.u;t.uniform2f(e.uTela,w,re),t.uniform1i(e.uImg,0);for(let r of n.pecas){let[n,i,a,o,s,c]=[Math.sin(r.tx),Math.cos(r.tx),Math.sin(r.ty),Math.cos(r.ty),Math.sin(-r.rot),Math.cos(-r.rot)];t.uniformMatrix3fv(e.uGiro,!1,[c*o-s*n*a,s*o+c*n*a,-i*a,-s*i,c*i,n,c*a+s*n*o,s*a-c*n*o,i*o]),t.bindTexture(t.TEXTURE_2D,r.img.tex),t.uniform2f(e.uCentro,r.x,r.y),t.uniform1f(e.uLado,r.lado),t.uniform2f(e.uLuz,r.luz[0],r.luz[1]),t.uniform3f(e.uCor,r.cor[0],r.cor[1],r.cor[2]),t.uniform1f(e.uPronta,r.img.pronta),t.drawElements(t.TRIANGLES,p.ind.length,t.UNSIGNED_SHORT,0)}t.disable(t.CULL_FACE)}t.bindVertexArray(null)}return{montado:s,medida:E,afinar:ae,pintar:D,novaTextura:h,porImagem:b,guardar:x,porQuadro:C}}var x=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),S=function(e){return`/`+e},C={},w={},re=function(e){return e.pathname.endsWith(`.css`)},T=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ie=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=S(t,n);let r=s(t),i=re(r);return T(C,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?w[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:x,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete w[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(w[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},{t:E,ir:ae}=h(location.pathname),D=e=>{let t=e.length===4?[...e.slice(1)].map(e=>e+e).join(``):e.slice(1);return[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255)},O=(e,t,n)=>Math.min(n,Math.max(t,e)),k=(e,t,n)=>e+(t-e)*n,A=(e,t,n)=>{let r=O((n-e)/(t-e),0,1);return r*r*(3-2*r)},oe=class{p;alvo;k;c;v=0;constructor(e,t,n,r){this.p=e,this.alvo=t,this.k=n,this.c=r}anda(e,t=this.k,n=this.c){return this.v+=((this.alvo-this.p)*t-this.v*n)*e,this.p+=this.v*e,Math.abs(this.alvo-this.p)<4e-4&&Math.abs(this.v)<.002?(this.p=this.alvo,this.v=0,!1):!0}ja(e=this.alvo){this.p=this.alvo=e,this.v=0}};function se(r){let i=e=>r.querySelector(e),o=i(`.estagio`),c=i(`.roda`),l=i(`.foto`),u=l.querySelector(`img`),h=i(`.nome`),ee=[...h.querySelectorAll(`i`)],te=i(`.cargo`),ne=i(`.titulo`),g=i(`.centro`),_=[...r.querySelectorAll(`.fita`)].map((e,t)=>({el:e,m:new oe(0,0,150-t*19,21-t*1.6)})),v=i(`.ver-video`),y=i(`.saiba-mais`),x=i(`.ver-projeto`),S=i(`.nomes`),C=i(`.alvo`),w=[...r.querySelectorAll(`.nomes a`)],re=i(`.nomes .menu-marca`),T=i(`.aviso`),se=document.querySelector(`.assinatura`),ce=document.querySelector(`.menu`),j=document.querySelector(`.idioma`),M=JSON.parse(i(`[data-itens]`).textContent),N=M.length,P=matchMedia(`(prefers-reduced-motion: reduce)`);document.documentElement.classList.add(`com-roda`);let F=null,I=1,L=1,le=1,R=24,z=!0,ue=1,de=1,B={w0:1,w1:1,x0:0,x1:0,y0:0,y1:0,dx:0,dy:0,ang:0},V={lado:1,x0:0,x1:0,y0:0,y1:0,dx:0,dy:0,ang:0},H={x:0,y:0,w:1,h:1,lado:1,sobe:0},fe=i(`.regua`),U=0,pe=0,me=!1,W=NaN,G=e=>e<=1?e*ue:ue+(e-1)*de,he=e=>O(e<=ue?e/ue:1+(e-ue)/de,0,N),K=()=>r.offsetTop,ge=[...g.querySelectorAll(`.t-linha span`)],_e=[...g.querySelectorAll(`.t-nome span`)];function ve(){g.style.removeProperty(`--nome`);let[e,t]=[_e[0].clientWidth,Math.max(..._e.map(e=>e.scrollWidth))];t>e&&g.style.setProperty(`--nome`,`${parseFloat(getComputedStyle(_e[0]).fontSize)*(e-1)/t}px`),g.style.setProperty(`--linhas`,`1`);let n=Math.max(...ge.map(e=>e.scrollHeight));g.style.setProperty(`--linhas`,String(Math.max(2,Math.round(n/parseFloat(getComputedStyle(ge[1]).lineHeight)))))}let q=[...S.querySelectorAll(`.nomes-grupo`)];function ye(e){S.classList.remove(`soltos`),S.style.setProperty(`--folga`,`0.7em`);let{fontSize:t,columnGap:n}=getComputedStyle(S),[r,i]=[1.4*parseFloat(t),parseFloat(n)],a=e=>({larga:e.reduce((e,t)=>e+t.offsetWidth+i,1-i),folgas:e.reduce((e,t)=>e+t.childElementCount,0)*r}),o=e=>e.reduce((e,t)=>t.larga>e.larga?t:e),s=q.slice(1).map((e,t)=>o([a(q.slice(0,t+1)),a(q.slice(t+1))])).reduce((e,t)=>t.larga<e.larga?t:e),c=[s,o(q.map(e=>a([e])))].map(t=>Math.max(0,(t.larga-e)/t.folgas)).find(e=>e<.45);return c===void 0?S.classList.add(`soltos`):S.style.setProperty(`--folga`,`${.7*(1-c)}em`),Math.min(e,s.larga)}function be(){I=o.clientWidth,le=o.clientHeight,L=fe.offsetHeight||le,R=parseFloat(getComputedStyle(o).paddingLeft),z=I/L>1.12&&(I>=760||L<=480),ue=L*.9,de=Math.max(230,L*.34),r.style.height=`${G(N)+L*.3+le}px`;let e=g.style;if(z){let t=Math.min(I,L*2.1);R+=(I-t)/2;let n=t*.045,r=I<700;B.w0=Math.min(t*.38,L*.72),B.w1=Math.min(t*(r?.5:.57),L*1.16),B.x0=R+B.w0/2,B.x1=R+B.w1/2,B.y0=B.y1=L*.5+(L<=480?22:0),B.dx=B.w0*.25,B.dy=Math.max(L*.475,B.w0*.76),B.ang=.62,V.lado=Math.min(L*.23,t*.122),V.x0=r?I+V.lado*2:I-R-V.lado*1.72,V.x1=r?V.x0:I-R-V.lado*.5,V.y0=V.y1=B.y0,V.dx=V.lado*1.28,V.dy=L*.385,V.ang=.78;let i=Math.min(innerWidth/100,L/50);H.w=parseFloat(getComputedStyle(l).width)||54.9*i,H.h=le,H.lado=Math.max(H.w,H.h),H.sobe=Math.min(.035*H.lado,H.lado-H.h),U=0,e.left=`${R+B.w0+n}px`,e.top=`${B.y0}px`;let a=r?I-R:V.x0-V.lado*.62,o=r?I-R:V.x1-V.lado*.66;e.width=`${Math.min(a-(R+B.w0+n),(o-(R+B.w1+n))/.86)-8}px`,ve();let[s,c]=[B.x0-B.dx+B.w0*.41+18,V.x0+V.dx-V.lado*.57-18],u=ye(c-s);S.style.left=`${O(I/2,s+u/2,c-u/2)}px`,S.style.width=`${u}px`,f(re,w[Ke()])}else{B.w0=Math.min(I-2*R,L*.54)*.98,B.w1=Math.min(I-16,B.w0*1.12),V.lado=Math.min(L*.125,I*.28,230),e.width=`${I-2*R}px`,ve();let[t,n]=[B.w0*.625,g.offsetHeight],r=L-62,i=t+n+V.lado*1.1,a=O((r-i)/4,12,L*.05),o=62+Math.max(4,(r-i-2*a)*.42);U=(B.w1-B.w0)*.625+6,B.x0=B.x1=I/2,B.y0=o+t/2,B.y1=B.y0+(B.w1-B.w0)*.3125,B.dx=I*.9,B.dy=L*.04,B.ang=.3,V.x0=V.x1=I/2,V.y0=o+t+n+2*a+V.lado*.55,V.y1=V.y0+U,V.dx=I*.44,V.dy=V.lado*.62,V.ang=.42,H.w=I,H.h=ne.offsetTop,H.lado=Math.max(H.w,H.h),H.sobe=O(.77*H.lado-H.h,0,.2*H.lado),e.left=`${R}px`,e.top=`${o+t+a}px`}H.x=H.w/2,pe=Math.min(H.w/2,j.offsetLeft-14-ce.offsetWidth/2-innerWidth/2),H.y=H.h/2,F?.medida(I,le),Ee=-1}let J=new oe(0,0,62,11.4),Y=new oe(0,0,84,15),xe=new oe(0,0,130,20),Se=new oe(0,0,380,17),X=0,Ce=!1,we=!0,Te=!0,Ee=-1,De=-1,Oe={x:-999,y:-999,dentro:!1},ke={x:0,y:0},Ae=3,je=[.96,.94,.91],Me=()=>{if(!z)return 0;let e=J.p;return L*.045*(A(N-1,N,e)-A(.4,1,e)*(1-A(1,2,e)))*(1-Y.p)};function Ne(e){let t=Y.p,n=A(0,1,Math.abs(e)),r=1-.14*Math.min(1,Math.abs(J.v)/7);return z?{x:k(B.x0,k(B.x0,B.x1,t),1-n)-B.dx*e*e-t*n*I*.012,y:B.y0+Me()+B.dy*e*(1+.07*t),rot:e*B.ang,escala:k(1,.7,n)*r}:{x:B.x0+B.dx*e*(1+.12*t),y:k(B.y0,B.y1,t)-B.dy*e*e,rot:-e*B.ang,escala:k(1,.8,n)*r}}function Pe(e){let t=Y.p,n=1-A(.15,1,J.p);return z?{x:k(V.x0,V.x1,t)+V.dx*e*e+n*(I-V.x0+V.lado),y:V.y0+Me()+V.dy*e,rot:-e*V.ang,escala:k(1,.8,Math.min(1,Math.abs(e)))}:{x:V.x0+V.dx*e,y:k(V.y0,V.y1,t)+V.dy*e*e+n*(L-V.y0+V.lado),rot:e*V.ang,escala:k(1,.8,Math.min(1,Math.abs(e)))}}function Fe(){let e=J.p,t=Math.round(e*5e3)+Y.p*1e6+(P.matches?.5:0);if(t!==Ee){Ee=t;let n=e>=1.04;if(l.style.visibility=n?`hidden`:`visible`,!n){let t=A(0,1,e),n=Ne(-e-1.25*A(.25,1,e)),r=k(1,B.w0*.625*1.12*n.escala/H.lado,t),i=n.x+(H.x-B.x0)*(1-t),a=n.y+(H.y-B.y0)*(1-t),o=(H.lado-H.w)/2*(1-t),s=H.sobe*(1-t),c=(H.lado-H.h-H.sobe)*(1-t),d=(H.lado-2*o)*r/H.w,f=(H.lado-s-c)*r/H.h,p=14*A(0,.4,e);l.style.transform=`translate(${i-H.x}px,${a-H.y}px) rotate(${n.rot}rad) scale(${d},${f})`,l.style.borderRadius=`${p/d}px / ${p/f}px`,u.style.transform=`scale(${1/d},${1/f}) translateY(${(c-s)/2*r}px) scale(${r})`}ee.forEach((t,n)=>{let r=A(.015+n*.022,.2+n*.022,e);t.style.transform=r?`translateY(${-112*r}%)`:``}),h.style.visibility=e>.45?`hidden`:``;let r=A(.42,.72,e);se.style.setProperty(`--sobe`,`${(1-r)*110}%`),se.style.visibility=r>0?`visible`:``;let i=!z||e>(me?.03:.07);(i!==me||pe!==W)&&([me,W]=[i,pe],ce.style.setProperty(`--menu-x`,i?`0px`:`${pe}px`));let a=1-A(0,.38,e);te.style.opacity=String(a),te.style.transform=`translateY(${-L*.09*(1-a)}px)`,te.style.visibility=a>.01?`visible`:`hidden`;let o=A(.5,1,e),s=Y.p;g.style.opacity=String(o),g.style.visibility=o>.01?`visible`:`hidden`,g.style.transform=z?`translate(${(B.w1-B.w0)*s}px,calc(-50% + ${Me()}px)) scale(${1-.14*s})`:`translateY(${U*s}px)`,S.style.opacity=String(o*(1-O(s,0,1)))}for(let e of _)e.el.style.transform=`translateY(${-e.m.p*100/(N+1)}%)`}let Ie=()=>({tex:null,pronta:0,carregou:!1}),Le=M.map(e=>({cor:D(e.cor),corPeca:D(e.corPeca),cartao:Ie(),peca:Ie()})),Re=()=>new Promise(e=>{let t=()=>Math.abs(J.v)<.5&&Math.abs(Y.v)<.05?e():setTimeout(t,50);t()});async function ze(e,t,n,r=!1){if(e.carregou)return;let i;try{i=await createImageBitmap(await(await fetch(t)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{i=new Image,i.src=t,await i.decode()}await Re(),F.porImagem(e,i,n,r),`close`in i&&i.close(),Q()}let Be=[],Ve=null,He=!1,Z=0;function Ue(e){if(Be[e])return Be[e];let t=document.createElement(`video`);return t.muted=!0,t.loop=!0,t.playsInline=!0,t.preload=`auto`,t.src=M[e].video,t.addEventListener(`error`,()=>{Be[e]===t&&(M[e].video=``,Ke()===e&&(Y.alvo&&Je(),Ye(e)))}),Be.forEach((t,n)=>Math.abs(n-e)>1&&We(n)),Be[e]=t}function We(e){let t=Be[e];t&&t!==Ve&&(Be[e]=void 0,t.removeAttribute(`src`),t.load())}function Ge(e){let t=t=>`requestVideoFrameCallback`in e?e.requestVideoFrameCallback(t):requestAnimationFrame(t),n=()=>{Ve===e&&(e.readyState>1&&(He=!0,Q()),t(n))};t(n)}let Ke=()=>O(Math.round(J.p),0,N)-1;function qe(){let e=Ke();if(e<0||Y.alvo||!M[e].video)return;Y.alvo=1,P.matches&&Y.ja();let t=Ue(e);Ve=t,Z=0,t.currentTime=0,t.play().catch(()=>{}),Ge(t),o.classList.add(`aberta`),v.classList.add(`fecha`),v.setAttribute(`aria-label`,`${E(`Fechar o vídeo`,`Close the video`)}: ${M[e].nome}`),C.setAttribute(`aria-label`,`${E(`Fechar o vídeo`,`Close the video`)}: ${M[e].nome}`),Q()}function Je(){Y.alvo&&(Y.alvo=0,P.matches&&Y.ja(),o.classList.remove(`aberta`),v.classList.remove(`fecha`),Ye(Ke()),Q())}function Ye(e){if(e<0)return;v.setAttribute(`aria-label`,`${E(`Ver o vídeo`,`Watch the video`)}: ${M[e].nome}`),C.setAttribute(`aria-label`,`${E(`Ver o vídeo`,`Watch the video`)}: ${M[e].nome}`),v.hidden=!M[e].video,C.classList.toggle(`sem-video`,!M[e].video),y.href=ae(`/${M[e].slug}/`),y.setAttribute(`aria-label`,`${E(`Saiba mais`,`Learn more`)}: ${M[e].nome}`);let{projeto:t}=M[e];x.classList.toggle(`sem`,!t),t&&(x.href=t,x.setAttribute(`aria-label`,E(`Ver o projeto ${M[e].nome}, em outra aba`,`View ${M[e].nome}, in a new tab`)))}let Xe=1,Ze=0,Qe=0,$e=!1,et=0,tt=()=>document.documentElement.matches(`.trocando, .coberta, .chegando`);function nt(){let e=scrollY-K();e!==Ze&&(Xe=e>Ze?1:-1),Ze=e,X=he(e);let t=et;if(et=e-G(N),et!==t&&Math.max(et,t)>0&&Q(),!(Math.abs(e-G(J.alvo))<1.5)){if(Y.alvo&&Math.abs(X-Math.round(J.p))>.07&&Je(),tt())rt(Math.round(X));else{let e=X-Math.round(X);J.alvo=Math.round(X)+Math.sign(e)*.5*Math.abs(2*e)**1.5}clearTimeout(Qe),Qe=window.setTimeout(it,130),Q()}}function rt(e){J.ja(e),_.forEach(t=>t.m.ja(e))}function it(){if($e||Ce){Qe=window.setTimeout(it,130);return}let e=scrollY-K();if(Math.abs(e-Ze)>1)return nt();if(e>G(N)+2){J.alvo=N,Q();return}let t=O(Xe>0?Math.ceil(X-.12):Math.floor(X+.12),0,N);J.alvo=t,at(G(t)),Q()}function at(e){Math.abs(scrollY-K()-e)<1||(Ze=e,X=he(e),scrollTo({top:K()+e,behavior:`instant`}))}function ot(e){let t=O(e,0,N);Y.alvo&&t!==Math.round(J.p)&&Je(),Xe=t>J.p?1:-1,J.alvo=t,clearTimeout(Qe),at(G(t)),Q()}let st=!1,ct=0;function Q(){!st&&Te&&(st=!0,ct=0,requestAnimationFrame(ut))}let lt=s(e=>F?.afinar(e),Q);function ut(e){if(!Te){st=!1;return}lt.comeca(e,ct);let t=ct?O((e-ct)/1e3,.001,.034):1/120;ct=e;let n=!1;if(P.matches)J.ja(Math.round(J.alvo)),Y.ja(),_.forEach(e=>e.m.ja(J.p));else{n=J.anda(t,Ce?190:void 0,Ce?25:void 0)||n,n=Y.anda(t)||n,n=Se.anda(t)||n;for(let e of _)e.m.alvo=J.p,n=e.m.anda(t)||n}let r=n||J.p<.3;r!==we&&o.classList.toggle(`solta`,we=r);let i=Ke();i!==De&&(De=i,w.forEach((e,t)=>e.classList.toggle(`na-frente`,t===i)),f(re,w[i]),Ye(i),o.classList.toggle(`na-foto`,i<0),i>=0&&(T.textContent=`${M[i].nome}, ${i+1} ${E(`de`,`of`)} ${N}, ${M[i].relacao}`));let a=i+1-J.p,s=Ne(a),c=k(B.w0,B.w1,Y.p)*+s.escala,l=c*.625,[u,d]=[Math.sin(-s.rot),Math.cos(-s.rot)],[p,m]=[Oe.x-s.x,Oe.y-s.y],[h,ee]=[p*d-m*u,p*u+m*d],te=Oe.dentro&&i>=0&&Math.abs(h)<c/2+6&&Math.abs(ee)<l/2+6;xe.alvo=te&&!Y.alvo?1:0,n=xe.anda(t)||n;let ne=Pe(a),[g,v]=[(Oe.x-ne.x)/(V.lado*.54),(Oe.y-ne.y)/(V.lado*.54)],[y,b]=Oe.dentro&&i>=0&&Math.abs(a)<.1&&Math.abs(g)<1&&Math.abs(v)<1?[g,v]:[0,0];ke.x+=(y-ke.x)*Math.min(1,t*9),ke.y+=(b-ke.y)*Math.min(1,t*9),Math.abs(y-ke.x)+Math.abs(b-ke.y)>.004&&(n=!0),Ve&&(He&&Ve.readyState>=2?(F?.porQuadro(Ve),He=!1,Y.alvo&&(Z=Math.min(1,Z+t*9))):Y.alvo&&Z>0&&(Z=Math.min(1,Z+t*9)),!Y.alvo&&Y.p<.12&&(Z=Math.max(0,Z-t*5),n=!0,Z||(Ve.pause(),Ve=null))),Ae&&(Ae--,n=!0);let x=[],S=[],[ie,ae]=[O(J.v*.021,-.13,.13),O(J.v*.0017,-.012,.012)],D=[...M.keys()].map(e=>({j:e,k:e+1-J.p})).filter(e=>Math.abs(e.k)<2.1);D.sort((e,t)=>Math.abs(t.k)-Math.abs(e.k));let oe=z?0:P.matches?+(et>8):A(0,L*.15,et);for(let{j:e,k:r}of D){let a=Ne(r),o=e===i,s=o?Y.p:0,c=k(B.w0,B.w1,s)*a.escala,l=Le[e];for(let e of[l.cartao,l.peca])e.carregou&&e.pronta!==1&&(e.pronta=tt()?1:Math.min(1,e.pronta+t*4),n=!0);x.push({x:a.x,y:a.y,w:c,h:c*.625,rot:a.rot,curva:.045+.03*(o?xe.p:0)-.012*s,dobra:z?-ie:0,aberra:ae,halo:o?xe.p:0,mx:h,my:ee,cor:l.cor,img:l.cartao,video:o?Z:0});let u=Pe(r<0?r-oe*1.2:r),[d,f]=o?[ke.x,ke.y]:[0,0];S.push({x:u.x,y:u.y,lado:V.lado*u.escala*(o?1-.3*Se.p:1),rot:u.rot,tx:O(J.v*.075,-.95,.95)+.05+f*.05+(o?Se.p*.9:0),ty:d*.05-.065,luz:[d,f],cor:l.corPeca,img:l.peca})}if(Fe(),F?.pintar({cartoes:x,pecas:S,tinta:je}),!n||Math.abs(J.v)<.3){let e=k(B.w0,B.w1,Y.alvo),t=k(B.x0,B.x1,Y.alvo),n=k(B.y0+Me(),B.y1,Y.alvo);C.style.width=`${e}px`,C.style.height=`${e*.625}px`,C.style.transform=`translate(${t-e/2}px,${n-e*.3125}px)`,C.style.visibility=i>=0?`visible`:`hidden`}n?requestAnimationFrame(ut):(st=!1,pt(i)),lt.acaba(n)}let dt=-1,ft=0;function pt(e){e===dt||e<0||(dt=e,clearTimeout(ft),navigator.connection?.saveData||(ft=window.setTimeout(()=>Ke()===e&&M[e].video&&Ue(e),450)))}let $={x:0,y:0,q:0,andou:0,toque:!1},mt=!1;o.addEventListener(`pointerdown`,e=>{mt=!1,e.button!==0||J.p<.5||e.target.closest(`.centro,.nomes`)||($={x:e.clientX,y:e.clientY,q:X,andou:0,toque:e.pointerType!==`mouse`},Ce=!0)}),addEventListener(`pointermove`,e=>{if(e.pointerType===`mouse`){let t=o.getBoundingClientRect(),[n,r]=[e.clientX-t.left,e.clientY-t.top];Oe.dentro=r>=0&&r<=L,Oe.x=n,Oe.y=r,Te&&J.p>.5&&Q()}if(!Ce)return;let t=z?e.clientY-$.y:e.clientX-$.x;if($.andou=Math.max($.andou,Math.hypot(e.clientX-$.x,e.clientY-$.y)),$.andou<6||$.toque&&z)return;mt=!0,o.classList.add(`puxando`),Y.alvo&&Je();let n=O($.q-t/(z?B.dy:B.dx),.51,N);Xe=n>X?1:-1,at(G(n)),X=n,J.alvo=n,Q()});let ht=e=>{if(!Ce)return;if(Ce=!1,o.classList.remove(`puxando`),mt){it();return}if(e.type===`pointercancel`||$.andou>6||e.target.closest?.(`a,button`))return;let t=o.getBoundingClientRect(),[n,r]=[e.clientX-t.left,e.clientY-t.top];for(let e of[-1,1,0]){let t=Math.round(J.p)+e;if(t<1||t>N)continue;let i=Ne(e),a=Pe(e),o=Math.hypot(n-a.x,r-a.y)<V.lado*a.escala*.62;if(!(!o&&Math.hypot(n-i.x,r-i.y)>B.w0*i.escala*.45)){o&&(Se.v=13),e?ot(t):Y.alvo?Je():qe();return}}Y.alvo&&Je()};addEventListener(`pointerup`,ht),addEventListener(`pointercancel`,ht),document.documentElement.addEventListener(`pointerleave`,()=>Oe.dentro=!1);let gt=e=>{mt||(e.detail||a(B.x0,B.y0),Y.alvo?Je():qe())};C.addEventListener(`click`,gt),v.addEventListener(`click`,gt),w.forEach((e,t)=>{let n=0,[r,i]=[0,0],a=e=>{e.pointerType===`mouse`&&(e.movementX||e.movementY)&&(n&&Math.hypot(e.clientX-r,e.clientY-i)<4||([r,i]=[e.clientX,e.clientY],clearTimeout(n),n=window.setTimeout(()=>ot(t+1),180)))};e.addEventListener(`pointerenter`,a),e.addEventListener(`pointermove`,a),e.addEventListener(`pointerleave`,()=>{clearTimeout(n),n=0}),e.addEventListener(`focus`,()=>e.matches(`:focus-visible`)&&ot(t+1))}),addEventListener(`keydown`,e=>{!Te||e.altKey||e.ctrlKey||e.metaKey||(e.key===`Escape`&&Y.alvo&&(a(B.x1,B.y1),Je()),J.alvo<.5||e.target.closest(`input,textarea`)||(e.key===`ArrowRight`&&ot(Math.round(J.alvo)+1),e.key===`ArrowLeft`&&ot(Math.max(1,Math.round(J.alvo)-1))))}),addEventListener(`touchstart`,()=>$e=!0,{passive:!0});for(let e of[`touchend`,`touchcancel`])addEventListener(e,()=>$e=!1,{passive:!0});addEventListener(`scroll`,nt,{passive:!0}),addEventListener(`pagehide`,()=>m.por(`trabalho`,et<8&&M[Ke()]?.slug||``)),new IntersectionObserver(e=>{Te=e[e.length-1].isIntersecting,Te?Q():(Y.alvo&&Je(),Ve?.pause(),rt(Math.round(X)),Fe())}).observe(o),p(e=>{je=[.96,.94,.91].map(t=>k(t,.12,e)),Q()}),new ResizeObserver(()=>{if(o.clientWidth===I&&o.clientHeight===le&&fe.offsetHeight===L)return;let e=scrollY-K()<G(N)+2;be(),_t&&e&&at(G(Math.round(J.alvo))),Q()}).observe(o);let _t=!1;function vt(){be(),_t=!0,Ze=scrollY-K(),X=he(Ze),rt(Math.round(X)),clearTimeout(Qe),Qe=window.setTimeout(it,130),Fe(),Q()}vt(),document.fonts.status!==`loaded`&&document.fonts.ready.then(vt);function yt(t){let n=e=>Math.abs(e+1-Math.max(1,J.p)),r=[...M.keys()].sort((e,t)=>n(e)-n(t)),i=B.w0*Math.min(devicePixelRatio||1,2)>1e3,a=e=>Promise.all([ze(Le[e].cartao,i?M[e].grande:M[e].pequeno,B.w1),ze(Le[e].peca,M[e].peca,V.lado,!0)]).catch(()=>{}),o=Promise.all(r.slice(0,t).map(a));return o.then(async()=>{document.documentElement.matches(`.chegando`)&&await e().then(()=>new Promise(e=>setTimeout(e,300)));for(let e of r.slice(t))await a(e)}),o}async function bt(){F=b(c)??(await ie(async()=>{let{criarPintorDePapel:e}=await import(`./roda-papel.D7tAKRvh.js`);return{criarPintorDePapel:e}},[])).criarPintorDePapel(c);for(let e of Le)for(let t of[e.cartao,e.peca])Object.assign(t,F.novaTextura());F.medida(I,le);let e=J.alvo>.5?3:1,t=yt(e);await F.montado,J.p||=.0012,Ae=3,Q(),e>1&&await t}n(t.then(bt)),d(()=>{Be.forEach((e,t)=>We(t)),dt=-1;for(let e of Le)for(let t of[e.cartao,e.peca])F?.guardar(t)},()=>{Y.alvo&&Ve?.play().catch(()=>{}),F&&yt(3)})}var ce=`/_astro/tinta.D2tILodf.webp`,j=7,M=4,N=16,P=18,F=290,I=`3.2`,L=2.8,le=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,R=`#version 300 es
precision highp float;
uniform sampler2D uAntes;
uniform vec2 uGrade, uCanto, uDe, uAte, uVel;
uniform float uForca, uPerto, uLargo, uDt;
out vec4 sai;
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade;
  vec2 t = 1.0 / uGrade;
  vec4 c = texture(uAntes, uv - texture(uAntes, uv).xy * uDt * 0.35 / (uGrade * ${j}.0));
  vec4 perto = texture(uAntes, uv + vec2(t.x, 0.0)) + texture(uAntes, uv - vec2(t.x, 0.0)) + texture(uAntes, uv + vec2(0.0, t.y)) + texture(uAntes, uv - vec2(0.0, t.y));
  c = mix(c, perto * 0.25, 1.0 - exp(-uDt * 10.0));
  c.xy *= exp(-uDt * 3.4);
  c.z *= exp(-uDt * 2.2);
  // o mouse anda em linha entre um quadro e outro, então o rastro não tem buraco
  vec2 p = uCanto + gl_FragCoord.xy * ${j}.0;
  vec2 ab = uAte - uDe;
  vec2 d = p - uDe - ab * clamp(dot(p - uDe, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0);
  c.xy = mix(c.xy, uVel, exp(-dot(d, d) / 1900.0) * uForca);
  c.z += max(0.0, exp(-dot(d, d) / uLargo) * uPerto - c.z) * (1.0 - exp(-uDt * 22.0));
  sai = c;
}`,z=`#version 300 es
precision highp float;
uniform vec4 uCaixa[${N}], uEstado[${N}], uQuadro;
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
}`,ue=`#version 300 es
precision highp float;
uniform sampler2D uLetras, uPapel, uTinta, uCampo;
uniform vec4 uArea, uOnda[${M}];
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
  for (int i = 0; i < ${M}; i++) {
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
  vec2 celula = floor(q / ${j}.0);
  vec2 centro = (celula + 0.5) * ${j}.0;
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
  vec2 folha = p * ${I} / vec2(1920.0, 1200.0) + vec2(0.13, 0.41);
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
}`,de=matchMedia(`(prefers-reduced-motion: reduce)`),B=matchMedia(`(any-hover: hover) and (any-pointer: fine)`),V=()=>Math.min(devicePixelRatio||1,3),H=e=>`${e.fontWeight} ${e.fontSize} ${e.fontFamily}`,fe=async e=>createImageBitmap(await(await fetch(e)).blob());function U(e){let t=e.closest(`.estagio`),n=document.createElement(`canvas`);n.setAttribute(`aria-hidden`,`true`);let a=n.getContext(`webgl2`,{antialias:!1,depth:!1});if(!a)return;let s=a,u=!!(s.getExtension(`EXT_color_buffer_float`)||s.getExtension(`EXT_color_buffer_half_float`)),f=s.getExtension(`KHR_parallel_shader_compile`);function m(e,t){let n=s.createProgram();for(let[r,i]of[[s.VERTEX_SHADER,e],[s.FRAGMENT_SHADER,t]]){let e=s.createShader(r);s.shaderSource(e,i),s.compileShader(e),s.attachShader(n,e)}return s.linkProgram(n),n}async function h(e){for(;f&&!s.isContextLost()&&!s.getProgramParameter(e,f.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,12));if(!s.getProgramParameter(e,s.LINK_STATUS))throw Error(`nome: a placa não montou o programa`);let t={},n=s.getProgramParameter(e,s.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=s.getActiveUniform(e,r).name.replace(`[0]`,``);t[n]=s.getUniformLocation(e,n)}return{p:e,u:t}}function ee(e,t){let n=s.createTexture();s.bindTexture(s.TEXTURE_2D,n),s.texImage2D(s.TEXTURE_2D,0,s.R8,s.RED,s.UNSIGNED_BYTE,e),s.generateMipmap(s.TEXTURE_2D);for(let e of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(s.TEXTURE_2D,e,t);return s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),n}let te=1,ne=1,g=1,_=100,v=0,y=0,b={x:0,y:0,l:1,a:1},x={x:0,y:0},S={x:0,y:0},C={x:1,y:1},w=[...e.querySelectorAll(`i`)].slice(0,N).map(e=>({el:e,alto:0,topo:0,pe:0})),re=new Float32Array(64),T=new Float32Array(64),ie=null,E=!0;function ae({el:e,alto:t}){if(!E)return(parseFloat(e.style.transform.slice(11))||0)/100*t;let n=getComputedStyle(e).transform;return n===`none`?0:new DOMMatrixReadOnly(n).m42}let D=[];function O(){let r=t.getBoundingClientRect();[te,ne]=[r.width,r.height],g=V();let i=getComputedStyle(e);_=parseFloat(i.fontSize);let a=document.createElement(`b`);a.style.cssText=`display:inline-block;width:0;height:0`,w[0].el.append(a);let o=a.getBoundingClientRect().bottom-w[0].el.getBoundingClientRect().top;a.remove();let c=document.createElement(`canvas`).getContext(`2d`,{alpha:!1,willReadFrequently:!0}),u=H(i);c.font=u;let[d,f]=[0,0],p=w.map(e=>{let t=e.el.getBoundingClientRect(),n=e.el.parentElement.getBoundingClientRect();[e.alto,e.topo,e.pe]=[t.height,n.top-r.top,n.bottom-r.top];let i=e.el.textContent,a=c.measureText(i),[s,l]=[t.left-r.left,t.top-r.top-ae(e)+o],u=Math.floor((s-a.actualBoundingBoxLeft-P)*g),p=Math.floor((l-a.actualBoundingBoxAscent-P)*g),m=Math.ceil((s+a.actualBoundingBoxRight+P)*g),h=Math.ceil((l+a.actualBoundingBoxDescent+P)*g),ee=d;return d+=m-u,f=Math.max(f,h-p),{texto:i,x:s,y:l,x0:u,y0:p,x1:m,y1:h,u:ee}});[c.canvas.width,c.canvas.height]=[d,f],c.font=u,c.fillStyle=`#fff`,p.forEach((e,t)=>{c.setTransform(g,0,0,g,e.u-e.x0,-e.y0),c.fillText(e.texto,e.x,e.y),re.set([e.x0,e.y0,e.x1-e.x0,e.y1-e.y0].map(e=>e/g),t*4),T[t*4+1]=e.u/d}),ie&&s.deleteTexture(ie),ie=ee(c.canvas,s.CLAMP_TO_EDGE),[C.x,C.y]=[g/d,g/f];let[m,h]=[Math.min(...p.map(e=>e.x0)),Math.min(...p.map(e=>e.y0))];n.width=Math.max(...p.map(e=>e.x1))-m,n.height=Math.max(...p.map(e=>e.y1))-h,Object.assign(b,{x:m/g,y:h/g,l:n.width/g,a:n.height/g});let E=e.getBoundingClientRect();Object.assign(S,{x:E.left-r.left,y:E.top-r.top}),n.style.cssText=`left:${b.x-S.x}px;top:${b.y-S.y}px;width:${b.l}px;height:${b.a}px`,x.x=Math.floor(b.x/j)*j,x.y=Math.floor(b.y/j)*j;let[O,k]=[Math.ceil((b.x+b.l-x.x)/j),Math.ceil((b.y+b.a-x.y)/j)];if(O!==v||k!==y){[v,y]=[O,k];for(let e of D.splice(0))s.deleteTexture(e.tex),s.deleteFramebuffer(e.fb);for(let e=0;e<2;e++){let e=s.createTexture();s.bindTexture(s.TEXTURE_2D,e),s.texStorage2D(s.TEXTURE_2D,1,s.RGBA16F,v,y);for(let e of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(s.TEXTURE_2D,e,s.CLAMP_TO_EDGE);for(let e of[s.TEXTURE_MIN_FILTER,s.TEXTURE_MAG_FILTER])s.texParameteri(s.TEXTURE_2D,e,s.LINEAR);let t=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,t),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0),l(s,e),D.push({tex:e,fb:t})}}}let k={x:0,y:0,x0:0,y0:0,vx:0,vy:0,dentro:!1,perto:0},A=[],oe=new Float32Array(16),se=0,I=+!!de.matches,U=0,pe=!1,me=0,W=()=>e.style.visibility===`hidden`;async function G(){let a=Promise.all([h(m(le,R)),h(m(z,ue))]),l=document.fonts.load(H(getComputedStyle(e)).split(`,`)[0],e.textContent),[f,N,[P,G]]=await Promise.all([fe(r),fe(ce),a,l]),he=[ee(f,s.MIRRORED_REPEAT),ee(N,s.REPEAT)];f.close(),N.close(),s.bindVertexArray(s.createVertexArray()),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA);function K(){if(W())return;w.forEach((e,t)=>{let n=ae(e);T[t*4]=n,T[t*4+2]=n?e.topo:-1e5,T[t*4+3]=n?e.pe:1e5});let{u:e}=G;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,n.width,n.height),s.clear(s.COLOR_BUFFER_BIT),s.enable(s.BLEND),s.useProgram(G.p),[D[0].tex,ie,...he].forEach((e,t)=>{s.activeTexture(s.TEXTURE0+t),s.bindTexture(s.TEXTURE_2D,e)}),s.activeTexture(s.TEXTURE0),s.uniform1i(e.uCampo,0),s.uniform1i(e.uLetras,1),s.uniform1i(e.uPapel,2),s.uniform1i(e.uTinta,3),s.uniform4fv(e.uCaixa,re),s.uniform4fv(e.uEstado,T),s.uniform4fv(e.uOnda,oe),s.uniform4f(e.uQuadro,b.x,b.y,b.l,b.a),s.uniform4f(e.uArea,x.x,x.y,v*j,y*j),s.uniform2f(e.uNome,S.x,S.y),s.uniform1f(e.uMiudo,F/_),s.uniform2f(e.uTexel,C.x,C.y),s.uniform1f(e.uDpr,g),s.uniform1f(e.uFino,Math.min(1,.35+_/440)),s.uniform1f(e.uClaro,se),s.uniform1f(e.uSeca,I),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,w.length)}function ge(e){let[t,n]=[k.x-k.x0,k.y-k.y0];Math.hypot(t,n)>500&&([t,n,k.x0,k.y0]=[0,0,k.x,k.y]);let r=Math.hypot(t,n),i=1-Math.exp(-e*20);r>.01&&(k.vx+=(Math.max(-2200,Math.min(2200,t/e))-k.vx)*i,k.vy+=(Math.max(-2200,Math.min(2200,n/e))-k.vy)*i),k.perto+=(+k.dentro-k.perto)*(1-Math.exp(-e*9));let[a,o]=D,{u:c}=P;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,v,y),s.disable(s.BLEND),s.useProgram(P.p),s.bindTexture(s.TEXTURE_2D,a.tex),s.uniform2f(c.uGrade,v,y),s.uniform2f(c.uCanto,x.x,x.y),s.uniform2f(c.uDe,k.x0,k.y0),s.uniform2f(c.uAte,k.x,k.y),s.uniform2f(c.uVel,k.vx,k.vy),s.uniform1f(c.uForca,1-Math.exp(-e*42*Math.min(1,r/e/800))),s.uniform1f(c.uPerto,k.perto),s.uniform1f(c.uLargo,(_*.33)**2),s.uniform1f(c.uDt,e),s.drawArrays(s.TRIANGLES,0,3),D.reverse(),[k.x0,k.y0]=[k.x,k.y]}function _e(e){let t=Math.hypot(te,ne);oe.fill(0);for(let n=A.length-1;n>=0;n--){let r=A[n];r.t+=e;let a=i(r.t,t),o=Math.min(1,Math.max(0,(1.02-a/t)/.62)),s=.95*r.forca*o*o*(3-2*o)*Math.min(1,r.t*9);r.t>.5&&s<=.01?A.splice(n,1):oe.set([r.x,r.y,a,s],n*4)}}function ve(){let[n,r]=[e.getBoundingClientRect(),t.getBoundingClientRect()];return g!==V()||Math.hypot(n.left-r.left-S.x,n.top-r.top-S.y)>.5}function q(){pe||(pe=!0,me=0,ve()&&O(),requestAnimationFrame(ye))}function ye(e){c(e,me);let t=me?Math.min(.034,Math.max(.001,(e-me)/1e3)):1/120;me=e,_e(t),u&&U>0&&ge(t),U-=t,I=Math.min(1,I+t/.6),K(),!W()&&(A.length||U>0||I<1||E)?requestAnimationFrame(ye):pe=!1}Promise.allSettled(w.flatMap(e=>e.el.getAnimations().map(e=>e.finished))).then(()=>{E=!1,q()}),O(),p(e=>{se=e,K()}),e.append(n),e.classList.add(`impresso`),q();let be=!0;new ResizeObserver(()=>{be||(O(),K()),be=!1}).observe(e.closest(`.titulo`));let J=W(),Y=new MutationObserver(()=>{J&&!W()&&(U=L,q()),J=W(),K()});for(let t of[e,...w.map(e=>e.el)])Y.observe(t,{attributes:!0,attributeFilter:[`style`]});addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`||de.matches)return;k.dentro||([k.x,k.y]=[e.clientX,e.clientY]),pe||([k.x0,k.y0]=[k.x,k.y]),[k.x,k.y,k.dentro]=[e.clientX,e.clientY,!0];let t=_*.8;Math.max(k.x,k.x0)>b.x-t&&Math.min(k.x,k.x0)<b.x+b.l+t&&Math.max(k.y,k.y0)>b.y-t&&Math.min(k.y,k.y0)<b.y+b.a+t&&!W()&&(U=L,q())}),document.documentElement.addEventListener(`pointerleave`,()=>{k.dentro&&(k.dentro=!1,W()||(U=L,q()))}),o((e,t,n=1)=>{de.matches||!B.matches||W()||(A.unshift({x:e,y:t,t:0,forca:n}),A.length=Math.min(A.length,M),q())}),n.addEventListener(`webglcontextlost`,()=>{e.classList.remove(`impresso`),n.remove()}),d(()=>n.width=n.height=1,()=>{O(),K()})}G().catch(()=>{})}se(document.querySelector(`.palco`)),t.then(()=>U(document.querySelector(`.nome`)));