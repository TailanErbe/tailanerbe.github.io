import{t as e}from"./aparece.C-gjKY7d.js";import{a as t,t as n}from"./folego.B9HbDDgY.js";import{t as r}from"./folha.C0fDgbXi.js";import{t as i}from"./tema.1pAT-eKm.js";import{n as a}from"./idioma.2Bg6S8Fd.js";var{t:o}=a(location.pathname),s=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,c=`#version 300 es
precision highp float;
uniform vec2 uTela;
/** Altura da câmera, seno e cosseno da inclinação, tangente de meio campo de visão. */
uniform vec4 uCam;
/** Cosseno e seno do giro da sala. */
uniform vec2 uGiro;

float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 acaso2(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f *= f * (3.0 - 2.0 * f);
  return mix(mix(acaso(i), acaso(i + vec2(1, 0)), f.x), mix(acaso(i + vec2(0, 1)), acaso(i + vec2(1, 1)), f.x), f.y);
}
float camadas(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * ruido(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    a *= 0.5;
  }
  return s;
}
vec2 girar(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}
vec3 raio(vec2 p) {
  vec2 n = vec2(p.x * 2.0 - uTela.x, uTela.y - p.y * 2.0) / uTela.y * uCam.w;
  return vec3(n.x, n.y * uCam.z - uCam.y, n.y * uCam.y + uCam.z);
}
vec2 chao(vec3 d) { return d.xz * (uCam.x / max(-d.y, 0.05)); }
vec2 naSala(vec2 p) { return vec2(uGiro.x * p.x - uGiro.y * p.y, uGiro.y * p.x + uGiro.x * p.y); }
`,l=`${c}
uniform float uDpr;
uniform sampler2D uEscrita;
/** Centro do recado no chão, largura em metros e giro. */
uniform vec4 uRecado;
/** Em tela estreita, o que está longe do meio chega mais perto. */
uniform float uEspalha;
out vec4 cor;

float pegada(vec2 f, vec2 onde, float ang, float lado) {
  vec2 q = girar(f - onde, -ang);
  q.x *= lado;
  if (abs(q.x) > 0.09 || abs(q.y) > 0.19) return 0.0;
  float frente = (length((q - vec2(0.005, 0.062)) / vec2(0.05, 0.084)) - 1.0) * 0.05;
  float salto = (length((q - vec2(-0.002, -0.1)) / vec2(0.037, 0.047)) - 1.0) * 0.037;
  float meio = max(abs(q.x + 0.004) - 0.026, abs(q.y + 0.03) - 0.07);
  float d = min(min(frente, salto), meio) + (ruido(f * 130.0) - 0.5) * 0.007;
  float barra = q.y > -0.045 ? sin((q.y + abs(q.x) * 0.55) * 185.0) : sin(q.y * 215.0);
  float vao = smoothstep(0.003, 0.013, abs(q.y + 0.045));
  return smoothstep(0.003, -0.004, d) * mix(0.25, 1.0, smoothstep(-0.45, 0.35, barra)) * mix(0.35, 1.0, vao);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 f = chao(raio(p));

  // poeira: camada grossa, com falhas e grãos
  float grossa = camadas(f * 1.25 + 3.0);
  float fina = camadas(f * 11.0);
  float dens = 0.3 + 0.72 * smoothstep(0.3, 0.68, grossa) + 0.26 * (fina - 0.5);
  dens += 0.16 * (ruido(f * 190.0) - 0.5) + 0.12 * (ruido(f * 70.0) - 0.5);
  // alguém já passou a vassoura, e ela só mudou o pó de lugar
  vec2 v = f - vec2(-2.6, -0.4);
  float arco = length(v);
  float cerdas = ruido(vec2(arco * 58.0, atan(v.y, v.x) * 2.0)) * ruido(vec2(arco * 13.0, atan(v.y, v.x) * 1.3 + 9.0));
  dens -= 0.42 * smoothstep(0.26, 0.7, cerdas) * smoothstep(0.35, 0.6, ruido(f * 0.9 + 21.0));

  // quem trabalhou aqui atravessou a sala
  float pes = 0.0;
  for (int i = 0; i < 9; i++) {
    float t = float(i);
    vec2 passo = vec2(2.0 - (1.0 - uEspalha) * 1.55 - t * 0.38, 1.42 + t * 0.42);
    float lado = mod(t, 2.0) < 0.5 ? 1.0 : -1.0;
    pes = max(pes, pegada(f, passo + vec2(0.74, 0.67) * 0.1 * lado, 0.74 + 0.16 * (acaso(vec2(t, 4.0)) - 0.5), lado));
  }
  dens = mix(dens, 0.06, 0.86 * pes);

  // o recado
  vec2 e = girar(f - uRecado.xy, -uRecado.w) / uRecado.z;
  e = vec2(e.x + 0.5, 0.5 - e.y * 3.2);
  if (all(greaterThan(e, vec2(0.0))) && all(lessThan(e, vec2(1.0)))) {
    // o dedo empurra o pó para os lados: o traço borrado, menos o traço
    vec2 b = vec2(0.006, 0.02);
    vec2 l = vec2(texture(uEscrita, e).r, 0.25 * (textureLod(uEscrita, e + b, 2.6).r + textureLod(uEscrita, e - b, 2.6).r + textureLod(uEscrita, e + b * vec2(1, -1), 2.6).r + textureLod(uEscrita, e - b * vec2(1, -1), 2.6).r));
    dens *= 1.0 - 0.97 * smoothstep(0.35, 0.65, l.r + (ruido(f * 150.0) - 0.5) * 0.3);
    dens += 0.5 * max(l.g - l.r, 0.0);
  }

  cor = vec4(clamp(dens / 1.6, 0.0, 1.0), camadas(f * 2.1 + 40.0), 0.0, 0.0);
}`,u=26,d=576,f=`${c}
uniform float uEspalha;
out vec2 vQ;
flat out vec2 vJeito;
const vec4 ONDE[6] = vec4[6](
  vec4(-1.45, 2.75, 0.1, 1.0), vec4(1.3, 1.95, 0.06, 1.0), vec4(0.38, 3.1, 0.1, 0.0),
  vec4(-2.7, 3.3, 0.1, 1.0), vec4(3.2, 3.5, 0.11, 0.0), vec4(-1.75, 1.72, 0.05, 0.0));
void main() {
  int i = gl_InstanceID, grupo = i / ${u}, vez = i % ${u};
  vec2 k = acaso2(vec2(float(i) + 0.5, 13.0)), j = acaso2(vec2(float(i) + 0.5, 47.0));
  vec2 meio;
  float r, a = 6.2832 * j.x, fino = 1.0, tipo;
  if (grupo < 6) {
    vec4 o = ONDE[grupo];
    meio = vec2(o.x * uEspalha, o.y);
    r = o.z;
    tipo = o.w;
    if (vez > 0) {
      // a gota que foi mais longe é menor e mais comprida
      a = (float(vez) + k.x) * 0.2513;
      meio += vec2(cos(a), sin(a)) * r * (1.2 + 5.4 * k.y * k.y);
      r *= mix(0.3, 0.09, k.y) * (0.6 + 0.8 * j.y);
      fino = mix(0.85, 0.42, k.y);
    }
  } else {
    meio = vec2((k.x - 0.5) * 12.0, 0.6 + 5.0 * k.y);
    r = 0.003 + 0.014 * j.y * j.y * j.y;
    tipo = step(0.5, fract(j.x * 7.0));
  }
  vec2 q = (vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0) * 1.5;
  vec2 g = meio + girar(q * r * vec2(1.0, fino), a);
  vec3 v = vec3(g.x, -uCam.x, g.y);
  vQ = q;
  vJeito = vec2(float(i) * 1.37, tipo);
  gl_Position = vec4(v.x / uCam.w * uTela.y / uTela.x, (v.y * uCam.z + v.z * uCam.y) / uCam.w, 0.0, v.z * uCam.z - v.y * uCam.y);
}`,p=`${c}
in vec2 vQ;
flat in vec2 vJeito;
out vec4 cor;
void main() {
  float l = length(vQ);
  vec2 n = vQ / max(l, 1e-4);
  float x = l / (1.0 + 0.42 * (ruido(n * 1.3 + vJeito.x) - 0.5) + 0.34 * (ruido(n * 3.1 + vJeito.x * 1.7) - 0.5));
  if (x >= 1.0) discard;
  float h = (1.0 - pow(x, 5.0)) * (0.8 + 0.2 * ruido(vQ * 3.0 + vJeito.x));
  cor = vec4(0.0, 0.0, h, vJeito.y);
}`,m=`${c}
uniform float uDpr;
out vec4 cor;
void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 f = naSala(chao(raio(p)));
  vec2 t = f / 0.9;
  vec2 id = floor(t);
  vec2 m = (0.5 - abs(fract(t) - 0.5)) * 0.9;
  vec2 pega = fwidth(f);
  vec2 junta = (1.0 - smoothstep(vec2(0.0017) - pega * 0.5, vec2(0.0017) + pega, m)) * min(vec2(1.0), 0.0036 / pega + 0.25);
  vec2 q = f * 0.95 + acaso2(id) * 30.0;
  vec2 w = vec2(camadas(q * 1.1), camadas(q * 1.1 + 17.0));
  float a = abs(camadas(q * 0.8 + w * 2.4) - 0.5);
  float b = abs(camadas(q * 2.3 + w * 1.7 + 5.0) - 0.5);
  float veio = smoothstep(0.042, 0.0, a) * (0.35 + 0.65 * ruido(q * 2.7)) + 0.4 * smoothstep(0.02, 0.0, b) * ruido(q * 1.9 + 3.0);
  cor = vec4(clamp(veio, 0.0, 1.0), 0.5 + 0.35 * (acaso(id + 9.0) - 0.5) + 0.7 * (camadas(q * 1.4 + 8.0) - 0.5), max(junta.x, junta.y), ruido(f * 240.0));
}`,h=`${c}
uniform sampler2D uAntes;
uniform vec2 uPasso;
uniform float uDt, uAnda, uTorce;
uniform vec4 uPano;
out vec4 cor;
void main() {
  vec4 m = texelFetch(uAntes, ivec2(gl_FragCoord.xy), 0);
  vec2 p = gl_FragCoord.xy * uPasso;
  p.y = uTela.y - p.y;
  vec2 f = chao(raio(p));
  vec2 ba = uPano.zw - uPano.xy;
  float h = clamp(dot(f - uPano.xy, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0);
  vec2 q = abs(girar(f - uPano.xy - ba * h, -uTorce)) - vec2(0.12, 0.085);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.065 + (ruido(f * 21.0) - 0.5) * 0.016 + (ruido(f * 90.0) - 0.5) * 0.012;
  vec2 dir = uAnda > 1e-5 ? ba / uAnda : vec2(1.0, 0.0);
  float risco = ruido(vec2(dot(f, vec2(-dir.y, dir.x)) * 120.0, dot(f, dir) * 2.5));
  // na beirada o pano pega mais leve, e as fibras deixam risquinhos
  float s = smoothstep(0.016, -0.034, d + (risco - 0.5) * 0.03);
  m.r = min(1.0, max(m.r, s * (0.84 + 0.16 * risco)) + smoothstep(0.0, -0.03, d) * uAnda * 1.4);
  m.g = min(1.0, m.g + s * uAnda * 1.3 * (0.55 + 0.9 * risco));
  m.b = max(max(m.b - uDt * 0.34, 0.0), s * step(1e-5, uAnda) * (0.72 + 0.28 * risco));
  cor = m;
}`,g=`${c}
uniform float uDpr, uClaro, uTorce, uDobra, uPuxa, uTemPano, uCheio, uBrilho;
uniform vec2 uBorda;
uniform vec2 uPano;
uniform float uOlho;
uniform sampler2D uSujo, uPiso, uMasc;
out vec4 cor;

/** A parede do fundo é quase toda janela, de pé-direito duplo. */
const float PAREDE = 8.2;
const float TETO = 5.6;
float entre(float x, float a, float b, float m) { return smoothstep(a - m, a + m, x) * (1.0 - smoothstep(b - m, b + m, x)); }
float janela(vec2 q, float m) {
  float bloco = entre(q.x, -5.6, -1.5, m) + entre(q.x, -0.55, 3.55, m) + entre(q.x, 4.5, 8.6, m);
  float x = q.x > 4.0 ? q.x - 4.5 : q.x > -1.0 ? q.x + 0.55 : q.x + 5.6;
  float coluna = abs(fract(x / 1.3667 + 0.5) - 0.5) * 1.3667;
  float linha = min(abs(q.y - 2.35), abs(q.y - 3.75));
  return bloco * entre(q.y, 0.16, 4.95, m) * smoothstep(0.03 - m * 0.4, 0.03 + m, coluna) * smoothstep(0.035 - m * 0.4, 0.035 + m, linha);
}
vec3 ceu(vec2 q, float m) {
  float t = clamp(q.y / 5.0, 0.0, 1.0);
  vec3 tarde = mix(vec3(8.6, 3.7, 1.15), vec3(4.3, 2.35, 1.75), smoothstep(0.05, 0.42, t));
  tarde = mix(tarde, vec3(1.0, 1.25, 1.75), smoothstep(0.36, 0.95, t));
  vec3 dia = mix(vec3(8.6, 8.8, 8.8), vec3(5.0, 6.6, 8.6), t);
  float x = q.x * 1.15 + 3.0;
  float a = 0.55 + 1.15 * acaso(vec2(floor(x), 5.0)) * step(0.3, acaso(vec2(floor(x), 8.0)));
  float b = 0.4 + 0.8 * acaso(vec2(floor(x * 1.7 + 0.4), 15.0));
  float predio = 1.0 - smoothstep(-m, m, q.y - max(a, b));
  return mix(mix(tarde, dia, uClaro), mix(vec3(0.5, 0.24, 0.16), vec3(3.4, 3.7, 4.0), uClaro), predio * 0.9);
}
/** O que o piso polido enxerga quando olha para cima. */
vec3 sala(vec3 o, vec3 r, float fosco) {
  float ate = r.z > 0.02 ? (PAREDE - o.z) / r.z : 1e4;
  float teto = TETO / max(r.y, 0.02);
  if (ate < teto) {
    vec2 q = vec2(o.x + r.x * ate, r.y * ate);
    float m = 0.012 + fosco * ate;
    float v = janela(q, m);
    vec3 parede = mix(vec3(0.055, 0.04, 0.035), vec3(0.62, 0.61, 0.6), uClaro);
    return mix(parede, ceu(q, m * 1.6), v);
  }
  vec2 q = vec2(o.x, o.z) + r.xz * teto;
  vec2 c = vec2(q.x - 0.4, q.y - 0.7);
  vec2 l = abs(fract(c / vec2(1.7, 1.9)) - 0.5) * vec2(1.7, 1.9);
  l = vec2(0.85, 0.95) - l;
  float luz = smoothstep(0.075 + fosco * teto, 0.05, length(l));
  return mix(vec3(0.05, 0.038, 0.032), vec3(0.6, 0.6, 0.6), uClaro) + luz * mix(vec3(9.0, 6.2, 3.6), vec3(1.4), uClaro);
}

/** O pano: distância até a beirada e altura das dobras. */
float beira(vec2 q) {
  q.x += q.x * q.x * 0.35 * uPuxa;
  vec2 k = abs(q + 0.012 * vec2(sin(q.y * 19.0 + uDobra), cos(q.x * 16.0 - uDobra * 0.7))) - vec2(0.145, 0.108);
  return length(max(k, 0.0)) + min(max(k.x, k.y), 0.0) - 0.034;
}
float altura(vec2 q) {
  float d = beira(q);
  vec2 k = q + 0.02 * vec2(ruido(q * 9.0 + 3.0), ruido(q * 9.0 + 11.0));
  float longe = length(q);
  vec2 n = q / max(longe, 1e-3);
  float a = ruido(vec2(k.x * 7.0 + k.y * 11.0 + uDobra * 0.35, k.y * 5.0 - k.x * 2.0));
  float b = ruido(vec2(k.x * 23.0 - k.y * 14.0, k.y * 21.0 + uDobra * 0.5) + 31.0);
  float c = ruido(n * 3.4 + vec2(uDobra * 0.09, 4.0));
  float vinco = 1.0 - abs(a * 2.0 - 1.0), raios = 1.0 - abs(c * 2.0 - 1.0);
  float solto = smoothstep(0.015, 0.12, longe);
  return smoothstep(0.002, -0.008, d) * 0.005 + smoothstep(0.0, -0.03, d) * (solto * (0.011 * raios * raios + 0.011 * vinco * vinco) + 0.006 * b);
}

vec3 paraTela(vec3 c) {
  c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec2 uv = fc / (uTela * uDpr);
  vec2 p = vec2(uv.x * uTela.x, uTela.y - uv.y * uTela.y);
  vec3 d = raio(p);
  vec2 f = chao(d);
  vec2 px = 1.0 / (uTela * uDpr);
  float metro = -d.y / uCam.x;

  vec4 m = texture(uMasc, uv);
  vec4 sujo = texture(uSujo, uv);
  vec4 piso = texture(uPiso, uv);

  // fora do piso só existe o pó que vazou para o papel da página
  float fora = max(uBorda.x - p.y, p.y - (uTela.y - uBorda.y));
  float noPiso = 1.0 - smoothstep(-0.5, 0.5, fora);
  float vaza = 1.0 - clamp(fora / (p.y < uTela.y * 0.5 ? uBorda.x : uBorda.y), 0.0, 1.0);

  // o pó que o pano empurra se junta na beirada do caminho
  vec2 ao = vec2(5.0) / uTela;
  float volta = 0.25 * (texture(uMasc, uv + vec2(ao.x, 0)).r + texture(uMasc, uv - vec2(ao.x, 0)).r + texture(uMasc, uv + vec2(0, ao.y)).r + texture(uMasc, uv - vec2(0, ao.y)).r);
  float monte = smoothstep(0.08, 0.5, volta) * (1.0 - smoothstep(0.3, 0.8, m.r));

  float dens = sujo.r * 1.6 + 1.2 * smoothstep(58.0, 8.0, abs(fora) + 70.0 * (camadas(p * 0.017) - 0.35)) * (0.5 + 0.8 * ruido(p * 0.05));
  float grao = ruido(f * 330.0);
  float sobra = clamp(dens * 1.25 + monte * 0.6 - 0.12 - m.r * (1.55 + 0.6 * dens) + 0.25 * (grao - 0.5) * (1.0 - m.r), 0.0, 1.4);
  if (vaza < 1.0) {
    // grão por grão: perto do piso eles se juntam, longe ficam soltos
    vec2 g = p * 0.66, i = floor(g);
    float r = 0.3 + 1.1 * vaza * vaza;
    sobra *= step(1.0 - vaza * vaza * 0.96, acaso(i) * 0.62 + ruido(p * 0.11) * 0.42) * step(0.02, vaza) * smoothstep(r, r - 0.3, length(g - i - 0.3 - 0.4 * acaso2(i)));
  }
  float po = 1.0 - exp(-sobra * 3.4);

  // o relevo do pó, com a luz entrando de lado
  float dx = texture(uSujo, uv + vec2(px.x * 1.5, 0)).r - texture(uSujo, uv - vec2(px.x * 1.5, 0)).r;
  float dy = texture(uSujo, uv + vec2(0, px.y * 1.5)).r - texture(uSujo, uv - vec2(0, px.y * 1.5)).r;
  float bx = texture(uSujo, uv + vec2(px.x * 1.5, 0)).b - texture(uSujo, uv - vec2(px.x * 1.5, 0)).b;
  float by = texture(uSujo, uv + vec2(0, px.y * 1.5)).b - texture(uSujo, uv - vec2(0, px.y * 1.5)).b;

  // luz
  vec3 s = normalize(vec3(-0.34, 0.4, 0.86));
  vec2 fs = naSala(f);
  float ate = (PAREDE - fs.y) / s.z;
  float sol = janela(vec2(fs.x + s.x * ate, s.y * ate), 0.012 + 0.012 * ate);
  vec3 corSol = mix(vec3(2.25, 1.55, 0.98), vec3(3.0, 2.85, 2.6), uClaro);
  vec3 amb = mix(vec3(0.13, 0.125, 0.135), vec3(0.72, 0.74, 0.77), uClaro);
  amb *= 0.75 + 0.35 * smoothstep(1.0, 5.5, f.y);

  // o piso
  float veio = piso.r;
  vec3 escuro = mix(vec3(0.021, 0.023, 0.026) * (0.55 + 0.9 * piso.g), vec3(0.3, 0.27, 0.23), veio * 0.62);
  vec3 claro = mix(vec3(0.66, 0.635, 0.59) * (0.82 + 0.36 * piso.g), vec3(0.3, 0.28, 0.255), veio * 0.5);
  vec3 alb = mix(escuro, claro, uClaro);
  alb = mix(alb, mix(vec3(0.05), vec3(0.42, 0.4, 0.37), uClaro), piso.b * 0.85);
  vec2 id = floor(fs / 0.9);
  float molhado = smoothstep(0.12, 0.5, m.b + 0.16 * (ruido(f * 7.0) - 0.5));
  vec2 torto = (acaso2(id + 2.0) - 0.5) * 0.011 + (vec2(ruido(fs * 2.3), ruido(fs * 2.3 + 40.0)) - 0.5) * 0.006;
  torto += molhado * (vec2(ruido(f * 17.0), ruido(f * 17.0 + 9.0)) - 0.5) * 0.007;
  vec3 dn = normalize(d);
  vec3 ds = vec3(naSala(dn.xz), dn.y).xzy;
  vec3 n = normalize(vec3(torto.x, 1.0, torto.y));
  vec3 r = reflect(ds, n);
  float frontal = clamp(-dot(ds, n), 0.0, 1.0);
  float espelha = 0.045 + 0.955 * pow(1.0 - frontal, 5.0);
  float limpo = smoothstep(0.55, 1.0, m.r) * (1.0 - piso.b * 0.8);
  vec3 o = vec3(fs.x, 0.0, fs.y + uOlho);
  float fosco = mix(0.05, 0.0035, max(limpo, molhado));
  vec3 reflexo = sala(o, r, fosco);
  vec3 c = alb * (amb + corSol * sol * s.y * 0.62);
  c *= 1.0 - 0.3 * molhado;
  c += reflexo * espelha * mix(0.34, 1.35 + 0.5 * molhado, limpo);
  // quando tudo fica limpo, uma luz corre pelo piso
  float faixa = uBrilho * 1.6 - 0.3 - (p.x / uTela.x * 0.8 + p.y / uTela.y * 0.2);
  c += exp(-faixa * faixa * 260.0) * step(0.001, uBrilho) * step(uBrilho, 0.999) * (0.4 + 0.6 * grao) * mix(vec3(0.9, 0.62, 0.36), vec3(0.5), uClaro) * limpo;

  // o pó por cima
  vec3 npo = normalize(vec3(-dx * 1.5, 1.0, dy * 1.5));
  float bate = max(dot(npo, vec3(s.x, s.y, s.z)), 0.0);
  vec3 corPo = mix(vec3(0.43, 0.42, 0.4), vec3(0.21, 0.19, 0.165), uClaro) * (0.66 + 0.62 * sujo.g + 0.24 * (grao - 0.5));
  vec3 luzPo = corPo * (amb * (0.9 + 0.25 * (bate - 0.4)) + corSol * sol * bate * 1.05);
  c = mix(noPiso > 0.5 ? c : luzPo, luzPo, po);

  // respingo de tinta e cimento: só sai esfregando
  float resta = sujo.b - m.g * 1.15 - 0.1 * (grao - 0.5) * m.g;
  float mancha = smoothstep(0.02, 0.12, resta);
  if (mancha > 0.0) {
    vec3 ng = normalize(vec3(-bx * 2.4, 1.0, by * 2.4));
    float bg = max(dot(ng, s), 0.0);
    vec3 cg = mix(vec3(0.27, 0.26, 0.24), mix(vec3(0.74, 0.72, 0.67), vec3(0.86, 0.85, 0.82), uClaro), sujo.a) * (0.85 + 0.3 * sujo.g);
    vec3 lg = cg * (amb + corSol * sol * bg * 1.1) + pow(max(dot(ng, normalize(s - ds)), 0.0), 40.0) * corSol * (0.02 + sol * 0.14) * sujo.a;
    lg = mix(lg, luzPo, po * 0.35 * (1.0 - m.r));
    c = mix(c, lg, mancha);
  }

  float a = max(noPiso, clamp(po * 1.05, 0.0, 1.0));
  a = noPiso > 0.5 ? 1.0 : a * smoothstep(0.1, 0.75, a);
  // a quina do piso
  c *= 1.0 - 0.35 * smoothstep(2.2, 0.0, abs(fora)) * noPiso * (1.0 - po);

  // o pano
  if (uTemPano > 0.001) {
    vec2 q = girar(f - uPano, -uTorce) / mix(0.7, 1.0, uTemPano);
    if (dot(q, q) < 0.16) {
      vec2 qs = girar(f - uPano + vec2(0.03, 0.035), -uTorce) / mix(0.7, 1.0, uTemPano);
      float sombra = smoothstep(0.05, -0.035, beira(qs)) * 0.72 * uTemPano;
      c *= 1.0 - sombra * a;
      float b = beira(q);
      float dentro = smoothstep(0.7 / (metro * 1.0) * uCam.w * 2.0 / uTela.y, 0.0, b);
      if (dentro > 0.0) {
        float e = 0.0022;
        float h = altura(q);
        vec2 g = vec2(altura(q + vec2(e, 0)) - h, altura(q + vec2(0, e)) - h) / e;
        g = girar(g, uTorce);
        vec3 np = normalize(vec3(-g.x * 1.15, 1.0, -g.y * 1.15));
        float bp = max(dot(np, s), 0.0);
        float trama = sin(q.x * 760.0) * sin(q.y * 760.0);
        float felpa = 0.74 + 0.36 * ruido(q * 430.0) + 0.2 * trama;
        vec3 azul = mix(vec3(0.04, 0.17, 0.26), vec3(0.035, 0.115, 0.17), uClaro);
        float costura = smoothstep(0.0032, 0.0012, abs(b + 0.013));
        azul = mix(azul, azul * 2.1 + 0.03, costura * (0.55 + 0.45 * sin((q.x + q.y) * 700.0)));
        // o pano também se suja
        azul = mix(azul, corPo * 0.8, uCheio * 0.55 * smoothstep(0.35, 0.75, ruido(q * 13.0 + 4.0) * 0.7 + 0.3 * ruido(q * 60.0)));
        float oclui = 0.5 + 0.5 * smoothstep(0.004, 0.03, h);
        vec3 lp = azul * felpa * (amb * 1.5 * oclui + corSol * mix(0.12, 1.0, sol) * bp * 0.95 * oclui);
        lp += azul * pow(1.0 - max(dot(np, -ds), 0.0), 3.0) * (amb * 2.0 + corSol * sol * 0.5);
        c = mix(c, lp, dentro * uTemPano);
        a = max(a, dentro * uTemPano);
      }
    }
  }
  cor = vec4(paraTela(c) * a, a);
}`,_=[54,60],v=-.3,y=2.5;function b(e,t){let n=Math.min(1,Math.max(0,(e/t-.8)/1.8)),r=.7-n*.14;return{altura:1.5,seno:Math.sin(r),cosseno:Math.cos(r),campo:Math.tan(.4-n*.125)}}var x={m:[84,`M4,-58C6,-38 6,-18 5,0M5,-34C10,-54 30,-66 36,-46C39,-34 37,-14 36,0M37,-34C44,-56 66,-66 72,-44C75,-30 71,-12 76,-1`],e:[56,`M5,-31C18,-28 44,-32 44,-45C44,-60 25,-64 13,-51C0,-37 2,-10 18,-2C30,4 42,-3 50,-12`],l:[28,`M12,-118C7,-82 6,-42 8,-14C9,-4 15,0 21,-3`],i:[26,`M8,-57C6,-38 6,-20 8,-6C9,0 14,1 18,-3M9,-86L11,-81`],p:[62,`M7,-58C9,-20 8,10 6,42M8,-36C15,-60 45,-68 51,-40C55,-14 29,6 9,-8`],a:[64,`M47,-49C33,-67 7,-58 4,-30C2,-4 24,4 37,-12C45,-22 47,-40 48,-56C46,-34 45,-14 51,-4C54,0 58,0 61,-3`],c:[54,`M46,-49C33,-65 7,-60 4,-31C1,-6 25,6 48,-11`],n:[58,`M4,-58C6,-38 6,-18 5,0M5,-34C11,-55 37,-68 42,-44C45,-29 41,-12 49,-1`]," ":[38,``]};function S(e){let t=document.createElement(`canvas`);[t.width,t.height]=[1024,320];let n=t.getContext(`2d`,{willReadFrequently:!0}),r=940/[...e].reduce((e,t)=>e+x[t][0],0);n.fillRect(0,0,1024,320),n.lineCap=n.lineJoin=`round`,n.lineWidth=12.5,n.strokeStyle=`#fff`;let i=42/r;for(let[t,a]of[...e].entries()){let e=Math.sin(t*1.7)*.045;n.setTransform(r*Math.cos(e),r*Math.sin(e),-r*Math.sin(e),r*Math.cos(e),i*r,188+Math.sin(t*2.3)*5*r),n.stroke(new Path2D(x[a][1])),i+=x[a][0]}return t}function C(e,t=e.clientWidth,n=e.clientHeight,r=1){let i=Math.min(devicePixelRatio||1,2)*r,[a,o]=[Math.round(t*i),Math.round(n*i)];e.width!==a&&(e.width=a),e.height!==o&&(e.height=o)}async function w(e){C(e);let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!t||!(t.getExtension(`EXT_color_buffer_float`)||t.getExtension(`EXT_color_buffer_half_float`)))return null;let n=t,r=n.getExtension(`KHR_parallel_shader_compile`),i=[l,m,h,g,p].map(e=>{let t=n.createProgram();for(let[r,i]of[[n.VERTEX_SHADER,e===p?f:s],[n.FRAGMENT_SHADER,e]]){let e=n.createShader(r);n.shaderSource(e,i),n.compileShader(e),n.attachShader(t,e)}return n.linkProgram(t),{p:t,u:{}}});for(;r&&!i.every(({p:e})=>n.getProgramParameter(e,r.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,24));for(let{p:e,u:t}of i){if(!n.getProgramParameter(e,n.LINK_STATUS))return null;for(let r=n.getProgramParameter(e,n.ACTIVE_UNIFORMS)-1;r>=0;r--){let i=n.getActiveUniform(e,r).name;t[i]=n.getUniformLocation(e,i)}}let[a,c,u,x,w]=i;n.bindVertexArray(n.createVertexArray());function T(e,t,r){let i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,r,e,t);for(let e of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,e,n.CLAMP_TO_EDGE);for(let e of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,e,n.LINEAR);let a=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{tex:i,fb:a,w:e,h:t}}let E=e=>{e&&(n.deleteTexture(e.tex),n.deleteFramebuffer(e.fb))},D=(e,t)=>{n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,e)},O=await createImageBitmap(S(o(`me limpa`,`clean me`))),k=n.createTexture();D(k,0),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,O),O.close(),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR);for(let e of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,e,n.CLAMP_TO_EDGE);let A=1,j=1,M=1,N=b(1,1),P=[],F=[],I={x:0,y:0,larg:1,giro:0};function L(t){return n.useProgram(t.p),n.uniform2f(t.u.uTela,A,j),n.uniform4f(t.u.uCam,N.altura,N.seno,N.cosseno,N.campo),n.uniform2f(t.u.uGiro,Math.cos(v),Math.sin(v)),t.u.uDpr&&n.uniform1f(t.u.uDpr,e.height/j),t.u}function R(t){n.bindFramebuffer(n.FRAMEBUFFER,t?.fb??null),n.viewport(0,0,t?.w??e.width,t?.h??e.height)}function z(){C(e,A,j),P.forEach(E),P=[T(e.width,e.height,n.RGBA8),T(e.width,e.height,n.RGBA8)],R(P[0]);let t=L(a);D(k,0),n.uniform1i(t.uEscrita,0),n.uniform4f(t.uRecado,I.x,I.y,I.larg,I.giro);let r=Math.min(1,.3+A/j*.4);n.uniform1f(t.uEspalha,r),n.drawArrays(n.TRIANGLES,0,3),n.uniform1f(L(w).uEspalha,r),n.enable(n.BLEND),n.blendEquation(n.MAX),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,d),n.disable(n.BLEND),R(P[1]),L(c),n.drawArrays(n.TRIANGLES,0,3),C(e,A,j,M)}function B(){P.forEach(E),P=[]}function V(e,t,r){[A,j]=[e,t],N=b(e,t),I=r,z();let[i,a]=[Math.ceil(e/y),Math.ceil(t/y)],o=[T(i,a,n.RGBA16F),T(i,a,n.RGBA16F)];for(let e of o)R(e),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT);F.length&&(n.bindFramebuffer(n.READ_FRAMEBUFFER,F[0].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,o[0].fb),n.blitFramebuffer(0,0,F[0].w,F[0].h,0,0,i,a,n.COLOR_BUFFER_BIT,n.NEAREST)),F.forEach(E),F=o}function H(e,t){let[r,i]=F;R(i);let a=L(u);D(r.tex,0),n.uniform1i(a.uAntes,0),n.uniform2f(a.uPasso,A/i.w,j/i.h),n.uniform1f(a.uDt,t),n.uniform1f(a.uAnda,e.anda),n.uniform1f(a.uTorce,e.torce),n.uniform4f(a.uPano,...e.de,...e.para),n.drawArrays(n.TRIANGLES,0,3),F.reverse()}function U(){for(let e of F)R(e),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}function W(e,t){if(!P.length)return;R(null);let r=L(x);D(P[0].tex,0),D(P[1].tex,1),D(F[0].tex,2),n.uniform1i(r.uSujo,0),n.uniform1i(r.uPiso,1),n.uniform1i(r.uMasc,2),n.uniform2f(r.uBorda,..._),n.uniform2f(r.uPano,...e.para),n.uniform1f(r.uTorce,e.torce),n.uniform1f(r.uDobra,e.dobra),n.uniform1f(r.uPuxa,e.puxa),n.uniform1f(r.uTemPano,e.tem),n.uniform1f(r.uCheio,e.cheio),n.uniform1f(r.uClaro,t.claro),n.uniform1f(r.uOlho,t.olho),n.uniform1f(r.uBrilho,t.brilho),n.drawArrays(n.TRIANGLES,0,3)}return{medida:V,guardar:B,porChao:z,passar:H,sujar:U,pintar:W,afinar:t=>C(e,A,j,M=t)}}var T=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n)),E=[[-.12,.2],[.2,.17],[.62,.2],[.9,.24],[.93,.36],[.66,.41],[.4,.4],[.3,.52],[.52,.63],[.8,.66],[.86,.8]];function D(e){let t=T(e,0,1)*(E.length-1),n=Math.min(Math.floor(t),E.length-2),r=t-n,[i,a,o,s]=[E[Math.max(n-1,0)],E[n],E[n+1],E[Math.min(n+2,E.length-1)]],c=e=>.5*(2*a[e]+(o[e]-i[e])*r+(2*i[e]-5*a[e]+4*o[e]-s[e])*r*r+(3*a[e]-i[e]-3*o[e]+s[e])*r*r*r);return[c(0),c(1)]}function O(){let a=document.querySelector(`.cena-limpeza`);if(!a)return;let o=a.querySelector(`.piso`),s=o.querySelector(`canvas`),c=a.querySelector(`.sujar`),l=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=null,d=!1,f=!1,p=0,m=1,h=1,g=b(1,1),v=null,y=0,x=e=>{v={x:e.clientX,y:e.clientY,fixo:!1},R()},S=()=>{if(!v||v.fixo)return;let e=s.getBoundingClientRect();v={x:v.x-e.left,y:v.y-e.top,fixo:!0},y=scrollY,R()};for(let e of[`pointerenter`,`pointermove`,`pointerdown`])o.addEventListener(e,x);o.addEventListener(`pointerleave`,S),o.addEventListener(`pointercancel`,()=>{v=null,R()}),o.addEventListener(`keydown`,e=>{let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!t||!d)return;e.preventDefault();let n=v?.fixo?v:{x:N.x,y:N.y};v={x:T(n.x+t[0]*90,0,m),y:T(n.y+t[1]*60,0,h),fixo:!0},y=scrollY,R()}),c.addEventListener(`click`,()=>{u?.sujar(),k.fill(0),A=0,j=0,P.cheio=0,c.classList.remove(`pode`),o.focus({preventScroll:!0}),R()});let[C,O]=[40,14],k=new Uint8Array(C*O),A=0,j=0;function M(){let[e,t]=[Math.min(80,m*.2)/m,46/h];for(let n=0;n<O;n++)for(let r=0;r<C;r++){let i=n*C+r;!k[i]&&Math.abs((r+.5)/C-N.x/m)<e&&Math.abs((n+.5)/O-N.y/h)<t&&(A+=k[i]=1)}let n=A/k.length;P.cheio=Math.min(1,n*1.3),n>.45&&c.classList.add(`pode`),n>.9&&!j&&!l&&(j=.001)}let N={x:0,y:0,vx:0,vy:0,novo:!0},P={de:[0,0],para:[0,0],anda:0,torce:.25,dobra:0,puxa:0,tem:0,cheio:0},F=0,I=0,L=0,R=()=>{!F&&d&&f&&(F=requestAnimationFrame(U))};function z(e,t){let{altura:n,seno:r,cosseno:i,campo:a}=g,[o,s]=[(e*2-m)/h*a,(h-t*2)/h*a],c=n/Math.max(r-s*i,.05);return[o*c,(s*r+i)*c]}function B(){[m,h]=[o.clientWidth,o.clientHeight],g=b(m,h),u?.medida(m,h,V()),N.novo=!0,L=0,R()}function V(){let[e,t]=z(m,h*.62),n=Math.min(1.75,e*(m>h*1.4?1.24:1.6));return{x:m>h*1.4?Math.max(e*-.38,n*.52-e*.95):0,y:t,larg:n,giro:.07}}let H=t(e=>u?.afinar(e),R);function U(e){F=0,H.comeca(e,I);let t=T((I?e-I:0)/1e3,.001,.034);I=e;let n=s.getBoundingClientRect(),r=l?1:T(((innerHeight-n.top)/(innerHeight+n.height)-.26)/.5,0,1);v?.fixo&&Math.abs(scrollY-y)>60&&(v=null);let[i,a]=D(r);[i,a]=[i*m,a*h],v&&([i,a]=v.fixo?[v.x,v.y]:[v.x-n.left,v.y-n.top]),a=T(a,_[0]*.5,h-_[1]*.6),N.novo&&([N.x,N.y,N.vx,N.vy,N.novo]=[i,a,0,0,!1],P.para=z(i,a));let[o,c]=v?[520,38]:[70,15];for(let e=0;e<2;e++){let e=t/2;N.vx+=((i-N.x)*o-N.vx*c)*e,N.vy+=((a-N.y)*o-N.vy*c)*e,N.x+=N.vx*e,N.y+=N.vy*e}P.de=P.para,P.para=z(N.x,N.y);let[d,f]=[P.para[0]-P.de[0],P.para[1]-P.de[1]];P.anda=Math.hypot(d,f),P.anda<4e-4&&(P.anda=0);let[g,b]=[d/t,f/t];P.torce+=(T(.24-g*.16+b*.12,-.75,.95)-P.torce)*(1-Math.exp(-t*7)),P.puxa+=(T(g*.9,-1.6,1.6)-P.puxa)*(1-Math.exp(-t*9)),P.dobra+=P.anda*4.2,P.tem+=(1-P.tem)*(1-Math.exp(-t*8)),P.anda?(L=0,M()):L+=t,u.passar(P,t),j&&j<1&&(j=Math.min(1,j+t/1.5));let x=(.5-(n.top+n.height/2)/innerHeight)*1.1;u.pintar(P,{claro:p,olho:l?0:x,brilho:j});let S=!(!P.anda&&L>3.2&&P.tem>.995&&(!j||j>=1))&&!(l&&!v&&L>.1);S?R():I=0,H.acaba(S)}async function W(){if(u=await w(s),!u)return K();d=!0,B(),l&&G(),new ResizeObserver(()=>(o.clientWidth!==m||o.clientHeight!==h)&&B()).observe(o),addEventListener(`scroll`,R,{passive:!0}),i(e=>{p=e,R()}),cancelAnimationFrame(F),U(performance.now()),f||(N.novo=!0),a.classList.add(`viva`)}function G(){P.para=z(E[0][0]*m,E[0][1]*h);for(let e=1;e<=160;e++){let[t,n]=D(e/160);P.de=P.para,P.para=z(t*m,n*h),P.anda=Math.hypot(P.para[0]-P.de[0],P.para[1]-P.de[1]),[N.x,N.y]=[t*m,n*h],u.passar(P,0),M()}u.passar({...P,de:P.para,anda:0},9),[P.anda,P.tem,N.novo]=[0,1,!1]}function K(){cancelAnimationFrame(F),F=0,d=!1,u=null,a.classList.remove(`viva`),a.classList.add(`sem-piso`)}s.addEventListener(`webglcontextlost`,K),n(()=>u?.guardar(),()=>u?.porChao());let q=document.documentElement.classList.contains(`coberta`),J=()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:1500}):setTimeout(e,300));r(e.then(()=>q?void 0:J()).then(W)),new IntersectionObserver(()=>{let e=o.getBoundingClientRect();f=e.bottom>0&&e.top<innerHeight,I=0,R()}).observe(o)}var{t:k}=a(location.pathname),A={"pos-obra":k(`limpeza pós-obra`,`post-construction cleaning`),residencial:k(`limpeza residencial`,`home cleaning`),empresarial:k(`limpeza empresarial`,`office cleaning`),condominio:k(`limpeza de condomínio`,`condominium cleaning`)},j={apartamento:[k(`É `,`It is `),k(`um apartamento`,`an apartment`)],casa:[k(`É `,`It is `),k(`uma casa`,`a house`)],comercial:[k(`É `,`It is `),k(`um espaço comercial`,`an office or shop`)],comuns:[k(`São `,`It is for `),k(`as áreas comuns de um condomínio`,`the common areas of a condominium`)]},M={"ate-60":k(`até\xA060\xA0m²`,`up to\xA060\xA0m²`),"60-120":k(`60\xA0a\xA0120\xA0m²`,`60\xA0to\xA0120\xA0m²`),"120-250":k(`120\xA0a\xA0250\xA0m²`,`120\xA0to\xA0250\xA0m²`),"mais-250":k(`mais de\xA0250\xA0m²`,`over\xA0250\xA0m²`)},N={serra:[k(`na `,`in `),`Serra`],vitoria:[k(`em `,`in `),`Vitória`],"vila-velha":[k(`em `,`in `),`Vila Velha`],outra:[k(`em `,`in `),k(`outra cidade da Grande Vitória`,`another city in the metro area`)]},P={ja:k(`o quanto antes`,`as soon as possible`),semana:k(`ainda nesta semana`,`this week`),mes:k(`ainda neste mês`,`this month`)};function F(e){let t=[[k(`Olá! Vim pelo site e gostaria de um orçamento de `,`Hello! I came from the website and would like a quote for `)],[A[e.servico],`servico`],[`. `]],[n,r]=j[e.imovel];t.push([n],[r,`imovel`]);let[i,a]=N[e.cidade];return M[e.tamanho]?t.push([k(` com `,` of `)],[M[e.tamanho],`tamanho`],[`, `+i]):t.push([` `+i]),t.push([a,`cidade`]),P[e.prazo]&&t.push([k(`, e preciso do serviço `,`, and I need the service `)],[P[e.prazo],`prazo`]),t.push([`.`]),M[e.tamanho]||t.push([` `],[k(`Ainda não sei a metragem exata`,`I am not sure of the exact size yet`),`tamanho`],[`.`]),P[e.prazo]||t.push([k(` Por enquanto, `,` For now, `)],[k(`estou só pesquisando`,`I am just looking`),`prazo`],[`.`]),t}function I(){let e=document.querySelector(`.pedido`);if(!e)return;let t=e.querySelector(`.pedido-texto`),n=e.querySelector(`.pedido-lida`),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=0,a=a=>{let o=F(Object.fromEntries(new FormData(e)));clearInterval(i),t.replaceChildren(...o.map(([e,t])=>{if(!t)return document.createTextNode(e);let n=document.createElement(`b`);if(n.textContent=e,t===a&&!r){let t=0;n.textContent=``,i=window.setInterval(()=>{n.textContent=e.slice(0,++t),t>=e.length&&clearInterval(i)},22)}return n})),a&&(n.textContent=o.map(([e])=>e).join(``))};e.addEventListener(`change`,e=>a(e.target.name)),e.addEventListener(`submit`,e=>e.preventDefault()),a()}function L(){for(let e of document.querySelectorAll(`.antes-depois`)){let t=e.querySelector(`input`),n=()=>e.style.setProperty(`--corte`,t.value+`%`);t.addEventListener(`input`,n),n()}}O(),I(),L();