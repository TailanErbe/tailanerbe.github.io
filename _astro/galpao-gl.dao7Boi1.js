var e=(e,t)=>{let n=Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[i]*t[r*4]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n},t=(e,t,n)=>[1,0,0,0,0,1,0,0,0,0,1,0,e,t,n,1],n=e=>[1,0,0,0,0,Math.cos(e),Math.sin(e),0,0,-Math.sin(e),Math.cos(e),0,0,0,0,1],r=e=>[Math.cos(e),0,-Math.sin(e),0,0,1,0,0,Math.sin(e),0,Math.cos(e),0,0,0,0,1],i=e=>[Math.cos(e),Math.sin(e),0,0,-Math.sin(e),Math.cos(e),0,0,0,0,1,0,0,0,0,1],a=(...t)=>t.reduce(e),o=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],c=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],l=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function u(e,t){let n=l(o(e,t)),r=l(s([0,1,0],n)),i=s(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-c(r,e),-c(i,e),-c(n,e),1]}var d=(e,t,n,r)=>{let i=1/Math.tan(e/2);return[i/t,0,0,0,0,i,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]},f=(e,t,n,r)=>[1/e,0,0,0,0,1/t,0,0,0,0,-2/(r-n),0,0,0,-(r+n)/(r-n),1],p=l([-.42,1,.62]),m=`
precision highp float;
precision highp sampler2DShadow;
uniform sampler2DShadow uSombra;
uniform vec3 uOlho;
uniform float uClaro;
/** x: centro do que aparece; y e z: onde o galpão começa e termina de sumir, à esquerda; w: quantas vezes mais longe ele vai à direita */
uniform vec4 uNevoa;
const vec3 L = vec3(${p.map(e=>e.toFixed(5)).join(`,`)});
vec3 lin(vec3 c) { return c * c * (c * 0.305306 + 0.682171) + c * 0.012522; }
vec3 srgb(vec3 c) { return pow(clamp(c, 0.0, 1.0), vec3(0.4545)); }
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
/** 1 na luz, 0 na sombra, com a beira macia */
float sombra(vec4 s, vec3 n) {
  vec3 q = s.xyz * 0.5 + 0.5;
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  q.z -= 0.0011 + 0.002 * (1.0 - clamp(dot(n, L), 0.0, 1.0));
  float t = 0.0;
  float r = acaso(gl_FragCoord.xy) * 6.283;
  vec2 g = vec2(cos(r), sin(r)) * 0.0021;
  vec2 h = vec2(-g.y, g.x);
  t += texture(uSombra, vec3(q.xy, q.z));
  t += texture(uSombra, vec3(q.xy + g, q.z)) + texture(uSombra, vec3(q.xy - g, q.z));
  t += texture(uSombra, vec3(q.xy + h, q.z)) + texture(uSombra, vec3(q.xy - h, q.z));
  t += texture(uSombra, vec3(q.xy + (g + h) * 1.5, q.z)) + texture(uSombra, vec3(q.xy - (g + h) * 1.5, q.z));
  t += texture(uSombra, vec3(q.xy + (g - h) * 1.5, q.z)) + texture(uSombra, vec3(q.xy - (g - h) * 1.5, q.z));
  return t / 9.0;
}
float some(vec3 p) {
  float d = p.x - uNevoa.x;
  return 1.0 - smoothstep(uNevoa.y, uNevoa.z, d < 0.0 ? -d : d / uNevoa.w);
}
vec3 luz(vec3 cor, vec3 n, float s) {
  float d = max(dot(n, L), 0.0) * s;
  vec3 ceu = mix(vec3(0.2, 0.205, 0.22), vec3(0.62, 0.62, 0.63), uClaro);
  vec3 piso = mix(vec3(0.1, 0.095, 0.09), vec3(0.4, 0.39, 0.38), uClaro);
  return cor * (mix(piso, ceu, n.y * 0.5 + 0.5) + d * mix(vec3(1.06, 1.0, 0.93), vec3(0.72, 0.7, 0.67), uClaro));
}`,h=`#version 300 es
layout(location = 0) in vec3 a;
layout(location = 1) in vec3 n;
layout(location = 2) in vec4 m0;
layout(location = 3) in vec4 m1;
layout(location = 4) in vec4 m2;
layout(location = 5) in vec4 m3;
layout(location = 6) in vec4 iTam;
layout(location = 7) in vec4 iCor;
uniform mat4 uPV, uLuz;
uniform vec2 uDesvio;
out vec3 vN, vLN, vL, vP;
out vec4 vS;
flat out vec4 vCor, vTam;
void main() {
  mat4 m = mat4(m0, m1, m2, m3);
  vL = a * iTam.xyz;
  vec4 w = m * vec4(vL, 1.0);
  vN = mat3(m) * n;
  vLN = n;
  vP = w.xyz;
  vCor = iCor;
  vTam = iTam;
  vS = uLuz * w;
  gl_Position = uPV * w;
  gl_Position.xy += uDesvio * gl_Position.w;
}`,g=`#version 300 es
${m}
in vec3 vN, vLN, vL, vP;
in vec4 vS;
flat in vec4 vCor, vTam;
out vec4 sai;
void main() {
  float tipo = vTam.w;
  vec3 n = normalize(vN);
  float s = sombra(vS, n);
  float a = some(vP);
  if (tipo > 4.5) {
    // o chão é o papel do site: aqui só entra a sombra
    a *= (1.0 - s) * mix(0.55, 0.3, uClaro);
    sai = vec4(vec3(0.0), a);
    return;
  }
  vec3 cor = lin(vCor.rgb);
  vec3 meia = vTam.xyz * 0.5;
  // distância até a quina mais perto, na face que está sendo pintada
  vec3 q = meia - abs(vL) + abs(vLN) * 9.0;
  float quina = min(q.x, min(q.y, q.z));
  float brilho = 0.0;
  if (tipo < 0.5) {
    cor *= 1.0 + 0.5 * smoothstep(0.012, 0.0, quina);
    a *= 1.0 - vCor.a;
  } else if (tipo < 1.5) {
    // papelão: o lado grande é liso, com fibra; a espessura mostra a onda do miolo
    vec2 uv = abs(vLN.z) > 0.5 ? vL.xy : abs(vLN.x) > 0.5 ? vL.zy : vL.xz;
    if (abs(vLN.z) > 0.5) {
      float fibra = ruido(uv * vec2(190.0, 26.0) + vCor.a * 37.0) * 0.5 + ruido(uv * vec2(34.0, 210.0) + vCor.a * 11.0) * 0.5;
      float mancha = ruido(uv * 3.1 + vCor.a * 5.0);
      float onda = cos(uv.x * 118.0);
      cor *= 0.93 + 0.13 * (fibra - 0.5) + 0.12 * (mancha - 0.5) + 0.012 * onda;
      cor = mix(cor, cor * 1.28, smoothstep(0.022, 0.0, quina) * 0.6);
      // do lado de dentro, quanto mais fundo mais escuro
      if (vLN.z < 0.0) cor *= 0.74 * mix(0.42, 1.0, smoothstep(-0.5, 0.5, vL.y / vTam.y));
    } else {
      float ao = abs(vLN.y) > 0.5 ? vL.x : vL.y;
      float z = vL.z / meia.z;
      float linha = 1.0 - smoothstep(0.1, 0.42, abs(z - 0.66 * sin(ao * 150.0)));
      linha = max(linha, smoothstep(0.7, 0.9, abs(z)));
      cor *= mix(0.42, 1.12, linha);
    }
    cor *= mix(0.72, 1.0, smoothstep(-0.05, 0.3, vP.y));
  } else if (tipo < 2.5) {
    a *= 1.0 - vCor.a;
    // cancela: faixas inclinadas
    float f = smoothstep(-0.05, 0.05, sin((vL.z * 6.2 + vL.y * 6.2 + vL.x * 6.2) * 1.9));
    cor = mix(lin(vec3(0.94, 0.93, 0.91)), cor, f);
  } else if (tipo < 3.5) {
    // porta de enrolar e baú: chapa com vincos
    float v = vCor.a;
    // a porta enrola: os vincos sobem junto com a beira de baixo
    float t = v < 0.5 ? vL.y + meia.y : vL.x;
    float g = v < 0.5 ? fract(t * 7.5) : fract(t * 3.2);
    cor *= 0.9 + 0.22 * smoothstep(0.0, 0.16, g) * (1.0 - smoothstep(0.86, 1.0, g)) - 0.12;
    cor *= 1.0 + 0.4 * smoothstep(0.014, 0.0, quina);
  } else {
    // rolete: metal fosco, com um risco que mostra o giro
    float risco = smoothstep(0.985, 0.995, vLN.y) * step(abs(vLN.z), 0.5);
    cor *= 1.0 - 0.62 * risco;
    vec3 v = normalize(uOlho - vP);
    float h = max(dot(n, normalize(L + v)), 0.0);
    brilho = pow(h, 26.0) * 0.42 * s;
    cor *= mix(0.5, 1.0, smoothstep(0.8, 0.45, abs(vP.z) / 0.95));
  }
  vec3 c = luz(cor, n, s) + brilho;
  sai = vec4(srgb(c), 1.0) * a;
}`,_=`#version 300 es
layout(location = 0) in vec2 a;
uniform mat4 uPV, uLuz, uM;
uniform vec2 uDesvio, uTam;
out vec2 vUv;
out vec3 vP, vN;
out vec4 vS;
void main() {
  vUv = vec2(a.x + 0.5, 0.5 - a.y);
  vec4 w = uM * vec4(a * uTam, 0.0, 1.0);
  vN = mat3(uM) * vec3(0.0, 0.0, 1.0);
  vP = w.xyz;
  vS = uLuz * w;
  gl_Position = uPV * w;
  gl_Position.xy += uDesvio * gl_Position.w;
}`,v=`#version 300 es
${m}
in vec2 vUv;
in vec3 vP, vN;
in vec4 vS;
uniform sampler2D uImg;
/** x: quanto a luz do galpão pesa na cor; y: até onde a folha já entrou; z: opacidade */
uniform vec3 uJeito;
out vec4 sai;
void main() {
  if (vUv.x > uJeito.y) discard;
  vec4 t = texture(uImg, vUv, -0.4);
  if (t.a < 0.004) discard;
  vec3 n = normalize(gl_FrontFacing ? vN : -vN);
  vec3 cor = lin(t.rgb / t.a);
  vec3 c = mix(cor * mix(0.92, 1.0, uClaro), luz(cor, n, sombra(vS, n)), uJeito.x);
  float a = t.a * uJeito.z * some(vP);
  sai = vec4(srgb(c), 1.0) * a;
}`,y=`#version 300 es
layout(location = 0) in vec3 a;
layout(location = 2) in vec4 m0;
layout(location = 3) in vec4 m1;
layout(location = 4) in vec4 m2;
layout(location = 5) in vec4 m3;
layout(location = 6) in vec4 iTam;
uniform mat4 uLuz;
void main() { gl_Position = uLuz * mat4(m0, m1, m2, m3) * vec4(a * iTam.xyz, 1.0); }`,b=`#version 300 es
precision mediump float;
void main() {}`;function x(){let e=[],t=[];for(let[n,r]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let i=e.length/6,[a,o]=[(n+1)%3,(n+2)%3];for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let s=[0,0,0];s[n]=r*.5,s[a]=t*.5*r,s[o]=i*.5;let c=[0,0,0];c[n]=r,e.push(...s,...c)}t.push(i,i+1,i+2,i,i+2,i+3)}return{v:e,i:t}}function S(e=22){let t=[],n=[];for(let r=0;r<=e;r++){let i=r/e*Math.PI*2,[a,o]=[Math.cos(i),Math.sin(i)];if(t.push(a/2,o/2,.5,a,o,0,a/2,o/2,-.5,a,o,0),r<e){let e=r*2;n.push(e,e+1,e+2,e+2,e+1,e+3)}}for(let r of[.5,-.5]){let i=t.length/6;t.push(0,0,r,0,0,r*2);for(let a=0;a<=e;a++){let o=a/e*Math.PI*2;t.push(Math.cos(o)/2,Math.sin(o)/2,r,0,0,r*2),a<e&&n.push(i,r>0?i+1+a:i+2+a,r>0?i+2+a:i+1+a)}}return{v:t,i:n}}var C=24,w=class{dados=new Float32Array(1536);n=0;limpar(){this.n=0}por(e,t,n,r,i,a,o=0){if((this.n+1)*C>this.dados.length){let e=new Float32Array(this.dados.length*2);e.set(this.dados),this.dados=e}let s=this.n++*C;this.dados.set(e,s),this.dados.set([t,n,r,i,a[0],a[1],a[2],o],s+16)}};function T(n){let r=n.getContext(`webgl2`,{antialias:devicePixelRatio<1.8,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`});if(!r)return null;let i=r,a=i.getExtension(`KHR_parallel_shader_compile`),o=i.getExtension(`EXT_texture_filter_anisotropic`),s=[];function c(e,t){let n=i.createProgram();for(let[r,a]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let e=i.createShader(r);i.shaderSource(e,a),i.compileShader(e),i.attachShader(n,e)}i.linkProgram(n);let r={p:n,u:{}};return s.push(r),r}async function l(){for(;a&&!s.every(({p:e})=>i.getProgramParameter(e,a.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,40));for(let{p:e,u:t}of s){if(!i.getProgramParameter(e,i.LINK_STATUS)){let t=i.getAttachedShaders(e).map(e=>i.getShaderInfoLog(e));throw Error(`${i.getProgramInfoLog(e)} ${t.join(` `)}`)}let n=i.getProgramParameter(e,i.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=i.getActiveUniform(e,r).name;t[n]=i.getUniformLocation(e,n)}}}let m=c(h,g),w=c(_,v),T=c(y,b);function E({v:e,i:t}){let n=i.createVertexArray();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array(e),i.STATIC_DRAW);for(let e of[0,1])i.enableVertexAttribArray(e),i.vertexAttribPointer(e,3,i.FLOAT,!1,24,e*12);i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,new Uint16Array(t),i.STATIC_DRAW);let r=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,r);for(let e=0;e<6;e++)i.enableVertexAttribArray(2+e),i.vertexAttribPointer(2+e,4,i.FLOAT,!1,96,e*16),i.vertexAttribDivisor(2+e,1);return i.bindVertexArray(null),{vao:n,lote:r,n:t.length}}let D={cubo:E(x()),cilindro:E(S())},O=i.createVertexArray();i.bindVertexArray(O),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0),i.bindVertexArray(null);let k=2048,A=i.createFramebuffer(),j=null;function M(){j=i.createTexture(),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,j),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,k,k),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_FUNC,i.LEQUAL);for(let e of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(i.TEXTURE_2D,e,i.LINEAR);for(let e of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(i.TEXTURE_2D,e,i.CLAMP_TO_EDGE);i.bindFramebuffer(i.FRAMEBUFFER,A),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.bindFramebuffer(i.FRAMEBUFFER,null)}function N(){i.bindFramebuffer(i.FRAMEBUFFER,A),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,null,0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.deleteTexture(j),j=null}M();function P(e){let t=i.createTexture();i.bindTexture(i.TEXTURE_2D,t),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR);for(let e of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(i.TEXTURE_2D,e,i.CLAMP_TO_EDGE);return o&&i.texParameterf(i.TEXTURE_2D,o.TEXTURE_MAX_ANISOTROPY_EXT,8),t}let F=1,I=1,L=1;function R(e,t){let r=Math.min(devicePixelRatio||1,2)*L;[F,I]=[e,t],n.width=Math.round(e*r),n.height=Math.round(t*r)}function z(e){L=e,R(F,I)}i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(0,0,0,0),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA);let B=t(0,0,0),V=[0,0];function H(e,t,n){let r=B[3]*e+B[7]*t+B[11]*n+B[15],i=(B[0]*e+B[4]*t+B[8]*n+B[12])/r+V[0],a=(B[1]*e+B[5]*t+B[9]*n+B[13])/r+V[1];return[(i*.5+.5)*F,(.5-a*.5)*I]}function U(t){B=e(d(t.fov,F/I,.5,60),u(t.olho,t.alvo)),V=t.desvio}function W(t,r,a,o,s){if(!j)return;U(t);let c=t.alvo,l=[c[0]+p[0]*14,c[1]+p[1]*14,c[2]+p[2]*14],d=e(f(7,6,2,28),u(l,c));for(let[e,t]of[[D.cubo,r],[D.cilindro,a]])i.bindBuffer(i.ARRAY_BUFFER,e.lote),i.bufferData(i.ARRAY_BUFFER,t.dados.subarray(0,t.n*C),i.DYNAMIC_DRAW);i.bindFramebuffer(i.FRAMEBUFFER,A),i.viewport(0,0,k,k),i.disable(i.BLEND),i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(T.p),i.uniformMatrix4fv(T.u.uLuz,!1,d);for(let[e,t]of[[D.cubo,r],[D.cilindro,a]])i.bindVertexArray(e.vao),i.drawElementsInstanced(i.TRIANGLES,e.n,i.UNSIGNED_SHORT,0,t.n);i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,n.width,n.height),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.enable(i.BLEND);for(let e of[m,w])i.useProgram(e.p),i.uniformMatrix4fv(e.u.uPV,!1,B),i.uniformMatrix4fv(e.u.uLuz,!1,d),i.uniform2f(e.u.uDesvio,t.desvio[0],t.desvio[1]),i.uniform3f(e.u.uOlho,...t.olho),i.uniform4f(e.u.uNevoa,...t.nevoa),i.uniform1f(e.u.uClaro,s),i.uniform1i(e.u.uSombra,0);i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,j),i.useProgram(m.p);for(let[e,t]of[[D.cubo,r],[D.cilindro,a]])i.bindVertexArray(e.vao),i.drawElementsInstanced(i.TRIANGLES,e.n,i.UNSIGNED_SHORT,0,t.n);i.useProgram(w.p),i.bindVertexArray(O),i.disable(i.CULL_FACE),i.depthMask(!1),i.uniform1i(w.u.uImg,1),i.activeTexture(i.TEXTURE1);for(let e of o)i.bindTexture(i.TEXTURE_2D,e.img),i.uniformMatrix4fv(w.u.uM,!1,e.m),i.uniform2f(w.u.uTam,e.l,e.a),i.uniform3f(w.u.uJeito,e.luz,e.corte,e.alfa),i.drawArrays(i.TRIANGLE_STRIP,0,4);i.depthMask(!0),i.enable(i.CULL_FACE),i.bindVertexArray(null)}return{compilar:l,medida:R,afinar:z,textura:P,abrirSombra:M,fecharSombra:N,pintar:W,mirar:U,naTela:H}}export{i as a,e as c,r as i,T as n,a as o,n as r,t as s,w as t};