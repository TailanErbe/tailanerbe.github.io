import{t as e}from"./aparece.C-gjKY7d.js";import{a as t}from"./folego.B9HbDDgY.js";import{t as n}from"./folha.C0fDgbXi.js";import{n as r}from"./idioma.2Bg6S8Fd.js";var i=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,a=`#version 300 es
precision highp float;
/** o tamanho da tela em px, e o quanto a faixa de trás já clareou: grande ela é cinza-escura, no ícone é branca */
uniform vec3 uTela;
/** centro e lado do ícone, em px, e quantos px do aparelho valem um px da página */
uniform vec4 uCaixa;
/** de 0 (fora) a 1 (no lugar): a faixa verde, os lados pretos e a faixa branca; w: por onde a verde entra */
uniform vec4 uEntra;
out vec4 sai;

const float T = 0.738095; // quanto a faixa anda para o lado a cada passo para baixo
const float C = 0.804589; // o cosseno desse ângulo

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
/** Distância até uma faixa inclinada, em unidades do X: h é o quanto o ponto está de lado, y a altura. */
float faixa(float h, float y, float de, float ate) {
  return max((abs(h) - 13.0) * C, abs(y - (de + ate) * 0.5) - (ate - de) * 0.5);
}

vec4 pilha;
/** Põe uma folha de papel por cima, com a sombra dela no que está embaixo. d em px, negativo do lado de dentro. */
void folha(vec3 cor, float d, float sombra) {
  float s = sombra * exp(-max(d, 0.0) / (26.0 * uCaixa.w)) * step(0.0, d);
  pilha = vec4(pilha.rgb * (1.0 - s), pilha.a + s * (1.0 - pilha.a));
  float a = clamp(0.5 - d, 0.0, 1.0);
  // a beira do papel pega um fio de luz
  cor *= 1.0 + 0.16 * smoothstep(-2.4 * uCaixa.w, -0.4, d) * step(d, 0.5);
  pilha = vec4(cor, 1.0) * a + pilha * (1.0 - a);
}

void main() {
  vec2 f = vec2(gl_FragCoord.x, uTela.y - gl_FragCoord.y);
  vec2 ic = (f - uCaixa.xy) / uCaixa.z * 64.0;
  vec2 q = ic / 0.448;
  float px = uCaixa.z / 64.0 * 0.448;
  // o grão do papel fica preso na folha, do tamanho certo em qualquer escala
  vec2 g = f / uCaixa.w;
  float grao = (ruido(g * 0.7) - 0.5) * 0.045 + (ruido(g * 0.045) - 0.5) * 0.05 + (acaso(floor(g * 1.3)) - 0.5) * 0.028;
  pilha = vec4(0.0);

  float h = q.x - T * q.y;
  // os lados pretos vêm de fora e se encontram embaixo da faixa verde
  float porta = (106.0 * (1.0 - uEntra.y) - 1.5 - abs(h)) * C * px;
  if (uEntra.y > 0.0) folha(vec3(0.063, 0.067, 0.075) * (1.0 + grao * 2.4), porta, 0.4);

  // a branca vem em dois pedaços, um de cada canto
  if (uEntra.z > 0.0) {
    float k = 1.0 - uEntra.z;
    vec2 cima = q - vec2(T, -1.0) * 96.0 * k;
    vec2 baixo = q - vec2(-T, 1.0) * 96.0 * k;
    float d = min(faixa(cima.x + T * cima.y, cima.y, -42.0, 2.0), faixa(baixo.x + T * baixo.y, baixo.y, -2.0, 42.0));
    folha(mix(vec3(0.16, 0.16, 0.185), vec3(0.945, 0.94, 0.93), uTela.z) * (1.0 + grao), d * px, 0.45);
  }

  // a verde corta a branca, com um vão preto dos dois lados
  if (uEntra.x > 0.0) {
    vec2 v = q - vec2(T, 1.0) * 104.0 * (1.0 - uEntra.x) * uEntra.w;
    float d = faixa(v.x - T * v.y, v.y, -42.0, 42.0);
    folha(vec3(0.063, 0.067, 0.075) * (1.0 + grao * 2.4), (d - 5.5) * px, 0.5);
    folha(vec3(0.745, 0.949, 0.392) * (1.0 + grao), d * px, 0.0);
  }

  // o canto redondo do ícone, e a sombra dele no papel
  vec2 b = abs(ic) - 32.0 + 14.08;
  float m = (length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - 14.08) * uCaixa.z / 64.0;
  float dentro = clamp(0.5 - m, 0.0, 1.0);
  vec2 bs = abs(ic - vec2(0.0, 5.0)) - 27.0 + 14.08;
  float ms = (length(max(bs, 0.0)) + min(max(bs.x, bs.y), 0.0) - 14.08) * uCaixa.z / 64.0;
  float s = 0.42 * smoothstep(uCaixa.z * 0.14, -uCaixa.z * 0.05, ms);
  sai = pilha * dentro + vec4(0.0, 0.0, 0.0, s) * (1.0 - dentro);
}`;function o(e){let t=e.getContext(`webgl2`,{antialias:!1,alpha:!0,premultipliedAlpha:!0,depth:!1});if(!t)return null;let n=t,r=n.getExtension(`KHR_parallel_shader_compile`),o=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,i],[n.FRAGMENT_SHADER,a]]){let r=n.createShader(e);n.shaderSource(r,t),n.compileShader(r),n.attachShader(o,r)}n.linkProgram(o);let s;async function c(){for(;r&&!n.getProgramParameter(o,r.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,40));if(!n.getProgramParameter(o,n.LINK_STATUS))throw Error(n.getAttachedShaders(o).map(e=>n.getShaderInfoLog(e)).join(` `));s={uTela:n.getUniformLocation(o,`uTela`),uCaixa:n.getUniformLocation(o,`uCaixa`),uEntra:n.getUniformLocation(o,`uEntra`)},n.useProgram(o),n.bindVertexArray(n.createVertexArray())}let[l,u,d,f]=[1,1,1,1];function p(t,r){[l,u]=[t,r],d=Math.min(devicePixelRatio||1,2)*f,e.width=Math.round(t*d),e.height=Math.round(r*d),n.viewport(0,0,e.width,e.height)}function m(e){f=e,p(l,u)}function h(t){n.uniform3f(s.uTela,e.width,e.height,t.clara),n.uniform4f(s.uCaixa,t.x*d,t.y*d,t.lado*d,d),n.uniform4f(s.uEntra,t.verde,t.portas,t.branca,t.sentido),n.drawArrays(n.TRIANGLES,0,3)}return{compilar:c,medida:p,afinar:m,pintar:h}}var{t:s,local:c}=r(location.pathname),l=9e4,u=15e3,d=3,f=`projeto-x-descanso`,p=`cubic-bezier(0.2, 0.9, 0.25, 1)`,m=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),h=(e,t,n)=>e+(t-e)*n,ee=(e,t,n)=>{let r=m((n-e)/(t-e));return r*r*(3-2*r)},g=(e,t,n)=>1-(1-m((n-e)/(t-e)))**3,te=e=>{let t=Math.min(599,Math.max(0,Math.ceil(e/1e3)));return`${Math.floor(t/60)}${String(t%60).padStart(2,`0`)}`},ne=new Intl.DateTimeFormat(c,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`}),re=e=>e<60?`${e} ${s(`segundo`,`second`)}${e===1?``:`s`}`:`${Math.floor(e/60)} min ${e%60} s`;function ie(r){let i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e=>r.querySelector(e),c=a(`.t-tela`),ie=a(`.t-aberto`),ae=a(`.t-fechado`),oe=a(`.t-relogio`),se=a(`.t-serie`),_=[...r.querySelectorAll(`.t-corte`)],ce=[...r.querySelectorAll(`.t-camada`)].map(e=>[...e.querySelectorAll(`.d`)]),v=[...r.querySelectorAll(`.t-lista li`)],le=a(`.t-voz`),y=a(`.t-icone`),b=e=>a(`[data-${e}]`),x={concluir:b(`concluir`),menos:b(`menos`),mais:b(`mais`),pular:b(`pular`),recomecar:b(`recomecar`),fechar:b(`fechar`)},S={fim:null,duracao:l,feitas:1},C=!1;try{let e=JSON.parse(sessionStorage.getItem(f)??`null`);e?.fim&&e.fim>Date.now()-2e4&&e.fim<Date.now()+6e5&&(S=e,C=!0)}catch{}let w=()=>{try{sessionStorage.setItem(f,JSON.stringify(S))}catch{}},T=()=>S.fim===null?0:Math.max(0,S.fim-Date.now()),E=()=>S.fim===null?`serie`:T()>0?`descanso`:`terminou`,D=`130`;function ue(e,t=!1,n=0){let r=D;D=e;for(let a of ce)a.forEach((a,o)=>{if(r[o]===e[o]&&!t)return;let[s,c]=a.children;if(s.textContent=e[o],i)return;c.textContent=r[o];let l={duration:t?620:440,delay:t?n+o*45:0,easing:p,fill:`backwards`};s.animate([{transform:`translateY(-106%)`},{transform:`none`}],l),t||c.animate([{transform:`none`,opacity:1},{transform:`translateY(106%)`,opacity:1}],l)})}let de=1,fe=1,O=1,k=[],pe=0,me=e=>h(-.738095*fe-O,de,e),he=()=>E()===`serie`?0:1-m(T()/S.duracao),A=(e,t)=>[`translateX(${e+t*O}px) skewX(36.43deg)`,`skewX(-36.43deg) translateX(${-e-t*O}px)`],ge=()=>new DOMMatrix(getComputedStyle(_[0]).transform).e;function j(e=!1){let t=k.length?ge():pe;k.forEach(e=>e.cancel()),k=[];let n=me(he());pe=n,_.forEach((e,t)=>{let[r,i]=A(n,t);e.style.transform=r,e.firstElementChild.style.transform=i});let r=T();if(i||!I||L||r<60)return;let a=me(1),o=e?Math.min(.5,900/r):0,s=document.timeline.currentTime;_.forEach((e,i)=>[e,e.firstElementChild].forEach((e,c)=>{let l=o?[{transform:A(t,i)[c],easing:p},{transform:A(h(n,a,o),i)[c],offset:o},{transform:A(a,i)[c]}]:[{transform:A(n,i)[c]},{transform:A(a,i)[c]}],u=e.animate(l,{duration:r,fill:`forwards`});s!==null&&(u.startTime=s),k.push(u)}))}let M=0;function N(){if(clearTimeout(M),!I||L||E()===`serie`)return;let e=T();ue(te(e)),e>0?M=window.setTimeout(N,e%1e3||1e3):(P(),le.textContent=s(`Descanso concluído.`,`Rest finished.`))}function P(){let e=E();r.dataset.fase=e;let t=S.feitas>=d;x.concluir.hidden=e===`descanso`||t,x.recomecar.hidden=e===`descanso`||!t;for(let t of[x.menos,x.mais,x.pular])t.hidden=e!==`descanso`;v.forEach((t,n)=>{t.classList.toggle(`feita`,n<S.feitas),t.classList.toggle(`vez`,n===S.feitas&&e!==`descanso`)}),a(`[data-rotulo]`).textContent=e===`terminou`?s(`O descanso terminou às`,`Rest ended at`):e===`serie`?s(`Nenhum descanso contando`,`No rest running`):s(`O descanso termina às`,`Rest ends at`),a(`[data-hora]`).textContent=S.fim?ne.format(S.fim):``}function _e(){let e=v[S.feitas-1].querySelector(`.t-feito`);if(i||!I)return;let t=se.getBoundingClientRect(),n=e.getBoundingClientRect();if(!t.width)return;let r=n.height/t.height;se.animate([{transform:`none`,opacity:1},{opacity:1,offset:.8},{transform:`translate(${n.left-t.left}px, ${n.top-t.top}px) scale(${r})`,opacity:0}],{duration:640,easing:`cubic-bezier(0.45, 0, 0.1, 1)`}),v[S.feitas-1].animate([{opacity:.35},{opacity:.35,offset:.99},{opacity:1}],{duration:560}),v[S.feitas-1].querySelector(`svg`).animate([{scale:0},{scale:0,offset:.5},{scale:1}],{duration:1100,easing:p})}function ve(){if(S.feitas>=d||E()===`descanso`)return;let e=E()===`serie`;S={fim:Date.now()+l,duracao:l,feitas:S.feitas+1},w(),e&&_e(),P(),ue(te(l),!0,e?230:0),j(),N(),le.textContent=s(`Série ${S.feitas} concluída. Descanso de 1 minuto e 30 segundos.`,`Set ${S.feitas} finished. Rest for 1 minute and 30 seconds.`)}function ye(e){if(!S.fim)return;let t=Math.max(0,T()+e);S={...S,fim:Date.now()+t,duracao:Math.max(u,S.duracao+e)},w(),P(),N(),j(!0)}function be(){S={...S,fim:S.feitas>=d?Date.now():null},w(),P(),N(),j(!0),!i&&E()===`serie`&&se.animate([{transform:`translateY(-60%)`,opacity:0},{transform:`none`,opacity:1}],{duration:560,easing:p}),F()}function F(){(!document.activeElement||document.activeElement===document.body||document.activeElement.hidden)&&Object.values(x).find(e=>!e.hidden)?.focus({preventScroll:!0})}function xe(){let e=document.activeElement===x.concluir;ve(),e&&F()}x.concluir.addEventListener(`click`,()=>(ve(),F())),x.menos.addEventListener(`click`,()=>(ye(-15e3),F())),x.mais.addEventListener(`click`,()=>ye(u)),x.pular.addEventListener(`click`,be),x.recomecar.addEventListener(`click`,()=>{S={fim:null,duracao:l,feitas:1},w(),P(),j(),F()});let I=!1,L=!1,Se=0,Ce=!1;function we(){L=!0,Se=Date.now(),clearTimeout(M),P();let e=ge();k.forEach(e=>e.cancel()),k=[],pe=e,_.forEach((t,n)=>[t.style.transform,t.firstElementChild.style.transform]=A(e,n)),r.classList.add(`fechado`),ie.inert=!0,ae.inert=!1}function Te(){L=!1,r.classList.remove(`fechado`),r.classList.add(`voltou`),ie.inert=!1,ae.inert=!0;let e=Math.max(1,Math.round((Date.now()-Se)/1e3));a(`[data-fora]`).textContent=s(`Ficou ${re(e)} fechado. Recarregue a página: ele também volta certo.`,`It was closed for ${re(e)}. Reload the page: it comes back right too.`),Ce=!0}function Ee(){Ce=!1,P(),N(),j(!0)}P(),C&&(D=te(T()),ce.forEach(e=>e.forEach((e,t)=>e.firstElementChild.textContent=D[t])),E()!==`serie`&&(r.classList.add(`voltou`),a(`[data-fora]`).textContent=s(`A página foi recarregada no meio do descanso, e ele continuou certo.`,`The page was reloaded in the middle of the rest, and it went on correctly.`))),r.classList.add(`viva`),y.disabled=i,i||r.classList.add(`anda`);let R=a(`canvas`),z=null,B=!1,V=1,H=1,U=1,W={x:0,y:0,lado:1};function De(){V=c.clientWidth,H=c.clientHeight,U=1.36*Math.hypot(V,H),de=oe.offsetWidth,fe=oe.offsetHeight,O=fe*.05,_[0].style.width=`${O+1}px`;let[e,t]=[c.getBoundingClientRect(),y.getBoundingClientRect()];W={x:t.left-e.left+t.width/2,y:t.top-e.top+t.height/2,lado:t.width},B&&z.medida(V,H)}let G=0,K=0,q=0,J=null,Oe=0,Y=!1,ke=-1,X=!1,Z=0,Ae=!C;function Q(){let e=r.getBoundingClientRect();K=m(-e.top/Math.max(1,e.height-H))}let je=()=>ee(.32,.5,G)*(1-ee(.68,.86,G)),Me=t(e=>B&&z.afinar(e),$);function Ne(e){Me.comeca(e,Z);let t=Z?Math.min(.034,(e-Z)/1e3):1/120;Z=e,G+=(K-G)*(1-Math.exp(-t*10)),Math.abs(K-G)<2e-4&&(G=K);let n=J??je();J!==null||Y?(q+=m(n-q,-t/1.15,t/1.15),Y&&Math.abs(n-q)<.001&&(Y=!1)):q=n,(q===0||q>.24&&q<.5&&!L)&&(ke=-1),q>.6&&(ke=1),Ae&&G>.045&&(Ae=!1,E()===`serie`&&S.feitas===1&&xe()),!L&&q>=.47?we():L&&q<.47&&Te(),Ce&&q<.16&&Ee(),G<.2&&q===0&&!L&&J===null&&!C&&r.classList.remove(`voltou`),Pe();let i=G!==K||q!==(J??je());I&&i?requestAnimationFrame(Ne):X=!1,Me.acaba(i)}function $(){i||X||!I||(X=!0,Z=0,requestAnimationFrame(Ne))}function Pe(){if(!B||(R.style.visibility=q>0?`visible`:`hidden`,q<=0))return;let e=ee(.5,1,q),t=U*(W.lado/U)**e,n=(U-t)/(U-W.lado),r={x:h(V/2,W.x,n),y:h(H/2,W.y,n),lado:t,verde:g(0,.22,q),portas:g(.1,.36,q),branca:g(.2,.43,q),clara:e,sentido:ke};z.pintar(r)}function Fe(e){J=e,Oe=scrollY,Y=!1,$()}if(x.fechar.addEventListener(`click`,()=>{Fe(1),setTimeout(()=>y.focus({preventScroll:!0}),700)}),y.addEventListener(`click`,()=>{Fe(0),setTimeout(()=>x.fechar.focus({preventScroll:!0}),800)}),De(),Q(),G=K,ae.inert=!i,new ResizeObserver(()=>{De(),Q(),j(),B&&!X&&Pe()}).observe(c),new IntersectionObserver(e=>{I=e[e.length-1].isIntersecting,Q(),I?(i&&Ae&&E()===`serie`&&xe(),N(),j(),$()):(clearTimeout(M),k.forEach(e=>e.cancel()),k=[])}).observe(c),i)return;addEventListener(`scroll`,()=>{I&&(Q(),J!==null&&Math.abs(scrollY-Oe)>40&&(J=null,Y=!0),$())},{passive:!0});async function Ie(){try{z=o(R),await z.compilar(),B=!0,r.classList.add(`com-x`),De(),z.pintar({x:V/2,y:H/2,lado:U,verde:1,portas:1,branca:1,clara:0,sentido:-1}),Pe()}catch{r.classList.add(`sem-x`)}}R.addEventListener(`webglcontextlost`,()=>{B=!1,R.style.visibility=`hidden`,r.classList.remove(`com-x`),r.classList.add(`sem-x`)}),n(e.then(()=>new Promise(e=>`requestIdleCallback`in window?requestIdleCallback(()=>e(),{timeout:1500}):setTimeout(e,300))).then(Ie))}ie(document.querySelector(`[data-treino]`));