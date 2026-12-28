import{t as e}from"./aparece.C-gjKY7d.js";import{a as t}from"./folego.B9HbDDgY.js";import{t as n}from"./folha.C0fDgbXi.js";import{t as r}from"./tema.1pAT-eKm.js";import{n as i}from"./idioma.2Bg6S8Fd.js";var a=(e,t)=>t.map(([t,n,r,i,a,o,s])=>({cidade:e,nome:t,x:n,z:r,raio:i*1.42,giro:a,de:29e3+o,ate:29e3+s})),o=[...a(`Vitória`,[[`Cais das Canoas`,-2.7,1.5,1.15,.2,0,19],[`Morro do Sabiá`,-2.9,-1.5,1.05,-.35,20,29],[`Jardim da Maré`,.7,1.9,1.15,.05,30,39],[`Santa Pitanga`,1.5,-1.7,1.25,-.25,40,49],[`Praia das Conchas`,3.2,-.6,1.05,.5,50,59],[`Ponta do Farol`,3.3,1.3,.95,.32,60,69],[`Alto da Restinga`,3.4,-5.7,1.4,.62,70,79],[`Recanto da Areia`,6.6,-7.9,1.45,.3,80,99]]),...a(`Vila Velha`,[[`Praia do Boto`,5.8,5.6,1.25,.12,100,101],[`Jardim das Garças`,3.3,5,1.3,-.12,102,104],[`Vila das Figueiras`,.8,5,1.3,.3,105,107],[`Alto da Jaqueira`,-1.8,5.2,1.25,.05,108,110],[`Enseada Funda`,5.2,8.5,1.4,.24,111,114],[`Parque dos Cajueiros`,2.2,8.3,1.5,-.3,115,118],[`Barra do Siri`,3.3,14.8,1.4,.34,119,124],[`Lagoa da Lontra`,1.4,19,1.4,.42,125,129]]),...a(`Viana`,[[`Vale do Ingá`,-10.4,9.4,1.35,.4,130,132],[`Estrada da Aroeira`,-13.8,8.7,1.2,-.1,133,135],[`Campo da Seriema`,-17,10.2,1.15,.25,136,139]]),...a(`Cariacica`,[[`Porto do Caju`,-5.6,5,1.3,.35,140,142],[`Jardim do Cedro`,-7.7,2.2,1.35,-.2,143,145],[`Colina do Ipê`,-10,-.4,1.45,.15,146,148],[`Nova Acácia`,-8.5,-3.6,1.3,.5,149,151],[`Planalto do Jambo`,-10.6,4.6,1.3,.02,152,155],[`Morada do Tié`,-11.8,-6,1.15,-.4,156,159]]),...a(`Serra`,[[`Cidade das Palmas`,3.2,-10,1.55,.1,160,162],[`Vila Guará`,6.6,-11.9,1.4,-.22,163,164],[`Parque do Juazeiro`,-.4,-9.6,1.35,.4,165,167],[`Lagoa do Juncal`,6.9,-16,1.4,.2,168,170],[`Praia do Caranguejo`,8.7,-20,1.2,-.1,171,173],[`Ladeira do Jenipapo`,4.4,-23.4,1.4,.55,174,177],[`Barra da Tainha`,8.6,-25.6,1.25,.05,178,180],[`Campo das Maritacas`,-3,-14.2,1.3,-.3,181,184]])],s=`29009673 29026635 29039707 29048648 29053611 29066824 29079624 29089670 29101673 29104694 29106725 29110667 29112207 29116648 29119767 29127717 29131799 29133867 29137738 29141785 29143632 29146771 29150765 29155768 29157651 29161691 29164660 29165804 29170880 29171887 29176701 29179783 29183779`.split(` `),c=`29112207`,l=[[`Vitória`,.4,.3],[`Vila Velha`,3.4,6.9],[`Cariacica`,-9.4,1.4],[`Viana`,-13.6,9.6],[`Serra`,4.4,-14.2]],u=`Santa Pitanga`,d={x0:-28,z0:-33,passo:.25,nx:169,nz:265},f=o.find(e=>e.nome===u),p=[5,10,17,27],m=e=>p.findIndex(t=>e<=t);function h(e){if(!Math.min(e.length,5))return o.map((e,t)=>t);let[t,n]=[Number(e.slice(0,5).padEnd(5,`0`)),Number(e.slice(0,5).padEnd(5,`9`))];return o.flatMap((e,r)=>e.de<=n&&e.ate>=t?[r]:[])}var g=e=>e.length<5?-1:h(e.slice(0,5))[0]??-1,_=`#version 300 es
precision highp float;
/** Do mapa para a tela. */
uniform mat4 uVer;
/** Canvas em px, px do canvas por px do CSS e a faixa de baixo em que o desenho some, para o texto ficar limpo. */
uniform vec4 uTela;
uniform float uClaro;
/** Onde a câmera olha (x, z), a distância dela e o raio do mapa que já apareceu. */
uniform vec4 uOlho;
vec3 tinta() { return mix(vec3(0.961, 0.949, 0.933), vec3(0.122, 0.118, 0.114), uClaro); }
vec3 destaque() { return mix(vec3(0.812, 0.72, 0.87), vec3(0.4, 0.25, 0.53), uClaro); }
/** O mapa não tem beirada: longe do centro ele vai sumindo. */
float fim(vec2 p) { return 1.0 - smoothstep(0.7, 1.0, length((p - vec2(-5.5, 0.0)) / vec2(22.0, 33.0))); }
`,v=`${_}
/** O rótulo do campo e a resposta, em px do canvas: o meio e meio tamanho de cada um. */
uniform vec4 uRotulo, uResposta;
float fora(vec4 t) { return smoothstep(0.0, 52.0 * uTela.z, length(max(abs(gl_FragCoord.xy - t.xy) - t.zw, 0.0))); }
/** Some no papel, no alto e embaixo, e abre espaço em volta dos textos: linha em cima deles parece risco. */
float some() {
  return smoothstep(0.0, uTela.w, gl_FragCoord.y) * smoothstep(0.0, 54.0 * uTela.z, uTela.y - gl_FragCoord.y) * mix(0.12, 1.0, fora(uRotulo) * fora(uResposta));
}
`,y=`
bool estica(vec3 a, vec3 b, float meia, float ponta, out vec4 onde, out vec2 pa, out vec2 pb, out float lado) {
  vec4 p = uVer * vec4(a, 1.0), q = uVer * vec4(b, 1.0);
  float perto = uOlho.z * 0.06;
  if (p.w < perto && q.w < perto) return false;
  if (p.w < perto) p = mix(p, q, (perto - p.w) / (q.w - p.w));
  else if (q.w < perto) q = mix(q, p, (perto - q.w) / (p.w - q.w));
  pa = (p.xy / p.w * 0.5 + 0.5) * uTela.xy;
  pb = (q.xy / q.w * 0.5 + 0.5) * uTela.xy;
  vec2 d = pb - pa;
  float l = length(d);
  d = l > 1e-3 ? d / l : vec2(1.0, 0.0);
  bool fimDele = gl_VertexID > 1;
  lado = (gl_VertexID & 1) == 0 ? -1.0 : 1.0;
  onde = fimDele ? q : p;
  vec2 anda = vec2(-d.y, d.x) * lado * meia + d * (fimDele ? ponta : -ponta);
  onde.xy += anda * 2.0 / uTela.xy * onde.w;
  return true;
}
`,ee=`${_}${y}
layout(location = 0) in vec3 aA;
layout(location = 1) in vec3 aB;
/** Grossura, força, nível de detalhe e bairro. */
layout(location = 2) in vec4 aJeito;
uniform float uAceso[34];
/** Quanto a procura já fechou o mapa e quantos px tem um km. */
uniform vec2 uFoco;
out float vPx;
flat out float vMeia;
out vec4 vCor;
/** O mapa se abre a partir da ilha: 0 ainda não chegou, 1 já pousou. */
float pousou(vec2 p) { return clamp((uOlho.w - length(p - vec2(1.0, -1.0))) / 7.0, 0.0, 1.0); }
/** Cada pedaço cai no lugar conforme o mapa se abre. */
vec3 cai(vec3 p) { float falta = 1.0 - pousou(p.xz); return p + vec3(0.0, falta * falta * 1.4, 0.0); }
void main() {
  // a força muda de uma ponta para a outra, sem degrau
  vec2 m = gl_VertexID > 1 ? aB.xz : aA.xz;
  float abre = pousou(m);
  float dele = aJeito.w < 0.0 ? 0.0 : uAceso[int(aJeito.w + 0.5)];
  float aceso = aJeito.w < 0.0 ? 1.0 - 0.45 * uFoco.x : mix(1.0 - 0.72 * uFoco.x, 1.0, min(dele, 1.0));
  float f = aJeito.y * aceso * fim(m) * smoothstep(0.0, 0.5, abre);
  if (aJeito.z > 1.5) f *= 0.5 + 0.5 * smoothstep(18.0, 200.0, uFoco.y);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vCor = vec4(0.0);
  vPx = vMeia = 0.0;
  float meia = 0.5 * aJeito.x * uTela.z * (1.0 + 0.35 * smoothstep(60.0, 700.0, uFoco.y));
  vec4 onde;
  vec2 pa, pb;
  float lado;
  if (!estica(cai(aA), cai(aB), meia + 1.0, 0.0, onde, pa, pb, lado)) return;
  // o que está muito além do ponto olhado some na distância
  f *= 1.0 - smoothstep(1.7, 3.4, onde.w / uOlho.z);
  onde.z -= 0.0006 * onde.w;
  gl_Position = onde;
  vPx = lado * (meia + 1.0);
  vMeia = meia;
  float marca = max(min(dele, 1.0) * uFoco.x, dele - 1.0);
  vCor = vec4(mix(tinta(), destaque(), marca), min(1.0, f * (1.0 + 0.9 * marca + 0.25 * uClaro)));
}`,te=`${v}
in float vPx;
flat in float vMeia;
in vec4 vCor;
out vec4 cor;
void main() {
  float a = vCor.a * clamp(vMeia + 0.5 - abs(vPx), 0.0, 1.0) * min(1.0, vMeia * 2.0) * some();
  cor = vec4(vCor.rgb * a, a);
}`,{x0:b,z0:x,passo:S,nx:C,nz:w}=d,T=`${_}
uniform sampler2D uRelevo;
out vec3 vP;
out vec3 vN;
float alto(ivec2 p) { return texelFetch(uRelevo, clamp(p, ivec2(0), ivec2(${C-1}, ${w-1})), 0).r; }
void main() {
  ivec2 p = ivec2(gl_VertexID >> 1, gl_InstanceID + (gl_VertexID & 1));
  float abre = clamp((uOlho.w - length(vec2(p) * ${S} + vec2(${b-1}, ${x+1})) ) / 7.0, 0.0, 1.0);
  vP = vec3(${b}.0 + float(p.x) * ${S}, alto(p) * abre, ${x}.0 + float(p.y) * ${S});
  vN = vec3(alto(p - ivec2(1, 0)) - alto(p + ivec2(1, 0)), ${2*S}, alto(p - ivec2(0, 1)) - alto(p + ivec2(0, 1)));
  gl_Position = uVer * vec4(vP, 1.0);
}`,E=`${v}
in vec3 vP;
in vec3 vN;
/** Saída (x, z), até onde a entrega já chegou e quanto os anéis aparecem. */
uniform vec4 uSaida;
/** Casa (x, z) e a onda da chegada, de 0 a 1. */
uniform vec3 uChegada;
out vec4 cor;
void main() {
  float borda = fim(vP.xz) * some() * (1.0 - smoothstep(1.7, 3.4, 1.0 / gl_FragCoord.w / uOlho.z));
  // sol de lado, bem de leve
  vec3 s = normalize(vec3(-0.4, 0.8, -0.5));
  float luz = dot(normalize(vN), s) - s.y;
  float a = min(abs(luz) * 0.6, 0.34) * (luz > 0.0 ? mix(0.3, 1.0, uClaro) : mix(1.0, 0.45, uClaro));
  vec4 c = vec4(vec3(luz > 0.0 ? a : 0.0), a);
  // as faixas de distância: um anel acende quando a entrega passa por ele
  float d = length(vP.xz - uSaida.xy);
  float px = max(fwidth(d), 1e-4);
  float volta = atan(vP.z - uSaida.y, vP.x - uSaida.x);
  float lilas = 0.075 * smoothstep(uSaida.z, uSaida.z - 0.6, d) + 0.11 * exp(-pow((uSaida.z - d) / 0.4, 2.0)) * step(d, uSaida.z + 0.2);
  for (int i = 0; i < ${p.length}; i++) {
    float r = float[${p.length}](${p.map(e=>e+`.0`).join(`, `)})[i];
    float traco = smoothstep(0.32, 0.36, abs(fract(volta * r * 1.6) - 0.5));
    float linha = 1.0 - smoothstep(0.4 * uTela.z, 0.4 * uTela.z + 1.0, abs(d - r) / px);
    lilas = max(lilas, linha * max(1.0 - traco, smoothstep(r - 0.1, r + 0.4, uSaida.z)) * mix(0.34, 0.95, smoothstep(r - 0.3, r + 0.3, uSaida.z)));
  }
  lilas *= uSaida.w;
  float e = length(vP.xz - uChegada.xy);
  float raio = uChegada.z * 0.055 * uOlho.z;
  lilas = max(lilas, (1.0 - uChegada.z) * step(0.001, uChegada.z) * exp(-pow((e - raio) / (0.0045 * uOlho.z), 2.0)));
  cor = (vec4(destaque() * lilas, lilas) + c * (1.0 - lilas)) * borda;
}`,ne=`${_}
layout(location = 0) in vec4 aOnde;
layout(location = 1) in vec4 aTipo;
/** A casa procurada (x, z), quantos segundos faz que ela foi achada e quanto o bairro ainda aparece. */
uniform vec4 uCasa;
out vec2 vUv;
flat out vec3 vN;
flat out float vForca;
void main() {
  int face = gl_VertexID / 6, i = int[6](0, 1, 2, 2, 1, 3)[gl_VertexID % 6];
  vec2 q = vec2(i & 1, i >> 1) * 2.0 - 1.0;
  float s = (face & 1) == 0 ? 1.0 : -1.0;
  vec3 p = face == 0 ? vec3(q.x, 1.0, q.y) : face < 3 ? vec3(s, q.y * 0.5 + 0.5, q.x) : vec3(q.x, q.y * 0.5 + 0.5, s);
  vec3 n = face == 0 ? vec3(0, 1, 0) : face < 3 ? vec3(s, 0, 0) : vec3(0, 0, s);
  float longe = length(aOnde.xz - uCasa.xy);
  // as casas brotam em onda, a partir da procurada
  float t = max(uCasa.z - longe * 0.75 - aTipo.w * 0.12, 0.0);
  float h = aTipo.y * (1.0 - exp(-6.0 * t) * cos(8.0 * t)) * uCasa.w;
  float c = cos(aTipo.z), g = sin(aTipo.z);
  mat2 m = mat2(c, g, -g, c);
  vec3 v = aOnde.xyz;
  v.xz += m * (p.xz * vec2(aOnde.w, aTipo.x));
  v.y += p.y * h + 0.001;
  vUv = q;
  vN = vec3(m * n.xz, n.y).xzy;
  vForca = h < 0.0015 ? 0.0 : (1.0 - smoothstep(0.62, 1.03, longe)) * uCasa.w;
  gl_Position = vForca > 0.0 ? uVer * vec4(v, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,D=`${v}
in vec2 vUv;
flat in vec3 vN;
flat in float vForca;
out vec4 cor;
void main() {
  float luz = max(dot(vN, normalize(vec3(-0.5, 0.75, 0.42))), 0.0);
  vec3 c = mix(mix(vec3(0.075), vec3(0.2, 0.198, 0.2), luz), mix(vec3(0.62, 0.615, 0.61), vec3(0.985, 0.98, 0.97), luz), uClaro);
  vec2 e = (1.0 - abs(vUv)) / max(fwidth(vUv), vec2(1e-5));
  float linha = 1.0 - smoothstep(0.55 * uTela.z, 0.55 * uTela.z + 1.0, min(e.x, e.y));
  c = mix(c, tinta(), linha * mix(0.62, 0.7, uClaro));
  float a = vForca * some();
  cor = vec4(c * a, a);
}`,O=`${_}
layout(location = 0) in vec3 aP;
layout(location = 1) in vec4 aN;
/** Onde a casa fica, quanto ela já subiu, e o cosseno e o seno do giro. */
uniform vec4 uCasa;
uniform vec2 uPousa;
flat out vec4 vN;
void main() {
  mat2 m = mat2(uPousa.x, uPousa.y, -uPousa.y, uPousa.x);
  vec3 v = uCasa.xyz + vec3(m * aP.xz, aP.y).xzy * vec3(min(uCasa.w, 1.0), uCasa.w, min(uCasa.w, 1.0));
  vN = vec4(vec3(m * aN.xz, aN.y).xzy, aN.w);
  gl_Position = uVer * vec4(v, 1.0);
}`,k=`${v}
flat in vec4 vN;
out vec4 cor;
void main() {
  float luz = max(dot(vN.xyz, normalize(vec3(-0.5, 0.75, 0.42))), 0.0);
  vec3 c = mix(vec3(0.7, 0.56, 0.81), vec3(0.62, 0.46, 0.78), uClaro) * (0.48 + 0.66 * luz);
  c = mix(c, mix(vec3(0.961, 0.949, 0.933), vec3(0.16, 0.12, 0.2), uClaro), vN.w);
  float a = some();
  cor = vec4(min(c, vec3(1.0)) * a, a);
}`,re=`${_}${y}
layout(location = 0) in vec3 aA;
layout(location = 1) in vec3 aB;
layout(location = 2) in vec2 aKm;
/** Até que km a rota já foi e a grossura em px. */
uniform vec2 uAte;
flat out vec4 vPontas;
void main() {
  float t = clamp((uAte.x - aKm.x) / max(aKm.y - aKm.x, 1e-5), 0.0, 1.0);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vPontas = vec4(0.0);
  if (t <= 0.0) return;
  vec4 onde;
  vec2 pa, pb;
  float lado, meia = 0.5 * uAte.y * uTela.z + 1.0;
  if (!estica(aA, mix(aA, aB, t), meia, meia, onde, pa, pb, lado)) return;
  gl_Position = onde;
  vPontas = vec4(pa, pb);
}`,A=`${v}
flat in vec4 vPontas;
uniform vec2 uAte;
uniform vec4 uCor;
out vec4 cor;
void main() {
  vec2 p = gl_FragCoord.xy - vPontas.xy, d = vPontas.zw - vPontas.xy;
  float l = length(p - d * clamp(dot(p, d) / max(dot(d, d), 1e-4), 0.0, 1.0));
  float a = clamp(0.5 * uAte.y * uTela.z + 0.5 - l, 0.0, 1.0) * uCor.a;
  cor = vec4(uCor.rgb * a, a);
}`;function j(){let[e,t,n,r,i]=[.047,.039,.04,.036,.007],a=[],o=(e,t,...n)=>{for(let r of n.length===3?[0,1,2]:[0,1,2,0,2,3])a.push(...n[r],...e,t)};o([0,0,1],0,[-e,0,t],[e,0,t],[e,n,t],[-e,n,t]),o([0,0,-1],0,[-e,0,-t],[e,0,-t],[e,n,-t],[-e,n,-t]),o([1,0,0],0,[e,0,-t],[e,0,t],[e,n,t],[e,n,-t]),o([-1,0,0],0,[-e,0,-t],[-e,0,t],[-e,n,t],[-e,n,-t]),o([1,0,0],0,[e,n,-t],[e,n,t],[e,n+r,0]),o([-1,0,0],0,[-e,n,-t],[-e,n,t],[-e,n+r,0]);let[s,c]=[t+i,n-i*r/t],l=Math.hypot(r,t);o([0,t/l,r/l],0,[-e-i,c,s],[e+i,c,s],[e+i,n+r,0],[-e-i,n+r,0]),o([0,t/l,-r/l],0,[-e-i,c,-s],[e+i,c,-s],[e+i,n+r,0],[-e-i,n+r,0]);let u=[],d=(...e)=>e.slice(1).forEach((t,n)=>u.push([e[n],t]));for(let n of[t+8e-4,-t-8e-4]){let t=[[-.009,0,n],[-.009,.026,n],[.009,.026,n],[.009,0,n]];o([0,0,Math.sign(n)],1,...t),d(...t),d([-e-i,c,n<0?-s:s],[e+i,c,n<0?-s:s])}for(let t of[-e-i,e+i])d([t,c,-s],[t,n+r,0],[t,c,s]);for(let n of[-e,e])for(let e of[-t,t])d([n,0,e],[n,c-.005,e]);return d([-e,0,-t],[e,0,-t],[e,0,t],[-e,0,t],[-e,0,-t]),d([-e-i,n+r,0],[e+i,n+r,0]),{faces:new Float32Array(a),linhas:u}}function M(e,t=e.clientWidth,n=e.clientHeight,r=1){let i=Math.min(devicePixelRatio||1,2)*r,[a,o]=[Math.round(t*i),Math.round(n*i)];return e.width!==a&&(e.width=a),e.height!==o&&(e.height=o),i}async function ie(e,t){M(e);let n=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!0,powerPreference:`high-performance`});if(!n)return null;let r=n,i=r.getExtension(`KHR_parallel_shader_compile`),a=[[ee,te],[T,E],[ne,D],[O,k],[re,A]].map(([e,t])=>{let n=r.createProgram();for(let[i,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,t]]){let e=r.createShader(i);r.shaderSource(e,a),r.compileShader(e),r.attachShader(n,e)}return r.linkProgram(n),{p:n,u:{}}});for(;i&&!a.every(({p:e})=>r.getProgramParameter(e,i.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,24));for(let{p:e,u:t}of a){if(!r.getProgramParameter(e,r.LINK_STATUS))return null;for(let n=r.getProgramParameter(e,r.ACTIVE_UNIFORMS)-1;n>=0;n--){let i=r.getActiveUniform(e,n).name;t[i.replace(`[0]`,``)]=r.getUniformLocation(e,i)}}let{tracos:o,relevo:s}=await t,[c,l,u,d,p]=a;function m(e,t,n){let i=r.createVertexArray(),a=r.createBuffer();r.bindVertexArray(i),r.bindBuffer(r.ARRAY_BUFFER,a),e&&r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW);let o=t.reduce((e,t)=>e+t,0),s=0;return t.forEach((e,t)=>{r.enableVertexAttribArray(t),r.vertexAttribPointer(t,e,r.FLOAT,!1,o*4,s*4),n&&r.vertexAttribDivisor(t,1),s+=e}),{vao:i,n:e?e.length/o:0,trocar(e){r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,e,r.DYNAMIC_DRAW),this.n=e.length/o}}}let h=m(o,[3,3,4],!0),g=m(null,[4,4],!0),{faces:_,linhas:v}=j(),y=m(_,[3,4],!1),b=m(null,[3,3,4],!0),x=new Float32Array(v.length*10),S=m(null,[3,3,2],!0),ie=m(null,[3,3,2],!0),ae=r.createVertexArray(),N=r.createTexture();r.bindTexture(r.TEXTURE_2D,N),r.texStorage2D(r.TEXTURE_2D,1,r.R32F,C,w),r.texSubImage2D(r.TEXTURE_2D,0,0,0,C,w,r.RED,r.FLOAT,s);for(let e of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,e,r.NEAREST);r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.depthFunc(r.LEQUAL),r.polygonOffset(1.5,6);let[P,oe,F,I]=[1,1,1,1],se=90,L=[[0,0,0,0],[0,0,0,0]],R=[0,1,0],z=[0,0];function B(t,n){if(r.useProgram(t.p),r.uniformMatrix4fv(t.u.uVer,!1,n.ver),r.uniform4f(t.u.uTela,e.width,e.height,I,se*I),t.u.uRotulo){let[e,n]=L;r.uniform4f(t.u.uRotulo,e[0]*I,e[1]*I,e[2]*I,e[3]*I),r.uniform4f(t.u.uResposta,n[0]*I,n[1]*I,n[2]*I,n[3]*I)}return t.u.uClaro&&r.uniform1f(t.u.uClaro,n.claro),t.u.uOlho&&r.uniform4f(t.u.uOlho,...n.alvo,n.dist,n.abre),t.u}return{medida(t,n,r,i){se=Math.max(90,r*1.3),L=i,[P,oe]=[t,n],I=M(e,t,n,F)},afinar(t){I=M(e,P,oe,F=t)},endereco(e,t){e?(g.trocar(e.predios),R=[e.casa.y,Math.cos(e.casa.giro),Math.sin(e.casa.giro)],z=[e.casa.x,e.casa.z]):g.n=0;let n=[],r=0;for(let e=1;e<t.length;e++){let[i,a]=[t[e-1],t[e]],o=Math.hypot(a[0]-i[0],a[2]-i[2]);o<1e-6||n.push(...i,...a,r,r+=o)}S.trocar(new Float32Array(n))},pintar(t){r.viewport(0,0,e.width,e.height),r.clearColor(0,0,0,0),r.depthMask(!0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.enable(r.DEPTH_TEST);let n=B(l,t);if(r.enable(r.POLYGON_OFFSET_FILL),r.bindVertexArray(ae),r.uniform4f(n.uSaida,f.x,f.z,t.alcance,t.aneis),r.uniform3f(n.uChegada,...z,t.chegada),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,C*2,w-1),r.disable(r.POLYGON_OFFSET_FILL),g.n&&t.quadras>.01&&t.casa>0){n=B(u,t),r.uniform4f(n.uCasa,...z,t.casa,t.quadras),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLES,0,30,g.n),n=B(d,t);let e=Math.max(t.casa-.12,0),i=(1-Math.exp(-5.5*e)*Math.cos(9*e))*t.quadras,[a,o,s]=R;r.uniform4f(n.uCasa,z[0],a,z[1],i),r.uniform2f(n.uPousa,o,s),r.bindVertexArray(y.vao),r.drawArrays(r.TRIANGLES,0,y.n);let c=Math.min(i,1);v.forEach((e,n)=>{e.forEach((e,t)=>x.set([z[0]+(o*e[0]-s*e[2])*c,a+e[1]*i,z[1]+(s*e[0]+o*e[2])*c],n*10+t*3)),x.set([1.2,1.8*t.quadras,0,-1],n*10+6)}),b.trocar(x)}else b.n=0;if(r.depthMask(!1),n=B(c,t),r.uniform1fv(n.uAceso,t.acesos),r.uniform2f(n.uFoco,t.foco,t.escala),r.bindVertexArray(h.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,h.n),b.n&&(r.bindVertexArray(b.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,b.n)),t.km>0&&t.ponta){r.disable(r.DEPTH_TEST),ie.trocar(new Float32Array([...t.ponta,...t.ponta,0,1])),n=B(p,t);let e=.118+.721*t.claro,i=[.812+(.4-.812)*t.claro,.72+-.47*t.claro,.87+(.53-.87)*t.claro],a=(e,t,i,a,o,s,c)=>{r.bindVertexArray(e.vao),r.uniform2f(n.uAte,t,i),r.uniform4f(n.uCor,a,o,s,c),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,e.n)};a(S,t.km,11,e,e,e,1),a(S,t.km,5,...i,1),a(ie,1,21,e,e,e,1),a(ie,1,15,...i,1)}r.bindVertexArray(null)}}}var ae=`/_astro/creme-obra-C3N5HZ3U.js`,{t:N}=i(location.pathname),P=(e,t,n)=>Math.min(Math.max(e,t),n),oe=e=>e*e*e*(e*(e*6-15)+10),F=Math.tan(.36),I=[`x`,`z`,`dist`,`alto`,`giro`,`sobe`],se=N(`Fora da Grande Vitória`,`Outside the metro area`);function L(){let i=document.querySelector(`.cena-creme`);if(!i)return;let a=i.querySelector(`.mapa`),u=a.querySelector(`canvas`),d=i.querySelector(`.frete-cep`),p=i.querySelector(`.frete-lugar`),_=i.querySelector(`.frete-como`),v=[...i.querySelectorAll(`.frete-faixas li`)],y=[...i.querySelectorAll(`.mapa-cidade`)],ee=i.querySelector(`.mapa-saida`),te=i.querySelector(`.mapa-casa`),b=i.querySelector(`.mapa-bairro`),x=i.querySelector(`.frete`),S=i.querySelector(`.frete label`),C=i.querySelector(`.frete-resultado`),w=matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=null,E=null,ne=!1,D=1,O=1,k=0,re=[[0,0,0,0],[0,0,0,0]],A=``,j=null,M=[],L=0,R=`livre`,z=0,B=e=>e.replace(/^(\d{5})(\d)/,`$1-$2`);function ce(e,t,n=-1,r=!1){p.textContent!==e&&(p.textContent=e),_.setAttribute(`aria-live`,r?`polite`:`off`),_.textContent=t,v.forEach((e,t)=>t===n?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)),i.classList.toggle(`com-resposta`,r)}function le(e){let t=8-A.length,[n]=e.map(e=>o[e]),r=new Set(e.map(e=>o[e].cidade));ce(A.length<2?``:n?e.length===1?`${n.nome}, ${n.cidade}`:r.size===1?n.cidade:N(`Grande Vitória`,`Vitória metro area`):se,t===8?N(`O CEP tem 8 números.`,`The postal code has 8 digits.`):t>1?N(`Faltam ${t} números.`,`${t} digits to go.`):t?N(`Falta 1 número.`,`1 digit to go.`):N(`Procurando o caminho.`,`Finding the way.`))}function ue(){let e=g(A);if(document.dispatchEvent(new CustomEvent(`entrega`,{detail:o[e]})),e<0)return ce(se,N(`Vai pelos Correios, com código de rastreio.`,`It goes by mail, with a tracking code.`),-1,!0);let{nome:t,cidade:n,x:r,z:i}=o[e];ce(`${t}, ${n}`,N(`Entrega expressa, por distância.`,`Express delivery, priced by distance.`),m(j?.distancia??Math.hypot(r-f.x,i-f.z)),!0)}function V(e){A=e,d.value=B(e),R=`livre`,z=0,j=null;let t=h(e);le(t),Ae.fill(0);for(let e of t)Ae[e]=1;je=+!!e.length,e.length===8&&(T?E.postMessage(e):ue()),K(!e.length||!t.length||t.length>26?U():ge(t,e.length))}function de(e){if(e.cep!==A)return;j=e.achado;let t=e.achado?.rota??e.fora;[M,L]=[t.pontos,t.comprimento],T.endereco(j,M),[R,z,X.casa,X.chegada,X.alcance,X.km]=[j?`casa`:`rota`,0,0,0,0,0],K(j?_e(j):U()),w&&fe(),$()}function fe(){[R,X.casa,X.km,X.chegada]=[`pronto`,9,L,1],K(j?ve():U()),Me(L),ue()}let pe=!1,H=0;function me(e,t){if(clearTimeout(H),w||!T)return V(e);V(``);let n=r=>{V(e.slice(0,r)),r<8&&(H=window.setTimeout(n,t*(r===5?2.4:.8+.5*Math.abs(Math.sin(r*7))),r+1))};H=window.setTimeout(n,t*1.6,1)}d.addEventListener(`focus`,()=>{pe=!0,clearTimeout(H),d.select()}),d.addEventListener(`input`,()=>{let e=e=>e.replace(/\D/g,``),t=e(d.value.slice(0,d.selectionStart??9)).length;V(e(d.value).slice(0,8));let n=t+ +(t>5);d.setSelectionRange(n,n)}),i.querySelector(`form`).addEventListener(`submit`,e=>{e.preventDefault(),d.blur()});for(let e of i.querySelectorAll(`[data-cep]`))e.addEventListener(`click`,()=>{pe=!0,me(e.dataset.cep,75)});let he=()=>D>O*1.1;function U(){return he()?{x:-2.2,z:-3.2,dist:P(27/(D/O*F),25,45),alto:.72,giro:1.28,sobe:D>O*2.4?.3:.22}:{x:-1.3,z:-.8,dist:P(12.4/(D/O*F),34,60),alto:.92,giro:.16,sobe:.06}}function ge(e,t){let[n,r]=[e.map(e=>o[e].x),e.map(e=>o[e].z)],[i,a]=[(Math.min(...n)+Math.max(...n))/2,(Math.min(...r)+Math.max(...r))/2],s=Math.max(...e.map(e=>Math.hypot(o[e].x-i,o[e].z-a)+o[e].raio)),c=Math.max(4.6,s*1.15/(F*Math.min(1,D/O)));return{...U(),x:i,z:a,dist:Math.min(t>5?c*.8**(t-5):c,U().dist),alto:.72}}function _e({casa:e}){let t=U(),n=Array.from({length:16},(t,n)=>-e.giro+(Math.floor(n/2)-4)*(Math.PI/2)+(n%2?.62:-.62)).reduce((e,n)=>Math.abs(n-t.giro)<Math.abs(e-t.giro)?n:e);return{x:e.x,z:e.z,dist:he()?1.2:1.45,alto:.54,giro:n,sobe:.14}}function ve(){let e=U(),[t,n]=[Math.cos(e.giro),Math.sin(e.giro)],[r,i,a,o]=[1e9,-1e9,1e9,-1e9];for(let[e,,s]of M){let[c,l]=[e*t-s*n,e*n+s*t];[r,i,a,o]=[Math.min(r,c),Math.max(i,c),Math.min(a,l),Math.max(o,l)]}let[s,c]=[(r+i)/2,(a+o)/2],l=Math.max(8,(i-r)/2/(D/O*F*.66),(o-a)/2*(Math.sin(e.alto)/(F*.5)+.9));return{...e,x:s*t+c*n,z:c*t-s*n,dist:Math.min(l,e.dist*1.1)}}let W=U(),G={...W},ye={x:0,z:0,dist:0,alto:0,giro:0,sobe:0};function K(e){W=e,w&&Object.assign(G,e),$()}let q={x:0,y:0,ax:0,ay:0},be=-1;a.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=a.getBoundingClientRect();w||([q.ax,q.ay]=[(e.clientX-t.left)/t.width-.5,(e.clientY-t.top)/t.height-.5]),xe(Te(e.clientX-t.left,e.clientY-t.top)),$()}),a.addEventListener(`pointerleave`,()=>{[q.ax,q.ay]=[0,0],xe(-1),$()}),a.addEventListener(`click`,e=>{let t=a.getBoundingClientRect(),n=Te(e.clientX-t.left,e.clientY-t.top);n<0||(pe=!0,xe(-1),me(s[n],75))});function xe(e){e!==be&&(be=e,a.style.cursor=e<0?``:`pointer`,e>=0&&(b.firstElementChild.textContent=o[e].nome))}let J=new Float32Array(16),[Y,Se,Ce,we]=[[0,1,0],[0,-1,0],[1,0,0],[0,0,-1]];function Te(e,t){if(!T||G.dist<6)return-1;let[n,r]=[(e/D*2-1)*F*(D/O),(1-t/O*2-G.sobe)*F],i=Se.map((e,t)=>e+Ce[t]*n+we[t]*r);if(i[1]>-.02)return-1;let a=-Y[1]/i[1],[s,c]=[Y[0]+i[0]*a,Y[2]+i[2]*a],[l,u]=[-1,1];return o.forEach((e,t)=>{let n=Math.hypot(s-e.x,c-e.z)/e.raio;n<u&&([l,u]=[t,n])}),l}function Ee(){let e=P(G.alto+q.y*.12,.3,1.3),t=G.giro-q.x*.2,[n,r,i,a]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)],o=[-n*a,-r,-n*i],s=[i,0,-a],c=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]];Y=[G.x-o[0]*G.dist,-o[1]*G.dist,G.z-o[2]*G.dist],[Se,Ce,we]=[[...o],[...s],[...c]];let[l,u]=[G.dist*.05,G.dist*7],[d,f,p]=[O/D/F,1/F,(u+l)/(u-l)];for(let e=0;e<3;e++)J[e*4]=s[e]*d,J[e*4+1]=c[e]*f+o[e]*G.sobe,J[e*4+2]=o[e]*p,J[e*4+3]=o[e];for(let e=0;e<4;e++)J[12+e]=-(Y[0]*J[e]+Y[1]*J[4+e]+Y[2]*J[8+e]);J[14]-=2*u*l/(u-l)}function De(e,t,n){let r=r=>J[r]*e+J[4+r]*t+J[8+r]*n+J[12+r],i=r(3);return{x:(r(0)/i/2+.5)*D,y:(.5-r(1)/i/2)*O,frente:i>0}}let Oe=new Map;function ke(e,t,n,r,i){let a=De(t,n,r),o=a.frente?P(i,0,1)*P((a.y-60)/40,0,1)*P((O-k*.8-a.y)/60,0,1)*P((a.x+40)/40,0,1)*P((D+40-a.x)/40,0,1):0;e.style.opacity=o.toFixed(2);let s=(Oe.get(e)??0)+14;o&&(e.style.transform=`translate(${P(a.x,s,D-s).toFixed(1)}px, ${a.y.toFixed(1)}px)`)}let Ae=new Float32Array(34).fill(1),je=0,X={ver:J,alvo:[0,0],dist:1,escala:1,claro:0,abre:w?90:0,acesos:new Float32Array(34).fill(1),foco:0,casa:0,quadras:0,km:0,ponta:null,alcance:0,aneis:0,chegada:0},Z=0,Q=0;function $(){!Z&&T&&ne&&(Z=requestAnimationFrame(Pe))}function Me(e){X.km=e;let t=e;for(let e=1;e<M.length;e++){let[n,r]=[M[e-1],M[e]],i=Math.hypot(r[0]-n[0],r[2]-n[2]);if(t<=i||e===M.length-1){let e=i?Math.min(1,t/i):1;X.ponta=[n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e,n[2]+(r[2]-n[2])*e],j&&(X.alcance=Math.max(X.alcance,Math.hypot(X.ponta[0]-f.x,X.ponta[2]-f.z)));return}t-=i}}let Ne=t(e=>T?.afinar(e),$);function Pe(e){Z=0,Ne.comeca(e,Q);let t=P((Q?e-Q:16)/1e3,.001,.034);Q=e;let n=!0,r=(e,r,i)=>Math.abs(r-e)<.002?r:(n=!1,w?r:e+(r-e)*(1-Math.exp(-t*i)));if(X.abre<60&&(X.abre+=t*32,n=!1),z+=t,R===`casa`)X.casa=z,n=!1,z>1.7&&([R,z]=[`rota`,0],K(ve()));else if(R===`rota`){X.casa+=t,n=!1;let e=P(1.3+L*.055,1.7,3.2),r=P((z-.45)/e,0,1);Me(L*oe(r)),r===1&&(R=`pronto`,ue())}else R===`pronto`&&X.chegada<1&&(X.chegada=Math.min(1,X.chegada+t/1.1),n=!1);R===`livre`&&X.km&&(X.km=Math.max(0,X.km-t*L*3),X.km&&Me(X.km),X.alcance=0,n=!1),X.quadras=r(X.quadras,R===`casa`?1:R===`livre`?0:+(G.dist<5),6),X.aneis=r(X.aneis,+(R===`rota`||R===`pronto`),4),X.foco=r(X.foco,R===`rota`||R===`pronto`?.35:je,6);for(let e=0;e<o.length;e++)X.acesos[e]=r(X.acesos[e],e===be?2:Ae[e],8);let i=R===`rota`||R===`pronto`?2.9:R===`casa`?4.4:5.2;for(let e=0;e<2;e++)for(let e of I){let r=e===`dist`,[a,o]=r?[Math.log(G[e]),Math.log(W[e])]:[G[e],W[e]];ye[e]+=((o-a)*i*i-ye[e]*2*i)*(t/2);let s=a+ye[e]*(t/2);Math.abs(o-s)+Math.abs(ye[e])>.0015*(e===`x`||e===`z`?G.dist:1)&&(n=!1),G[e]=r?Math.exp(s):s}q.x=r(q.x,q.ax,5),q.y=r(q.y,q.ay,5),Ee(),[X.alvo,X.dist,X.escala]=[[G.x,G.z],G.dist,O/(2*F*G.dist)],T.pintar(X);let a=P((G.dist-9)/9,0,1)*P((X.abre-14)/10,0,1);l.forEach(([e,t,n],r)=>{let i=o.some((t,n)=>t.cidade===e&&Ae[n]);ke(y[r],t,.1,n,a*(i?1:.35*(1-X.aneis)))}),ke(ee,f.x,.05,f.z,X.aneis*P((G.dist-4)/3,0,1));let[s,,c]=M[M.length-1]??[0,0,0];ke(te,s,.05,c,j&&R===`pronto`?P((G.dist-4)/3,0,1):0);let u=o[be];u?ke(b,u.x,.05,u.z,P((G.dist-6)/3,0,1)):b.style.opacity=`0`,n?Q=0:$(),Ne.acaba(!n)}function Fe(){[D,O]=[a.clientWidth,a.clientHeight];let e=a.getBoundingClientRect(),t=t=>{let n=t.getBoundingClientRect();return[(n.left+n.right)/2-e.left,e.bottom-(n.top+n.bottom)/2,n.width/2,n.height/2-4]};k=Math.max(0,e.bottom-x.getBoundingClientRect().top),re=[t(S),t(C)];for(let e of y)Oe.set(e,e.firstElementChild.offsetWidth/2);T?.medida(D,O,k,re);let n=h(A);K(R===`rota`||R===`pronto`?j?ve():U():j?_e(j):!A||!n.length||n.length>26?U():ge(n,A.length))}async function Ie(){try{let{trustedTypes:e}=window,t=e?.createPolicy(`obra`,{createScriptURL:()=>ae}).createScriptURL(``)??ae;E=new Worker(t,{type:`module`})}catch{return Be()}E.addEventListener(`error`,Be);let e=new Promise(e=>{E.addEventListener(`message`,({data:t})=>`cep`in t?de(t):e(t))}),t=await ie(u,e);if(!t)return Be();T=t,Fe(),Object.assign(G,W),w||(G.alto+=.3),new ResizeObserver(()=>(a.clientWidth!==D||a.clientHeight!==O)&&Fe()).observe(a),r(e=>{X.claro=e,$()}),A?V(A):w?V(c):ze(),cancelAnimationFrame(Z),Pe(performance.now()),i.classList.add(`viva`)}let Le=!1,Re=!1;function ze(){Le&&T&&!pe&&!Re&&(Re=!0,H=window.setTimeout(()=>me(c,190),1100))}function Be(){cancelAnimationFrame(Z),Z=0,T=null,E?.terminate(),i.classList.remove(`viva`),i.classList.add(`sem-mapa`),V(A||c)}u.addEventListener(`webglcontextlost`,Be),le(h(``));let Ve=document.documentElement.classList.contains(`coberta`),He=()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:1500}):setTimeout(e,300));n(e.then(()=>Ve?void 0:He()).then(Ie)),new IntersectionObserver(()=>{let e=a.getBoundingClientRect();ne=e.bottom>0&&e.top<innerHeight,Q=0,$()}).observe(a),new IntersectionObserver(e=>{Le=e.at(-1).isIntersecting,ze()},{threshold:.55}).observe(a)}var R=(e,t)=>t?`${e}-month kit`:`kit de ${e} ${e>1?`meses`:`mês`}`,z=(e,t)=>e?`${t?`Delivery to`:`Entrega em`} ${e.nome}, ${e.cidade}`:t?`Shipping by mail`:`Envio pelos Correios`;function B(){let e=document.querySelector(`.pedido`);if(!e)return;let{en:t,local:n}=i(location.pathname),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.querySelector(`.bancada`),o=e.querySelector(`.mesa`),s=[...e.querySelectorAll(`[name="kit"]`)],c=e.querySelector(`[data-kit]`),l=e.querySelector(`[data-entrega]`);e.querySelector(`time`).textContent=new Date().toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`});let u=new Map;function d(e,t){if(clearTimeout(u.get(e)),r)return void(e.textContent=t);let n=()=>{let r=e.textContent;if(e.classList.toggle(`mudando`,r!==t),r===t)return;let i=0;for(;i<r.length&&r[i]===t[i];)i++;e.textContent=i<r.length?r.slice(0,Math.max(i,r.length-3)):t.slice(0,i+2),u.set(e,window.setTimeout(n,28))};n()}function f(e){s[e].checked=!0,d(c,R(e+1,t))}let p=0;if(!r){s[0].checked=!0,c.textContent=R(1,t);let n=new IntersectionObserver(([e])=>{e.isIntersecting&&(n.disconnect(),p=window.setTimeout(f,900,1))},{threshold:.6});n.observe(a),e.addEventListener(`pointerdown`,()=>(clearTimeout(p),n.disconnect()),{once:!0})}if(e.addEventListener(`change`,()=>{clearTimeout(p),f(s.findIndex(e=>e.checked))}),a.addEventListener(`click`,()=>f((s.findIndex(e=>e.checked)+1)%3)),document.addEventListener(`entrega`,e=>d(l,z(e.detail,t))),r||!matchMedia(`(hover: hover)`).matches)return;let[m,h,g,_,v]=[0,0,0,0,0],y=()=>{m+=(g-m)*.09,h+=(_-h)*.09,o.style.setProperty(`--mx`,m.toFixed(4)),o.style.setProperty(`--my`,h.toFixed(4)),v=Math.abs(g-m)+Math.abs(_-h)>.002?requestAnimationFrame(y):0},ee=(e,t)=>{[g,_]=[e,t],v||=requestAnimationFrame(y)};a.addEventListener(`pointermove`,e=>{let t=a.getBoundingClientRect();ee((e.clientX-t.left)/t.width*2-1,(e.clientY-t.top)/t.height*2-1)}),a.addEventListener(`pointerleave`,()=>ee(0,0))}L(),B();