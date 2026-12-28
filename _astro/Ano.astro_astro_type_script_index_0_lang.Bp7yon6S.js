import{n as e}from"./idioma.2Bg6S8Fd.js";import{t}from"./aparece.C-gjKY7d.js";import{a as n}from"./folego.B9HbDDgY.js";import{i as r,t as i}from"./fundo.SRBkgNBr.js";import{t as a}from"./tema.1pAT-eKm.js";var o={ano:2026,ate:`2026-12-27`,total:5945,dias:{"2026-05-29":5,"2026-05-30":6,"2026-06-01":6,"2026-06-02":3,"2026-06-22":1,"2026-06-23":1,"2026-06-26":2,"2026-06-27":14,"2026-06-29":2,"2026-06-30":3,"2026-07-01":3,"2026-07-02":3,"2026-07-03":3,"2026-07-05":1,"2026-07-06":4,"2026-07-07":2,"2026-07-08":4,"2026-07-09":2,"2026-07-10":1,"2026-07-12":3,"2026-07-13":2,"2026-07-14":1,"2026-07-17":1,"2026-07-18":3,"2026-07-20":7,"2026-07-23":5,"2026-07-24":6,"2026-07-25":9,"2026-07-26":12,"2026-07-27":9,"2026-07-28":23,"2026-07-29":4,"2026-07-30":4,"2026-07-31":7,"2026-08-01":8,"2026-08-02":4,"2026-08-03":1,"2026-08-04":5,"2026-08-08":5,"2026-08-11":2,"2026-08-12":1,"2026-08-13":9,"2026-08-14":14,"2026-08-15":47,"2026-08-16":8,"2026-08-17":1,"2026-08-18":1,"2026-08-19":19,"2026-08-20":29,"2026-08-21":40,"2026-08-22":7,"2026-08-24":44,"2026-08-25":67,"2026-08-26":55,"2026-08-27":32,"2026-08-28":39,"2026-08-29":6,"2026-08-31":34,"2026-09-01":8,"2026-09-02":51,"2026-09-03":15,"2026-09-04":14,"2026-09-05":24,"2026-09-09":14,"2026-09-10":46,"2026-09-11":48,"2026-09-12":1,"2026-09-14":24,"2026-09-15":60,"2026-09-16":17,"2026-09-17":11,"2026-09-18":20,"2026-09-19":6,"2026-09-21":34,"2026-09-22":22,"2026-09-23":32,"2026-09-24":44,"2026-09-25":27,"2026-09-28":50,"2026-09-29":51,"2026-09-30":29,"2026-10-01":23,"2026-10-02":20,"2026-10-03":28,"2026-10-04":1,"2026-10-05":26,"2026-10-06":85,"2026-10-07":89,"2026-10-08":86,"2026-10-09":26,"2026-10-10":16,"2026-10-13":38,"2026-10-14":67,"2026-10-15":134,"2026-10-16":109,"2026-10-17":14,"2026-10-19":229,"2026-10-20":2,"2026-10-21":187,"2026-10-22":219,"2026-10-23":50,"2026-10-24":6,"2026-10-27":236,"2026-10-28":312,"2026-10-29":134,"2026-10-30":126,"2026-10-31":7,"2026-11-03":132,"2026-11-04":75,"2026-11-05":76,"2026-11-06":131,"2026-11-07":7,"2026-11-09":142,"2026-11-10":171,"2026-11-11":188,"2026-11-12":137,"2026-11-13":8,"2026-11-14":32,"2026-11-16":145,"2026-11-17":62,"2026-11-18":83,"2026-11-19":44,"2026-11-23":195,"2026-11-24":105,"2026-11-25":44,"2026-11-27":81,"2026-11-28":33,"2026-11-29":2,"2026-12-01":23,"2026-12-02":35,"2026-12-03":12,"2026-12-04":13,"2026-12-05":7,"2026-12-06":9,"2026-12-09":42,"2026-12-10":66,"2026-12-15":34,"2026-12-16":52,"2026-12-17":96,"2026-12-18":30,"2026-12-20":2,"2026-12-21":12,"2026-12-22":12,"2026-12-23":14,"2026-12-27":35}},s=864e5,c=Date.UTC(o.ano,0,1),l=o.dias,{ano:u,total:d}=o,f=new Date(c).getUTCDay(),p=Math.round((Date.parse(o.ate)-c)/s)+1,m=Array.from({length:p},(e,t)=>l[new Date(c+t*s).toISOString().slice(0,10)]??0),h=m.filter(Boolean).sort((e,t)=>e-t),ee=h[h.length-1],g=m.findIndex(Boolean),te=m.findLastIndex(Boolean),ne=[.25,.5,.75].map(e=>h[Math.floor(e*h.length)]),re=m.map(e=>e?1+ne.filter(t=>e>=t).length:0),_=e=>Math.floor((e+f)/7),ie=e=>(e+f)%7,ae=_(p-1)+1,oe=e=>(Date.UTC(u,e,1)-c)/s,se=(e,t=`pt-BR`)=>e.toLocaleString(t);function ce(e,t=!1){let n=new Date(c+e*s);if(t)return n.toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,timeZone:`UTC`});let r=n.getUTCDate();return`${r===1?`1º`:r} de ${n.toLocaleDateString(`pt-BR`,{month:`long`,timeZone:`UTC`})}`}var le=.078,v=.4,[y,b]=[`0.028`,`0.5`],ue=56*Number(y)+Number(b),x=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aLugar;
layout(location = 1) in vec3 aOrigem;
layout(location = 2) in vec3 aDia;
layout(location = 3) in vec4 aVivo;
uniform vec2 uTela;
uniform float uPasso, uFase, uTorto;
uniform vec4 uMouse;
out vec2 vP;
flat out vec4 vJeito;
flat out float vTom, vMeio, vFrente, vSorte, vAnda;
uniform float uNoCartao;
uniform vec3 uCor;
flat out float vVerde;
const float VOLTA = 6.2831853;
mat3 gira(vec2 e, float a) {
  float c = cos(a), s = sin(a), k = 1.0 - c;
  return mat3(c + e.x * e.x * k, e.x * e.y * k, -e.y * s, e.x * e.y * k, c + e.y * e.y * k, e.x * s, e.y * s, -e.x * s, c);
}
float pulo(float t) { return 4.0 * t * (1.0 - t); }
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  float salto = aVivo.y;
  vec2 m = aLugar - uMouse.xy;
  float longe = max(length(m), 0.001);
  float perto = exp(-longe * longe / (uMouse.w * uMouse.w)) * uMouse.z;
  vTom = aDia.x;
  vSorte = aDia.z;
  vAnda = 0.0;
  vFrente = 1.0;
  // cada coluna vira um pouco depois da outra; no meio da volta, a ficha já é da cor nova
  float vira = clamp((uCor.x - aLugar.x / uPasso * ${y}) / ${b}, 0.0, 1.0);
  vira = vira * vira * (3.0 - 2.0 * vira);
  vVerde = vira < 0.5 ? uCor.y : uCor.z;

  if (uFase < 0.5) {
    // o ponto nasce quando o ano passa por ele e cresce com a onda e com o mouse
    float viva = max(pulo(salto), perto);
    float nasce = min(aVivo.x * 3.0, 1.0);
    vMeio = max(uPasso * ${le}, 0.55) * (1.0 + viva * 1.2) * nasce;
    vP = q * (vMeio + 1.5);
    vJeito = vec4(nasce, 0.0, viva, 0.0);
    vec2 t = (aLugar + vP) / uTela * 2.0 - 1.0;
    gl_Position = vec4(t.x, -t.y, 0.0, 1.0);
    return;
  }

  // a ficha sai de onde estava, sobe girando, cai virada para cima e quica uma vez
  float voo = min(aVivo.x / 0.82, 1.0), quica = max(aVivo.x - 0.82, 0.0) / 0.18;
  float anda = voo * voo * (3.0 - 2.0 * voo);
  vAnda = uNoCartao > 0.5 ? 0.0 : anda;
  float tamanho = mix(aOrigem.z, 1.0, anda);
  float alto = pulo(voo) * (1.5 + 2.2 * aDia.y) + (quica < 1.0 ? pulo(quica) * 0.16 : 0.0) + pulo(salto) * aVivo.z + perto * 0.95 * step(1.0, aVivo.x) + pulo(vira) * 0.55;
  float eixo = 1.5708 + (aDia.z - 0.5) * 1.7;
  mat3 R = gira(vec2(cos(eixo), sin(eixo)), voo * VOLTA * (aDia.y > 0.45 ? 2.0 : 1.0) + (quica < 1.0 ? pulo(quica) * 0.2 : 0.0));
  // no salto da onda, dá uma volta inteira para o lado em que a onda anda
  R = gira(vec2(-sin(aVivo.w), cos(aVivo.w)), mix(salto, salto * salto * (3.0 - 2.0 * salto), 0.5) * VOLTA) * R;
  R = gira(vec2(0.0, 1.0), (vira < 0.5 ? vira : vira - 1.0) * VOLTA * 0.5) * R;
  // o mouse levanta o papel por baixo
  R = gira(vec2(-m.y, m.x) / longe, perto * min(longe / uMouse.w, 1.0) * -0.95) * R;
  float torto = uTorto * (1.0 - anda);
  float cz = cos(torto), sz = sin(torto);
  R = mat3(cz, sz, 0.0, -sz, cz, 0.0, 0.0, 0.0, 1.0) * R;

  // três passadas: as fichas paradas, a sombra das que estão no alto e, por cima, elas
  bool solta = alto > 0.012;
  bool cabe = aDia.x > 0.5 && (uFase < 1.5 ? !solta : solta);
  float passo = uPasso * tamanho;
  vMeio = passo * ${v};
  float borra = uFase == 2.0 ? 1.4 + alto * passo * 0.13 : 0.0;
  vP = q * (vMeio + (uFase == 2.0 ? borra * 1.6 : uFase < 1.5 ? 4.0 : 1.5));
  vec3 n = R * vec3(0.0, 0.0, 1.0);
  vFrente = n.z;
  vec3 luz = normalize(vec3(-0.42, -0.62, 1.0));
  vJeito = vec4(clamp(dot(n * sign(n.z), luz) / luz.z, 0.3, 1.16), alto, 0.0, borra);
  vec3 p = R * vec3(vP, 0.0);
  float sobe = alto * passo;
  float w = 1.0;
  vec2 lugar = mix(aOrigem.xy, aLugar, anda);
  if (uFase == 2.0) lugar += p.xy + vec2(0.24, 0.42) * sobe;
  else {
    w = 1.0 - (p.z + sobe) / (passo * 10.0);
    lugar += p.xy / w + (lugar - uTela * 0.5) * sobe * 0.0003 - vec2(0.0, sobe * 0.28);
  }
  vec2 t = lugar / uTela * 2.0 - 1.0;
  gl_Position = cabe ? vec4(t.x * w, -t.y * w, 0.0, w) : vec4(2.0, 2.0, 0.0, 1.0);
}`,de=`#version 300 es
precision highp float;
in vec2 vP;
flat in vec4 vJeito;
flat in float vTom, vMeio, vFrente, vSorte, vAnda;
uniform float uFase, uClaro, uPontos;
uniform vec3 uTons[4], uTonsCartao[4], uVerdes[4], uVerdesCartao[4];
flat in float vVerde;
uniform vec3 uVerso, uTinta;
out vec4 cor;
float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float caixa(vec2 p, float b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  if (uFase < 0.5) {
    float a = clamp(vMeio + 0.5 - length(vP), 0.0, 1.0) * (mix(0.22, 0.32, uClaro) + vJeito.z * 0.5) * vJeito.x * uPontos;
    cor = vec4(uTinta * a, a);
    return;
  }
  float r = vMeio * 0.25;
  float d = caixa(vP, vMeio, r);
  float alto = vJeito.y;
  if (uFase == 2.0) {
    cor = vec4(0.0, 0.0, 0.0, smoothstep(vJeito.w, -vJeito.w, d) * mix(0.55, 0.26, uClaro) * smoothstep(0.0, 0.3, alto) / (1.0 + alto * 0.22));
    return;
  }
  float dentro = clamp(0.5 - d / max(fwidth(d), 0.0001), 0.0, 1.0);
  bool frente = vFrente > 0.0;
  int tom = int(vTom + 0.5) - 1;
  vec3 papel = frente ? mix(mix(uTonsCartao[tom], uTons[tom], vAnda), mix(uVerdesCartao[tom], uVerdes[tom], vAnda), vVerde) : uVerso;
  // a impressão: retícula e grão, presos na ficha
  vec2 g = vP + vSorte * 97.0;
  float trama = cos((g.x + g.y) * 0.785) * cos((g.x - g.y) * 0.785);
  float perto = smoothstep(5.0, 9.0, vMeio);
  papel *= 1.0 + (frente ? trama * 0.055 * perto : 0.0) + (acaso(floor(g)) - 0.5) * 0.08 * perto;
  // a quina pega a luz que vem do alto, à esquerda
  float quina = smoothstep(1.5, 0.0, abs(d + 0.7)) * smoothstep(2.5, 7.0, vMeio);
  float lado = dot(normalize(vP + 0.0001), vec2(-0.5524, -0.8336));
  papel += quina * lado * (lado > 0.0 ? mix(0.1, 0.16, uClaro) : 0.07) * (0.35 + papel);
  papel *= vJeito.x;
  float sombra = uFase < 1.5 ? smoothstep(2.6, -1.2, caixa(vP - vec2(0.6, 1.5), vMeio, r)) * mix(0.42, 0.2, uClaro) * smoothstep(1.5, 6.0, vMeio) : 0.0;
  cor = vec4(clamp(papel, 0.0, 1.0) * dentro, dentro + sombra * (1.0 - dentro));
}`,S=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),C=(e,t)=>[e.flatMap(S),t.flatMap(S)],w={tons:C([`#4d4d4c`,`#7d7c7b`,`#b6b4b1`,`#f5f2ee`],[`#b4b4b2`,`#878684`,`#545351`,`#1f1e1d`]),verde:C([`#0e4429`,`#006d32`,`#26a641`,`#39d353`],[`#9be9a8`,`#40c463`,`#30a14e`,`#216e39`]),verso:C([`#e4dfd7`],[`#fbfaf8`]),tinta:C([`#f5f2ee`],[`#1f1e1d`])},fe=[`#555554`,`#807f7d`,`#b5b3b0`,`#f0ede8`].flatMap(S),T=w.verde[0],E=([e,t],n)=>e.map((e,r)=>e+(t[r]-e)*n),pe=async e=>await D(e)??O(e);async function D(e){let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!t)return null;let n=t.getExtension(`KHR_parallel_shader_compile`),r=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,x],[t.FRAGMENT_SHADER,de]]){let i=t.createShader(e);t.shaderSource(i,n),t.compileShader(i),t.attachShader(r,i)}for(t.linkProgram(r);n&&!t.isContextLost()&&!t.getProgramParameter(r,n.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,24));if(!t.getProgramParameter(r,t.LINK_STATUS))return null;t.useProgram(r);let i=Object.fromEntries([`uTela`,`uPasso`,`uFase`,`uTorto`,`uMouse`,`uClaro`,`uPontos`,`uTons`,`uTonsCartao`,`uVerdes`,`uVerdesCartao`,`uCor`,`uNoCartao`,`uVerso`,`uTinta`].map(e=>[e,t.getUniformLocation(r,e)]));t.bindVertexArray(t.createVertexArray());let[a,o,s,c]=[2,3,3,4].map((e,n)=>{let r=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,r),t.enableVertexAttribArray(n),t.vertexAttribPointer(n,e,t.FLOAT,!1,0,0),t.vertexAttribDivisor(n,1),r}),l=(e,n)=>{t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,n,t.DYNAMIC_DRAW)};t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0);let u=1;return{medida(n,r,c,d,f){let p=Math.min(devicePixelRatio||1,2)*f;u=c,e.width=Math.round(n*p),e.height=Math.round(r*p),t.viewport(0,0,e.width,e.height),t.uniform2f(i.uTela,n,r),t.uniform1f(i.uPasso,u),l(a,d.lugares),l(o,d.origens),l(s,d.dias)},pintar(e,n){l(c,e.vivos),t.uniform4f(i.uMouse,n.mouse.x,n.mouse.y,n.mouse.forca,u*n.raio),t.uniform1f(i.uTorto,n.torto),t.uniform1f(i.uPontos,n.pontos),t.uniform1f(i.uClaro,n.claro),t.uniform3fv(i.uTons,E(w.tons,n.claro)),t.uniform3fv(i.uTonsCartao,fe),t.uniform3fv(i.uVerdes,E(w.verde,n.claro)),t.uniform3fv(i.uVerdesCartao,T),t.uniform3f(i.uCor,...n.cor),t.uniform1f(i.uNoCartao,+!!n.noCartao),t.uniform3fv(i.uVerso,E(w.verso,n.claro)),t.uniform3fv(i.uTinta,E(w.tinta,n.claro)),t.clear(t.COLOR_BUFFER_BIT);for(let r=+!n.pontos;r<4;r++)t.uniform1f(i.uFase,r),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,e.lugares.length/2)}}}function O(e){let t=e.getContext(`2d`);if(!t)return null;let n=(e,t=1)=>`rgb(${e.map(e=>Math.round(e*255)).join(` `)} / ${t})`,[r,i,a]=[1,1,1];return{medida(n,o,s,c,l){let u=Math.min(devicePixelRatio||1,2)*l;[r,i,a]=[n,o,s],e.width=Math.round(n*u),e.height=Math.round(o*u),t.setTransform(u,0,0,u,0,0)},pintar({lugares:e,origens:o,dias:s,vivos:c},l){t.clearRect(0,0,r,i);let u=e.length/2;t.fillStyle=n(E(w.tinta,l.claro),(.22+.1*l.claro)*l.pontos),t.beginPath();for(let n=0;n<u;n++){let[r,i]=[e[n*2],e[n*2+1]];t.moveTo(r,i),t.arc(r,i,Math.max(a*le,.55)*Math.min(c[n*4]*3,1),0,7)}t.fill();let d=l.cor[2]>.5,f=l.noCartao?d?T:fe:E(d?w.verde:w.tons,l.claro);for(let r=0;r<u;r++){let i=s[r*3];if(!i)continue;let l=c[r*4],u=l*l*(3-2*l),d=a*v*(o[r*3+2]+(1-o[r*3+2])*u),p=o[r*3]+(e[r*2]-o[r*3])*u,m=o[r*3+1]+(e[r*2+1]-o[r*3+1])*u;t.fillStyle=n(f.slice((i-1)*3,i*3)),t.beginPath(),t.roundRect(p-d,m-d,2*d,2*d,d*.25),t.fill()}}}}var{en:me,t:k,local:he}=e(location.pathname),A=ae-22,j=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ge=e=>e*e*(3-2*e),_e=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)},ve=m.map((e,t)=>(t<g?.35*t/g:.35+2.05*(t-g)/(p-g))+_e(t+500)*.12),ye=m.map(e=>.95+.4*Math.sqrt(e/ee)),be=.62,xe=class{p;k;c;v=0;alvo=0;constructor(e,t,n){this.p=e,this.k=t,this.c=n}anda(e){return this.v+=((this.alvo-this.p)*this.k-this.v*this.c)*e,this.p+=this.v*e,Math.abs(this.alvo-this.p)>8e-4||Math.abs(this.v)>.004||(this.ja(),!1)}ja(){this.p=this.alvo,this.v=0}};function M(e){let o=t=>e.querySelector(t),s=o(`.ano-mini`),c=[...s.querySelectorAll(`i`)],l=o(`.ano-fichas`),u=o(`.ano-aberto`),h=o(`.ano-quadro`),ne=o(`.ano-letreiro`),[ae,le]=[o(`.ano-coisa`),o(`.ano-dia`)],v=[...e.querySelectorAll(`.ano-meses span`)],y=matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=`cartao`,x=[...e.querySelectorAll(`.casa`)].reverse().map((e,t)=>({fita:e.querySelector(`.fita`),entra:e.querySelector(`.entra`),vale:10**t,gira:new xe(0,170-t*16,22-t),existe:new xe(+!t,190,26)})),de=[...e.querySelectorAll(`.ponto`)].reverse().map((e,t)=>({entra:e.querySelector(`.entra`),casa:x[3*(t+1)]})),S=o(`.fila`),C={lugares:new Float32Array(p*2),origens:new Float32Array(p*3),dias:new Float32Array(p*3),vivos:new Float32Array(p*4)},{lugares:w,origens:fe,vivos:T}=C;m.forEach((e,t)=>C.dias.set([re[t],Math.sqrt(e/ee),_e(t)],t*3));let E=e=>m.forEach((t,n)=>T.set([e,0,0,0],n*4));E(1);let D=null,[O,M,N,Se]=[1,22,A,0],[P,F,Ce]=[1,0,0],[I,L]=[0,0];function we(){let[e,t,n]=c.map(e=>e.getBoundingClientRect()),[r,i,a,o]=[(t.x-e.x)/22,(t.y-e.y)/22,(n.x-e.x)/7,(n.y-e.y)/7],[s,l,u]=[Math.hypot(r,i),Math.atan2(i,r),r*o-i*a];return{passo:s,torto:l,onde:t=>{let[n,s]=[Math.max(0,_(t)-A)+.5,ie(t)+.5];return[e.x+n*r+s*a,e.y+n*i+s*o]},volta:(t,n)=>[((t-e.x)*o-(n-e.y)*a)/u,((n-e.y)*r-(t-e.x)*i)/u]}}let Te=e=>{let t=_(e)-N;return{x:(t%M+.5)*P,y:Math.floor(t/M)*(7*P+F)+(ie(e)+.5)*P,some:t<0}},Ee=1;function R(){if(b===`cartao`)[O,M,N,F]=[1,22,A,0],P=s.clientWidth/22,[I,L]=[-l.offsetLeft,-l.offsetTop];else{let e=getComputedStyle(h);[O,M,N,Se]=[`--faixas`,`--semanas`,`--de`,`--encosta`].map(t=>parseFloat(e.getPropertyValue(t)));let t=h.getBoundingClientRect();P=t.width/M,F=O>1?(t.height-O*7*P)/(O-1):0,[I,L]=[t.left,t.top],v.forEach((e,t)=>{let n=Math.ceil((oe(t)+f)/7)-N;n>=0&&n%M===M-1&&O>1&&n++,e.hidden=n<0||n>=M*O,e.style.left=`${n%M*P+P*.1}px`,e.style.top=`${Math.floor(n/M)*(7*P+F)}px`})}let e=b===`cartao`?null:we();Ce=e?.torto??0;for(let t=0;t<p;t++){let n=Te(t);w.set([n.some?-999:I+n.x,L+n.y],t*2),fe.set(e?[...e.onde(t),_(t)<A?0:e.passo/P]:[I+n.x,L+n.y,1],t*3)}D?.medida(l.clientWidth,l.clientHeight,P,C,Ee)}let z={x:0,y:0,ax:0,ay:0,forca:new xe(0,120,20)};function De(e,t){[z.ax,z.ay]=[e,t],!z.forca.alvo&&z.forca.p<.05&&([z.x,z.y]=[e,t]),z.forca.alvo=1,Z()}function Oe(){z.forca.alvo=0,Z()}let B=-1,ke=`${se(d,he)} ${k(`contribuições no ano`,`contributions in the year`)}`,Ae=e=>e===1?k(`contribuição`,`contribution`):k(`contribuições`,`contributions`),je=e=>`${k(`em`,`on`)} ${ce(e,me)}`;function Me(e,t){let n=Math.floor(t/(7*P+F)),r=Math.floor((t-n*(7*P+F))/P),i=Math.floor(e/P);if(n<0||n>=O||r<0||r>6||i<0||i>=M)return-1;let a=(N+n*M+i)*7+r-f;return a>=0&&a<p?a:-1}function V(e,t=0,n=0){if(e>=0?De(t,n):Oe(),e!==B){if(e>=0){let r=m[e];!y&&r&&Ne(e,.5,Math.atan2(n-z.y,t-z.x)),ae.textContent=Ae(r),le.textContent=je(e),h.setAttribute(`aria-valuenow`,String(e+1)),h.setAttribute(`aria-valuetext`,`${r||k(`Nenhuma`,`No`)} ${r||me?Ae(r):`contribuição`} ${je(e)}`)}else ae.textContent=Ae(2),h.setAttribute(`aria-valuetext`,ke);ne.classList.toggle(`num-dia`,e>=0),B=e}}function Ne(e,t,n){T[e*4]===1&&!T[e*4+1]&&T.set([.001,t,n],e*4+1)}let H=[],Pe=-1e4;i((e,t,n=1)=>{if(y||!D||b===`cartao`&&!q||performance.now()-Pe<700)return;let r=w;if(b===`cartao`){let e=we();r=new Float32Array(m.flatMap((t,n)=>e.onde(n)))}H.push({x:e,y:t,t:0,forca:n,onde:r,passou:new Uint8Array(p)}),Z()});function Fe(e){let t=Math.hypot(innerWidth,innerHeight);for(let n=H.length-1;n>=0;n--){let i=H[n];i.t+=e;let a=r(i.t,t),o=j((1.02-a/t)/.62),s=i.forca*ge(o)*o;if(s<.05)H.splice(n,1);else for(let e=0;e<p;e++){if(i.passou[e])continue;let[t,n]=[i.onde[e*2]-i.x,i.onde[e*2+1]-i.y];Math.hypot(t,n)>a||(i.passou[e]=1,Ne(e,(1.1+1.3*_e(e+90))*s,Math.atan2(n,t)))}}return H.length>0}let Ie=``;function Le(){let e=x.map(e=>e.gira.p.toFixed(3)+e.existe.p.toFixed(3)).join()+Se;if(e===Ie)return;Ie=e;let t=0;for(let e of x){let n=(e.gira.p%10+10)%10;e.fita.style.transform=`translateY(${-n*100/11}%)`,e.entra.style.transform=`translateY(${(1-e.existe.p)*100}%)`,t+=(1-e.existe.p)*.54}for(let{entra:e,casa:n}of de)e.style.transform=`translateY(${(1-n.existe.p)*100}%)`,t+=(1-n.existe.p)*.26;S.style.transform=Se?`translateX(${-t}em)`:``}function Re(e,t=y){for(let n of x){let r=Math.floor(e/n.vale),i=r-n.gira.p;Math.abs(i)>10&&(n.gira.p+=Math.trunc(i/10)*10),n.gira.alvo=r,n.existe.alvo=+(e>=n.vale||n.vale===1),t&&(n.gira.ja(),n.existe.ja())}}let U=0,W=0;function ze(e){U+=e;let t=!1;W=0;for(let n=0;n<p;n++){let r=n*4;b===`voltando`?(U>(1-n/p)*.2&&(T[r]=j(T[r]-e/be)),t||=T[r]>0):(U>ve[n]&&(T[r]=j(T[r]+e/ye[n])),t||=T[r]<1,W+=m[n]*ge(j((T[r]-.6)/.25)))}return t?!0:(b===`indo`?b=`aberto`:(Ke(),u.close()),!1)}let G=[ue,1,1],K=o(`.tele-cor`);K.addEventListener(`pointerdown`,()=>Pe=performance.now()),K.addEventListener(`click`,()=>{let t=K.getAttribute(`aria-pressed`)!==`true`;K.setAttribute(`aria-pressed`,String(t)),e.classList.toggle(`verde`,t),[G[0],G[1],G[2]]=[y?ue:0,G[2],+!!t],Z(),y&&Q()});let q=!1,J=!1,Y=0,Be=0,X=-2,Ve=n(e=>{Ee=e,D?.medida(l.clientWidth,l.clientHeight,P,C,Ee)},Z);function Z(){J||!D||b===`cartao`&&!q||(J=!0,Y=0,requestAnimationFrame(He))}function He(e){if(b===`cartao`&&!q){J=!1;return}Ve.comeca(e,Y);let t=Y?j((e-Y)/1e3,.001,.034):1/120;Y=e;let n=Fe(t);(b===`indo`||b===`voltando`)&&(n=ze(t)||n);for(let e=1;e<p*4;e+=4)T[e]&&(T[e]+=t/.66,T[e]>=1&&(T[e]=0),n=!0);G[0]<ue&&(G[0]+=t,n=!0),y&&z.forca.ja(),n=z.forca.anda(t)||n;let r=1-Math.exp(-t*22);if(z.x+=(z.ax-z.x)*r,z.y+=(z.ay-z.y)*r,z.forca.p>.01&&Math.abs(z.ax-z.x)+Math.abs(z.ay-z.y)>.1&&(n=!0),b===`indo`||b===`aberto`){Re(B>=0?m[B]:b===`indo`?Math.round(W):d);for(let e of x)n=e.gira.anda(t)||n,n=e.existe.anda(t)||n;Le(),ne.classList.toggle(`girando`,n);let e=B>=0?B:b===`indo`?ve.findLastIndex(e=>e<=U):-1,r=e<0?-1:v.findLastIndex((t,n)=>oe(n)<=e);r!==X&&v.forEach((e,t)=>e.classList.toggle(`aqui`,t===r)),X=r}Q(),n?requestAnimationFrame(He):J=!1,Ve.acaba(n)}let Q=()=>D?.pintar(C,{mouse:{x:I+z.x,y:L+z.y,forca:z.forca.p},raio:b===`cartao`?3.2:1.7,pontos:b===`cartao`?0:1,torto:Ce,claro:Be,noCartao:b===`cartao`,cor:G}),Ue=[];function We(){D&&b===`cartao`&&(b=y?`aberto`:`indo`,[U,W,B,H.length]=[0,0,-1,0],[z.forca.alvo,X]=[0,-2],z.forca.ja(),u.showModal(),u.append(l),E(+!!y),R(),Re(y?d:0,!0),Le(),u.classList.add(`chegou`),document.documentElement.classList.add(`com-ano`),Ue=[...document.body.children].filter(e=>!e.matches(`.fundo, .folha, dialog, script`)).map(e=>e.animate({opacity:0},{duration:y?0:320,easing:`ease-out`,fill:`forwards`})),Q(),Z())}function Ge(){if(b!==`cartao`&&b!==`voltando`){if(y)return u.close();b=`voltando`,[U,H.length]=[0,0],V(-1),R(),u.classList.remove(`chegou`),Ue.forEach(e=>e.reverse()),Z()}}function Ke(){b=`cartao`,s.append(l),V(-1),z.forca.ja(),E(1),R(),Q(),u.classList.remove(`chegou`),document.documentElement.classList.remove(`com-ano`),Ue.forEach(e=>e.cancel())}o(`.ano-abrir`).addEventListener(`click`,()=>tt().then(We)),o(`.ano-fechar`).addEventListener(`click`,Ge),u.addEventListener(`cancel`,e=>{e.preventDefault(),Ge()}),u.addEventListener(`close`,()=>b!==`cartao`&&Ke()),document.addEventListener(`click`,e=>b!==`cartao`&&e.target.closest(`a:not([target])`)&&u.close(),{capture:!0}),u.addEventListener(`wheel`,e=>e.ctrlKey||e.preventDefault(),{passive:!1}),u.addEventListener(`keydown`,e=>{(/^(Page|Home|End|Arrow)/.test(e.key)||e.key===` `&&e.target===h)&&e.preventDefault()}),e.addEventListener(`pointermove`,e=>{if(b!==`cartao`||y||e.pointerType!==`mouse`||!D)return;let[t,n]=we().volta(e.clientX,e.clientY);De(t*P,n*P),Ye(Me(t*P,n*P))}),e.addEventListener(`pointerleave`,()=>{b===`cartao`&&(Oe(),Ye(-1))});let qe=o(`[data-tele="github"]`),Je=qe.textContent;function Ye(e){let t=e<0?Je:`${m[e]||k(`Nenhuma`,`None`)} ${je(e)}`;qe.textContent!==t&&(qe.textContent=t)}let Xe=0,Ze=e=>{if(b===`voltando`)return;clearTimeout(Xe);let[t,n]=[e.clientX-I,e.clientY-L];V(Me(t,n),t,n)};h.addEventListener(`pointerdown`,Ze),h.addEventListener(`pointermove`,Ze),h.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`?V(-1):Xe=window.setTimeout(V,2400,-1)});let Qe={ArrowRight:7,ArrowLeft:-7,ArrowDown:1,ArrowUp:-1},$=e=>{let t=Te(e);V(e,t.x,t.y)};h.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||(e.key in Qe?$(j((B>=0?B:te)+Qe[e.key],Math.max(0,N*7-f),p-1)):e.key===`Home`?$(g):e.key===`End`&&$(te))}),h.addEventListener(`focus`,()=>h.matches(`:focus-visible`)&&$(te)),h.addEventListener(`blur`,()=>V(-1)),a(e=>{Be=e,Z()});let $e=new ResizeObserver(()=>{R(),Q()});$e.observe(s),$e.observe(h);let et=null,tt=()=>et??=pe(l).then(t=>{D=t,t&&(R(),Q(),e.classList.add(`vivo`))});new IntersectionObserver(e=>{q=e[e.length-1].isIntersecting,q&&t.then(tt).then(Z)}).observe(s)}M(document.querySelector(`.ano`));