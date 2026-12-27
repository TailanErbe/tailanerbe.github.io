import{t as e}from"./aparece.B8kJb5D9.js";import{i as t,r as n}from"./folego.DxJrmBwH.js";import{t as r}from"./folha.D0eEQFIY.js";import{i,r as a,t as o}from"./fundo.B2FcKo7p.js";import{t as s}from"./tema.1pAT-eKm.js";var c=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,l=`#version 300 es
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
}`;function u(e,t=e.clientWidth,n=e.clientHeight,r=1){let i=Math.min(devicePixelRatio||1,2)*r,[a,o]=[Math.round(t*i),Math.round(n*i)];e.width!==a&&(e.width=a),e.height!==o&&(e.height=o)}var d=document.documentElement,f=()=>new Promise(e=>{let t=new MutationObserver(n);function n(){d.matches(`.coberta, .abrindo`)||(t.disconnect(),e())}t.observe(d,{attributeFilter:[`class`]}),n()});async function p(e){u(e);let n=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!n)return null;let r=n.getExtension(`KHR_parallel_shader_compile`),i=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,c],[n.FRAGMENT_SHADER,l]]){let r=n.createShader(e);n.shaderSource(r,t),n.compileShader(r),n.attachShader(i,r)}for(n.linkProgram(i);r&&!n.getProgramParameter(i,r.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,24));if(!n.getProgramParameter(i,n.LINK_STATUS))return null;let a={},o=n.getProgramParameter(i,n.ACTIVE_UNIFORMS);for(let e=0;e<o;e++){let t=n.getActiveUniform(i,e).name;a[t]=n.getUniformLocation(i,t)}n.bindVertexArray(n.createVertexArray()),n.useProgram(i),n.uniform1i(a.uA,0),n.uniform1i(a.uB,1),n.uniform1i(a.uLuz,2),n.uniform1f(a.uSombra,46);let s=n.getParameter(n.MAX_TEXTURE_SIZE);async function p(){let e=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();do await new Promise(e=>requestAnimationFrame(()=>e()));while(e&&n.getSyncParameter(e,n.SYNC_STATUS)===n.UNSIGNALED);n.deleteSync(e)}async function m(e){let[r,i]=[e.width,e.height],a=n.createTexture(),o=()=>{n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,a)};o(),n.texStorage2D(n.TEXTURE_2D,Math.floor(Math.log2(Math.max(r,i)))+1,n.RGBA8,r,i),t(n,a);for(let e of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,e,n.MIRRORED_REPEAT);n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR);for(let t=0;t<i;t+=128)d.classList.contains(`abrindo`)?await f():d.classList.contains(`coberta`)||await p(),o(),n.pixelStorei(n.UNPACK_SKIP_ROWS,t),n.texSubImage2D(n.TEXTURE_2D,0,0,t,r,Math.min(128,i-t),n.RGBA,n.UNSIGNED_BYTE,e),n.pixelStorei(n.UNPACK_SKIP_ROWS,0);return o(),n.generateMipmap(n.TEXTURE_2D),{tex:a,w:r,h:i}}let h=1,g=1,_=1;function v(t,n){[h,g]=[t,n],u(e,t,n,_)}function y(t){n.viewport(0,0,e.width,e.height),[t.a,t.b??t.a,t.luz??t.a].forEach((e,t)=>{n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,e.tex)}),n.uniform2f(a.uTela,h,g),n.uniform1f(a.uDpr,e.height/g),n.uniform4f(a.uQuadroA,...t.quadroA),n.uniform4f(a.uQuadroB,...t.quadroB),n.uniform4f(a.uOnda,...t.onda),n.uniform2f(a.uLente,t.lente.x,t.lente.y),n.uniform2f(a.uCorre,t.lente.vx,t.lente.vy),n.uniform1f(a.uRaio,t.lente.raio),n.uniform1f(a.uAumento,t.lente.aumento),n.uniform1f(a.uAcesaA,t.luz?t.acesaA:0),n.uniform1f(a.uAcesaB,t.luz?t.acesaB:0),n.uniform1f(a.uMistura,+!!t.b),n.uniform1f(a.uClaro,t.claro),n.drawArrays(n.TRIANGLES,0,3)}return{maior:s,textura:m,soltar:e=>n.deleteTexture(e.tex),medida:v,pintar:y,afinar(e){_=e,v(h,g)}}}var[m,h]=[1600,1e3],g=2.6,_=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n));function v(e,t){let n=_(t,0,1)*(e.length-1),r=Math.min(Math.floor(n),e.length-2),i=n-r,[a,o,s,c]=[e[Math.max(r-1,0)],e[r],e[r+1],e[Math.min(r+2,e.length-1)]],l=e=>.5*(2*o[e]+(s[e]-a[e])*i+(2*a[e]-5*o[e]+4*s[e]-c[e])*i*i+(3*o[e]-a[e]-3*s[e]+c[e])*i*i*i);return[l(0),l(1)]}function y(){let t=document.querySelector(`.cena-pedra`);if(!t)return;let c=t.querySelector(`.chapa`),l=c.querySelector(`canvas`),u=c.querySelector(`img`),d=t.querySelector(`.pedra-nome`),y=[...t.querySelectorAll(`.amostra`)],b=[...t.querySelectorAll(`.tipo`)],x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=innerWidth*Math.min(devicePixelRatio||1,2)>1300,C=y.map(e=>({tipo:e.dataset.tipo,nome:e.dataset.nome,foto:S?e.dataset.foto:e.dataset.fotoMenor,luz:S?e.dataset.luz:e.dataset.luzMenor,caminho:e.dataset.caminho.split(` `).map(e=>e.split(`,`).map(Number))})),w=C.findIndex(e=>e.luz),T=null,ee=Promise.resolve(null),E=!1,D=!1,O=0,k=`todas`,A=e=>k===`todas`||C[e].tipo===k;function j(){for(let e=1;e<=C.length;e++)if(A((O+e)%C.length))return(O+e)%C.length;return O}function M(e,t,n){e!==O&&(O=e,y.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e))),d.textContent=C[e].nome,T?ne(e,t,n):(u.removeAttribute(`srcset`),u.src=C[e].foto))}function N(e,t){if(e.detail)return[e.clientX,e.clientY];let n=t.getBoundingClientRect(),r=[n.left+n.width/2,n.top+n.height/2];return x||a(...r),r}y.forEach((e,t)=>{e.addEventListener(`click`,n=>M(t,...N(n,e))),e.addEventListener(`pointerenter`,()=>T&&I(t))});for(let e of b)e.addEventListener(`click`,t=>{k=e.dataset.tipo,b.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),y.forEach((e,t)=>e.disabled=!A(t));let n=N(t,e);A(O)||M(j(),...n)});c.addEventListener(`click`,e=>M(j(),...N(e,c)));let P=new Map,F=new Map;async function te(e){let t=await(await fetch(e)).blob(),n=await createImageBitmap(t,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),r=await ee;if(!r)throw Error(`sem WebGL`);let i=await r.textura(n);return n.close(),i}function I(e){let t=F.get(e);if(!t){let{foto:n,luz:r}=C[e];t=Promise.all([te(n),r?te(r):null]).then(([t,n])=>{let r={foto:t,luz:n};P.set(e,r);for(let[t,n]of P){if(P.size<=4)break;t!==e&&t!==L&&t!==R?.i&&t!==w&&t!==O&&(T.soltar(n.foto),P.delete(t),F.delete(t))}return r}),t.catch(()=>F.delete(e)),F.set(e,t)}return t}let L=0,R=null,z=null;async function ne(e,t,n){let r=z&&performance.now()-z.comeco<90?z:{x:t,y:n,comeco:performance.now(),forca:+!x},i=P.has(e);if(await I(e).catch(()=>null),P.has(e)&&O===e){if(x)return L=e,Q();for(;R;)if(R.pressa||=performance.now(),await new Promise(e=>setTimeout(e,40)),O!==e)return;L!==e&&((!i||performance.now()-r.comeco>120)&&(r.comeco=performance.now()),R={i:e,onda:r,pressa:0},Q())}}o((e,t,n=1)=>{D&&!x&&(z={x:e,y:t,comeco:performance.now(),forca:n},Q())});let B=null,V=0;c.addEventListener(`pointerenter`,e=>e.pointerType===`mouse`&&H(e,0)),c.addEventListener(`pointermove`,e=>H(e,e.pointerType===`mouse`?0:1)),c.addEventListener(`pointerdown`,e=>{H(e,e.pointerType===`mouse`?0:1),X=1}),addEventListener(`pointerup`,()=>{X&&Q(),X=0}),c.addEventListener(`pointerleave`,e=>{if(e.pointerType===`mouse`)B=null;else if(B&&!B.fixo){let e=l.getBoundingClientRect();B={x:B.x-e.left,y:B.y-e.top,sobe:B.sobe,fixo:!0},V=scrollY}Q()}),c.addEventListener(`pointercancel`,()=>{B=null,X=0,Q()});function H(e,t){B={x:e.clientX,y:e.clientY,sobe:t,fixo:!1},Q()}c.addEventListener(`keydown`,e=>{let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if((e.key===`Enter`||e.key===` `)&&(e.preventDefault(),c.click()),!t||!E)return;e.preventDefault();let n=B?.fixo?B:{x:Z.x,y:Z.y};B={x:_(n.x+t[0]*44,0,U),y:_(n.y+t[1]*44,0,W-46),sobe:0,fixo:!0},V=-1,Q()}),c.addEventListener(`blur`,()=>{V===-1&&(B=null),Q()});let U=1,W=1,G=120,K=1,q=[1,1],re=0,J=0,Y=0,X=0,Z={x:0,y:0,vx:0,vy:0,r:0,vr:0,acesa:0,nova:!0};function ie(){[U,W]=[c.clientWidth,c.clientHeight],G=_(Math.min(U,W)*.23,86,196),K=Math.max(U/m,(W-46)/h),q=[U/(m*K),(W-46)/(h*K)],T?.medida(U,W),Q()}function ae(e,t){let[n,r]=v(C[e].caminho,t);return[1/(m*K),1/(h*K),_(n-q[0]/2,0,1-q[0]),_(r-q[1]/2,0,1-q[1])]}let Q=()=>{!J&&E&&D&&(J=requestAnimationFrame(se))},oe=n(e=>T?.afinar(e),Q);function se(e){J=0,oe.comeca(e,Y);let t=_((Y?e-Y:0)/1e3,.001,.034);Y=e;let n=l.getBoundingClientRect(),r=x?.5:_(((innerHeight-n.top)/(innerHeight+n.height)-.24)/.52,0,1),a=Math.hypot(innerWidth,innerHeight),o=R?.onda??z,s=[0,0,0,0];if(o){let t=(e-o.comeco)/1e3,r=R?.pressa?(e-R.pressa)/1e3:0,c=i(Math.max(t,0),a)+r*r*9e3,[l,u]=[o.x-n.left,o.y-n.top];s=[l,u,c,o.forca*Math.min(1,t*7)*Math.exp(-t*.95)],(c>Math.hypot(Math.max(l,U-l),Math.max(u,W-u))+60||t>4.2)&&(R&&(L=R.i),z===o&&(z=null),R=null)}B?.fixo&&V>=0&&Math.abs(scrollY-V)>50&&(B=null);let c=R?.i??L,u=ae(L,r),d=R?ae(R.i,r):u,[f,p]=[0,0];if(B)f=B.fixo?B.x:B.x-n.left,p=(B.fixo?B.y:B.y-n.top)-B.sobe*G*1.05;else{let[e,t]=v(C[c].caminho,r),n=R?d:u;f=_((e-n[2])/n[0],G*1.12,U-G*1.12),p=_((t-n[3])/n[1],G*1.2,W-46-G*1.2)}(Z.nova||x)&&([Z.x,Z.y,Z.nova]=[f,p,!1],x&&([Z.r,Z.acesa]=[1,1]));let[m,h]=B?[430,34]:[95,17];for(let e=0;e<2;e++){let e=t/2;Z.vx+=((f-Z.x)*m-Z.vx*h)*e,Z.vy+=((p-Z.y)*m-Z.vy*h)*e,Z.vr+=((1-X*.09-Z.r)*170-Z.vr*17)*e,Z.x+=Z.vx*e,Z.y+=Z.vy*e,Z.r+=Z.vr*e}Z.acesa+=(1-Z.acesa)*(1-Math.exp(-t*2.6));let y=P.get(L),b=R?P.get(R.i):null;T.pintar({a:y.foto,b:b?.foto??null,luz:P.get(w)?.luz??null,acesaA:L===w?Z.acesa:0,acesaB:R?.i===w?Z.acesa:0,quadroA:u,quadroB:d,lente:{x:Z.x,y:Z.y,raio:Math.max(G*Z.r,0),aumento:g,vx:x?0:_(Z.vx*.006,-7,7),vy:x?0:_(Z.vy*.006,-7,7)},onda:s,claro:re});let S=!(Math.abs(f-Z.x)+Math.abs(p-Z.y)<.1&&Math.abs(Z.vx)+Math.abs(Z.vy)<1&&Math.abs(Z.vr)<.002&&Z.acesa>.997||x)||!!R||!!z;S?Q():Y=0,oe.acaba(S)}async function ce(){if(!(`WebGL2RenderingContext`in window))return $();let e=O,n=I(e).catch(()=>null);if(T=await(ee=p(l)),!T||!await n||t.classList.contains(`sem-lente`))return $();L=e,E=!0,ie(),new ResizeObserver(ie).observe(c),addEventListener(`scroll`,Q,{passive:!0}),s(e=>{re=e,Q()}),cancelAnimationFrame(J),se(performance.now()),le(),t.classList.add(`viva`),O!==e&&ne(O,innerWidth/2,innerHeight),f().then(()=>setTimeout(()=>T&&I(j()).catch(()=>{}),1200))}function le(){!D&&!x&&([Z.r,Z.vr,Z.acesa,Z.nova]=[0,0,0,!0])}function $(){cancelAnimationFrame(J),J=0,E=!1,T=null,t.classList.remove(`viva`),t.classList.add(`sem-lente`),O&&u.removeAttribute(`srcset`),O&&(u.src=C[O].foto)}l.addEventListener(`webglcontextlost`,$);let ue=document.documentElement.classList.contains(`coberta`),de=()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:1500}):setTimeout(e,300));r(e.then(()=>ue?void 0:de()).then(ce)),new IntersectionObserver(()=>{let e=c.getBoundingClientRect();D=e.bottom>0&&e.top<innerHeight,Y=0,le(),Q()}).observe(c)}y();