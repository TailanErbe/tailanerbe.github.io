import{t as e}from"./aparece.B8kJb5D9.js";import{r as t}from"./folego.DxJrmBwH.js";import{t as n}from"./folha.D0eEQFIY.js";import{i as r,r as i,t as a}from"./fundo.B2FcKo7p.js";import{t as o}from"./tema.1pAT-eKm.js";import{n as s}from"./idioma.2Bg6S8Fd.js";var{t:c}=s(location.pathname),l={grande:.84,pequena:.64},u={numeros:0,sinal:1,virgula:2,vao:3},d=13,f=`#version 300 es
in vec2 a;
in vec4 aCaixa, aGiro, aResto;
in float aTopo;
uniform vec2 uTela;
out vec2 vP;
flat out vec4 vCaixa, vGiro, vResto;
void main() {
  vCaixa = aCaixa;
  vGiro = aGiro;
  vResto = aResto;
  vP = a * vec2(aCaixa.z * 0.5, aCaixa.w * aResto.w + aTopo);
  vec2 s = aCaixa.xy + vP;
  gl_Position = vec4(s.x / uTela.x * 2.0 - 1.0, 1.0 - s.y / uTela.y * 2.0, 0.0, 1.0);
}`,p=`#version 300 es
precision highp float;
uniform sampler2D uFita, uMedia;
uniform float uClaro, uDpr;
uniform vec2 uTela, uLuz;
in vec2 vP;
flat in vec4 vCaixa, vGiro, vResto; // meio, largura e face; posição, borrão, tinta e fita; cor e abertura
out vec4 cor;
const float R = 1.04;

// o tamanho de um pixel da tela na fita, já contando o quanto a curva aperta a altura
vec2 pixel;
float ler(float x, float v) {
  vec2 onde = vec2((clamp(x, -0.495, 0.495) + 0.5 + vGiro.w) / 3.0, (v + 0.5) / 10.0);
  return textureGrad(uFita, onde, vec2(pixel.x / 3.0, 0.0), vec2(0.0, pixel.y / 10.0)).r;
}
vec3 lin(vec3 c) {
  return pow(c, vec3(2.2));
}
void main() {
  float face = vCaixa.w;
  float y = vP.y / face;
  float janela = vResto.w;
  // a abertura tem os cantos redondos
  vec2 meia = vec2((vResto.z - vResto.y) * 0.5, janela * face);
  vec2 q = vec2(vCaixa.x + vP.x - (vResto.y + vResto.z) * 0.5, vP.y);
  float raio = min(0.09 * face, 14.0);
  vec2 k = abs(q) - meia + raio;
  float fora = length(max(k, 0.0)) + min(max(k.x, k.y), 0.0) - raio;
  float dentro = clamp(0.5 - fora * uDpr, 0.0, 1.0);

  float topo = (y + janela) * face;
  float pe = (janela - y) * face;
  float sombra = (1.0 - 0.8 * exp(-topo / (0.13 * face))) * (1.0 - 0.45 * exp(-pe / (0.07 * face)));

  if (vGiro.w > 2.5) {
    // o fundo da abertura, com o eixo passando e um fio de luz na borda de baixo
    float eixo = smoothstep(0.17, 0.0, abs(y));
    vec3 c = mix(vec3(0.02), vec3(0.17, 0.168, 0.165), eixo * eixo) * sombra;
    float fio = clamp(1.0 - abs(fora - 0.75) * uDpr, 0.0, 1.0) * smoothstep(0.2, 1.0, vP.y / meia.y);
    float a = dentro + (1.0 - dentro) * fio * mix(0.14, 0.75, uClaro);
    cor = vec4(mix(vec3(1.0) * (a - dentro), c, dentro), a);
    return;
  }
  if (dentro <= 0.0) discard;

  float s = clamp(y / R, -0.999, 0.999);
  float ang = asin(s);
  float x = vP.x / face;
  bool virgula = vGiro.w > 1.5;
  float v = virgula ? y : vGiro.x + ang * R;
  pixel = vec2(1.0, virgula ? 1.0 : 1.0 / sqrt(1.0 - s * s)) / (face * uDpr);

  // tinta, com o borrão do giro
  float b = vGiro.y;
  float t = 0.0;
  if (b < 0.004) t = ler(x, v);
  else {
    pixel.y = max(pixel.y, b / 22.0);
    for (int i = 0; i < 14; i++) t += ler(x, v + ((float(i) + 0.5) / 14.0 - 0.5) * b);
    t /= 14.0;
  }
  float some = smoothstep(0.7, 2.4, b);
  if (vGiro.w < 0.5) t = mix(t, textureLod(uMedia, vec2(clamp(x, -0.495, 0.495) + 0.5, 0.5), 0.0).r, some);
  float nitido = 1.0 - smoothstep(0.03, 0.3, b);
  float relevo = virgula || nitido <= 0.0 ? 0.0 : (ler(x, v + 0.012) - ler(x, v - 0.012)) * nitido;
  t *= vGiro.z;

  if (virgula) {
    cor = vec4(vec3(0.93, 0.915, 0.89), 1.0) * t * dentro;
    return;
  }

  // o cilindro, com a quina de cada lado arredondada
  vec3 n = vec3(0.0, -s, sqrt(1.0 - s * s));
  float quina = smoothstep(-0.045 * face, 0.0, abs(vP.x) - vCaixa.z * 0.5);
  n = normalize(n + vec3(sign(vP.x) * quina * 1.3, 0.0, 0.0));
  vec3 l = normalize(vec3(-0.35, 0.62, 0.7));
  float luz = 0.3 + 0.86 * max(dot(n, l), 0.0);

  vec3 base, pinta;
  if (vResto.x < 0.5) {
    base = lin(vec3(0.05, 0.445, 0.29));
    pinta = lin(vec3(0.97, 0.955, 0.93));
  } else if (vResto.x < 1.5) {
    base = lin(vec3(0.93, 0.91, 0.865));
    pinta = lin(vec3(0.035, 0.375, 0.24));
  } else if (vResto.x < 2.5) {
    base = mix(lin(vec3(0.205, 0.2, 0.196)), lin(vec3(0.965, 0.955, 0.935)), uClaro);
    pinta = mix(lin(vec3(0.97, 0.955, 0.93)), lin(vec3(0.12, 0.115, 0.11)), uClaro);
  } else {
    base = mix(lin(vec3(0.15, 0.147, 0.144)), lin(vec3(0.87, 0.86, 0.835)), uClaro);
    pinta = mix(lin(vec3(0.74, 0.72, 0.69)), lin(vec3(0.3, 0.285, 0.27)), uClaro);
  }
  vec3 c = mix(base, pinta, t) * luz;
  c *= 1.0 + relevo * vGiro.z * 0.5;

  // reflexo de uma janela no esmalte, que anda um pouco com o mouse
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float alto = r.y + uLuz.y;
  float vidro = smoothstep(0.3, 0.66, alto) * (1.0 - smoothstep(0.72, 0.96, alto));
  float pagina = (vCaixa.x + vP.x) / uTela.x;
  vidro *= 0.35 + 0.65 * smoothstep(1.15, 0.1, abs(pagina - 0.3 + uLuz.x) * 1.5);
  float beira = pow(1.0 - n.z, 3.0);
  c += (vidro * (0.05 + 0.06 * quina) + beira * 0.09) * (1.0 - 0.45 * t);

  c *= mix(1.0, sombra, 0.94);
  cor = vec4(pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0) * dentro;
}`;async function m(e){let t=e.canvas,n=e.getExtension(`KHR_parallel_shader_compile`),r=e.createProgram();for(let[t,n]of[[e.VERTEX_SHADER,f],[e.FRAGMENT_SHADER,p]]){let i=e.createShader(t);e.shaderSource(i,n),e.compileShader(i),e.attachShader(r,i)}for(e.linkProgram(r);n&&!e.getProgramParameter(r,n.COMPLETION_STATUS_KHR)&&!e.isContextLost();)await new Promise(e=>setTimeout(e,12));if(!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||`shader`);let i=Object.fromEntries([`uTela`,`uFita`,`uMedia`,`uClaro`,`uDpr`,`uLuz`].map(t=>[t,e.getUniformLocation(r,t)])),a=e.createVertexArray();e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let o=t=>e.getAttribLocation(r,t);e.enableVertexAttribArray(o(`a`)),e.vertexAttribPointer(o(`a`),2,e.FLOAT,!1,0,0);let s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s);let l=0;for(let[t,n]of[[`aCaixa`,4],[`aGiro`,4],[`aResto`,4],[`aTopo`,1]])e.enableVertexAttribArray(o(t)),e.vertexAttribPointer(o(t),n,e.FLOAT,!1,52,l*4),e.vertexAttribDivisor(o(t),1),l+=n;e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.clearColor(0,0,0,0);let m=()=>{let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),t},h=m();e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT);let g=m();e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.pixelStorei(e.UNPACK_ALIGNMENT,1);let _=0;async function v(t,n){let r=Math.round(Math.min(400,Math.max(96,t*Math.min(devicePixelRatio||1,2))));if(Math.abs(r-_)<_*.12)return;_=r;let i=e=>`640 ${n?`semi-expanded `:``}${e}px Archivo, system-ui, sans-serif`;await document.fonts.load(i(100)).catch(()=>{});let a=document.createElement(`canvas`);a.width=r*3,a.height=r*10;let o=a.getContext(`2d`,{willReadFrequently:!0});o.fillStyle=`#000`,o.fillRect(0,0,a.width,a.height),o.fillStyle=`#fff`,o.textAlign=`center`,o.font=i(r*1.04);let s=o.measureText(`0`),l=(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2;for(let e=0;e<10;e++)o.fillText(String(e),r*.5,r*(e+.5)+l);let[u,d]=[r*.36,r*.105];o.fillRect(r*1.5-u/2,r*2.5-d/2,u,d),o.fillText(c(`,`,`.`),r*2.5,r*.5+l);let f=o.getImageData(0,0,a.width,a.height).data,p=new Uint8Array(a.width*a.height);for(let e=0;e<p.length;e++)p[e]=f[e*4];let m=new Uint8Array(r);for(let e=0;e<r;e++){let t=0;for(let n=0;n<a.height;n++)t+=p[n*a.width+e];m[e]=t/a.height}e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.R8,a.width,a.height,0,e.RED,e.UNSIGNED_BYTE,p),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.R8,r,1,0,e.RED,e.UNSIGNED_BYTE,m),a.width=a.height=0}let[y,b,x,S]=[1,1,1,1];function C(e,n){x=Math.min(devicePixelRatio||1,2)*S,[y,b]=[e,n],t.width=Math.round(y*x),t.height=Math.round(b*x)}function w(e){S=e,C(y,b)}let T=new Float32Array;function E(n,o,c){T.length<n.length*d&&(T=new Float32Array(n.length*d)),n.forEach((e,t)=>{let n=Math.min(12,Math.abs(e.v)/52);T.set([e.x,e.y,e.l,e.face,e.p,n,e.tinta,u[e.fita],e.cor,e.janela[0],e.janela[1],e.janela[2],e.fita===`vao`?2:0],t*d)}),e.viewport(0,0,t.width,t.height),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(r),e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,T.subarray(0,n.length*d),e.DYNAMIC_DRAW),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,g),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,h),e.uniform1i(i.uFita,0),e.uniform1i(i.uMedia,1),e.uniform2f(i.uTela,y,b),e.uniform1f(i.uClaro,o),e.uniform1f(i.uDpr,x),e.uniform2f(i.uLuz,c[0],c[1]),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n.length)}return{medida:C,afinar:w,pintarFitas:v,pintar:E}}var{t:h,local:g}=s(location.pathname),_=.5,v=2500,y=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),b=e=>{let t=y(e);return t*t*(3-2*t)},x=e=>(e<0?`−`:``)+(Math.abs(e)/100).toLocaleString(g,{minimumFractionDigits:2}),S=class{el;inteiras;cores;abre;alvo=0;x=0;v=0;tambores=[];quer=[];giram=[];sinal;constructor(e,t,n,r){this.el=e,this.inteiras=t,this.cores=n,this.abre=r;let i=(e,t)=>({x:0,y:0,l:0,face:0,p:0,v:0,tinta:1,fita:e,cor:t,janela:[0,0,1]});this.tambores.push(i(`vao`,0),this.sinal=i(`sinal`,n[0]));for(let e=0;e<t;e++)this.giram.unshift(i(`numeros`,n[0]));for(let e=0;e<2;e++)this.giram.unshift(i(`numeros`,n[1]));this.tambores.push(...[...this.giram].reverse(),i(`virgula`,0))}medir(e){let t=this.el.getBoundingClientRect(),n=t.height/(2*this.abre),r=Math.max(1.5,n*.018),i=n*.27,a=(t.width-i-r*(this.inteiras+3))/(.62+this.inteiras+1.76),[o,s]=[t.left-e.left,t.top-e.top+t.height/2],c=[o,o+t.width,this.abre],l=o,u=(e,t,i=r)=>{Object.assign(e,{x:l+t/2,y:s,l:t,face:n,janela:c}),l+=t+i},[d,f,...p]=this.tambores;return Object.assign(d,{x:o+t.width/2,y:s,l:t.width,face:n,janela:c}),u(f,a*.62),p.slice(0,this.inteiras).forEach((e,t)=>u(e,a,t===this.inteiras-1?0:r)),u(p[p.length-1],i,0),p.slice(this.inteiras,this.inteiras+2).forEach(e=>u(e,a*.88)),n}escrever(){this.el.textContent=x(this.alvo)}assentar(){this.x=this.alvo,this.v=0,this.engrenar(),this.giram.forEach((e,t)=>(e.p=this.quer[t],e.v=0)),this.sinal.p=this.alvo<0?2:0,this.sinal.v=0,this.pintarZeros()}engrenar(){let e=Math.abs(this.x),t=Math.max(0,e%10-9),n=t*t*(3-2*t);this.giram.forEach((t,r)=>{let i=10**r;if(r===0)return this.quer[0]=e;r>1&&Math.floor(e/(i/10))%10!=9&&(n=0);let a=Math.floor(e/i+1e-9)+n,o=b((Math.abs(this.v)/i-.5)/3.2);this.quer[r]=a+(e/i-a)*o})}pintarZeros(){this.giram.forEach((e,t)=>e.tinta=t<=2?1:.17+.83*b((Math.abs(this.x)/10**t-.8)/.2))}empurrar(e,t){(e.fita===`numeros`||e.fita===`sinal`)&&(e.v+=t)}andar(e){this.v+=((this.alvo-this.x)*44-this.v*11.6)*e,this.x+=this.v*e;let t=Math.abs(this.alvo-this.x)<.05&&Math.abs(this.v)<1;t&&(this.x=this.alvo,this.v=0),this.engrenar();let n=!t,r=Math.max(1,Math.ceil(e*240)),i=e/r,a=(e,a,o,s)=>{for(let t=0;t<r;t++)e.v+=((a-e.p)*o-e.v*s)*i,e.p+=e.v*i;t&&Math.abs(a-e.p)<.0012&&Math.abs(e.v)<.012?(e.p=a,e.v=0):n=!0};return this.giram.forEach((e,t)=>a(e,this.quer[t],620,31)),a(this.sinal,this.x<-.5?2:0,300,21),this.pintarZeros(),n}};function C(){let e=document.querySelector(`.cena-mano`),s=e.querySelector(`canvas`),c=t=>e.querySelector(t),u=matchMedia(`(prefers-reduced-motion: reduce)`).matches,d=[...e.querySelectorAll(`.mm-servicos button`)],f=[...e.querySelectorAll(`.mm-pagar input`)],p=c(`.mm-registrar`),g=c(`.mm-ultima`),C=c(`.mm-desfazer`),w=c(`.mm-conta`),T=c(`.mm-aviso`),E=new S(c(`.mm-venda .mm-valor`),4,[2,3],l.pequena),D=new S(c(`.mm-comissao .mm-valor`),4,[2,3],l.pequena),O=new S(c(`.mm-lucro .mm-valor`),4,[0,1],l.grande),k=[E,D,O],A={nomes:h(`Corte + Barba`,`Haircut + Beard`),total:6e3,pagou:`Pix`},j=u?[A]:[],M=()=>d.filter(e=>e.getAttribute(`aria-pressed`)===`true`),N=()=>M().reduce((e,t)=>e+Number(t.dataset.preco)*100,0);function P(){let t=j.reduce((e,t)=>e+t.total,0);E.alvo=N(),D.alvo=t*_,O.alvo=t-D.alvo-v,k.forEach(e=>(e.escrever(),u&&e.assentar())),w.textContent=h(`${x(t)} em vendas, menos ${x(D.alvo)} de comissão e ${x(v)} de contas do dia`,`${x(t)} in sales, minus ${x(D.alvo)} in commission and ${x(v)} in daily costs`),p.setAttribute(`aria-disabled`,String(!E.alvo)),e.classList.toggle(`tem-marca`,!!E.alvo),X()}function F(){let e=j[j.length-1];g.classList.remove(`riscada`),g.querySelector(`span`).textContent=e?`${e.nomes}, ${x(e.total)} ${h(`no`,e.pagou===`Cash`?`in`:`by`)} ${h(e.pagou,e.pagou===`Pix`?`Pix`:e.pagou.toLowerCase())}`:h(`Nenhuma venda hoje`,`No sales today`),C.hidden=!e}function I(e){e.setAttribute(`aria-pressed`,String(e.getAttribute(`aria-pressed`)!==`true`)),P()}function L(){let t=M();t.length?(j.push({nomes:t.map(e=>e.dataset.nome).join(h(` e `,` and `)),total:N(),pagou:f.find(e=>e.checked).value}),t.forEach(e=>e.setAttribute(`aria-pressed`,`false`)),P(),F(),T.textContent=`${h(`Venda registrada. Comissão do barbeiro`,`Sale recorded. Barber’s commission`)} ${D.el.textContent}. ${h(`Lucro do dia`,`Profit of the day`)} ${O.el.textContent}.`):(T.textContent=h(`Marque um serviço primeiro.`,`Pick a service first.`),e.classList.remove(`pede`),e.offsetWidth,e.classList.add(`pede`))}function ee(){j.length&&(j.pop(),P(),T.textContent=`${h(`Venda desfeita. Lucro do dia`,`Sale undone. Profit of the day`)} ${O.el.textContent}.`,g.classList.add(`riscada`),setTimeout(F,u?0:480),j.length||p.focus({preventScroll:!0}))}let R=null,z=!1,B=!1,V=!1,H=0,U=0,W={x:0,y:0,ax:0,ay:0},G=[],K=[];function q(){let t=e.getBoundingClientRect(),n=k.map(e=>e.medir(t));K=k.flatMap(e=>e.tambores),R?.medida(t.width,t.height);let r=Math.max(...n);return R?.pintarFitas(r,O.tambores[2].l>r*.92)}let J=()=>R?.pintar(K,U,[W.x,W.y]),Y=t(e=>R?.afinar(e),X);function te(e){Y.comeca(e,H);let t=H?Math.min(.034,(e-H)/1e3):1/120;H=e;let n=!1,i=Math.hypot(innerWidth,innerHeight);for(let e=G.length-1;e>=0;e--){let a=G[e];a.t+=t;let o=r(a.t,i),s=a.forca*b((1.02-o/i)/.62);for(let e of k)for(let t of e.tambores){let n=Math.hypot(t.x-a.x,t.y-a.y);n>a.raio&&n<=o&&e.empurrar(t,s*(t.y>a.y?4.6:-4.6))}a.raio=o,a.t>.5&&s<.02&&G.splice(e,1),n=!0}for(let e of k)e.andar(t)&&(n=!0);let a=1-Math.exp(-t*7);W.x+=(W.ax-W.x)*a,W.y+=(W.ay-W.y)*a,Math.abs(W.ax-W.x)+Math.abs(W.ay-W.y)>.001&&(n=!0),J(),n&&B?requestAnimationFrame(te):V=!1,Y.acaba(n)}function X(){if(!V&&B&&R){if(u)return void J();V=!0,H=0,requestAnimationFrame(te)}}let ne=0,Z=!u,Q=()=>{Z=!1,clearTimeout(ne)},$=(e,t)=>ne=window.setTimeout(t,e);function re(e){let t=e.getBoundingClientRect();i(t.left+Math.min(t.width*.5,260),t.top+t.height/2,.55),e.classList.add(`apertado`),setTimeout(()=>e.classList.remove(`apertado`),190)}function ie(){if(!Z)return;if(Z=!1,document.documentElement.classList.contains(`coberta`)||z){Z=!0,$(250,ie);return}let e=d.find(e=>e.dataset.nome===A.nomes);$(420,()=>{re(e),I(e),$(1250,()=>{re(p),L()})})}d.forEach(e=>e.addEventListener(`click`,()=>(Q(),I(e)))),f.forEach(e=>e.addEventListener(`change`,Q)),p.addEventListener(`click`,()=>(Q(),L())),C.addEventListener(`click`,()=>(Q(),ee())),d.forEach(e=>e.setAttribute(`aria-pressed`,`false`)),P(),F(),q(),k.forEach(e=>e.assentar());let ae=s.getContext(`webgl2`,{antialias:!1,alpha:!0,premultipliedAlpha:!0});if(ae){z=!0,e.classList.add(`viva`);let t=()=>{z=!1,R=null,e.classList.remove(`viva`,`pronta`)};s.addEventListener(`webglcontextlost`,t);let r=m(ae).then(async t=>{R=t,await q(),J(),e.classList.add(`pronta`),z=!1,X()}).catch(e=>{console.error(e),t()});n(r);let i=0;new ResizeObserver(()=>{R&&(q(),J(),clearTimeout(i),i=window.setTimeout(J,300))}).observe(e)}o(e=>{U=e,B&&!V&&J()}),new IntersectionObserver(e=>{B=e[e.length-1].isIntersecting,B&&X()},{rootMargin:`10%`}).observe(e);let oe=new IntersectionObserver(e=>{e[e.length-1].isIntersecting&&(oe.disconnect(),ie())},{threshold:.72});u||oe.observe(O.el),u||(e.addEventListener(`pointermove`,t=>{if(t.pointerType!==`mouse`)return;let n=e.getBoundingClientRect(),[r,i]=[t.clientX-n.left,t.clientY-n.top];W.ax=(r/n.width-.5)*.5,W.ay=(i/n.height-.5)*.16;for(let e of k)for(let n of e.tambores)Math.abs(r-n.x)<n.l/2&&Math.abs(i-n.y)<n.face*n.janela[2]&&e.empurrar(n,y(-t.movementY/n.face,-.4,.4)*17);X()}),e.addEventListener(`pointerleave`,()=>{W.ax=W.ay=0,X()}),a((t,n,r=1)=>{if(!B)return;let i=e.getBoundingClientRect();G.push({x:t-i.left,y:n-i.top,t:0,raio:0,forca:r}),X()}))}e.then(C);