import{t as e}from"./aparece.C-gjKY7d.js";import{a as t}from"./folego.B9HbDDgY.js";import{t as n}from"./folha.C0fDgbXi.js";import{t as r}from"./tema.1pAT-eKm.js";import{a as i,c as a,i as o,o as s,r as c}from"./galpao-gl.dao7Boi1.js";import{n as l}from"./idioma.2Bg6S8Fd.js";var u={raio:7.25,meia:25.25,rotuloDe:-24.1,rotuloAte:14.7,faixa:15.1,porta:19.3},d=Math.hypot(-.5,.62,.86),f=[-.5/d,.62/d,.86/d],p=`
precision highp float;
uniform float uClaro;
const vec3 L = vec3(${f.map(e=>e.toFixed(5)).join(`,`)});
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
}`,m=`
/** as luzes do estúdio giram junto com a pilha: o reflexo corre sempre ao longo dela */
uniform mat2 uEstudio;
uniform vec3 uOlho;
/** Um painel de luz: d é onde ele está, meio é o tamanho, m é a maciez da beira. */
float painel(vec3 r, vec3 d, vec3 lado, vec2 meio, float m) {
  float k = dot(r, d);
  if (k < 0.03) return 0.0;
  vec2 q = abs(vec2(dot(r, lado), dot(r, cross(d, lado))) / k) - meio;
  return smoothstep(m, -m, q.x) * smoothstep(m, -m, q.y);
}
vec3 estudio(vec3 r, float m) {
  r.xy = uEstudio * r.xy;
  vec3 papel = mix(vec3(0.014), vec3(0.6, 0.59, 0.58), uClaro);
  vec3 sala = mix(vec3(0.05), vec3(0.24), uClaro);
  vec3 c = mix(papel, sala, smoothstep(-0.3, 0.5, r.z));
  // e duas bandeiras pretas dão corte ao metal
  c *= 1.0 - 0.8 * max(painel(r, vec3(-0.2588, 0.0, 0.9659), vec3(0.9659, 0.0, 0.2588), vec2(0.13, 3.0), m * 0.6), painel(r, vec3(0.6428, 0.0, 0.766), vec3(-0.766, 0.0, 0.6428), vec2(0.16, 3.0), m * 0.6));
  c += vec3(1.0, 0.97, 0.93) * 13.0 * painel(r, vec3(-0.7372, 0.0, 0.6757), vec3(0.6757, 0.0, 0.7372), vec2(0.17, 1.9), m);
  c += vec3(1.0, 0.98, 0.95) * 2.6 * painel(r, vec3(0.9285, 0.0, 0.3714), vec3(-0.3714, 0.0, 0.9285), vec2(0.13, 2.2), m);
  // dois fios de luz por trás desenham a beira dela no papel
  c += mix(vec3(2.6), vec3(0.5), uClaro) * painel(r, vec3(0.8192, 0.0, -0.5736), vec3(0.5736, 0.0, 0.8192), vec2(0.16, 2.4), m);
  c += mix(vec3(1.7), vec3(0.3), uClaro) * painel(r, vec3(-0.8192, 0.0, -0.5736), vec3(0.5736, 0.0, -0.8192), vec2(0.13, 2.4), m);
  c += vec3(1.1) * painel(r, vec3(0.0, 0.8944, 0.4472), vec3(1.0, 0.0, 0.0), vec2(0.8, 0.45), 0.35);
  return c;
}
vec3 pele(vec3 cor, vec3 f0, vec3 n, vec3 v, float m) {
  float nv = clamp(dot(n, v), 0.0, 1.0);
  vec3 f = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0) * (1.0 - m);
  vec3 ceu = mix(vec3(0.2), vec3(0.5), uClaro) * (0.78 + 0.22 * n.y);
  return cor * (ceu + max(dot(n, L), 0.0) * mix(1.12, 0.86, uClaro)) + f * estudio(reflect(-v, n), m);
}
vec3 revela(vec3 c) { return srgb(c / (1.0 + c * 0.2)); }`,h=`#version 300 es
layout(location = 0) in vec3 a;
layout(location = 1) in vec3 n;
uniform mat4 uPV, uM;
out vec3 vL, vN, vP;
void main() {
  vec4 w = uM * vec4(a, 1.0);
  vL = a;
  vN = n;
  vP = w.xyz;
  gl_Position = uPV * w;
}`,g=`#version 300 es
${p}
${m}
in vec3 vL, vN, vP;
uniform mat3 uR;
/** a malha de riscos do rótulo, em mm: distância entre eles e meio tamanho, na volta e na altura */
uniform vec4 uPasso;
/** xy: onde a malha começa; z: quanto já carregou, de 0 a 1; w: brilho da fileira que está acendendo */
uniform vec4 uCarga;
out vec4 sai;
const float R = ${u.raio.toFixed(2)};
const vec3 LARANJA = vec3(1.0, 0.135, 0.006);
void main() {
  vec3 v = normalize(uOlho - vP);
  vec3 n0 = normalize(vN);
  vec3 n = normalize(uR * n0);
  float ra = length(vL.xz);
  vec3 dx = dFdx(vL), dy = dFdy(vL);
  vec3 tg = vec3(vL.z, 0.0, -vL.x) / max(ra, 0.001);
  // quantos mm cabem num pixel, na volta e na altura
  vec2 px = max(vec2(abs(dot(dx, tg)) + abs(dot(dy, tg)), abs(dx.y) + abs(dy.y)), 0.0005);

  vec3 cor = vec3(0.0095, 0.0098, 0.0108), f0 = vec3(0.045), brilha = vec3(0.0);
  float m = 0.055;
  // onde a superfície vira dentro de poucos pixels, o reflexo amacia para não serrilhar
  float vira = min(length(fwidth(n)) * 1.1, 0.8);
  bool metal = (ra < 2.62 && vL.y > 22.8) || (vL.y < -24.7 && ra < 5.3);
  if (metal) {
    cor = vec3(0.05);
    f0 = vec3(0.74, 0.725, 0.7);
    m = 0.2;
  } else if (vL.y > 22.9 && ra < 3.9) {
    cor = vec3(0.02);
    m = 0.4;
  } else {
    float tampa = clamp(0.5 + (vL.y - ${u.faixa.toFixed(1)}) / px.y, 0.0, 1.0);
    // os riscos impressos no rótulo
    vec2 q = vec2(atan(vL.x, vL.z) * R, vL.y) / uPasso.xy + uCarga.xy;
    vec2 casa = floor(q);
    vec2 d = abs(fract(q) - 0.5) * uPasso.xy - uPasso.zw;
    vec2 c = clamp(0.5 - d / px, 0.0, 1.0);
    float cheio = 4.0 * uPasso.z * uPasso.w / (uPasso.x * uPasso.y);
    float risco = mix(c.x * c.y, cheio, smoothstep(0.3, 0.85, max(px.x / uPasso.x, px.y / uPasso.y)));
    float y = (casa.y + 0.5 - uCarga.y) * uPasso.y;
    risco *= step(${u.rotuloDe.toFixed(1)}, y - uPasso.w) * step(y + uPasso.w, ${u.rotuloAte.toFixed(1)}) * step(R - 0.25, ra) * (1.0 - tampa);
    // a carga sobe do fundo para a tampa, com a beira irregular
    float alto = (y - (${u.rotuloDe.toFixed(1)})) / ${(u.rotuloAte-u.rotuloDe).toFixed(1)};
    float subiu = (uCarga.z * 1.16 - alto) * 24.0 - acaso(casa + 7.0) * 3.4;
    float aceso = smoothstep(0.0, 1.0, subiu);
    cor = mix(cor, mix(vec3(0.05), LARANJA * 0.96, aceso), risco);
    brilha = LARANJA * risco * aceso * (0.16 + 1.1 * uCarga.w * exp(-max(subiu, 0.0) * 0.55));
    cor = mix(cor, LARANJA * 0.92, tampa);
    m = mix(m, 0.11, tampa);
    // um vinco escuro entre a tampa e o rótulo
    float vinco = clamp(1.0 - abs(vL.y - ${(u.faixa-.22).toFixed(2)}) / max(0.16, px.y), 0.0, 1.0);
    cor *= 1.0 - 0.85 * vinco;

    // a porta USB-C, na lateral da tampa
    if (vL.z > 3.0 && vL.y > 16.5 && vL.y < 22.2) {
      vec2 u = vec2(vL.x, vL.y - ${u.porta.toFixed(1)});
      vec2 eixo = vec2(clamp(u.x, -2.95, 2.95), 0.0);
      float dp = length(u - eixo) - 1.8;
      float w = max(px.x, px.y);
      cor *= 1.0 - 0.6 * smoothstep(0.42, 0.0, dp);
      float aro = clamp(0.5 - dp / w, 0.0, 1.0);
      if (aro > 0.0) {
        vec2 g = normalize(u - eixo + 1e-4);
        float k = clamp((dp + 0.46) / 0.46, 0.0, 1.0) * 2.0 - 1.0;
        vec3 na = normalize(uR * normalize(vec3(g * k * 0.9, 1.0)));
        vec3 metalico = pele(vec3(0.05), vec3(0.78, 0.77, 0.75), na, v, 0.2 + min(w * 1.7, 0.7));
        // dentro: a lingueta com os contatos, um pouco para o fundo
        vec3 vl = v * uR;
        vec2 z = u - vl.xy / max(vl.z, 0.3) * 1.15;
        float dl = length(z - vec2(clamp(z.x, -2.2, 2.2), 0.0)) - 0.4;
        float contato = smoothstep(0.17, 0.1, abs(fract(z.x / 0.56) - 0.5) * 0.56) * step(abs(z.x), 2.3) * smoothstep(0.03, -0.03, abs(z.y) - 0.22);
        vec3 buraco = mix(vec3(0.004), vec3(0.012), smoothstep(-1.2, 1.2, z.y));
        buraco = mix(buraco, mix(vec3(0.034), vec3(0.62, 0.36, 0.1) * 0.7, contato), smoothstep(w, -w, dl));
        vec3 porta = mix(buraco, metalico, smoothstep(-w, w, dp + 0.46));
        vec3 fora = pele(cor, f0, n, v, m + vira);
        sai = vec4(revela(mix(fora, porta, aro)), 1.0);
        return;
      }
    }
  }
  sai = vec4(revela(pele(cor, f0, n, v, m + vira) + brilha), 1.0);
}`,_=`#version 300 es
layout(location = 0) in vec3 a;
layout(location = 1) in vec3 n;
layout(location = 2) in float m;
uniform mat4 uPV, uM;
uniform mat3 uR;
out vec3 vN, vP;
flat out float vM;
void main() {
  vec4 w = uM * vec4(a, 1.0);
  vN = uR * n;
  vP = w.xyz;
  vM = m;
  gl_Position = uPV * w;
}`,v=`
uniform vec3 uCurva[4];
vec3 ponto(float t) {
  float s = 1.0 - t;
  return s * s * s * uCurva[0] + 3.0 * s * s * t * uCurva[1] + 3.0 * s * t * t * uCurva[2] + t * t * t * uCurva[3];
}`,y=`#version 300 es
layout(location = 0) in vec2 a;
uniform mat4 uPV;
uniform vec3 uPlano;
uniform float uRaio;
${v}
out vec3 vN, vP;
flat out float vM;
void main() {
  float t = a.x, s = 1.0 - t;
  vec3 d = normalize(s * s * (uCurva[1] - uCurva[0]) + 2.0 * s * t * (uCurva[2] - uCurva[1]) + t * t * (uCurva[3] - uCurva[2]));
  vec3 b = normalize(cross(d, uPlano));
  vN = b * cos(a.y) + cross(d, b) * sin(a.y);
  vP = ponto(t) + vN * uRaio;
  vM = 1.0;
  gl_Position = uPV * vec4(vP, 1.0);
}`,b=`#version 300 es
${p}
${m}
in vec3 vN, vP;
flat in float vM;
out vec4 sai;
void main() {
  vec3 n = normalize(vN), v = normalize(uOlho - vP);
  float vira = min(length(fwidth(n)) * 1.1, 0.8);
  vec3 c = vM < 0.5 ? pele(vec3(0.06), vec3(0.8, 0.79, 0.78), n, v, 0.24 + vira)
    : vM < 1.5 ? pele(mix(vec3(0.013), vec3(0.019), uClaro), vec3(0.024), n, v, 0.3 + vira)
    : vec3(0.006);
  sai = vec4(revela(c), 1.0);
}`,x=`#version 300 es
precision highp float;
layout(location = 0) in vec2 a;
uniform mat4 uPV;
uniform vec3 uFio[2];
uniform float uEscala;
${v}
const vec3 L = vec3(${f.map(e=>e.toFixed(5)).join(`,`)});
out vec3 vD;
flat out vec2 vR;
vec3 onde(float t) { return t < 0.25 ? mix(uFio[0], uFio[1], t * 4.0) : ponto((t - 0.25) / 0.75); }
vec2 cai(float t) {
  vec3 p = onde(t);
  return p.xy - L.xy * (p.z / L.z);
}
void main() {
  vec3 c = onde(a.x);
  vec2 d = normalize(cai(min(a.x + 0.01, 1.0)) - cai(max(a.x - 0.01, 0.0)) + 1e-5);
  float r = mix(4.6, 1.65, smoothstep(0.17, 0.25, a.x)) * uEscala;
  float mole = 0.1 * max(c.z, 0.0) + 0.5 * uEscala;
  vR = vec2(r, mole);
  vD = vec3(a.y * (r + mole), a.x, smoothstep(48.0, 14.0, c.z / uEscala));
  gl_Position = uPV * vec4(cai(a.x) + vec2(-d.y, d.x) * vD.x, 0.0, 1.0);
}`,ee=`#version 300 es
precision highp float;
in vec3 vD;
flat in vec2 vR;
uniform vec2 uForca;
out vec4 sai;
void main() {
  sai = vec4(0.0, 0.0, 0.0, smoothstep(vR.x + vR.y, vR.x - vR.y, abs(vD.x)) * min(1.0, vR.x / vR.y) * smoothstep(0.0, 0.06, vD.y) * vD.z * uForca.x);
}`,S=`#version 300 es
uniform mat4 uPV;
uniform vec2 uMeia;
out vec2 vQ;
void main() {
  vQ = (vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0) * uMeia;
  gl_Position = uPV * vec4(vQ, 0.0, 1.0);
}`,C=`#version 300 es
${p}
in vec2 vQ;
uniform mat3 uR;
uniform vec4 uOnde;
uniform vec2 uForca;
out vec4 sai;
void main() {
  vec3 o = ((vec3(vQ, 0.0) - uOnde.xyz) / uOnde.w) * uR;
  vec3 l = L * uR;
  float t = max(-dot(o.xz, l.xz) / max(dot(l.xz, l.xz), 0.0001), 0.0);
  float mole = 0.17 * t + 0.35;
  float dentro = smoothstep(mole, -mole, length(o.xz + l.xz * t) - ${u.raio.toFixed(2)}) * smoothstep(mole, -mole, abs(o.y + l.y * t) - 24.4);
  // perto de onde encosta, o papel escurece mesmo fora da sombra
  vec2 d = vec2(length(o.xz) - ${u.raio.toFixed(2)}, abs(o.y) - 24.4);
  float longe = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  float canto = exp(-max(longe, 0.0) * 0.42);
  sai = vec4(0.0, 0.0, 0.0, 1.0 - (1.0 - dentro * uForca.x) * (1.0 - canto * uForca.y));
}`,w=`#version 300 es
layout(location = 0) in vec4 a;
uniform mat4 uPV;
/** xy: o canto de cima do número; z: px por milésimo; w: meia largura do risco, em px */
uniform vec4 uNumero;
uniform float uVao;
out vec2 vQ, vPapel;
flat out vec2 vMeio;
flat out float vOrdem;
void main() {
  vec2 k = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  float cima = uNumero.y - a.y * uNumero.z - uVao, baixo = uNumero.y - a.z * uNumero.z + uVao;
  vMeio = vec2(uNumero.w, (cima - baixo) * 0.5);
  vQ = k * (vMeio + 1.5);
  vPapel = vec2(uNumero.x + a.x * uNumero.z, (cima + baixo) * 0.5) + vQ;
  vOrdem = a.w;
  gl_Position = uPV * vec4(vPapel, 0.0, 1.0);
}`,T=`#version 300 es
${p}
in vec2 vQ, vPapel;
flat in vec2 vMeio;
flat in float vOrdem;
/** xy: para onde a pilha rola; z: até onde ela já passou; w: até qual risco está aceso */
uniform vec4 uAceso;
/** x: quanto o risco apagado aparece; y: px do aparelho por px; z: raio da pilha, em px */
uniform vec3 uJeito;
out vec4 sai;
void main() {
  float r = min(vMeio.x * 0.5, 1.6);
  vec2 d = abs(vQ) - vMeio + r;
  float cobre = clamp(0.5 - (length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r) * uJeito.y, 0.0, 1.0);
  float passou = uAceso.z - dot(vPapel, uAceso.xy);
  float aceso = smoothstep(-1.0, 1.0, passou) * clamp(uAceso.w - vOrdem, 0.0, 1.0);
  // a tinta sai forte de baixo da pilha e assenta; no papel, ela falha um pouco no grão
  float novo = exp(-max(passou, 0.0) / (uJeito.z * 2.2));
  float falha = smoothstep(0.62, 0.9, ruido(vPapel * 0.85)) * 0.2 + (acaso(floor(vPapel * 1.3)) - 0.5) * 0.08;
  vec3 tinta = mix(vec3(1.0, 0.45, 0.13), vec3(0.945, 0.375, 0.05), uClaro);
  tinta = mix(tinta, vec3(1.0, 0.62, 0.28), novo * 0.55);
  vec3 apagado = mix(vec3(0.96, 0.95, 0.93), vec3(0.1), uClaro);
  float a = mix(uJeito.x, 0.97 - falha, aceso);
  sai = vec4(mix(apagado, tinta, aceso), 1.0) * a * cobre;
}`;function E(e,t=128){let n=[],r=[];for(let i of e){let e=n.length/6;i.forEach(([a,o],s)=>{let[c,l]=[i[Math.max(0,s-1)],i[Math.min(i.length-1,s+1)]],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1,[d,f]=[(l[1]-c[1])/u,(c[0]-l[0])/u];for(let i=0;i<=t;i++){let c=i/t*Math.PI*2,[l,u]=[Math.sin(c),Math.cos(c)];if(n.push(a*l,o,a*u,d*l,f,d*u),s&&i<t){let n=e+s*(t+1)+i;r.push(n,n+1,n-t-1,n+1,n-t,n-t-1)}}})}return{v:new Float32Array(n),i:new Uint16Array(r)}}var D=(e,t,n,r)=>Array.from({length:7},(i,a)=>{let o=(r?a:6-a)/6*(Math.PI/2);return r?[e-n+Math.cos(o)*n,t-n+Math.sin(o)*n]:[e-n+Math.cos(o)*n,t+n-Math.sin(o)*n]}),te=()=>E([[[0,-24.95],[5.3,-24.95]],[[5.3,-24.95],...D(u.raio,-25.25,1,!1),...D(u.raio,23.9,1.15,!0),[4,23.9]],[[4,23.9],[3.85,23.3],[2.5,23.3]],[[2.5,23.3],...D(2.5,u.meia,.5,!0),[0,u.meia]]]);function O(e,t=56){let n=[],r=[];for(let{m:i,q:a,aneis:o}of e){let e=n.length/7,s=(e,t)=>Math.sign(e)*Math.abs(e)**t;o.forEach((c,l)=>{let[u,d]=[o[Math.max(0,l-1)],o[Math.min(o.length-1,l+1)]],f=e=>d.z===u.z?0:(u.x*Math.abs(e)+u.r-d.x*Math.abs(e)-d.r)/(d.z-u.z),p=2+(a-2)*Math.min(1,c.x/2);for(let a=0;a<t;a++){let o=a/t*Math.PI*2,[u,d]=[Math.cos(o),Math.sin(o)],[m,h]=[c.x+c.r,c.r],[g,_]=[s(u,2-2/p)/m,s(d,2-2/p)/h],v=Math.hypot(g,_)||1;[g,_]=[g/v,_/v];let y=f(g),b=Math.hypot(1,y);if(n.push(s(u,2/p)*m,s(d,2/p)*h,c.z,...c.plano?[0,0,c.plano]:[g/b,_/b,y/b],i),l){let[n,i]=[e+l*t+a,e+l*t+(a+1)%t];r.push(n,i,n-t,i,i-t,n-t)}}})}return{v:new Float32Array(n),i:new Uint16Array(r)}}var k=()=>O([{m:2,q:4,aneis:[{z:-6.3,x:0,r:.01,plano:-1},{z:-6.3,x:2.8,r:1,plano:-1}]},{m:0,q:4,aneis:[{z:-6.3,x:2.8,r:1,plano:-1},{z:-6.4,x:2.8,r:1.12},{z:-6.2,x:2.8,r:1.28},{z:-5.8,x:2.8,r:1.3},{z:1.1,x:2.8,r:1.3}]},{m:1,q:3.2,aneis:[{z:.9,x:2.8,r:1.3,plano:-1},{z:.9,x:2.9,r:2.7,plano:-1}]},{m:1,q:3.2,aneis:[{z:.9,x:2.9,r:2.7},{z:1.05,x:2.9,r:2.95},{z:1.5,x:2.9,r:3.12},{z:3.2,x:2.9,r:3.15},{z:3.3,x:2.9,r:2.98},{z:3.6,x:2.9,r:2.98},{z:3.7,x:2.9,r:3.15},{z:12.8,x:2.88,r:3.1},{z:13.6,x:2.75,r:3},{z:14.3,x:2.4,r:2.8},{z:14.7,x:1.9,r:2.55},{z:14.8,x:0,r:2.25},{z:15.4,x:0,r:2.2},...[0,1,2,3].flatMap(e=>[{z:16.4+e*1.35,x:0,r:2.15-e*.05},{z:17.2+e*1.35,x:0,r:2.15-e*.05},{z:17.35+e*1.35,x:0,r:1.72},{z:17.6+e*1.35,x:0,r:1.72}]),{z:22,x:0,r:1.65}]}]),ne=21.8;function A(e,t,n){let r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=t;o++)if(r.push(a/e,n(o/t)),a<e&&o<t){let e=a*(t+1)+o;i.push(e,e+1,e+t+1,e+1,e+t+2,e+t+1)}return{v:new Float32Array(r),i:new Uint16Array(i)}}var j=({r:e,c:t,s:n})=>[e[0]*n,e[1]*n,e[2]*n,0,e[3]*n,e[4]*n,e[5]*n,0,e[6]*n,e[7]*n,e[8]*n,0,t[0],t[1],t[2],1],M=({r:e,c:t,s:n},r,i,a)=>[t[0]+(e[0]*r+e[3]*i+e[6]*a)*n,t[1]+(e[1]*r+e[4]*i+e[7]*a)*n,t[2]+(e[2]*r+e[5]*i+e[8]*a)*n];function re(e){let t=e.getContext(`webgl2`,{antialias:devicePixelRatio<1.8,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`});if(!t)return null;let n=t,r=n.getExtension(`KHR_parallel_shader_compile`),i=[];function o(e,t){let r=n.createProgram();for(let[i,a]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,t]]){let e=n.createShader(i);n.shaderSource(e,a),n.compileShader(e),n.attachShader(r,e)}n.linkProgram(r);let a={p:r,u:{}};return i.push(a),a}let s=o(h,g),c=o(_,b),l=o(y,b),d=o(x,ee),f=o(S,C),p=o(w,T);async function m(){for(;r&&!i.every(({p:e})=>n.getProgramParameter(e,r.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,40));for(let{p:e,u:t}of i){if(!n.getProgramParameter(e,n.LINK_STATUS))throw Error(`${n.getProgramInfoLog(e)} ${n.getAttachedShaders(e).map(e=>n.getShaderInfoLog(e)).join(` `)}`);let r=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);for(let i=0;i<r;i++){let r=n.getActiveUniform(e,i).name.replace(`[0]`,``);t[r]=n.getUniformLocation(e,r)}}}function v({v:e,i:t},r){let i=n.createVertexArray();n.bindVertexArray(i),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,e,n.STATIC_DRAW);let a=r.reduce((e,t)=>e+t,0)*4,o=0;return r.forEach((e,t)=>{n.enableVertexAttribArray(t),n.vertexAttribPointer(t,e,n.FLOAT,!1,a,o),o+=e*4}),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ELEMENT_ARRAY_BUFFER,t,n.STATIC_DRAW),n.bindVertexArray(null),{vao:i,n:t.length}}let E={pilha:v(te(),[3,3]),plugue:v(k(),[3,3,1]),cabo:v(A(72,14,e=>e*Math.PI*2),[2]),fita:v(A(96,1,e=>e*2-1),[2])},D=e=>{n.bindVertexArray(e.vao),n.drawElements(n.TRIANGLES,e.n,n.UNSIGNED_SHORT,0)},O=n.createVertexArray(),re=n.createVertexArray(),N=n.createBuffer(),P=0;n.bindVertexArray(re),n.bindBuffer(n.ARRAY_BUFFER,N),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,4,n.FLOAT,!1,0,0),n.vertexAttribDivisor(0,1),n.bindVertexArray(null);function F(e){P=e.length/4,n.bindBuffer(n.ARRAY_BUFFER,N),n.bufferData(n.ARRAY_BUFFER,e,n.STATIC_DRAW)}let I=1,L=1,R=1,ie=1,z=1,B=[];function V(t,n){[I,L]=[t,n],R=Math.min(devicePixelRatio||1,2)*ie,e.width=Math.round(t*R),e.height=Math.round(n*R),z=1.9*Math.max(L,I*.62);let[r,i]=[z*.12,z*1.3];return B=a([2*z/I,0,0,0,0,2*z/L,0,0,0,0,(i+r)/(r-i),-1,0,0,2*i*r/(r-i),0],[1,0,0,0,0,1,0,0,0,0,1,0,0,0,-z,1]),z}function H(e){ie=e,V(I,L)}n.clearColor(0,0,0,0),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);function U(t){n.viewport(0,0,e.width,e.height),n.depthMask(!0),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT);let r=({p:e,u:r})=>{n.useProgram(e),n.uniformMatrix4fv(r.uPV,!1,B),r.uClaro&&n.uniform1f(r.uClaro,t.claro),r.uOlho&&n.uniform3f(r.uOlho,0,0,z);let[i,a]=[Math.sin(t.estudio),Math.cos(t.estudio)];return r.uEstudio&&n.uniformMatrix2fv(r.uEstudio,!1,[a,-i,i,a]),r};n.disable(n.DEPTH_TEST);let i=r(p);n.uniform4f(i.uNumero,t.numero.x,t.numero.y,t.numero.escala,t.numero.traco),n.uniform1f(i.uVao,t.numero.vao),n.uniform4f(i.uAceso,...t.aceso),n.uniform3f(i.uJeito,t.fantasma,R,u.raio*t.pilha.s),n.bindVertexArray(re),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,P);let a=[.62-.24*t.claro,.6-.26*t.claro];if(i=r(f),n.uniform2f(i.uMeia,I/2,L/2),n.uniformMatrix3fv(i.uR,!1,t.pilha.r),n.uniform4f(i.uOnde,...t.pilha.c,t.pilha.s),n.uniform2f(i.uForca,...a),n.bindVertexArray(O),n.drawArrays(n.TRIANGLE_STRIP,0,4),t.cabo&&(n.blendEquationSeparate(n.FUNC_ADD,n.MAX),i=r(d),n.uniform2f(i.uForca,...a),n.uniform3fv(i.uCurva,t.cabo.curva.flat()),n.uniform3fv(i.uFio,[...M(t.cabo.plugue,0,0,1),...M(t.cabo.plugue,0,0,ne)]),n.uniform1f(i.uEscala,t.cabo.plugue.s),D(E.fita),n.blendEquation(n.FUNC_ADD)),n.enable(n.DEPTH_TEST),i=r(s),n.uniformMatrix4fv(i.uM,!1,j(t.pilha)),n.uniformMatrix3fv(i.uR,!1,t.pilha.r),n.uniform4f(i.uPasso,...t.passo),n.uniform4f(i.uCarga,...t.fase,t.carga,t.ponta),D(E.pilha),t.cabo){i=r(c),n.uniformMatrix4fv(i.uM,!1,j(t.cabo.plugue)),n.uniformMatrix3fv(i.uR,!1,t.cabo.plugue.r),D(E.plugue),i=r(l);let[e,a,,o]=t.cabo.curva,[s,u]=[a.map((t,n)=>t-e[n]),o.map((t,n)=>t-e[n])],d=[s[1]*u[2]-s[2]*u[1],s[2]*u[0]-s[0]*u[2],s[0]*u[1]-s[1]*u[0]],f=Math.hypot(...d)||1;n.uniform3fv(i.uCurva,t.cabo.curva.flat()),n.uniform3f(i.uPlano,d[0]/f,d[1]/f,d[2]/f),n.uniform1f(i.uRaio,1.65*t.cabo.plugue.s),D(E.cabo)}n.bindVertexArray(null)}return{compilar:m,medida:V,afinar:H,porRiscos:F,pintar:U}}var N={medio:{h:367.7,a:7.9365,b:20.939,f:.1772,t:[[1,547,1037,3020,3597],[2,530,1037,3020,3597],[3,513,1037,3020,3597],[4,490,1040,3020,3597],[5,460,1040,3023,3597],[6,430,1043,3023,3597],[7,393,1043,3023,3597],[8,357,3597],[9,317,3597],[10,270,3597],[11,220,3597],[12,167,3597],[13,110,3597],[14,77,3597],[15,80,3597],[16,80,3597],[17,83,3597],[18,3020,3597],[19,3020,3597],[20,3020,3597],[21,3020,3597],[22,3023,3597],[23,3023,3597],[24,3023,3597],[27,2790,3597],[28,2790,3597],[29,2790,3597],[30,2790,3597],[31,2790,3597],[32,2790,3597],[33,2793,3597],[34,2793,3597],[35,2793,3597],[40,823,1307,3057,3597],[41,547,1307,2837,3597],[42,403,1307,2680,3597],[43,303,1307,2550,3597],[44,230,1307,2440,3597],[45,177,1307,2347,3597],[46,130,1307,2253,3597],[47,97,1307,2163,3597],[48,70,1307,2077,3597],[49,50,1303,1993,3597],[50,33,690,1910,3597],[51,23,617,1820,2910,3007,3597],[52,17,593,1727,2783,3007,3597],[53,17,590,1627,2680,3007,3597],[54,17,610,1503,2590,3007,3597],[55,20,673,1350,2507,3007,3597],[56,30,2427,3007,3597],[57,43,2347,3007,3597],[58,63,2263,3007,3597],[59,90,2177,3007,3597],[60,127,2090,3007,3597],[61,170,1993,3007,3597],[62,233,1887,3007,3597],[63,313,1763,3007,3597],[64,430,1610,3007,3597],[65,617,1383,3007,3597],[69,1007,2690],[70,663,3030],[71,483,3210],[72,353,3337],[73,263,3427],[74,193,3493],[75,143,3543],[76,103,3580],[77,73,3610],[78,50,3630],[79,33,763,2913,3643],[80,23,640,3033,3653],[81,20,600,3073,3657],[82,17,590,3083,3657],[83,17,600,3077,3657],[84,23,640,3033,3650],[85,30,763,2913,3640],[86,47,3623],[87,67,3603],[88,93,3573],[89,133,3533],[90,183,3480],[91,250,3410],[92,337,3320],[93,467,3190],[94,660,2993],[95,1027,2627],[99,863,2830],[100,593,3100],[101,430,3263],[102,320,3370],[103,240,3450],[104,177,3510],[105,127,3557],[106,93,3590],[107,63,3617],[108,47,1037,2637,3633],[109,30,707,2970,3647],[110,23,623,3053,3653],[111,17,593,3080,3657],[112,17,590,3083,3657],[113,20,610,3067,3653],[114,23,667,3010,3647],[115,37,853,2823,3633],[116,53,3617],[117,77,3593],[118,107,3560],[119,147,3517],[120,203,3460],[121,277,3383],[122,377,3277],[123,520,3137],[124,747,2907],[125,1277,2383]]},largo:{h:292.3,a:7.0922,b:17.851,f:.0203,t:[[0,447,830,2380,2860],[1,437,830,2380,2860],[2,423,830,2380,2860],[3,407,830,2380,2860],[4,390,833,2380,2860],[5,367,833,2380,2860],[6,347,833,2380,2860],[7,320,833,2380,2860],[8,293,833,2380,2860],[9,263,2860],[10,233,2860],[11,197,2860],[12,160,2860],[13,123,2860],[14,77,2860],[15,63,2860],[16,63,2860],[17,63,2860],[18,67,2860],[19,2380,2860],[20,2380,2860],[21,2380,2860],[22,2380,2860],[23,2380,2860],[24,2380,2860],[25,2380,2860],[26,2380,2860],[31,2207,2860],[32,2207,2860],[33,2207,2860],[34,2207,2860],[35,2207,2860],[36,2207,2860],[37,2207,2860],[38,2210,2860],[39,2210,2860],[45,817,970,2493,2860],[46,507,1037,2307,2860],[47,377,1037,2180,2860],[48,293,1037,2087,2860],[49,230,1037,2007,2860],[50,183,1037,1933,2860],[51,140,1037,1863,2860],[52,110,1037,1803,2860],[53,83,1037,1740,2860],[54,63,1037,1680,2860],[55,47,660,1620,2860],[56,37,560,1560,2860],[57,27,513,1500,2310,2357,2860],[58,20,490,1437,2217,2357,2860],[59,17,483,1373,2143,2357,2860],[60,17,487,1303,2080,2357,2860],[61,20,503,1223,2017,2357,2860],[62,23,543,1130,1963,2357,2860],[63,30,640,990,1910,2357,2860],[64,40,1853,2357,2860],[65,57,1793,2357,2860],[66,73,1733,2357,2860],[67,100,1673,2357,2860],[68,130,1610,2357,2860],[69,173,1537,2357,2860],[70,223,1457,2357,2860],[71,290,1367,2357,2860],[72,393,1243,2357,2860],[73,560,1060,2357,2860],[78,780,2143],[79,553,2373],[80,407,2520],[81,310,2620],[82,237,2690],[83,180,2750],[84,137,2790],[85,103,2823],[86,77,2850],[87,57,2870],[88,40,680,2240,2887],[89,30,560,2363,2897],[90,23,510,2417,2903],[91,20,487,2440,2907],[92,17,480,2443,2907],[93,17,487,2440,2907],[94,20,507,2420,2903],[95,27,550,2377,2897],[96,37,653,2267,2887],[97,50,2870],[98,70,2850],[99,93,2827],[100,123,2793],[101,167,2747],[102,220,2693],[103,290,2623],[104,383,2527],[105,523,2383],[106,743,2167],[111,807,2117],[112,557,2370],[113,417,2513],[114,317,2613],[115,243,2687],[116,183,2747],[117,140,2790],[118,103,2823],[119,77,2850],[120,57,2870],[121,40,697,2223,2883],[122,30,567,2357,2897],[123,23,510,2413,2903],[124,20,487,2437,2907],[125,17,480,2443,2907],[126,17,483,2440,2907],[127,20,503,2423,2903],[128,27,543,2380,2897],[129,37,643,2280,2887],[130,50,2870],[131,67,2853],[132,90,2827],[133,123,2793],[134,163,2750],[135,217,2697],[136,283,2627],[137,380,2530],[138,513,2397],[139,720,2187],[140,1333,1587]]},pe:{h:1162.7,a:14.0845,b:32.929,f:.7714,t:[[0,860,1603,4597,5523],[1,840,1603,4597,5523,7800,9933],[2,813,1607,4597,5523,7307,10427],[3,780,1607,4597,5523,7020,10713],[4,740,1607,4597,5523,6817,10917],[5,700,1610,4597,5523,6663,11073],[6,650,1610,4597,5523,6540,11193],[7,597,1610,4597,5523,6447,11290],[8,540,5523,6370,11367],[9,477,5523,6310,11427],[10,407,5523,6260,11477],[11,337,5523,6220,7643,10080,11513],[12,257,5523,6190,7337,10393,11543],[13,170,5523,6167,7190,10540,11567],[14,120,5523,6150,7110,10623,11583],[15,123,5523,6140,7070,10663,11593],[16,123,5523,6137,7053,10680,11597],[17,127,5523,6137,7050,10683,11597],[18,4597,5523,6140,7067,10667,11593],[19,4597,5523,6150,7103,10630,11583],[20,4597,5523,6163,7170,10560,11570],[21,4597,5523,6187,7300,10430,11550],[22,4597,5523,6213,7573,10157,11520],[23,4597,5523,6253,11483],[24,4597,5523,6300,11437],[25,6360,11377],[26,6433,11300],[27,6527,11207],[28,6643,11090],[29,4260,5523,6793,10943],[30,4260,5523,6993,10740],[31,4260,5523,7267,10467],[32,4260,5523,7710,10023],[33,4263,5523],[34,4263,5523],[35,4263,5523],[36,4263,5523],[37,4267,5523],[38,7697,10040],[39,7260,10473],[40,6987,10747],[41,6787,10947],[42,6640,11093],[43,1110,2003,4560,5523,6527,11210],[44,797,2003,4287,5523,6433,11300],[45,603,2003,4073,5523,6360,11377],[46,467,2003,3903,5523,6300,11433],[47,363,2003,3753,5523,6253,11483],[48,280,2003,3613,5523,6217,7580,10147,11520],[49,213,2003,3480,5523,6187,7303,10423,11547],[50,160,2003,3357,5523,6163,7173,10557,11570],[51,120,2003,3233,5523,6150,7103,10630,11583],[52,87,1233,3113,5523,6140,7067,10667,11593],[53,63,1050,2990,5523,6137,7050,10683,11597],[54,47,973,2863,4403,4547,5523,6137,7053,10683,11597],[55,37,943,2737,4233,4547,5523,6140,7070,10663,11593],[56,33,937,2603,4090,4547,5523,6150,7110,10623,11583],[57,33,950,2450,3960,4547,5523,6167,7187,10543,11567],[58,40,1e3,2273,3843,4547,5523,6190,7330,10400,11543],[59,50,1130,2047,3730,4547,5523,6220,7640,10090,11513],[60,70,3617,4547,5523,6257,11477],[61,97,3497,4547,5523,6307,11427],[62,133,3377,4547,5523,6370,11363],[63,180,3253,4547,5523,6447,11287],[64,243,3123,4547,5523,6543,11193],[65,327,2977,4547,5523,6667,11070],[66,430,2813,4547,5523,6820,10913],[67,573,2623,4547,5523,7027,10710],[68,777,2377,4547,5523,7317,10417],[69,1180,1943,4547,5523,7817,9917]]}};function P({t:e,...t},n,r){let i=e=>Math.round((e+t.f)*t.b*10),[a,o]=[i(r-3),i(r)];return{...t,t:e.map(([e,...t])=>{let s=e-n;return s<0||s>8?[e,...t]:[e,...s<3?[a,o]:s===3?[a,o,i(r+1),i(r+2)]:[a,i(r+(s<7?2:1))],...t.slice(2)]})}}var F={medio:P(N.medio,27,17),largo:P(N.largo,31,16),pe:P(N.pe,29,16)},I=(e,t)=>(t?F:N)[e];function L(e,t){let{a:n,b:r,f:i,t:a}=I(e,t),o=[];for(let[e,...t]of a)for(let a=0;a<t.length;a+=2){let[s,c]=[t[a]/10,t[a+1]/10],l=(e+.5)*n,u=s;for(let e=Math.ceil(s/r-i);(e+i)*r<=c-r/2;e++){let t=(e+i)*r;t-u<r/2||(o.push({x:l,de:u,ate:t}),u=t)}o.push({x:l,de:u,ate:c})}let s=e=>Math.round((e.de+e.ate)/2/r-i);return e===`pe`?o.sort((e,t)=>s(e)-s(t)||e.x-t.x):o}var{en:R,t:ie,local:z}=l(location.pathname),B=1200,V=.28,H=.388,U=.41,ae=u.rotuloAte-u.rotuloDe,oe=(u.rotuloAte+u.rotuloDe)/2,W=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),G=(e,t,n)=>e+(t-e)*n,K=(e,t,n)=>{let r=W((n-e)/(t-e));return r*r*(3-2*r)},se=Math.PI/180,q=()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:1500}):setTimeout(e,300)),ce=e=>e<.29000000000000004?`carga`:e<H?`passa`:`rola`;function J(t){if(matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`WebGL2RenderingContext`in window))return;t.classList.add(`anda`);let r=()=>{let e=t.getBoundingClientRect();t.dataset.fase=ce(W(-e.top/Math.max(1,e.height-innerHeight)))};r(),addEventListener(`scroll`,r,{passive:!0}),n(e.then(q).then(()=>le(t)).catch(e=>{console.error(e),t.classList.remove(`anda`,`pronta`)}).finally(()=>removeEventListener(`scroll`,r)))}async function le(e){let n=t=>e.querySelector(t),a=n(`canvas`),l=re(a);if(!l)return e.classList.remove(`anda`);let d=l,f=n(`.p-tela`),p=n(`.p-um`),m=n(`.p-numero`),h=n(`.p-conta b`),g=[...e.querySelectorAll(`.p-escala li`)],_=1,v=1,y=1,b=``,x=[],ee=[],S={x:0,y:0,l:1,a:1,k:1},C=!1,w=0,T={s:1,raio:1,ini:0,fim:1,fixo:0,corrige:1,giroFim:0},E={passo:[1,1,.2,.4],fase:[0,0]};function D(){_=f.clientWidth,v=f.clientHeight,y=d.medida(_,v);let t=getComputedStyle(e).getPropertyValue(`--jeito`).trim();C=t===`pe`;let n=I(t,R);if(t!==b){b=t,x=L(t,R),ee=x.map(e=>C?(e.de+e.ate)/2:e.x),d.porRiscos(new Float32Array(x.flatMap((e,t)=>[e.x,e.de,e.ate,t])));let e=C?n.h:1e3;g.forEach(t=>t.style.setProperty(`--em`,String(+(ee[t.dataset.n-1]/e).toFixed(4))))}let[r,i]=[f.getBoundingClientRect(),m.getBoundingClientRect()];S={x:i.left-r.left-_/2,y:v/2-(i.top-r.top),l:i.width,a:i.height,k:i.width/1e3},w=v/2-p.offsetTop-p.offsetHeight-v*.03;let a=(C?S.l:S.a*1.035)/ae,o=1+u.raio*a/y,s=a/o,c=u.raio*s,[l,h]=[n.a*S.k,n.b*S.k],D=C?h:l,te=Math.max(6,Math.round(2*Math.PI*c/D)),O=2*Math.PI*u.raio/te,k=(C?l:h)/s,ne=C?-S.y-h*.4:S.x-l*.6,A=.07*(C?S.l:S.a);T={s,raio:c,ini:ne,fim:((C?S.a-S.y:S.x+S.l)+A)/o+c,fixo:(C?S.x+S.l*.535:S.y-S.a/2)/o-oe*s,corrige:O*s/D,giroFim:C?-.22:-.3};let j=[l*.285,h*.41],M=C?(T.fixo-S.x)/l:(S.y-T.fixo)/h-n.f;E={passo:C?[O,k,j[1]/s,j[0]/s]:[O,k,j[0]/s,j[1]/s],fase:[te/2%1+.5,C?M%1:-M%1]}}let te=(e,t,n)=>{let r=s(i(e),c(t),o(n));return[r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10]]},O=e=>({r:te(e.alfa,e.beta,e.giro),c:[e.x,e.y,e.z],s:e.s});function k(){let e=_/v>2,t=C?Math.min(v*.0117,_*.025,(w+v*.46)/56):Math.min(_*.0125,v*.0218),n=K(0,1,q),r=F/V,i=G(12,20,n)*se,a=G(C?-30:e?-74:-66,C?-21:e?-66:-57,n)*se+r*.05,o=G(C?.1:.35,C?.42:.72,n)+r*.1,s=Math.sin(Math.PI*W((F-.036)/.04))*Math.sin(o)*t;return{x:_*(C?-.075:e?.05:.005)-Math.cos(a)*s,y:(C?Math.min(v*-.05,w-28*t):v*-.055)-Math.sin(a)*s,z:(u.raio*Math.cos(i)+u.meia*Math.sin(i))*t,alfa:a,beta:i,giro:o,s:t}}function A(e){let t=G(T.ini,T.fim,e);return{x:C?T.fixo:t,y:C?-t:T.fixo,z:T.raio,alfa:C?-Math.PI/2:0,beta:0,giro:T.giroFim+(t-T.fim)/T.raio*T.corrige,s:T.s}}let j=Math.PI*2;function N(){if(F>=U)return A(W((F-U)/.53));let e=k();if(F<=V)return e;let t=A(0),n=K(V,U,F),r=e.giro+(((t.giro-e.giro+Math.PI)%j+j)%j-Math.PI),i=r=>G(e[r],t[r],n);return{x:i(`x`),y:i(`y`),z:i(`z`)+Math.sin(Math.PI*n)*y*.05,alfa:i(`alfa`),beta:i(`beta`),giro:G(e.giro,r,n),s:e.s*(t.s/e.s)**n}}function P(){let e=K(.27,.36500000000000005,F);if(e>=1)return null;let t=O(k()),n=Math.max(e,1-K(.45,1,q)),r=M(t,0,u.porta,u.raio+15*(1-K(0,.055,F))+e*20);r[0]+=n*_*.55,r[1]-=n*v*.4;let i={r:t.r,c:r,s:t.s},a=M(i,0,0,ne),o=M(i,0,0,ne+17),s=[_*(C?.36:.4)+n*_*.4,-v*.72,20];return{plugue:i,curva:[a,o,[G(o[0],s[0],.35),G(o[1],s[1],.5),G(o[2],s[2],.6)],s]}}let F=0,H=0,q=0,J=0,le=0,Y=B,X=B,ue=-1,de=!1;function fe(){let t=e.getBoundingClientRect();H=W(-t.top/Math.max(1,t.height-v)),J=W(1-t.top/v)}function pe(e){let t=(e+(C?S.y:-S.x))/S.k,[n,r]=[0,B];for(;n<r;){let e=n+r>>1;ee[e]<t?n=e+1:r=e}return n}function me(){let e=N(),t=F<U?T.ini:C?-e.y:e.x,n=W((F-.07)/.18);d.pintar({pilha:O(e),estudio:e.alfa,passo:E.passo,fase:E.fase,carga:n,ponta:K(.01,.06,n)*(1-K(.94,1,n)),cabo:P(),numero:{x:S.x,y:S.y,escala:S.k,traco:I(b,R).a*S.k*.285,vao:I(b,R).b*S.k*.09},aceso:[+!C,C?-1:0,t,Y],fantasma:K(.33,U,F)*G(.075,.1,le),claro:le});let r=pe(t);he(Math.min(Math.round(Y),r),r)}function he(t,n){t!==ue&&(ue=t,h.textContent=t.toLocaleString(z),g.forEach(e=>e.classList.toggle(`passou`,t>=+e.dataset.n)),m.setAttribute(`aria-valuenow`,String(t)),m.setAttribute(`aria-valuetext`,`${t.toLocaleString(z)} ${ie(`de 1.200 recargas`,`of 1,200 recharges`)}`),e.classList.toggle(`contada`,n>=B))}let Z=!1,ge=!1,Q=0;function $(){!ge&&Z&&de&&(ge=!0,Q=0,requestAnimationFrame(ve))}let _e=t(e=>d.afinar(e),$);function ve(t){let n=Q?Math.min(.034,(t-Q)/1e3):1/120;_e.comeca(t,Q),Q=t;let r=1-Math.exp(-n*9);F+=(H-F)*r,q+=(J-q)*r,Math.abs(H-F)<5e-5&&(F=H),Math.abs(J-q)<3e-4&&(q=J),ye()||(X=B),Y+=(X-Y)*(1-Math.exp(-n*13)),Math.abs(X-Y)<.3&&(Y=X),e.dataset.fase=ce(F),me();let i=F!==H||q!==J||Y!==X;Z&&i?requestAnimationFrame(ve):ge=!1,_e.acaba(i)}let ye=()=>F>.9279999999999999;function be(e){if(!ye())return;let t=m.getBoundingClientRect(),[n,r]=[(e.clientX-t.left)/S.k,(e.clientY-t.top)/S.k],{a:i,b:a,f:o}=I(b,R),s=Math.round(r/a-o);X=W(x.filter(e=>C?Math.round((e.de+e.ate)/2/a-o)<s||Math.round((e.de+e.ate)/2/a-o)===s&&e.x<=n+i/2:e.x<n-i/2||e.x<=n+i/2&&e.de<=r).length,1,B),$()}let xe=()=>{X=B,$()};m.addEventListener(`pointermove`,e=>(e.pointerType===`mouse`?e.movementX||e.movementY:e.buttons)&&be(e)),m.addEventListener(`pointerdown`,be),m.addEventListener(`pointerleave`,e=>e.pointerType===`mouse`&&xe()),m.addEventListener(`blur`,xe),m.addEventListener(`focus`,()=>{if(ye()||!m.matches(`:focus-visible`))return;let t=e.getBoundingClientRect();scrollTo({top:scrollY+t.top+t.height-v,behavior:`instant`})}),m.addEventListener(`keydown`,e=>{let t={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:100,PageDown:-100,Home:-1200,End:B}[e.key];t&&ye()&&(e.preventDefault(),X=W(X+t,1,B),$())}),D(),new ResizeObserver(()=>{D(),fe(),$()}).observe(f),r(e=>{le=e,$()}),addEventListener(`scroll`,()=>{Z&&(fe(),$())},{passive:!0}),new IntersectionObserver(e=>{Z=e[e.length-1].isIntersecting,fe(),$()}).observe(e),document.fonts.ready.then(()=>{D(),$()});let Se=m.getAttribute(`aria-label`);function Ce(){de=!1,e.classList.remove(`anda`,`pronta`),m.setAttribute(`role`,`img`),m.setAttribute(`aria-label`,Se),m.removeAttribute(`tabindex`)}a.addEventListener(`webglcontextlost`,Ce),await d.compilar().then(()=>{de=!0,m.setAttribute(`role`,`slider`),m.setAttribute(`aria-label`,ie(`Recargas contadas`,`Recharges counted`)),m.setAttribute(`aria-valuemin`,`1`),m.setAttribute(`aria-valuemax`,`1200`),m.tabIndex=0,e.classList.add(`pronta`),fe(),F=H,q=J,me(),$()},Ce)}document.querySelectorAll(`[data-pilha]`).forEach(J);