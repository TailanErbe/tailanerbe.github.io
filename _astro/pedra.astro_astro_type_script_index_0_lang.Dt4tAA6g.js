import{t as e}from"./aparece.C-gjKY7d.js";import{a as t,o as n,r,t as i}from"./folego.B9HbDDgY.js";import{t as a}from"./folha.C0fDgbXi.js";import{i as o,r as s,t as c}from"./fundo.SRBkgNBr.js";import{t as l}from"./tema.1pAT-eKm.js";var u=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,d=`#version 300 es
precision highp float;
uniform sampler2D uA, uB, uLuz;
uniform vec2 uTela, uLente, uCorre;
uniform vec4 uQuadroA, uQuadroB, uOnda;
uniform float uDpr, uRaio, uAumento, uAcesaA, uAcesaB, uMistura, uClaro, uSombra;
out vec4 cor;

float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float ruido(float x, float s) {
  float i = floor(x), f = fract(x);
  f *= f * (3.0 - 2.0 * f);
  return mix(acaso(vec2(i, s)), acaso(vec2(i + 1.0, s)), f);
}
float claridade(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }

/** A pedra num ponto da tela. "luz" é quanto da luz de trás atravessa; "k", quanto a imagem está ampliada ali. */
vec3 pedra(vec2 p, bool nova, float luz, float k) {
  vec4 q = nova ? uQuadroB : uQuadroA;
  vec2 uv = p * q.xy + q.zw;
  vec2 dx = vec2(q.x * k / uDpr, 0.0), dy = vec2(0.0, q.y * k / uDpr);
  float acesa = nova ? uAcesaB : uAcesaA;
  vec3 c;
  if (nova) c = textureGrad(uB, uv, dx, dy).rgb;
  else c = textureGrad(uA, uv, dx, dy).rgb;
  if (acesa > 0.001) {
    vec3 miudo = vec3(0.0);
    if (k < 0.99) {
      // de perto, as trincas finas da foto de frente entram na foto com luz, que é mais macia
      vec2 g = q.xy * 5.0;
      if (nova) miudo = c - textureGrad(uB, uv, vec2(g.x, 0.0), vec2(0.0, g.y)).rgb;
      else miudo = c - textureGrad(uA, uv, vec2(g.x, 0.0), vec2(0.0, g.y)).rgb;
    }
    // o olho se acostuma com a claridade: o que não está aceso parece um pouco mais escuro
    c *= 1.0 - 0.3 * acesa;
    if (luz > 0.001) {
      vec3 l = textureGrad(uLuz, uv, dx, dy).rgb + miudo * 0.7;
      // lâmpada morna, sem estourar onde a foto já é quase branca
      l *= vec3(1.0, 0.965, 0.905) * (0.88 + 0.16 * luz) * mix(1.0, 0.86, smoothstep(0.62, 1.0, claridade(l)));
      c = mix(c, l, luz * acesa);
    }
  }
  return c;
}
/** A que está saindo e a que está chegando, uma de cada lado da onda. */
vec3 mista(vec2 p, float nova, float luz, float k) {
  if (nova < 0.001) return pedra(p, false, luz, k);
  if (nova > 0.999) return pedra(p, true, luz, k);
  return mix(pedra(p, false, luz, k), pedra(p, true, luz, k), nova);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y * uDpr - gl_FragCoord.y) / uDpr;

  // a mesma onda do papel passa por dentro da pedra
  vec2 empurra = vec2(0.0);
  float frente = 1e5, crista = 0.0;
  if (uOnda.w > 0.0 || uMistura > 0.0) {
    vec2 r = p - uOnda.xy;
    float longe = length(r);
    frente = longe - uOnda.z;
    float e = frente / (34.0 + uOnda.z * 0.07);
    crista = exp(-e * e * (e < 0.0 ? 0.3 : 1.0)) * uOnda.w;
    empurra = r / max(longe, 1.0) * crista * 13.0;
  }
  // a pedra nova aparece atrás da onda, com a divisa um pouco irregular
  float nova = uMistura > 0.0 ? 1.0 - smoothstep(-1.5, 1.5, frente + 34.0 + 9.0 * (ruido(atan(p.y - uOnda.y, p.x - uOnda.x) * 9.0, 3.0) - 0.5)) : 0.0;

  // o corte bruto em cima e embaixo da chapa
  vec2 b = p - empurra;
  float dente = ruido(b.x * 0.016, 1.0) * 9.0 + ruido(b.x * 0.071, 2.0) * 4.5 + ruido(b.x * 0.33, 5.0) * 1.8;
  float dente2 = ruido(b.x * 0.013, 11.0) * 10.0 + ruido(b.x * 0.083, 12.0) * 4.5 + ruido(b.x * 0.36, 15.0) * 1.8;
  float cima = 3.0 + dente;
  float baixo = uTela.y - uSombra - 2.0 - dente2;
  float grossura = 9.0 + 3.0 * ruido(b.x * 0.021, 21.0) + 1.6 * ruido(b.x * 0.21, 23.0);
  float aa = 0.75 / uDpr;
  float dentro = smoothstep(cima - aa, cima + aa, b.y) * (1.0 - smoothstep(baixo - aa, baixo + aa, b.y));
  float lado = (1.0 - smoothstep(baixo + grossura - aa, baixo + grossura + aa, b.y)) * step(cima, b.y) - dentro;

  // sombra da chapa no papel
  float alto = b.y - baixo - grossura;
  float sombra = alto > 0.0 ? exp(-alto / (uSombra * 0.3)) * mix(0.62, 0.34, uClaro) * smoothstep(uSombra - 2.0, uSombra * 0.35, alto) : 0.0;

  vec3 c = vec3(0.0);
  float a = 0.0;
  if (dentro + lado > 0.001) {
    vec2 m = p - uLente;
    float d = length(m);
    float r = uRaio > 1.0 ? d / uRaio : 9.0;
    vec2 q = p - empurra;
    float perto = uRaio > 1.0 ? 1.0 - smoothstep(0.35, 2.35, r) : 0.0;
    perto *= perto;

    // fora da lente
    if (r > 0.985) {
      vec3 f = mista(q, nova, perto, 1.0);
      // o polimento: a luz do galpão refletida, que escorrega quando a lente anda
      float u = (p.x * 0.94 + p.y * 0.36 - uLente.x * 0.22 - uLente.y * 0.1) / uTela.y;
      float faixa = smoothstep(0.17, 0.0, abs(u - 0.5)) * 0.6 + smoothstep(0.06, 0.0, abs(u - 0.78)) * 0.4 + smoothstep(0.2, 0.0, abs(u - 1.52)) * 0.45;
      f += faixa * 0.055 * (1.0 - f);
      // sombra da lente, para baixo e para a direita
      float s = length(m - vec2(0.05, 0.13) * uRaio) / max(uRaio, 1.0);
      float acesa = mix(uAcesaA, uAcesaB, nova);
      f *= 1.0 - 0.5 * (1.0 - smoothstep(0.84, 1.26, s)) * (1.0 - 0.75 * acesa) * step(1.0, uRaio);
      c = f;
    }

    // dentro dela: amplia no meio e entorta perto da borda, como vidro grosso
    if (r < 1.015) {
      float rr = min(r, 1.0);
      float t = rr * rr;
      t = t * t * t * rr;
      float escala = mix(1.0 / uAumento, 1.0, t);
      float aperta = escala + (1.0 - 1.0 / uAumento) * 7.0 * t;
      float k = max(escala, aperta * 0.55);
      vec2 s = uLente + m * escala - empurra;
      vec2 cromo = m * (0.004 + 0.05 * t) + uCorre * 0.5;
      vec3 g = mista(s, nova, 1.0, k);
      vec3 v = vec3(mista(s - cromo * 0.32, nova, 1.0, k).r, g.g, mista(s + cromo * 0.32, nova, 1.0, k).b);

      // nitidez: ampliada, a foto perde contraste miúdo
      float px = 1.35 / uAumento;
      vec3 ao = mista(s + vec2(px, 0.0), nova, 1.0, k);
      vec3 em = mista(s + vec2(0.0, px), nova, 1.0, k);
      vec3 grosso = (g + ao + em) / 3.0;
      v += (g - grosso) * 0.9 * (1.0 - t);

      // o brilho do cristal: cada grão é um espelhinho, e a luz vem de uma lâmpada presa na lente
      float y0 = claridade(g);
      vec3 n = normalize(vec3((y0 - claridade(ao)) * 2.3, (y0 - claridade(em)) * 2.3, 1.0));
      vec3 luz = normalize(vec3(vec2(-0.42, -0.5) * uRaio - m, uRaio * 0.95));
      vec3 h = normalize(luz + vec3(0.0, 0.0, 1.0));
      float brilho = pow(max(dot(n, h), 0.0), 46.0) * 0.17;
      vec2 grao = s * 1.25;
      vec2 id = floor(grao);
      float sorte = acaso(id);
      if (sorte > 0.955) {
        vec2 jeito = vec2(acaso(id + 17.3), acaso(id + 41.9)) - 0.5;
        float e = max(dot(normalize(vec3(jeito * 1.15, 1.0)), h), 0.0);
        float ponta = smoothstep(0.62, 0.0, length(fract(grao) - 0.5));
        brilho += pow(e, 420.0) * ponta * 1.5 * smoothstep(0.32, 0.75, y0);
      }
      v += brilho * (1.0 - t);

      // o vidro: borda que escurece, uma janela refletida no alto e um filete embaixo
      vec2 dir = m / max(d, 1.0);
      v *= 1.0 - 0.42 * smoothstep(0.84, 1.0, rr);
      float arco = pow(max(dot(dir, normalize(vec2(-0.62, -0.78))), 0.0), 9.0) * smoothstep(0.83, 0.905, rr) * smoothstep(0.985, 0.93, rr);
      float pe = pow(max(dot(dir, normalize(vec2(0.55, 0.83))), 0.0), 5.0) * smoothstep(0.9, 0.96, rr) * smoothstep(1.0, 0.975, rr);
      v += arco * 0.62 + pe * 0.34;
      vec2 w = m / uRaio - vec2(-0.32, -0.46);
      w = vec2(w.x * 0.8 + w.y * 0.6, -w.x * 0.6 + w.y * 0.8);
      v += smoothstep(0.34, 0.0, abs(w.x)) * smoothstep(0.17, 0.05, abs(w.y + w.x * w.x * 0.5)) * 0.055;

      // aro fino de metal
      float larg = 1.7;
      float aro = smoothstep(larg + aa, larg - aa, abs(d - uRaio + larg));
      float ang = atan(dir.y, dir.x);
      vec3 metal = vec3(0.3, 0.29, 0.28) + 0.66 * pow(0.5 + 0.5 * cos(ang * 2.0 + 1.75), 3.0) * vec3(1.0, 0.97, 0.92);
      v = mix(v, metal, aro);
      c = mix(c, v, 1.0 - smoothstep(uRaio - aa, uRaio + aa, d));
    }

    c += crista * 0.05 * smoothstep(-60.0, 0.0, frente);
    // a espessura da chapa: a mesma pedra, cortada e sem polir
    if (lado > 0.001) {
      float fundo = clamp((b.y - baixo) / grossura, 0.0, 1.0);
      float serra = ruido(b.x * 0.9, floor(b.y * 0.8)) * 0.6 + acaso(floor(b * uDpr * 0.8)) * 0.4;
      vec3 e = mix(vec3(claridade(c)), c, 0.7) * mix(0.74, 0.26, fundo) + 0.03;
      e *= 0.72 + 0.5 * serra;
      e += 0.2 * smoothstep(0.2, 0.0, fundo);
      c = mix(c, e, lado / (dentro + lado));
    }
    // quina de cima, onde a luz pega
    c += 0.16 * smoothstep(3.0, 0.0, b.y - cima) * dentro;
    a = dentro + lado;
  }
  cor = vec4(clamp(c, 0.0, 1.0) * a, a + sombra * (1.0 - a));
}`;function f(e,t=e.clientWidth,n=e.clientHeight,r=1){let i=Math.min(devicePixelRatio||1,2)*r,[a,o]=[Math.round(t*i),Math.round(n*i)];e.width!==a&&(e.width=a),e.height!==o&&(e.height=o)}var p=document.documentElement,m=()=>new Promise(e=>{let t=new MutationObserver(n);function n(){p.matches(`.coberta, .abrindo`)||(t.disconnect(),e())}t.observe(p,{attributeFilter:[`class`]}),n()});async function h(e){f(e);let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!t)return null;let i=t.getExtension(`KHR_parallel_shader_compile`),a=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,u],[t.FRAGMENT_SHADER,d]]){let r=t.createShader(e);t.shaderSource(r,n),t.compileShader(r),t.attachShader(a,r)}for(t.linkProgram(a);i&&!t.getProgramParameter(a,i.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,24));if(!t.getProgramParameter(a,t.LINK_STATUS))return null;let o={},s=t.getProgramParameter(a,t.ACTIVE_UNIFORMS);for(let e=0;e<s;e++){let n=t.getActiveUniform(a,e).name;o[n]=t.getUniformLocation(a,n)}t.bindVertexArray(t.createVertexArray()),t.useProgram(a),t.uniform1i(o.uA,0),t.uniform1i(o.uB,1),t.uniform1i(o.uLuz,2),t.uniform1f(o.uSombra,46);let c=t.getParameter(t.MAX_TEXTURE_SIZE);async function l(){let e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();do await new Promise(e=>requestAnimationFrame(()=>e()));while(e&&t.getSyncParameter(e,t.SYNC_STATUS)===t.UNSIGNALED);t.deleteSync(e)}async function h(e){let[r,i]=[e.width,e.height],a=t.createTexture(),o=()=>{t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,a)};o(),t.texStorage2D(t.TEXTURE_2D,Math.floor(Math.log2(Math.max(r,i)))+1,t.RGBA8,r,i),n(t,a);for(let e of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,e,t.MIRRORED_REPEAT);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR);for(let n=0;n<i;n+=128)p.classList.contains(`abrindo`)?await m():p.classList.contains(`coberta`)||await l(),o(),t.pixelStorei(t.UNPACK_SKIP_ROWS,n),t.texSubImage2D(t.TEXTURE_2D,0,0,n,r,Math.min(128,i-n),t.RGBA,t.UNSIGNED_BYTE,e),t.pixelStorei(t.UNPACK_SKIP_ROWS,0);return o(),t.generateMipmap(t.TEXTURE_2D),{tex:a,w:r,h:i}}let g=1,_=1,v=1;function y(t,n){[g,_]=[t,n],f(e,t,n,v)}function b(n){t.viewport(0,0,e.width,e.height),[n.a,n.b??n.a,n.luz??n.a].forEach((e,n)=>{t.activeTexture(t.TEXTURE0+n),t.bindTexture(t.TEXTURE_2D,e.tex)}),t.uniform2f(o.uTela,g,_),t.uniform1f(o.uDpr,e.height/_),t.uniform4f(o.uQuadroA,...n.quadroA),t.uniform4f(o.uQuadroB,...n.quadroB),t.uniform4f(o.uOnda,...n.onda),t.uniform2f(o.uLente,n.lente.x,n.lente.y),t.uniform2f(o.uCorre,n.lente.vx,n.lente.vy),t.uniform1f(o.uRaio,n.lente.raio),t.uniform1f(o.uAumento,n.lente.aumento),t.uniform1f(o.uAcesaA,n.luz?n.acesaA:0),t.uniform1f(o.uAcesaB,n.luz?n.acesaB:0),t.uniform1f(o.uMistura,+!!n.b),t.uniform1f(o.uClaro,n.claro),t.drawArrays(t.TRIANGLES,0,3)}return{maior:c,textura:h,soltar:e=>t.deleteTexture(e.tex),guardar(e){e.pequena||=(e.tex=r(t,e.tex,e.w,e.h,t.MIRRORED_REPEAT),!0)},devolver(e,n){t.deleteTexture(e.tex),Object.assign(e,n,{pequena:!1})},medida:y,pintar:b,afinar(e){v=e,y(g,_)}}}var[g,_]=[1600,1e3],v=2.6,y=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n));function b(e,t){let n=y(t,0,1)*(e.length-1),r=Math.min(Math.floor(n),e.length-2),i=n-r,[a,o,s,c]=[e[Math.max(r-1,0)],e[r],e[r+1],e[Math.min(r+2,e.length-1)]],l=e=>.5*(2*o[e]+(s[e]-a[e])*i+(2*a[e]-5*o[e]+4*s[e]-c[e])*i*i+(3*o[e]-a[e]-3*s[e]+c[e])*i*i*i);return[l(0),l(1)]}function x(){let n=document.querySelector(`.cena-pedra`);if(!n)return;let r=n.querySelector(`.chapa`),u=r.querySelector(`canvas`),d=r.querySelector(`img`),f=n.querySelector(`.pedra-nome`),p=[...n.querySelectorAll(`.amostra`)],x=[...n.querySelectorAll(`.tipo`)],S=matchMedia(`(prefers-reduced-motion: reduce)`).matches,C=innerWidth*Math.min(devicePixelRatio||1,2)>1300,w=p.map(e=>({tipo:e.dataset.tipo,nome:e.dataset.nome,foto:C?e.dataset.foto:e.dataset.fotoMenor,luz:C?e.dataset.luz:e.dataset.luzMenor,caminho:e.dataset.caminho.split(` `).map(e=>e.split(`,`).map(Number))})),T=w.findIndex(e=>e.luz),E=null,D=Promise.resolve(null),O=!1,k=!1,A=0,j=`todas`,M=e=>j===`todas`||w[e].tipo===j;function ee(){for(let e=1;e<=w.length;e++)if(M((A+e)%w.length))return(A+e)%w.length;return A}function te(e,t,n){e!==A&&(A=e,p.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e))),f.textContent=w[e].nome,E?ne(e,t,n):(d.removeAttribute(`srcset`),d.src=w[e].foto))}function N(e,t){if(e.detail)return[e.clientX,e.clientY];let n=t.getBoundingClientRect(),r=[n.left+n.width/2,n.top+n.height/2];return S||s(...r),r}p.forEach((e,t)=>{e.addEventListener(`click`,n=>te(t,...N(n,e))),e.addEventListener(`pointerenter`,()=>E&&L(t))});for(let e of x)e.addEventListener(`click`,t=>{j=e.dataset.tipo,x.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),p.forEach((e,t)=>e.disabled=!M(t));let n=N(t,e);M(A)||te(ee(),...n)});r.addEventListener(`click`,e=>te(ee(),...N(e,r)));let P=new Map,F=new Map;async function I(e){let t=await(await fetch(e)).blob(),n=await createImageBitmap(t,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),r=await D;if(!r)throw Error(`sem WebGL`);let i=await r.textura(n);return n.close(),i}function L(e){let t=F.get(e);if(!t){let{foto:n,luz:r}=w[e];t=Promise.all([I(n),r?I(r):null]).then(([t,n])=>{let r={foto:t,luz:n};P.set(e,r);for(let[t,n]of P){if(P.size<=4)break;t!==e&&t!==R&&t!==z?.i&&t!==T&&t!==A&&(E.soltar(n.foto),P.delete(t),F.delete(t))}return r}),t.catch(()=>F.delete(e)),F.set(e,t)}return t}let R=0,z=null,B=null;async function ne(e,t,n){let r=B&&performance.now()-B.comeco<90?B:{x:t,y:n,comeco:performance.now(),forca:+!S},i=P.has(e);if(await L(e).catch(()=>null),P.has(e)&&A===e){if(S)return R=e,$();for(;z;)if(z.pressa||=performance.now(),await new Promise(e=>setTimeout(e,40)),A!==e)return;R!==e&&((!i||performance.now()-r.comeco>120)&&(r.comeco=performance.now()),z={i:e,onda:r,pressa:0},$())}}c((e,t,n=1)=>{k&&!S&&(B={x:e,y:t,comeco:performance.now(),forca:n},$())});let V=null,H=0;r.addEventListener(`pointerenter`,e=>e.pointerType===`mouse`&&U(e,0)),r.addEventListener(`pointermove`,e=>U(e,e.pointerType===`mouse`?0:1)),r.addEventListener(`pointerdown`,e=>{U(e,e.pointerType===`mouse`?0:1),Z=1}),addEventListener(`pointerup`,()=>{Z&&$(),Z=0}),r.addEventListener(`pointerleave`,e=>{if(e.pointerType===`mouse`)V=null;else if(V&&!V.fixo){let e=u.getBoundingClientRect();V={x:V.x-e.left,y:V.y-e.top,sobe:V.sobe,fixo:!0},H=scrollY}$()}),r.addEventListener(`pointercancel`,()=>{V=null,Z=0,$()});function U(e,t){V={x:e.clientX,y:e.clientY,sobe:t,fixo:!1},$()}r.addEventListener(`keydown`,e=>{let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if((e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r.click()),!t||!O)return;e.preventDefault();let n=V?.fixo?V:{x:Q.x,y:Q.y};V={x:y(n.x+t[0]*44,0,W),y:y(n.y+t[1]*44,0,G-46),sobe:0,fixo:!0},H=-1,$()}),r.addEventListener(`blur`,()=>{H===-1&&(V=null),$()});let W=1,G=1,K=120,q=1,J=[1,1],re=0,Y=0,X=0,Z=0,Q={x:0,y:0,vx:0,vy:0,r:0,vr:0,acesa:0,nova:!0};function ie(){[W,G]=[r.clientWidth,r.clientHeight],K=y(Math.min(W,G)*.23,86,196),q=Math.max(W/g,(G-46)/_),J=[W/(g*q),(G-46)/(_*q)],E?.medida(W,G),$()}function ae(e,t){let[n,r]=b(w[e].caminho,t);return[1/(g*q),1/(_*q),y(n-J[0]/2,0,1-J[0]),y(r-J[1]/2,0,1-J[1])]}let $=()=>{!Y&&O&&k&&(Y=requestAnimationFrame(se))},oe=t(e=>E?.afinar(e),$);function se(e){Y=0,oe.comeca(e,X);let t=y((X?e-X:0)/1e3,.001,.034);X=e;let n=u.getBoundingClientRect(),r=S?.5:y(((innerHeight-n.top)/(innerHeight+n.height)-.24)/.52,0,1),i=Math.hypot(innerWidth,innerHeight),a=z?.onda??B,s=[0,0,0,0];if(a){let t=(e-a.comeco)/1e3,r=z?.pressa?(e-z.pressa)/1e3:0,c=o(Math.max(t,0),i)+r*r*9e3,[l,u]=[a.x-n.left,a.y-n.top];s=[l,u,c,a.forca*Math.min(1,t*7)*Math.exp(-t*.95)],(c>Math.hypot(Math.max(l,W-l),Math.max(u,G-u))+60||t>4.2)&&(z&&(R=z.i),B===a&&(B=null),z=null)}V?.fixo&&H>=0&&Math.abs(scrollY-H)>50&&(V=null);let c=z?.i??R,l=ae(R,r),d=z?ae(z.i,r):l,[f,p]=[0,0];if(V)f=V.fixo?V.x:V.x-n.left,p=(V.fixo?V.y:V.y-n.top)-V.sobe*K*1.05;else{let[e,t]=b(w[c].caminho,r),n=z?d:l;f=y((e-n[2])/n[0],K*1.12,W-K*1.12),p=y((t-n[3])/n[1],K*1.2,G-46-K*1.2)}(Q.nova||S)&&([Q.x,Q.y,Q.nova]=[f,p,!1],S&&([Q.r,Q.acesa]=[1,1]));let[m,h]=V?[430,34]:[95,17];for(let e=0;e<2;e++){let e=t/2;Q.vx+=((f-Q.x)*m-Q.vx*h)*e,Q.vy+=((p-Q.y)*m-Q.vy*h)*e,Q.vr+=((1-Z*.09-Q.r)*170-Q.vr*17)*e,Q.x+=Q.vx*e,Q.y+=Q.vy*e,Q.r+=Q.vr*e}Q.acesa+=(1-Q.acesa)*(1-Math.exp(-t*2.6));let g=P.get(R),_=z?P.get(z.i):null;E.pintar({a:g.foto,b:_?.foto??null,luz:P.get(T)?.luz??null,acesaA:R===T?Q.acesa:0,acesaB:z?.i===T?Q.acesa:0,quadroA:l,quadroB:d,lente:{x:Q.x,y:Q.y,raio:Math.max(K*Q.r,0),aumento:v,vx:S?0:y(Q.vx*.006,-7,7),vy:S?0:y(Q.vy*.006,-7,7)},onda:s,claro:re});let x=!(Math.abs(f-Q.x)+Math.abs(p-Q.y)<.1&&Math.abs(Q.vx)+Math.abs(Q.vy)<1&&Math.abs(Q.vr)<.002&&Q.acesa>.997||S)||!!z||!!B;x?$():X=0,oe.acaba(x)}async function ce(){if(!(`WebGL2RenderingContext`in window))return ue();let e=A,t=L(e).catch(()=>null);if(E=await(D=h(u)),!E||!await t||n.classList.contains(`sem-lente`))return ue();R=e,O=!0,ie(),new ResizeObserver(ie).observe(r),addEventListener(`scroll`,$,{passive:!0}),l(e=>{re=e,$()}),cancelAnimationFrame(Y),se(performance.now()),le(),n.classList.add(`viva`),A!==e&&ne(A,innerWidth/2,innerHeight),m().then(()=>setTimeout(()=>E&&L(ee()).catch(()=>{}),1200))}function le(){!k&&!S&&([Q.r,Q.vr,Q.acesa,Q.nova]=[0,0,0,!0])}function ue(){cancelAnimationFrame(Y),Y=0,O=!1,E=null,n.classList.remove(`viva`),n.classList.add(`sem-lente`),A&&d.removeAttribute(`srcset`),A&&(d.src=w[A].foto)}u.addEventListener(`webglcontextlost`,ue),i(()=>{for(let[e,{foto:t,luz:n}]of P)if(e===R||e===z?.i||e===T)for(let e of[t,n])e&&E?.guardar(e);else E?.soltar(t),P.delete(e),F.delete(e)},async()=>{for(let[e,t]of[...P]){let{foto:n,luz:r}=w[e];await I(n).then(e=>E?.devolver(t.foto,e),()=>{}),$(),r&&t.luz&&await I(r).then(e=>E?.devolver(t.luz,e),()=>{}),$()}});let de=document.documentElement.classList.contains(`coberta`),fe=()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:1500}):setTimeout(e,300));a(e.then(()=>de?void 0:fe()).then(ce)),new IntersectionObserver(()=>{let e=r.getBoundingClientRect();k=e.bottom>0&&e.top<innerHeight,X=0,le(),$()}).observe(r)}var S=[`pt`,`en`,`es`],C={quartzito:4,marmore:2,granito:1},w={pt:{nome:`Quartzito verde`,texto:`Chapa polida, com veios claros sobre o verde.`,endereco:`/produtos/quartzito-verde/`,tipos:{quartzito:`Quartzito`,marmore:`Mármore`,granito:`Granito`},botao:`Solicite este material`,rotulo:`Mensagem`,mensagem:e=>`Olá! Gostaria de um orçamento de ${e}.`},en:{nome:`Green quartzite`,texto:`Polished slab, with light veins over the green.`,endereco:`/en/products/green-quartzite/`,tipos:{quartzito:`Quartzite`,marmore:`Marble`,granito:`Granite`},botao:`Request this material`,rotulo:`Message`,mensagem:e=>`Hello! I would like a quote for ${e}.`},es:{nome:`Cuarcita verde`,texto:`Placa pulida, con vetas claras sobre el verde.`,endereco:`/es/productos/cuarcita-verde/`,tipos:{quartzito:`Cuarcita`,marmore:`Mármol`,granito:`Granito`},botao:`Solicite este material`,rotulo:`Mensaje`,mensagem:e=>`¡Hola! Me gustaría un presupuesto de ${e}.`}},T={pt:`Quartzito esmeralda`,en:`Emerald quartzite`,es:`Cuarcita esmeralda`};function E(e){let t=t=>e.querySelector(t),n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=t(`[data-campo="nome"]`),i=t(`[data-campo="texto"]`),a=t(`.pp-pagina`),o=t(`.pp-nome`),s=t(`.pp-foto`),c=t(`.pp-solicite`),l=t(`.pp-mensagem`),u=t(`.pp-voz`),d=e=>t(`[name="pp-${e}"]:checked`),f=()=>d(`idioma`).value,p={};for(let e of S)p[e]={nome:w[e].nome,texto:w[e].texto};function m(){for(let e=1;e>.3;e*=.93)if(o.style.setProperty(`--cabe`,e.toFixed(3)),o.scrollWidth<=o.clientWidth+1&&o.scrollHeight<=o.clientHeight+2)return}let h=0;function g(){let n=f(),s=w[n],l=r.value.trim()||s.nome,p=d(`tipo`).value;a.lang=n===`pt`?`pt-BR`:n,t(`.pp-endereco`).textContent=s.endereco,o.textContent=l,m(),t(`.pp-texto`).textContent=i.value.trim()||s.texto,c.textContent=s.botao,t(`.pp-mensagem small`).textContent=s.rotulo,t(`.pp-mensagem p`).textContent=s.mensagem(l);for(let t of e.querySelectorAll(`.pp-filtros li`)){let e=t.dataset.tipo;t.classList.toggle(`aqui`,e===p),t.firstElementChild.textContent=s.tipos[e],t.lastElementChild.textContent=String(C[e]+ +(e===p))}clearTimeout(h),h=window.setTimeout(()=>u.textContent=`${l}. ${s.tipos[p]}.`,900)}function _(){let e=f();r.value=p[e].nome,i.value=p[e].texto,r.placeholder=w[e].nome,i.placeholder=w[e].texto,r.lang=i.lang=e===`pt`?`pt-BR`:e,g()}let v=0;async function y(e){let t=++v,r=new Image;if(r.alt=e.dataset.alt,r.src=e.dataset.foto,await r.decode().catch(()=>{}),t!==v)return;let i=[...s.children];s.append(r),n||await r.animate([{clipPath:`inset(100% 0 0)`},{clipPath:`inset(0)`}],{duration:750,easing:`cubic-bezier(.2, .8, .2, 1)`}).finished.catch(()=>{});for(let e of i)e.remove()}for(let e of[r,i])e.addEventListener(`input`,()=>{p[f()]={nome:r.value,texto:i.value},g()});let b=()=>e.style.setProperty(`--folha`,`${a.offsetHeight}px`),x=matchMedia(`(max-width: 60rem) and (min-height: 30rem) and (hover: none)`),E=0,D=null;e.addEventListener(`pointerdown`,e=>D=e.target.closest(`fieldset`));for(let t of[r,i])t.addEventListener(`focus`,()=>{clearTimeout(E),x.matches&&(e.classList.contains(`digitando`)||e.style.setProperty(`--inteira`,`${a.offsetHeight}px`),e.classList.add(`digitando`),b(),requestAnimationFrame(()=>t.closest(`.pp-campo`).scrollIntoView({block:`start`,behavior:`instant`})))}),t.addEventListener(`blur`,()=>{clearTimeout(E),E=window.setTimeout(()=>{e.classList.remove(`digitando`),b(),D&&x.matches&&D.getBoundingClientRect().top<a.getBoundingClientRect().bottom&&D.scrollIntoView({block:`start`,behavior:n?`instant`:`smooth`})},320)});if(new ResizeObserver(()=>{b(),m()}).observe(a),t(`form`).addEventListener(`submit`,e=>e.preventDefault()),e.addEventListener(`change`,e=>{let t=e.target;t.name===`pp-idioma`&&_(),t.name===`pp-tipo`&&g(),t.name===`pp-foto`&&y(t)}),c.addEventListener(`click`,()=>{let e=l.hidden;l.hidden=!e,c.setAttribute(`aria-expanded`,String(e))}),(r.value!==w[f()].nome||i.value!==w[f()].texto)&&(p[f()]={nome:r.value,texto:i.value}),g(),n)return;let O=0,k=()=>(clearTimeout(O),j.disconnect(),r.classList.remove(`escrevendo`)),A=()=>{let e=T[f()],t=r.value;if(t===e)return k();r.classList.add(`escrevendo`);let n=0;for(;n<t.length&&t[n]===e[n];)n++;r.value=n<t.length?t.slice(0,-1):e.slice(0,n+1),p[f()].nome=r.value,g(),O=window.setTimeout(A,n<t.length?45:85)},j=new IntersectionObserver(([e])=>{e.isIntersecting&&(j.disconnect(),O=window.setTimeout(A,1100))},{threshold:.55});r.value===w[f()].nome&&j.observe(t(`.pp-folha`));for(let t of[`pointerdown`,`keydown`,`focusin`])e.addEventListener(t,k,{once:!0})}x(),E(document.querySelector(`[data-painel]`));