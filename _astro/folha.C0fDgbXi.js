import{t as e}from"./idioma.2Bg6S8Fd.js";import{t}from"./aparece.C-gjKY7d.js";import{a as n}from"./folego.B9HbDDgY.js";import{t as r}from"./visita.5sKd6-xi.js";var i=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,a=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uContorno, uRuido;
uniform vec2 uTela;
uniform float uHora, uNivel, uPontos;
/** A altura da beira em x: agora e no quadro anterior. */
vec2 beira(float x) {
  float i = clamp(x / uTela.x, 0.0, 1.0) * (uPontos - 1.0);
  int a = int(i);
  return mix(texelFetch(uContorno, ivec2(a, 0), 0).rg, texelFetch(uContorno, ivec2(min(a + 1, int(uPontos) - 1), 0), 0).rg, fract(i));
}
// em tela estreita os trechos de brasa encolhem junto, senão a largura toda cabe dentro de um só
#define TRECHO min(uTela.y, uTela.x * 1.3)
/** Quanto a brasa está acesa naquele pedaço: 0 é carvão frio. Muda devagar, acende de um lado e apaga do outro. */
float acesa(float x) {
  float larga = textureLod(uRuido, vec2(x / (1.15 * TRECHO), uHora * 0.05 + uNivel * 0.12), 0.0).g;
  float curta = textureLod(uRuido, vec2(x / (0.34 * TRECHO) + 0.37, uHora * 0.13), 0.0).r;
  return smoothstep(0.42, 0.66, larga * 0.55 + curta * 0.45);
}
`,o=`${a}
uniform sampler2D uVento, uFumo, uGiro;
uniform vec2 uGrade;
uniform float uDt, uSobe;
out vec4 sai;
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade;
  vec2 t = 1.0 / uGrade;
  vec2 lado = vec2(uTela.x / uTela.y, 1.0);
  vec2 v = texture(uVento, uv - texture(uVento, uv).xy * uDt / lado).xy * exp(-uDt * 1.1);
  float fumo = texture(uFumo, uv).r;
  v.y -= fumo * 1.5 * uDt;
  // devolve as voltas pequenas que a grade engole
  float giro = texture(uGiro, uv).r;
  vec2 g = vec2(abs(texture(uGiro, uv + vec2(t.x, 0.0)).r) - abs(texture(uGiro, uv - vec2(t.x, 0.0)).r), abs(texture(uGiro, uv + vec2(0.0, t.y)).r) - abs(texture(uGiro, uv - vec2(0.0, t.y)).r));
  g /= length(g) + 0.0001;
  v += vec2(g.y, -g.x) * giro * 0.085 * uDt;
  // o ar da sala nunca está parado
  vec2 p = uv * uTela;
  vec2 ar = textureLod(uRuido, p / (0.4 * uTela.y) + vec2(uHora * 0.07, uHora * 0.24), 0.0).rg - 0.5;
  v += ar * vec2(9.0, 3.0) * uDt * min(1.0, fumo * 2.5);
  // a folha que vai embora puxa o ar que ficou atrás dela; em cima da brasa o ar quente sobe ainda mais depressa
  float d = (p.y - beira(p.x).x) / uTela.y;
  float puxa = d > 0.0 ? exp(-d / 0.12) : exp(d / 0.04);
  float pressa = 0.78 + 0.5 * acesa(p.x) * exp(-abs(d) / 0.04);
  v.y = mix(v.y, -uSobe * pressa, puxa * (1.0 - exp(-uDt * 9.0)));
  sai = vec4(v, 0.0, 1.0);
}`,s=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uVento, uPressao, uSobra;
uniform vec2 uGrade;
out vec4 sai;
`,c={vento:o,giro:`${s}
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade, t = 1.0 / uGrade;
  sai = vec4(0.5 * uGrade.y * (texture(uVento, uv + vec2(t.x, 0.0)).y - texture(uVento, uv - vec2(t.x, 0.0)).y - texture(uVento, uv + vec2(0.0, t.y)).x + texture(uVento, uv - vec2(0.0, t.y)).x), 0.0, 0.0, 1.0);
}`,sobra:`${s}
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade, t = 1.0 / uGrade;
  sai = vec4(0.5 * (texture(uVento, uv + vec2(t.x, 0.0)).x - texture(uVento, uv - vec2(t.x, 0.0)).x + texture(uVento, uv + vec2(0.0, t.y)).y - texture(uVento, uv - vec2(0.0, t.y)).y), 0.0, 0.0, 1.0);
}`,pressao:`${s}
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade, t = 1.0 / uGrade;
  float soma = texture(uPressao, uv + vec2(t.x, 0.0)).r + texture(uPressao, uv - vec2(t.x, 0.0)).r + texture(uPressao, uv + vec2(0.0, t.y)).r + texture(uPressao, uv - vec2(0.0, t.y)).r;
  sai = vec4((soma - texture(uSobra, uv).r) * 0.25, 0.0, 0.0, 1.0);
}`,acerta:`${s}
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade, t = 1.0 / uGrade;
  vec2 rampa = vec2(texture(uPressao, uv + vec2(t.x, 0.0)).r - texture(uPressao, uv - vec2(t.x, 0.0)).r, texture(uPressao, uv + vec2(0.0, t.y)).r - texture(uPressao, uv - vec2(0.0, t.y)).r);
  sai = vec4(texture(uVento, uv).xy - 0.5 * rampa, 0.0, 1.0);
}`,fumo:`${a}
uniform sampler2D uVento, uFumo;
uniform vec2 uGrade;
uniform float uDt, uSome;
out vec4 sai;
/** Leitura que não borra a cada quadro, como a comum faria. */
vec2 nitida(vec2 uv) {
  vec2 p = uv * uGrade, c = floor(p - 0.5) + 0.5, f = p - c;
  vec2 a = f * (-0.5 + f * (1.0 - 0.5 * f)), b = 1.0 + f * f * (-2.5 + 1.5 * f), d = f * (0.5 + f * (2.0 - 1.5 * f)), e = f * f * (-0.5 + 0.5 * f);
  vec2 m = b + d, u0 = (c - 1.0) / uGrade, u1 = (c + d / m) / uGrade, u2 = (c + 2.0) / uGrade;
  vec2 s = texture(uFumo, vec2(u1.x, u0.y)).rg * m.x * a.y + texture(uFumo, vec2(u0.x, u1.y)).rg * a.x * m.y + texture(uFumo, u1).rg * m.x * m.y + texture(uFumo, vec2(u2.x, u1.y)).rg * e.x * m.y + texture(uFumo, vec2(u1.x, u2.y)).rg * m.x * e.y;
  return max(s / (m.x * a.y + a.x * m.y + m.x * m.y + e.x * m.y + m.x * e.y), 0.0);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uGrade;
  vec2 f = nitida(uv - texture(uVento, uv).xy * uDt / vec2(uTela.x / uTela.y, 1.0));
  f *= exp(-uDt * vec2(uSome, 4.5));
  // nasce na faixa que a beira queimou neste quadro, em fios, e só onde há brasa
  vec2 p = uv * uTela;
  vec2 b = beira(p.x);
  float fora = max(b.x - p.y, p.y - b.y);
  float faixa = 1.0 - smoothstep(0.0, 0.007 * uTela.y, fora);
  if (faixa > 0.0) {
    float fio = textureLod(uRuido, vec2(p.x / (0.24 * TRECHO), uHora * 0.62), 0.0).r;
    float falha = textureLod(uRuido, vec2(p.x / (0.71 * TRECHO) + 0.6, uHora * 0.9), 0.0).g;
    float nasce = acesa(p.x) * smoothstep(0.47, 0.74, fio) * smoothstep(0.3, 0.62, falha);
    f = mix(f, max(f, vec2(nasce, nasce)), faixa);
  }
  sai = vec4(f, 0.0, 1.0);
}`},l={uContorno:0,uRuido:1,uVento:2,uFumo:3,uGiro:4,uSobra:5,uPressao:6};function u(e,t,n){let r=[0,0],i=[0,0],a=[],o=[],s=[],c=[],u=[];function d([t,n],r){let i=e.createTexture();e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,r,t,n);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);for(let t of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,t,e.LINEAR);let a=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),{tex:i,fb:a}}function f(t,n){let l=[Math.max(24,Math.round(116*t/n)),116];if(l[0]!==r[0]){for(let t of[...a,...o,...s,...c,...u])e.deleteTexture(t.tex),e.deleteFramebuffer(t.fb);r=l,i=l.map(e=>e*3),a=[d(r,e.RG16F),d(r,e.RG16F)],o=[d(i,e.RG16F),d(i,e.RG16F)],s=[d(r,e.R16F),d(r,e.R16F)],c=[d(r,e.R16F)],u=[d(r,e.R16F)]}}let p=(t,n)=>{e.activeTexture(e.TEXTURE0+l[t]),e.bindTexture(e.TEXTURE_2D,n.tex)};function m(t,n,r){e.useProgram(t.p),e.uniform2f(t.u.uGrade,r[0],r[1]),e.viewport(0,0,r[0],r[1]),e.bindFramebuffer(e.FRAMEBUFFER,n[n.length-1].fb),e.drawArrays(e.TRIANGLES,0,3),n.reverse()}function h(){e.clearColor(0,0,0,0);for(let t of[...a,...o,...s,...c,...u])e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.clear(e.COLOR_BUFFER_BIT)}function g(l,d,f){p(`uVento`,a[0]),p(`uFumo`,o[0]),m(t.giro,c,r),p(`uGiro`,c[0]),n(t.vento),e.uniform1f(t.vento.u.uDt,l),e.uniform1f(t.vento.u.uSobe,d),m(t.vento,a,r),p(`uVento`,a[0]),m(t.sobra,u,r),p(`uSobra`,u[0]);for(let e=0;e<12;e++)p(`uPressao`,s[0]),m(t.pressao,s,r);p(`uPressao`,s[0]),m(t.acerta,a,r),p(`uVento`,a[0]),n(t.fumo),e.uniform1f(t.fumo.u.uDt,l),e.uniform1f(t.fumo.u.uSome,f),m(t.fumo,o,i),p(`uFumo`,o[0])}return{medir:f,limpar:h,andar:g}}var d=1.11,f=2e3,p=380,m=2.2,h=`${a}
uniform sampler2D uFumo;
uniform float uDpr;
uniform vec3 uCorBaixo, uCorAlto;
out vec4 cor;
float ruido(vec2 p, float px) { return textureLod(uRuido, p / px, 0.0).r; }
void por(inout vec4 o, vec3 c, float a) { o = vec4(c * a, a) + o * (1.0 - a); }
/** Do carvão ao laranja. Não chega no amarelo nem no branco: é brasa, não é chama. */
vec3 calor(float t) {
  return vec3(smoothstep(-0.05, 0.6, t), 0.5 * pow(t, 1.8), 0.09 * t * t * t);
}
/** Distância até a beira, medida de verdade: a faixa queimada fica com a mesma grossura nas curvas. */
float longeDaBeira(vec2 p) {
  float passo = uTela.x / (uPontos - 1.0);
  int i = int(p.x / passo);
  int fim = int(uPontos) - 1;
  float m = 1e9;
  vec2 a = vec2(float(i - 7) * passo, texelFetch(uContorno, ivec2(clamp(i - 7, 0, fim), 0), 0).r);
  for (int j = i - 6; j <= i + 7; j++) {
    vec2 b = vec2(float(j) * passo, texelFetch(uContorno, ivec2(clamp(j, 0, fim), 0), 0).r);
    vec2 ab = b - a, ap = p - a;
    vec2 r = ap - ab * clamp(dot(ap, ab) / dot(ab, ab), 0.0, 1.0);
    m = min(m, dot(r, r));
    a = b;
  }
  return sqrt(m);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y * uDpr - gl_FragCoord.y) / uDpr;
  float k = clamp(min(uTela.x, uTela.y) / 925.0, 0.62, 1.3);
  float v = p.y - beira(p.x).x;
  float alcance = 120.0 * k;
  vec4 o = vec4(0.0);
  float d = v;
  float viva = 0.0;
  if (abs(v) < alcance) {
    d = sign(v) * min(abs(v), longeDaBeira(p));
    float perto = smoothstep(alcance, alcance * 0.55, abs(v));
    viva = acesa(p.x);
    // os desenhos do queimado andam junto com a beira e mudam devagar
    vec2 q = vec2(p.x, v + uNivel * uTela.y * 0.16);
    float larga = ruido(q, 330.0 * k);
    float media = ruido(q + 71.0, 96.0 * k);
    // a ponta do carvão passa um pouco do recorte do papel, sem formar linha
    float e = (2.5 + 8.0 * smoothstep(0.34, 0.7, media) + 5.0 * (ruido(q + 43.0, 34.0 * k) - 0.5)) * k - d;
    if (e > 0.0) {
      float carvao = (7.0 + 30.0 * smoothstep(0.34, 0.68, larga)) * k;
      float tosta = e < carvao ? 1.0 : exp(-(e - carvao) / ((20.0 + 56.0 * media) * k));
      por(o, mix(vec3(0.17, 0.095, 0.05), vec3(0.028, 0.021, 0.018), smoothstep(0.5, 0.95, tosta)), tosta * 0.94 * perto);
      // a brasa entra pela ponta e morre dentro do carvão, em grãos
      float graos = ruido(q + vec2(0.0, -uHora * 9.0), 30.0 * k) * 0.6 + ruido(q + 19.0, 74.0 * k) * 0.4;
      float fundo = (4.0 + 15.0 * viva * media) * k;
      float t = viva * exp(-e / fundo) * smoothstep(0.26, 0.76, graos) * 1.3;
      por(o, calor(t), smoothstep(0.0, 0.42, t));
      // onde já apagou sobra um pouco de cinza
      por(o, vec3(0.34, 0.32, 0.3), (1.0 - viva) * 0.3 * exp(-e / (2.4 * k)) * media);
    } else por(o, vec3(0.0), 0.4 * exp(e / (13.0 * k)) * perto);
  }

  vec2 f = texture(uFumo, p / uTela).rg;
  float denso = 1.0 - exp(-f.r * 0.34);
  vec3 cinza = mix(uCorAlto, uCorBaixo, smoothstep(-24.0 * k, 24.0 * k, v));
  por(o, mix(cinza, vec3(0.95, 0.5, 0.26), f.g * 0.42), denso);

  // a luz da brasa, no papel, no que está embaixo e na fumaça que acabou de sair
  if (abs(v) < alcance) {
    float perto = smoothstep(alcance, alcance * 0.4, abs(v));
    o.rgb += vec3(1.0, 0.3, 0.07) * viva * perto * (0.2 * exp(-abs(d) / (7.0 * k)) + 0.085 * exp(-abs(d) / (34.0 * k)));
  }
  cor = o;
}`,g=`#version 300 es
precision highp float;
out vec4 cor;
float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float mancha(vec2 p, float semente) {
  float soma = 0.0, peso = 0.5333;
  for (float volta = 4.0; volta < 33.0; volta *= 2.0) {
    vec2 q = p * volta, i = floor(q), f = q - i;
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec4 a = vec4(acaso(mod(i, volta) + semente), acaso(mod(i + vec2(1.0, 0.0), volta) + semente), acaso(mod(i + vec2(0.0, 1.0), volta) + semente), acaso(mod(i + 1.0, volta) + semente));
    soma += mix(mix(a.x, a.y, f.x), mix(a.z, a.w, f.x), f.y) * peso;
    semente += 57.0;
    peso *= 0.5;
  }
  return soma;
}
void main() {
  vec2 p = gl_FragCoord.xy / 256.0;
  cor = vec4(mancha(p, 3.0), mancha(p, 411.0), 0.0, 1.0);
}`;function _(e,t){let n=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},r=e=>e*e*e*(e*(e*6-15)+10),[i,a]=[Math.floor(e),Math.floor(t)],[o,s]=[r(e-i),r(t-a)],c=n(i,a)*(1-o)+n(i+1,a)*o,l=n(i,a+1)*(1-o)+n(i+1,a+1)*o;return(c*(1-s)+l*s)*2-1}function v(e,t){let r=Math.random()*50,a=innerWidth,o=innerHeight,s=new Float32Array(2),v=0,y=!1,b=!1,x=null,S=()=>{},C=1,w=n(e=>C=e,()=>{}),T=[[1,1,1],[1,1,1]];function E(){a=innerWidth,o=e.offsetHeight||innerHeight;let t=Math.min(420,Math.max(64,Math.round(a/7)));s.length!==t*2&&(s=new Float32Array(t*2)),s.fill(d*o)}function D(e){let t=s.length/2;for(let n=0;n<t;n++){let i=n/(t-1)*a/o+r,c=_(i*1.15,e*.55),l=Math.sqrt(_(i*3.1+9,e*.9+4)**2+.004),u=Math.sqrt(_(i*8.3+3,e*2.1+7)**2+.01);s[n*2+1]=s[n*2],s[n*2]=o*(e+.042*c+.056*(.4-l)+.013*(.4-u))}}function O(t){let n=s.length/2,r=t?o+2:-2,i=`polygon(-2px ${r}px`;for(let e=0;e<n;e++)i+=`,${(e/(n-1)*a).toFixed(1)}px ${s[e*2].toFixed(1)}px`;e.style.clipPath=`${i},${a+2}px ${r}px)`}let k,A=()=>k??=t.getContext(`webgl2`,{antialias:!1,premultipliedAlpha:!0,depth:!1}),j=null;t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),x=null,S=()=>{}}),t.addEventListener(`webglcontextrestored`,()=>void M());async function M(){let e=A();if(!e||x)return;if(e.isContextLost())return j?.restoreContext();if(j=e.getExtension(`WEBGL_lose_context`),!(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`)))return;let n=e.getExtension(`KHR_parallel_shader_compile`),r={...c,brasa:h,manchas:g},f={};for(let t in r){let n=e.createProgram();for(let[a,o]of[[e.VERTEX_SHADER,i],[e.FRAGMENT_SHADER,r[t]]]){let t=e.createShader(a);e.shaderSource(t,o),e.compileShader(t),e.attachShader(n,t)}e.linkProgram(n),f[t]={p:n,u:{}}}for(;n&&!e.isContextLost()&&!Object.values(f).every(({p:t})=>e.getProgramParameter(t,n.COMPLETION_STATUS_KHR));)await new Promise(e=>setTimeout(e,16));for(let{p:t,u:n}of Object.values(f)){if(!e.getProgramParameter(t,e.LINK_STATUS))return;e.useProgram(t);for(let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS)-1;r>=0;r--){let i=e.getActiveUniform(t,r).name;n[i]=e.getUniformLocation(t,i),i in l&&e.uniform1i(n[i],l[i])}}let p=e.createTexture();e.activeTexture(e.TEXTURE0+l.uRuido),e.bindTexture(e.TEXTURE_2D,p),e.texStorage2D(e.TEXTURE_2D,1,e.RG8,256,256),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.bindFramebuffer(e.FRAMEBUFFER,e.createFramebuffer()),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,p,0),e.viewport(0,0,256,256),e.useProgram(f.manchas.p),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE0+l.uContorno),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let[t,n]of[[e.TEXTURE_MIN_FILTER,e.NEAREST],[e.TEXTURE_MAG_FILTER,e.NEAREST],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,t,n);let m={hora:0,nivel:d},_=({p:t,u:n})=>{e.useProgram(t),e.uniform2f(n.uTela,a,o),e.uniform1f(n.uHora,m.hora),e.uniform1f(n.uNivel,m.nivel),e.uniform1f(n.uPontos,s.length/2)},v=u(e,f,_),b=1,w=()=>{b=Math.min(devicePixelRatio||1,1.5)*C;let[n,r]=[Math.round(a*b),Math.round(o*b)];(t.width!==n||t.height!==r)&&([t.width,t.height]=[n,r]),v.medir(a,o),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,r),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},D=d;x=(t,n,r,i)=>{m={hora:n,nivel:t},v.medir(a,o),e.activeTexture(e.TEXTURE0+l.uContorno),e.texImage2D(e.TEXTURE_2D,0,e.RG32F,s.length/2,1,0,e.RG,e.FLOAT,s),v.andar(r,(D-t)/r,i),D=t,w(),_(f.brasa),e.uniform1f(f.brasa.u.uDpr,b),e.uniform3fv(f.brasa.u.uCorBaixo,T[0]),e.uniform3fv(f.brasa.u.uCorAlto,T[1]),e.drawArrays(e.TRIANGLES,0,3)},S=()=>{D=d,w(),v.limpar()},y||(E(),S(),x(d,0,.008,9),S())}function N(e,t){P(),E();let n=document.documentElement.dataset.tema===`claro`,[i,a]=[[.8,.785,.765],[.33,.32,.31]];T=n?[a,e?i:a]:[i,i];let o=performance.now(),s=o,c=0,l=f/t,u=0;return y=!0,new Promise(n=>{let i=a=>{w.comeca(a,s===o?0:s);let h=Math.max(0,a-s);s=a,l+=(f/t*(b?m:1)-l)*Math.min(1,h*.012);let g=h*l/1e3;c+=h*l;let _=Math.min(.034,Math.max(.001,g)),S=c/f,C=d+-1.4500000000000002*(S<1?.42*S+.58*(.5-.5*Math.cos(Math.PI*S)):S);!u&&C<-.17&&(u=c,e&&n()),D(C),u||O(e);try{x?.(C,c/1e3+r,_,g/_*(u?7:2.3))}catch{x=null}!u||c-u<p?v=requestAnimationFrame(i):(y=!1,n())};i(o)})}function P(){cancelAnimationFrame(v),y=!1,e.style.clipPath=``,S()}function F(){x=null,S=()=>{},k&&!k.isContextLost()&&(j?.loseContext(),t.width=t.height=1)}return{montar:M,queimar:N,parar:P,largar:F,apressar:()=>void(b=!0),temPlaca:()=>!!A()}}var y=matchMedia(`(prefers-reduced-motion: reduce)`),b=document.documentElement,x=1400,S=580,C={duration:880,easing:`cubic-bezier(0.4, 0, 0.5, 1)`,fill:`both`},w={duration:x,easing:`cubic-bezier(0.42, 0, 0.3, 1)`,fill:`both`},T=420,E=e=>new Promise(t=>setTimeout(t,e)),D=e=>new Promise(t=>`requestIdleCallback`in window?requestIdleCallback(()=>t(),{timeout:e}):setTimeout(t,120)),O=()=>new Promise(e=>requestAnimationFrame(()=>e())),k=()=>O().then(O),A=[],j=e=>void A.push(e.catch(()=>{}));function M(e){try{return document.getElementById(decodeURIComponent(e.slice(1)))}catch{return null}}var N=e=>{let t=M(e);return Math.min(t?t.getBoundingClientRect().top+scrollY:0,b.scrollHeight-innerHeight)};function P(e){let t=M(e);scrollTo({top:N(e),behavior:`instant`}),t&&!t.hasAttribute(`tabindex`)&&(t.tabIndex=-1),t?.focus({preventScroll:!0})}function F(){let n=e=>document.querySelector(e),i=n(`.folha`),a=n(`.folha-papel`),o=n(`.folha-nome`),s=n(`.penumbra`),c=[...document.querySelectorAll(`main, .rodape`)],l=JSON.parse(i.dataset.nomes),u=v(a,n(`.folha-beira`)),d=b.classList.contains(`coberta`),f=0,p=()=>{},h=d,g=0,_=-1/0;function O(){if(!(!d||performance.now()-_<450)){u.apressar();for(let e of[s,...c])for(let t of e.getAnimations())t.updatePlaybackRate(m);r.por(`pressa`,`1`)}}document.addEventListener(`pointerdown`,O,{capture:!0,passive:!0}),addEventListener(`keydown`,e=>e.key===`Escape`&&O());function j(e){o.textContent=e;let t=c.map(e=>e.getBoundingClientRect());return b.classList.add(`trocando`),s.animate({opacity:[0,.55]},C),c.forEach((e,n)=>{e.style.transformOrigin=`${innerWidth/2-t[n].left}px ${innerHeight/2-t[n].top}px`,e.animate({transform:[`none`,`translateY(10px) scale(0.96)`]},w)}),u.queimar(!0,x)}let M=()=>[s,...c].forEach(e=>e.getAnimations().forEach(e=>e instanceof CSSAnimation||e.cancel()));async function F(){b.classList.add(`abrindo`),M(),await u.queimar(!1,S),b.classList.contains(`abrindo`)&&I()}function I(){clearTimeout(g),b.classList.remove(`trocando`,`coberta`,`abrindo`,`folha-pronta`,`saindo`),M(),u.parar(),d=!1,r.por(`pressa`,``)}function L(e,t){b.classList.add(`saindo`),e===`sobe`&&s.animate({opacity:[0,.32]},{duration:170,easing:`ease-out`,fill:`both`}),r.por(`curta`,e),t()}let R=0;async function z(e){let t=++R,n=()=>t===R&&b.classList.remove(`saindo`,`chegando`,`nativa`,`chegou`);if(document.startViewTransition){b.classList.add(`saindo`);let t=document.startViewTransition(()=>{b.classList.add(`chegando`,`nativa`,`chegou`),e()});return t.ready.catch(()=>{}),t.finished.then(n,n)}let r=c.map(e=>e.animate({opacity:[1,0]},{duration:140,fill:`both`}));await r[0].finished,e(),r.forEach(e=>e.cancel()),c.forEach(e=>e.animate({opacity:[0,1]},260))}async function B(){let e=document.querySelector(`img[fetchpriority="high"]`),t=T+(location.hash||r.ler(`altura`)?500:0)-performance.now();await Promise.race([Promise.all([document.fonts.ready.then(k),e?.decode().catch(()=>{}),...A]),E(Math.max(0,t))]),b.classList.add(`chegou`),b.classList.contains(`nativa`)||E(450).then(()=>b.classList.remove(`chegando`,`chegou`))}let V=navigator.vendor.startsWith(`Apple`);addEventListener(`pageswap`,({viewTransition:e})=>{!e||b.classList.contains(`saindo`)&&!V||(e.ready.catch(()=>{}),e.skipTransition())}),addEventListener(`pagehide`,()=>{b.classList.contains(`saindo`)&&I(),u.largar()});let H=()=>{y.matches||D(2500).then(u.montar)};if(d){r.ler(`pressa`)&&u.apressar();let e=document.readyState===`complete`?Promise.resolve():new Promise(e=>addEventListener(`load`,e,{once:!0}));Promise.race([Promise.all([e,document.fonts.ready,u.montar()]),E(1500)]).then(()=>Promise.race([Promise.all(A),E(1200)])).then(()=>D(600)).then(k).then(()=>{if(!f)return F()})}else b.classList.contains(`chegando`)&&B(),t.then(H);function U(){let t=null;try{t=localStorage.getItem(`idioma`)}catch{}if(!t||t===`en`===e(location.pathname))return;let n=document.querySelector(`a[data-idioma="${t}"]`);n&&(b.style.display=`none`,location.replace(n.href))}addEventListener(`pageshow`,e=>{e.persisted&&(U(),I(),H())});let W=new Set([location.pathname]),{connection:G}=navigator,K=`userAgentData`in navigator&&!G?.saveData,q=e=>{let t=e.target.closest?.(`a`);if(!t||t.origin!==location.origin||t.target)return;y.matches||b.classList.add(`folha-pronta`);let{pathname:n}=t;!K||W.has(n)||/\.\w+$/.test(n)||setTimeout(()=>{W.has(n)||e.type===`pointerover`&&!t.matches(`:hover`)||(W.add(n),document.head.append(Object.assign(document.createElement(`link`),{rel:`prefetch`,href:n})))},e.type===`pointerover`?80:0)};for(let e of[`pointerover`,`pointerdown`,`focusin`])document.addEventListener(e,q,{passive:!0});for(let e of[`click`,`auxclick`])document.addEventListener(e,t=>{let{idioma:n}=t.target.closest?.(`a[data-idioma]`)?.dataset??{};if(n){try{localStorage.setItem(`idioma`,n)}catch{}e===`click`&&r.por(`altura`,String(scrollY/Math.max(1,b.scrollHeight-innerHeight)))}});document.addEventListener(`click`,async e=>{let t=e.target.closest?.(`a`);if(!t||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||t.origin!==location.origin||t.target||t.hasAttribute(`download`)||t.classList.contains(`pular`)||/\.\w+$/.test(t.pathname))return;let n=t.pathname===location.pathname&&t.search===location.search,{href:i,hash:a}=t,s=()=>t.dataset.idioma?location.replace(i):location.assign(i);if(y.matches&&!n&&!t.dataset.idioma)return;if(e.preventDefault(),y.matches&&!n)return s();b.classList.contains(`abrindo`)&&I();let c=()=>{history.pushState(null,``,t.pathname+t.search),P(a)};if(n&&!d&&(y.matches||Math.abs(N(a)-scrollY)<8))return c();if(t.dataset.idioma)return d?void 0:L(`esmaece`,s);if(!u.temPlaca())return n?void z(c):L(`sobe`,s);let m=l[a]||l[t.pathname+(a&&`#trabalhos`)]||l[t.pathname]||t.textContent.trim(),v=++f;p=async()=>{if(!n)r.por(`folha`,m),s(),clearTimeout(g),g=window.setTimeout(I,9e3);else if(M(),c(),await Promise.all([k(),E(r.ler(`pressa`)?60:260)]),v===f)return F()},d?(o.textContent=m,h&&p()):([d,h,_]=[!0,!1,performance.now()],await j(m),h=!0,p())});let J=Number(r.ler(`altura`));r.por(`altura`,``),J&&document.fonts.ready.then(()=>requestAnimationFrame(()=>scrollTo({top:J*(b.scrollHeight-innerHeight),behavior:`instant`}))),location.hash&&document.fonts.ready.then(()=>requestAnimationFrame(()=>{let[e]=performance.getEntriesByType(`navigation`);e&&e.type!==`navigate`||P(location.hash),history.replaceState(history.state,``,location.pathname+location.search)}))}export{F as n,j as t};