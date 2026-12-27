import{t as e}from"./aparece.B8kJb5D9.js";import{i as t,r as n}from"./folego.DxJrmBwH.js";import{t as r}from"./folha.D0eEQFIY.js";import{i,t as a}from"./fundo.B2FcKo7p.js";import{t as o}from"./tema.1pAT-eKm.js";import{n as s}from"./idioma.2Bg6S8Fd.js";var{t:c}=s(location.pathname),l=2400,u=.003,d=.38,[f,p,m]=[256,208,20],h=`0123456789${c(`,`,`.`)}`,g=1.4,_=`#version 300 es
precision highp float;
uniform vec4 uTela; // largura, altura e meio da folhinha
uniform vec4 uGiro; // cosseno e seno da virada para o lado e para trás
vec3 virar(vec3 p) {
  p = vec3(p.x * uGiro.x + p.z * uGiro.y, p.y, p.z * uGiro.x - p.x * uGiro.y);
  return vec3(p.x, p.y * uGiro.z - p.z * uGiro.w, p.z * uGiro.z + p.y * uGiro.w);
}
vec4 projetar(vec3 p) {
  float w = 1.0 - p.z / ${l}.0;
  vec2 s = uTela.zw + p.xy / w;
  return vec4(vec2(s.x / uTela.x * 2.0 - 1.0, 1.0 - s.y / uTela.y * 2.0) * w, 0.0, w);
}
float S(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}
`,v=`${_}
uniform vec4 uFolha; // meia largura, topo, comprimento e altura em que está
uniform vec4 uVoo;   // fase, lado, quanto sobe
uniform vec2 uPonta;
in vec2 a;
out vec2 vF;
out vec3 vN, vP;
void main() {
  float p = S(uVoo.x / 0.5);
  float q = clamp((uVoo.x - ${d}) / 0.62, 0.0, 1.0);
  // a folha enrola de baixo para cima, começando por um canto, e abre um pouco no ar
  float enrola = 2.7 * p - 1.3 * S(q * 1.3);
  float comeco = mix(0.72, -0.2, p);
  float canto = uVoo.y * a.x * 0.17 * (1.0 - q);
  float perto = a.x - uPonta.y;
  float ponta = 0.05 + uPonta.x * exp(-perto * perto * 2.6);
  vF = vec2(a.x * (uFolha.x + 1.0), a.y * (uFolha.z + 1.0));
  float ang = 0.0;
  vec2 c = vec2(0.0);
  const int N = 18;
  for (int i = 0; i <= N; i++) {
    float r = i == N ? a.y : (float(i) + 0.5) / float(N) * a.y;
    ang = enrola * S((r + canto - comeco) / 0.8) + ponta * S((r - 0.4) / 0.6) * (1.0 - p);
    if (i < N) c += vec2(cos(ang), sin(ang)) * vF.y / float(N);
  }
  vec3 n = vec3(0.0, -sin(ang), cos(ang));
  // no ar, gira e vai embora por cima
  float g = uVoo.y * 0.3 * q * q;
  mat2 roda = mat2(cos(g), sin(g), -sin(g), cos(g));
  vec2 eixo = vec2(0.0, uFolha.z * 0.35);
  vec3 P = vec3(roda * (vec2(vF.x, c.x) - eixo) + eixo, c.y);
  n.xy = roda * n.xy;
  P += vec3(uVoo.y * uFolha.x * 0.2 * q, uFolha.y - uVoo.z * pow(q, 1.6), uFolha.w + 230.0 * S(q));
  vN = virar(n);
  vP = virar(P);
  gl_Position = projetar(vP);
}`,y=`${_}
uniform sampler2D uAlgarismos, uFrases, uRuido;
uniform vec4 uFolha, uVoo;
uniform vec4 uGlifo[8]; // meio, tamanho e quanto já trocou
uniform vec2 uQual[8];
uniform vec4 uTexto[3];
uniform vec2 uAtlas; // largura em alturas de linha e número de linhas
uniform float uClaro, uDomingo, uResto;
in vec2 vF;
in vec3 vN, vP;
out vec4 cor;

float algarismo(float n, vec2 q) {
  if (n < 0.0) return -1.0;
  return textureLod(uAlgarismos, vec2((n + 0.5 + q.x / ${(p/f).toFixed(5)}) / ${h.length}.0, q.y + 0.5), 0.0).r * 2.0 - 1.0;
}
void main() {
  vec2 px = max(fwidth(vF), 1e-3);
  vec2 dx = dFdx(vF), dy = dFdy(vF);
  float solta = step(${d}, uVoo.x);
  float fibra = texture(uRuido, vF / 190.0).r * 0.55 + texture(uRuido, vF / vec2(61.0, 83.0)).r * 0.45;
  float rasgo = texture(uRuido, vec2(vF.x / 300.0, 0.37)).r * 7.0 + texture(uRuido, vec2(vF.x / 60.0, 0.71)).r * 4.0;

  vec2 beira = vec2(uFolha.x - abs(vF.x), min(uFolha.z - vF.y, vF.y - solta * rasgo));
  float a = clamp(beira.x / px.x + 0.5, 0.0, 1.0) * clamp(beira.y / px.y + 0.5, 0.0, 1.0);
  if (solta < 0.5) a = clamp(beira.x / px.x + 0.5, 0.0, 1.0) * clamp((uFolha.z - vF.y) / px.y + 0.5, 0.0, 1.0);
  if (a <= 0.0) discard;

  vec3 n = normalize(vN);
  bool verso = dot(n, vec3(0.0, 0.0, ${l}.0) - vP) < 0.0;

  // a tinta das letras grandes
  float grande = 0.0, dia = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 g = uGlifo[i];
    vec2 q = (vF - g.xy) / g.z;
    if (abs(q.x) > 0.39 || abs(q.y) > 0.49) continue;
    // no meio da troca a tinta corre um pouco, em ondas largas
    float corre = sin(g.w * 3.14159);
    q += vec2(sin(q.y * 13.0 + q.x * 6.0 + 1.0), sin(q.x * 12.0 - q.y * 7.0)) * 0.026 * corre;
    float d = g.w >= 1.0 ? algarismo(uQual[i].y, q) : mix(algarismo(uQual[i].x, q), algarismo(uQual[i].y, q), S(g.w)) + 0.42 * corre;
    d = clamp((d * ${(m/f).toFixed(5)} * g.z + (fibra - 0.5) * 0.5) / max(px.x, px.y) + 0.5, 0.0, 1.0);
    if (i < 2) dia = max(dia, d);
    else grande = max(grande, d);
  }
  // as frases
  float frase = 0.0, nota = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 t = uTexto[i];
    vec2 q = vec2(vF.x - t.x, vF.y - t.y) / t.z + vec2(0.0, 0.5);
    if (t.w < 0.0 || q.x < 0.0 || q.x > uAtlas.x || q.y < 0.0 || q.y > 1.0) continue;
    vec2 k = 1.0 / (t.z * uAtlas);
    float f = textureGrad(uFrases, vec2(q.x, t.w + q.y) / uAtlas, dx * k, dy * k).r;
    if (i == 2) nota = f;
    else frase = max(frase, f);
  }

  // papel de bloco, com a luz de cima e da esquerda
  vec3 l = normalize(vec3(-0.34, -0.6, 0.76));
  vec3 papel = mix(vec3(0.945, 0.925, 0.88), vec3(0.975, 0.962, 0.93), uClaro) * (0.975 + 0.05 * fibra);
  float bate = dot(verso ? -n : n, l);
  // o papel é fino: por trás passa luz
  float luz = verso ? 0.6 + 0.38 * max(bate, 0.0) : 0.4 + 0.6 * max(bate, 0.0);
  luz += 0.04 * pow(max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0), 18.0);
  vec3 tinta = vec3(0.105, 0.1, 0.1);
  vec3 vermelho = vec3(0.8, 0.225, 0.13);
  vec3 c = papel;
  float forca = verso ? 0.06 : 0.95 - 0.08 * fibra;
  c = mix(c, tinta, max(grande, frase * 0.92) * forca);
  c = mix(c, mix(tinta, vermelho, uDomingo), dia * forca);
  c = mix(c, vermelho, nota * forca);
  // o que sobrou das folhas de antes, preso na régua
  if (solta < 0.5 && uResto > 0.5) {
    float r = vF.y - rasgo * 0.9;
    c = mix(c, papel * 1.04, step(r, 0.0));
    luz *= 1.0 - 0.3 * exp(-max(r, 0.0) / 1.6) * step(0.0, r);
  }
  if (solta < 0.5) luz *= 1.0 - 0.28 * exp(-vF.y / 7.0);
  cor = vec4(min(c * luz, 1.0) * a, a);
}`,b=`${_}
uniform vec3 uCantos[4];
uniform vec2 uLados; // largura e altura, para as medidas chegarem no desenho
out vec2 vQ;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vQ = (q - 0.5) * uLados;
  gl_Position = projetar(virar(uCantos[gl_VertexID]));
}`,x=`${_}
uniform int uModo; // 0 sombra, 1 papelão, 2 lado do bloco, 3 régua
uniform vec4 uCaixa; // meia largura, meia altura, borrado ou canto, força ou folhas
uniform vec4 uTexto;
uniform vec2 uAtlas;
uniform float uClaro;
uniform sampler2D uFrases, uRuido;
in vec2 vQ;
out vec4 cor;
float faixa(float x, float m) {
  return 0.5 * (tanh((x + m) / uCaixa.z) - tanh((x - m) / uCaixa.z));
}
void main() {
  if (uModo == 0) {
    cor = vec4(0.0, 0.0, 0.0, faixa(vQ.x, uCaixa.x) * faixa(vQ.y, uCaixa.y) * uCaixa.w);
    return;
  }
  vec2 px = max(fwidth(vQ), 1e-3);
  vec2 dx = dFdx(vQ), dy = dFdy(vQ);
  float r = texture(uRuido, vQ / 160.0).r * 0.6 + texture(uRuido, vQ / 47.0).r * 0.4;
  vec2 k = abs(vQ) - uCaixa.xy + (uModo == 1 ? uCaixa.z : 0.0);
  float fora = uModo == 1 ? length(max(k, 0.0)) + min(max(k.x, k.y), 0.0) - uCaixa.z : max(k.x, k.y);
  float a = clamp(0.5 - fora / max(px.x, px.y), 0.0, 1.0);
  vec3 c;
  if (uModo == 1) {
    c = vec3(0.815, 0.25, 0.15) * (0.93 + 0.12 * r);
    c *= 1.05 - 0.16 * (vQ.y / uCaixa.y * 0.5 + 0.5) - 0.05 * vQ.x / uCaixa.x;
    // a quina do papelão pega luz em cima e escurece embaixo
    float quina = smoothstep(-2.5, 0.0, fora);
    c -= quina * 0.1 * clamp(vQ.y / uCaixa.y * 1.6, -1.0, 1.0);
    // o furo do prego
    float furo = length(vQ - vec2(0.0, -uCaixa.y + uCaixa.w)) - uCaixa.w * 0.2;
    float aro = 1.0 - smoothstep(0.0, uCaixa.w * 0.12, abs(furo - uCaixa.w * 0.1));
    c = mix(c, vec3(0.78, 0.76, 0.72) * (0.8 - 0.32 * clamp((vQ.y + uCaixa.y - uCaixa.w) / (uCaixa.w * 0.3), -1.0, 1.0)), aro);
    a *= clamp(furo / max(px.x, px.y) + 0.5, 0.0, 1.0);
    vec2 q = (vQ - uTexto.xy) / uTexto.z + vec2(0.0, 0.5);
    if (q.x > 0.0 && q.x < uAtlas.x && q.y > 0.0 && q.y < 1.0) {
      vec2 e = 1.0 / (uTexto.z * uAtlas);
      c = mix(c, vec3(0.98, 0.95, 0.9), 0.96 * textureGrad(uFrases, vec2(q.x, uTexto.w + q.y) / uAtlas, dx * e, dy * e).r);
    }
  } else if (uModo == 2) {
    // a pilha de lado: uma risca por folha, com as pontas um pouco desiguais
    float f = (vQ.y / uCaixa.y * 0.5 + 0.5) * uCaixa.w;
    float risca = abs(fract(f + r * 0.35) - 0.5) * 2.0;
    float miudo = clamp(1.2 - fwidth(f), 0.0, 1.0);
    c = vec3(0.86, 0.835, 0.785) * mix(0.74, 0.55 + 0.42 * risca, miudo) * uTexto.x * (0.92 + 0.14 * r);
  } else {
    // a régua de metal que prende as folhas
    float y = vQ.y / uCaixa.y;
    c = mix(vec3(0.47, 0.47, 0.46), vec3(0.9, 0.9, 0.88), exp(-pow((y + 0.35) * 2.6, 2.0))) * (0.97 + 0.05 * texture(uRuido, vec2(vQ.x / 400.0, vQ.y / 6.0)).r);
    c *= 1.0 - 0.35 * smoothstep(0.55, 1.0, y);
    float pino = length(vec2(abs(vQ.x) - uCaixa.x * 0.82, vQ.y)) / uCaixa.y;
    c *= 1.0 - 0.35 * smoothstep(0.62, 0.5, pino) + 0.3 * smoothstep(0.42, 0.1, length(vec2(abs(vQ.x) - uCaixa.x * 0.82, vQ.y) / uCaixa.y + vec2(0.1, 0.15)));
  }
  cor = vec4(min(c, 1.0) * a, a);
}`,S=()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:400}):setTimeout(e,16));function C(e,t,n){let r=1e20,i=Math.max(t,n),[a,o,s]=[new Float64Array(i),new Float64Array(i+1),new Uint16Array(i)],c=(e,t,n,i)=>{s[0]=0,o[0]=-1e20,o[1]=r,a[0]=e[t];for(let c=1,l=0;c<i;c++){a[c]=e[t+c*n];let i=0;do{let e=s[l];i=(a[c]-a[e]+c*c-e*e)/(c-e)/2}while(i<=o[l]&&--l>-1);l++,s[l]=c,o[l]=i,o[l+1]=r}for(let r=0,c=0;r<i;r++){for(;o[c+1]<r;)c++;e[t+r*n]=a[s[c]]+(r-s[c])**2}},l=i=>{let a=new Float64Array(t*n);for(let t=0;t<a.length;t++){let n=e[t*4]/255,o=i?1-n:n;a[t]=o>=1?0:o<=0?r:Math.max(0,.5-o)**2}for(let e=0;e<t;e++)c(a,e,t,n);for(let e=0;e<n;e++)c(a,e*t,1,t);return a},[u,d]=[l(!0),l(!1)],f=new Uint8Array(t*n);for(let e=0;e<f.length;e++){let t=Math.sqrt(u[e])-Math.sqrt(d[e]);f[e]=Math.round(255*Math.min(1,Math.max(0,.5+t/(2*m))))}return f}var w=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};async function T(e,n){let r=e.canvas,i=e.getExtension(`KHR_parallel_shader_compile`),a=(t,n)=>{let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);e.shaderSource(t,a),e.compileShader(t),e.attachShader(r,t)}return e.linkProgram(r),{p:r,u:{}}},o=a(v,y),s=a(b,x);for(let{p:t,u:n}of[o,s]){for(;i&&!e.getProgramParameter(t,i.COMPLETION_STATUS_KHR)&&!e.isContextLost();)await new Promise(e=>setTimeout(e,12));if(!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)||`shader`);let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;i++){let r=e.getActiveUniform(t,i).name.replace(`[0]`,``);n[r]=e.getUniformLocation(t,r)}}await S();let[c,l]=[10,44],m=[],_=[];for(let e=0;e<=l;e++)for(let t=0;t<=c;t++){let n=e*(c+1)+t;m.push(t/c*2-1,e/l),t<c&&e<l&&_.push(n,n+1,n+c+1,n+1,n+c+2,n+c+1)}let T=e.createVertexArray();e.bindVertexArray(T),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(m),e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(_),e.STATIC_DRAW);let E=e.getAttribLocation(o.p,`a`);e.enableVertexAttribArray(E),e.vertexAttribPointer(E,2,e.FLOAT,!1,0,0);let D=e.createVertexArray();e.pixelStorei(e.UNPACK_ALIGNMENT,1);let O=(t,n,r)=>{let i=e.createTexture();e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,i);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,n);return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),i};O(2,e.REPEAT,e.LINEAR_MIPMAP_LINEAR);let k=new Uint8Array(65536);for(let e=0;e<k.length;e++)k[e]=Math.random()*256;e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,k),e.generateMipmap(e.TEXTURE_2D),await document.fonts.load(`640 100px Archivo`).catch(()=>{});let A=document.createElement(`canvas`);A.width=p,A.height=f;let j=A.getContext(`2d`,{willReadFrequently:!0});j.font=`640 ${f}px Archivo, system-ui, sans-serif`,j.textAlign=`center`;let M=j.measureText(`0`),N=f/2+(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2,P=(M.actualBoundingBoxAscent+M.actualBoundingBoxDescent)/f,F=[...h].map(e=>j.measureText(e).width/f),I=O(0,e.CLAMP_TO_EDGE,e.LINEAR);e.texStorage2D(e.TEXTURE_2D,1,e.R8,p*h.length,f),t(e,I);for(let[t,n]of[...h].entries()){j.fillStyle=`#000`,j.fillRect(0,0,p,f),j.fillStyle=`#fff`,j.fillText(n,p/2,N);let r=C(j.getImageData(0,0,p,f).data,p,f);e.activeTexture(e.TEXTURE0),e.texSubImage2D(e.TEXTURE_2D,0,t*p,0,p,f,e.RED,e.UNSIGNED_BYTE,r),await S()}O(1,e.CLAMP_TO_EDGE,e.LINEAR_MIPMAP_LINEAR);let L=[1,n.length],R=0;function ee(t){let r=Math.round(Math.min(110,Math.max(18,t)));if(Math.abs(r-R)<R*.12)return;R=r;let i=`500 ${R}px Archivo, system-ui, sans-serif`;j.font=i;let a=Math.ceil(R*g);A.width=Math.ceil(Math.max(...n.map(e=>j.measureText(e).width))+R*.3),A.height=a*n.length,j.fillStyle=`#000`,j.fillRect(0,0,A.width,A.height),j.fillStyle=`#fff`,j.font=i,j.letterSpacing=`${-R*.02}px`,j.textBaseline=`middle`,n.forEach((e,t)=>j.fillText(e,R*.04,a*(t+.53))),L=[A.width/a,n.length],e.activeTexture(e.TEXTURE1),e.texImage2D(e.TEXTURE_2D,0,e.R8,e.RED,e.UNSIGNED_BYTE,A),e.generateMipmap(e.TEXTURE_2D)}let[z,B,V,H]=[1,1,1,1],U={largura:1,altura:1,cima:1,sobra:1,x:0,y:0};function te(e,t,n){V=Math.min(devicePixelRatio||1,2)*H,[z,B,U]=[e,t,n],r.width=Math.round(z*V),r.height=Math.round(B*V)}function ne(e){H=e,te(z,B,U)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.clearColor(0,0,0,0);function re(e,t){let n=w(e/.5),r=Math.min(1,Math.max(0,(e-d)/.62)),[i,a]=[2.7*n-1.3*w(r*1.3),.72-.92*n],[o,s,c,l]=[0,0,0,0];for(let e=0;e<12;e++){let t=i*w(((e+.5)/12-a)/.8);o+=Math.cos(t)*U.altura/12,s+=Math.sin(t)*U.altura/12,c=Math.max(c,o),l+=s/12}let u=-t*r**1.6;return{cima:Math.min(u,u+o),baixo:c+u,z:l*.6+230*w(r)}}function W(t){let{largura:n,altura:i,cima:a,sobra:c}=U,l=n/2,d=(a-i-c)/2,f=t.resto*i*u,p=[Math.cos(t.giro[0]),Math.sin(t.giro[0]),Math.cos(t.giro[1]),Math.sin(t.giro[1])];e.viewport(0,0,r.width,r.height),e.clear(e.COLOR_BUFFER_BIT);let m=n=>{e.uniform4f(n.uTela,z,B,U.x,U.y),e.uniform4f(n.uGiro,p[0],p[1],p[2],p[3]),e.uniform1i(n.uFrases,1),e.uniform1i(n.uRuido,2),e.uniform2f(n.uAtlas,L[0],L[1]),e.uniform1f(n.uClaro,t.claro)},h=()=>{e.useProgram(s.p),e.bindVertexArray(D)};h(),m(s.u);let g=(t,n,r,i,a=[0,0,1,0])=>{let o=s.u;e.uniform1i(o.uModo,t),e.uniform3fv(o.uCantos,n.flat()),e.uniform2f(o.uLados,...r),e.uniform4f(o.uCaixa,...i),e.uniform4f(o.uTexto,a[0],a[1],a[2],a[3]),e.drawArrays(e.TRIANGLE_STRIP,0,4)},v=(e,t,n,r,i)=>[[e-n,t-r,i],[e+n,t-r,i],[e-n,t+r,i],[e+n,t+r,i]],y=(e,t,n,r,i,a,o)=>{let s=i*2.6;g(0,v(e,t,n+s,r+s,o),[(n+s)*2,(r+s)*2],[n,r,i,a])},b=.5-.24*t.claro,[x,S]=[l+c,(i+a+c)/2];y(x*.03,S*.04+6,x-4,S-4,9,b*.9,-4),y(x*.07,S*.12+14,x-10,S-10,34+x*.03,b*.7,-4);let C=Math.min(9,x*.02),w=e=>g(1,v(0,0,x+2,S+2,e),[(x+2)*2,(S+2)*2],[x,S,C,a/2],[-x+c+n*.05,-S+a*.38,a*.64,0]);w(-3),w(0),y(f*.12,d+i/2+f*.2,l,i/2,3+f*.18,.5,.5);let E=d+i;g(2,[[-l,E,0],[l,E,0],[-l,E,f],[l,E,f]],[n,Math.max(1,f)],[l,Math.max(.5,f/2),0,t.resto],[.8,0,1,0]);let O=t.giro[0]<0?l:-l;g(2,[[O,d,0],[O,E,0],[O,d,f],[O,E,f]],[i,Math.max(1,f)],[i/2,Math.max(.5,f/2),0,t.resto],[t.giro[0]<0?.62:1.02,0,1,0]);let k=(B*.5+i*1.3)*1.1+Math.max(0,U.y-B/2),A=(t,n,r,a)=>{let s=o.u;e.useProgram(o.p),e.bindVertexArray(T),m(s),e.uniform1i(s.uAlgarismos,0),e.uniform4f(s.uFolha,l,d,i,n),e.uniform4f(s.uVoo,t.voo,t.lado,k,0),e.uniform2f(s.uPonta,r[0],r[1]),e.uniform1f(s.uDomingo,+!!t.domingo),e.uniform1f(s.uResto,+!!a);let[c,u]=[new Float32Array(32),new Float32Array(16).fill(-1)];t.glifos.forEach((e,t)=>{c.set([e.x,e.y,e.em,e.m],t*4),u.set([e.de,e.para],t*2)}),e.uniform4fv(s.uGlifo,c),e.uniform2fv(s.uQual,u);let f=new Float32Array(12).fill(-1);t.textos.forEach((e,t)=>f.set(e,t*4)),e.uniform4fv(s.uTexto,f),e.drawElements(e.TRIANGLES,_.length,e.UNSIGNED_SHORT,0)};A(t.folha,f,t.ponta,t.resto<30),h();let j=Math.max(5,i*.017);y(2,d+j*.4,l+2,j*.6,3,.4,f+.5),g(3,v(0,d-j*.15,l+4,j,f+1.5),[(l+4)*2,j*2],[l+3,j-.75,0,0]);for(let e of t.voando){let n=re(e.voo,k);if(U.y+(d+n.baixo)*1.12<0)continue;h();let[r,i]=[l*.99,Math.max(4,(n.baixo-n.cima)/2)];y(n.z*.12,d+(n.cima+n.baixo)/2+n.z*.3,r,i,5+n.z*.16,(.44-.16*t.claro)/(1+n.z/190),f+1),A(e,f,[0,0],!1)}}return{medida:te,afinar:ne,porFrases:ee,pintar:W,alto:P,larguras:F,linha:g}}var{t:E,local:D}=s(location.pathname),O=174e3,k=[96.4,38,0,72.5,41,128.9,0,64.2,52,87.3,23.5,91,0,59.9,130.25,35,48,74.6,0,82.3,53.4,39.9,104,46.5,0,75,88.7,41,56.8].map(e=>Math.round(e*100)),A=30,j=E([`domingo`,`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`],[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]),M=e=>(e+1)%7,N=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),P=e=>{let t=N(e);return t*t*(3-2*t)},F=(e,t,n)=>e+(t-e)*n,I=e=>(e/100).toLocaleString(D,{minimumFractionDigits:2}),L=class{x;alvo;forca;freio;v=0;constructor(e,t,n,r){this.x=e,this.alvo=t,this.forca=n,this.freio=r}andar(e){return this.v+=((this.alvo-this.x)*this.forca-this.v*this.freio)*e,this.x+=this.v*e,Math.abs(this.v)+Math.abs(this.alvo-this.x)*4>.0012||(this.x=this.alvo,this.v=0,!1)}};function R(){let e=document.querySelector(`.cena-contas`),t=t=>e.querySelector(t),s=t(`.cc-palco`),c=t(`canvas`),l=t(`.cc-folhinha`),u=t(`.cc-lado`),d=t(`.cc-conta`),f=t(`.cc-aviso`),p=t(`.cc-passa`),m=t(`.cc-desfazer`),h=[...e.querySelectorAll(`.cc-fixas li`)],g=matchMedia(`(prefers-reduced-motion: reduce)`).matches,_=[],v=1,y=e=>O-k.slice(0,e-1).reduce((e,t)=>e+t,0)-_.reduce((t,n)=>t+(n.dia<=e?n.valor:0),0),b=e=>Math.max(0,Math.round(y(e)/(31-e)));function x(){t(`.cc-dia b`).textContent=String(v),t(`.cc-dia span`).textContent=j[M(v)],t(`.cc-valor`).textContent=I(b(v)),l.classList.toggle(`domingo`,M(v)===0);let[e,n]=[y(v),31-v],r=`${n} ${E(`dia`,`day`)}${n>1?`s`:``}`;d.textContent=e>0?E(`Sobram ${I(e)} para ${r}.`,`${I(e)} left for ${r}.`):E(`O mês passou ${I(-e)} do limite.`,`The month went ${I(-e)} over the limit.`),h.forEach(e=>e.classList.toggle(`paga`,Number(e.dataset.dia)<=v)),p.textContent=v<A?E(`Passar o dia`,`Next day`):E(`Voltar ao dia 1`,`Back to day 1`)}let S=e=>f.textContent=`${e} ${E(`Dá para gastar hoje`,`You can spend today`)} ${I(b(v))}.`,C=()=>S(`${E(`Dia`,`Day`)} ${v}, ${j[M(v)]}.`),w=null,D={largura:1,altura:1,cima:1,sobra:1,x:0,y:0},R={margem:1,dia:1,linha:1,numero:1},ee=[E(`Setembro`,`September`),...j,E(`Dá para gastar hoje`,`You can spend today`),...h.map(e=>e.dataset.nota)],z=1+j.length;function B(e){let{largura:t,altura:n}=D,{larguras:r,alto:i}=w,{margem:a}=R,o=String(Math.floor(e/100)),s=Math.max(2,o.length),c=Math.min((t-2*a)/(s*r[0]+.66*r[10]+.9*r[0]),R.numero),l=n-a*1.15-c*i,u=-t/2+a-c*.03,d=(e,t)=>{let n={x:u+r[e]*t/2,y:l+t*i/2,em:t,n:e};return u+=r[e]*t,n},f=[...o].map(e=>d(Number(e),c)),p=Array.from({length:3-f.length},()=>({...f[0],n:-1})),m=d(10,c*.66);m.y=l+c*i-c*.66*i/2;let h=String(e%100).padStart(2,`0`);return[...p,...f,m,...[...h].map(e=>d(Number(e),c*.45))]}function V(e,t,n){let{largura:r}=D,{larguras:i,alto:a}=w,{margem:o,dia:s,linha:c}=R,l=o*.9+s*a/2,u=-r/2+o-s*.03,d=[...String(e)].map(e=>{let t=Number(e);return u+=i[t]*s,{x:u-i[t]*s/2,y:l,em:s,de:t,para:t,m:1}});for(;d.length<2;)d.push({...d[0],de:-1,para:-1});u+=s*.1;let f=h.findIndex(t=>Number(t.dataset.dia)===e),p=n[2];return{voo:t,lado:e%2?1:-1,domingo:M(e)===0,glifos:[...d,...n],textos:[[u,l+s*a/2-c*.33,c,1+M(e)],[-r/2+o,p.y-p.em*a/2-c*.78,c,z],[u,l-s*a/2+c*.3,c,f<0?-1:z+1+f]]}}let H={de:[],para:[],t:1,dia:0,valor:-1};function U(e){let t=b(e);if(H.dia===e&&H.valor===t)return;let n=B(t);if(H.dia===e){let[e,t]=[H.t>.5,P(H.t)];H.de=H.para.map((n,r)=>({x:F(H.de[r].x,n.x,t),y:F(H.de[r].y,n.y,t),em:F(H.de[r].em,n.em,t),n:e?n.n:H.de[r].n})),H.t=0}else H.de=n,H.t=1;Object.assign(H,{para:n,dia:e,valor:t})}let te=()=>{let e=P(H.t);return H.para.map((t,n)=>{let r=H.de[n];return{x:F(r.x,t.x,e),y:F(r.y,t.y,e),em:F(r.em,t.em,e),de:r.n,para:t.n,m:r.n===t.n?1:H.t}})},ne=e=>B(b(e)).map(e=>({x:e.x,y:e.y,em:e.em,de:e.n,para:e.n,m:1})),re=()=>e.classList.contains(`viva`),W=new Float32Array(29),G=new L(-.2,-.2,60,9),K=new L(.2,.2,60,9),q=new L(0,0,90,9),ie=.6,J=[],ae=0,Y=!1,X=!1,Z=0;function oe(e){let t=v-1,n=!1,r=0;for(let e=0;e<W.length;e++)W[e]!==+(e<t)&&r++;let i=e/.66*(1+Math.max(0,r-4)*.12);for(let e=0;e<W.length;e++){let r=+(e<t);W[e]!==r&&(n=!0,(r?e>0&&W[e-1]<.09:e<W.length-1&&W[e+1]>.91)||(W[e]=N(W[e]+(r?i:-i))))}return n}function Q(){if(!w)return;let e=0;for(;e<W.length&&W[e]>0;)e++;U(e+1);let t=[];for(let n=e-1;n>=0;n--)W[n]<1&&t.push(V(n+1,W[n],ne(n+1)));w.pintar({claro:ae,giro:[G.x,K.x],resto:A-e,folha:V(e+1,0,te()),voando:t,ponta:[Math.max(-.05,q.x),ie]})}let se=n(e=>w?.afinar(e),$);function ce(e){se.comeca(e,Z);let t=Z?Math.min(.034,(e-Z)/1e3):1/120;Z=e;let n=oe(t);H.t<1&&(H.t=Math.min(1,H.t+t/.6),n=!0);let r=Math.hypot(innerWidth,innerHeight);for(let e=J.length-1;e>=0;e--){let a=J[e];a.t+=t;let o=i(a.t,r),s=Math.hypot(D.x-a.x,D.y-a.y),c=a.forca*P((1.02-o/r)/.62);s>a.raio&&s<=o&&(G.v+=c*1.5*(D.x-a.x)/r,K.v+=c*1.5*(a.y-D.y)/r,q.v+=c*4),a.raio=o,a.t>.5&&c<.02&&J.splice(e,1),n=!0}for(let e of[G,K,q])e.andar(t)&&(n=!0);Q(),n&&Y?requestAnimationFrame(ce):X=!1,se.acaba(n)}function $(){!X&&Y&&w&&(X=!0,Z=0,requestAnimationFrame(ce))}let le=()=>Math.max(1,e.offsetHeight-innerHeight),ue=t=>e.getBoundingClientRect().top+scrollY+le()*(.04+.92*(t-1)/29),de=0;function fe(){if(!re())return;let t=N((-e.getBoundingClientRect().top/le()-.04)/.92),n=1+Math.round(t*29);n!==v&&(v=n,x(),$(),v===de&&(de=0,C()))}p.addEventListener(`click`,()=>{let e=v<A?v+1:1;if(re())return de=e,scrollTo({top:ue(e),behavior:`smooth`});v=e,x(),C()});function pe(e){let t=_[_.length-1];m.hidden=!t,t&&(m.textContent=`${E(`Desfazer`,`Undo`)} ${t.nome.toLowerCase()}`),x(),S(e),$()}let me=[...e.querySelectorAll(`.cc-gastos button`)];if(me.forEach(e=>e.addEventListener(`click`,()=>{let{nome:t=``,valor:n=``}=e.dataset;_.push({dia:v,valor:Number(n)*100,nome:t}),q.v+=2.4,pe(`${t}, ${n}${E(`,`,`.`)}00.`)})),m.addEventListener(`click`,()=>{_.pop(),pe(E(`Gasto desfeito.`,`Expense undone.`)),m.hidden&&me[0].focus({preventScroll:!0})}),x(),g)return;function he(){let e=s.getBoundingClientRect(),t=parseFloat(getComputedStyle(s).paddingTop)-16;return[l,u].every(n=>{let r=n.getBoundingClientRect();return r.top-e.top>t&&r.bottom<e.bottom})}e.classList.add(`viva`);let ge=he()?c.getContext(`webgl2`,{antialias:devicePixelRatio<1.5,alpha:!0,premultipliedAlpha:!0}):null;if(!ge)return e.classList.remove(`viva`);function _e(){let[e,t]=[s.getBoundingClientRect(),l.getBoundingClientRect()],n=t.width*.022;if(Object.assign(D,{sobra:n,cima:Math.max(t.height*.125,46),largura:t.width-2*n,x:t.left-e.left+t.width/2,y:t.top-e.top+t.height/2}),D.altura=t.height-D.cima-n,!w)return;let{largura:r,altura:i}=D;Object.assign(R,{margem:r*.05,dia:Math.min(i*.33,r*.23),linha:Math.max(i*.082,21)}),R.numero=(i-R.margem*2.05-R.linha*1.9)/w.alto-R.dia,w.medida(e.width,e.height,D),w.porFrases(R.linha/w.linha*Math.min(devicePixelRatio||1,2)*1.2),H.dia=0}let ve=()=>{w=null,e.classList.remove(`viva`,`pronta`)};c.addEventListener(`webglcontextlost`,ve),fe();let ye=T(ge,ee).then(t=>{w=t,_e(),W.fill(1,0,v-1),Q(),e.classList.add(`pronta`),$()}).catch(e=>{console.error(e),ve()});r(ye),addEventListener(`scroll`,fe,{passive:!0}),new ResizeObserver(()=>{if(w){if(!he())return ve();_e(),Q()}}).observe(s),o(e=>{ae=e,Y&&!X&&Q()}),new IntersectionObserver(e=>{Y=e[e.length-1].isIntersecting,Y&&$()},{rootMargin:`10%`}).observe(e),s.addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`)return;let t=s.getBoundingClientRect(),[n,r]=[e.clientX-t.left,e.clientY-t.top];G.alvo=-.2+(n/t.width-.5)*.3,K.alvo=.2-(r/t.height-.5)*.24;let[i,a]=[(n-D.x)/(D.largura/2),(r-D.y)/(D.altura/2)],o=Math.abs(i)<1&&Math.abs(a)<1;q.alvo=o?.5*P((a+.6)/1.4):0,o&&(ie=N(i,-1,1)),$()}),s.addEventListener(`pointerleave`,()=>{G.alvo=-.2,K.alvo=.2,q.alvo=0,$()}),l.addEventListener(`click`,()=>p.click()),a((e,t,n=1)=>{if(!Y)return;let r=s.getBoundingClientRect();J.push({x:e-r.left,y:t-r.top,t:0,raio:0,forca:n}),$()})}e.then(R);