import{n as e}from"./idioma.2Bg6S8Fd.js";import{n as t,t as n}from"./aparece.B8kJb5D9.js";import{t as r}from"./folha.D0eEQFIY.js";import{r as i}from"./folego.DxJrmBwH.js";import{t as a}from"./fundo.B2FcKo7p.js";import{t as o}from"./tema.1pAT-eKm.js";var s=`/_astro/atendimento.CZlEidYf.webp`,c=`/_astro/bots.LNKTzoyF.webp`,l=`/_astro/cordao.CA_bCMA_.webp`,u=`/_astro/dev.CA2Fzu4B.webp`,d=`/_astro/devolucoes.DVwscXnA.webp`,f=`/_astro/atendimento.DX4ugu97.webp`,p=`/_astro/bots.DcLzJEJk.webp`,m=`/_astro/dev.HRk480QC.webp`,h=`/_astro/devolucoes.ysZ-j2oD.webp`,g=`/_astro/garantia.B560Hm7u.webp`,_=`/_astro/legados.DwTxsBrs.webp`,v=`/_astro/lojistas.DRpcHhJT.webp`,y=`/_astro/maquinas.CuSpeHCA.webp`,b=`/_astro/notas.D4xSjbFI.webp`,x=`/_astro/painel.D4Yfp1_r.webp`,S=`/_astro/relatorio.CejYnOfM.webp`,C=`/_astro/revisao.CjOGBqKM.webp`,w=`/_astro/suporte.CJRwv-dm.webp`,T=`/_astro/whatsapp.CX_XP4_l.webp`,ee=`/_astro/garantia.C6vUOE1e.webp`,E=`/_astro/legados.Dfq_ZCO2.webp`,D=`/_astro/lojistas.vxOGBIcT.webp`,O=`/_astro/maquinas.DcmsCcHA.webp`,k=`/_astro/moldura-claro.BPFnA8Cy.webp`,A=`/_astro/moldura.s-_gA3be.webp`,j=`/_astro/notas.DilFqOl6.webp`,M=`/_astro/painel.DdYqnurt.webp`,N=`/_astro/relatorio.BO_4tx4V.webp`,P=`/_astro/revisao.NSvyWNgJ.webp`,te=`/_astro/suporte.z8YTn-At.webp`,F=`/_astro/whatsapp.C5u3yQHf.webp`,I=1/240,ne=30,L=12,re=13,ie=3.258,[R,ae]=[.297,.703],[oe,se]=[1/R,1/ae],ce=540,[le,ue]=[8,24],de=38,fe=6.2,pe=(e,t,n)=>Math.min(n,Math.max(t,e));function me(e){let t=new Float64Array(42),n=new Float64Array(42),r=[0,0],i=0,a=0,o={p:t,dir:[0,-1,0],giro:0,vGiro:0,alvoGiro:0,comprimento:e,vento:[0,0],ancora(e,t){r[0]=e,r[1]=t},levar(e,i){for(let r of[t,n])for(let t=0;t<42;t+=3)r[t]+=e,r[t+1]+=i;r[0]+=e,r[1]+=i},esticar(e){let r=e/o.comprimento-1;o.comprimento=e;for(let e of[t,n]){let t=[0,1,2].map(t=>(e[36+t]-e[t])*r);for(let n=1;n<14;n++)for(let i=0;i<3;i++)e[n*3+i]+=n<L?(e[n*3+i]-e[i])*r:t[i]}},assentar(e=o.alvoGiro){s(0,ne/ce),n.set(t),o.giro=e,o.vGiro=0,i=0,c()},soltarEm(e,r,i){s(e,0),n.set(t);for(let e=0;e<14;e++)n[e*3+1]+=i*I;o.giro=r,o.vGiro=0,a=0,c()},empurrar(e,t,r){n[39]-=e*I,n[41]-=t*I,o.vGiro+=r,a=0},balanco(e){let[r,i]=[36+e,39+e];return Math.hypot(o.dir[e],(t[i]-n[i]-t[r]+n[r])/I/ie/3)},anda(e){i=Math.min(i+e,.05);let n=Math.floor(i/I);i-=n*I;let[o,s]=[t[0],t[1]];for(let e=1;e<=n;e++)d(o+(r[0]-o)*e/n,s+(r[1]-s)*e/n);return n&&c(),a<24}};function s(e,n){let[i,a]=[Math.sin(e),-Math.cos(e)],s=o.comprimento+n-.9;t[0]=r[0],t[1]=r[1];let c=e=>e<=10?s*e/10:e===11?s+.335:e===L?s+.9:s+.9+ie;for(let e=1;e<14;e++)t[e*3]=r[0]+i*c(e),t[e*3+1]=r[1]+a*c(e),t[e*3+2]=0}function c(){let[e,n]=[36,39],r=Math.hypot(t[n]-t[e],t[n+1]-t[e+1],t[n+2]-t[e+2])||1;o.dir=[(t[n]-t[e])/r,(t[n+1]-t[e+1])/r,(t[n+2]-t[e+2])/r]}function l(e,r,i,a){let o=e*3,s=[i,-30,a];for(let e=0;e<3;e++){let i=(t[o+e]-n[o+e])*r;n[o+e]=t[o+e],t[o+e]+=i+s[e]*I*I}}function u(e,n,r,i,a){let[o,s]=[e*3,n*3],[c,l,u]=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],d=Math.sqrt(c*c+l*l+u*u)||1e-6,f=(d-r)/d/(i+a);t[o]+=c*f*i,t[o+1]+=l*f*i,t[o+2]+=u*f*i,t[s]-=c*f*a,t[s+1]-=l*f*a,t[s+2]-=u*f*a}function d(e,i){n[0]=t[0],n[1]=t[1],t[0]=e,t[1]=i;let[s,c]=[36,39],d=1-(.95+3.6/(1+(Math.hypot(t[c]-n[c],t[c+1]-n[c+1],t[c+2]-n[c+2])/I/.7)**2))*I,f=t[s]-n[s];l(L,d,0,0),l(re,d,o.vento[0],o.vento[1]);let[p,m,h]=[t[s]-t[0],t[s+1]-t[1],t[s+2]-t[2]],g=Math.sqrt(p*p+m*m+h*h)||1e-6,_=g-o.comprimento;if(_>0){let e=((t[s]-n[s]-t[0]+n[0])*p+(t[s+1]-n[s+1]-t[1]+n[1])*m+(t[s+2]-n[s+2])*h)/g/I,r=Math.max(0,(ce*_*(1+(_/.24)**2)+(e>0?le:ue)*e)*oe)*I*I,i=Math.min(r,_+.02)/g;t[s]-=p*i,t[s+1]-=m*i,t[s+2]-=h*i}u(L,re,ie,oe,se),t[s+2]-=t[s+2]*.0016,t[c+2]-=t[s+2]*.0016;let v=Math.max(1,g/o.comprimento),y=(o.comprimento-.9)/10*v;for(let e=1;e<L;e++)l(e,1-5*I,0,0);for(let e=0;e<7;e++)for(let e=0;e<L;e++){let t=e<10?y:(e===10?.335:.565)*v;u(e,e+1,t,+!!e,e+1===L?0:1)}let b=(t[s]-n[s]-f)/I/I;o.vGiro+=((o.alvoGiro-o.giro)*de-o.vGiro*fe+pe(b,-40,40)*.09*Math.cos(o.giro))*I,o.giro+=o.vGiro*I;let x=Math.max(Math.abs(o.vGiro)*.3,Math.abs(o.alvoGiro-o.giro)*2,Math.abs(r[0]-t[0])*9,Math.abs(r[1]-t[1])*9);for(let e of[s,c])x=Math.max(x,Math.hypot(t[e]-n[e],t[e+1]-n[e+1],t[e+2]-n[e+2])/I);for(let e=3;e<s;e+=3)x=Math.max(x,Math.hypot(t[e]-n[e],t[e+1]-n[e+1])/I/4);a=x<.01?a+1:0}return o}var z={x:1.31,y:1.89,centro:-2.29,z:.032},B={x:1.51,y:2.09,z:.1,canto:.36},V={canto:.26,lua:.135,funda:.088},he={presilha:.9,pino:.565,topo:1.015},ge=B.y-z.centro,H=(e,t,n,r,i=n,a=r)=>[e,t,n,r,i,a];function _e(e,t,n,r,i=[]){let a=[];for(let o=0;o<4;o++){let[s,c]=[o===0||o===3?1:-1,o<2?1:-1];for(let i=0;i<=r;i++){let l=(o+i/r)*Math.PI/2,[u,d]=[Math.cos(l),Math.sin(l)];a.push(H(s*(e-n)+u*n,c*(t-n)+d*n,u,d))}o===2&&a.push(...i)}return a}var ve=class{v=[];i=[];por(e,t,n,r,i,a,o){return this.v.push(e,t,n,r,i,a,o),this.v.length/7-1}volta(e,t,n,r,i,a=0,o=0){let s=this.v.length/7;for(let s of e){let[e,c,l]=r(s);this.por(a+s[0]+s[4]*t,o+s[1]+s[5]*t,n,e,c,l,i)}return s}ligar(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;this.i.push(e+r,t+r,e+i,e+i,t+r,t+i)}}tampar(e,t,n,r,i,a,o){let s=this.por(n,r,i,0,0,a,o);for(let n=0;n<t;n++)this.i.push(s,e+n,e+(n+1)%t)}pronta(){return{v:new Float32Array(this.v),i:new Uint16Array(this.i)}}},U=e=>()=>[0,0,e],W=(e,t)=>n=>[n[2]*e,n[3]*e,t*Math.sqrt(1-e*e)],G=(e=1)=>t=>[t[2]*e,t[3]*e,0];function ye(e,t,n,r,i,a){let o=(e,t=!1)=>Array.from({length:24},(n,r)=>{let i=r/24*Math.PI*2,a=t?e/Math.cos(i%(Math.PI/3)-Math.PI/6):e;return H(Math.cos(i)*a,Math.sin(i)*a,Math.cos(i),Math.sin(i))}),[s,c,l]=[o(a),o(a*.8),o(a*.44,!0)],u=e=>i*(r+e),d=(r,i)=>e.ligar(e.volta(r[0],0,u(r[1]),r[2],r[3],t,n),e.volta(i[0],0,u(i[1]),i[2],i[3],t,n),24);d([s,-.002,G(),3],[s,.014,G(),3]),d([s,.014,W(.85,i),3],[c,.026,W(.4,i),3]),d([c,.026,U(i),3],[l,.026,U(i),3]),d([l,.026,G(-1),4],[l,.004,G(-1),4]),e.tampar(e.volta(l,0,u(.004),U(i),4,t,n),24,t,n,u(.004),i,4)}function be(){let e=new ve,{lua:t,funda:n}=V,r=z.centro,i=Array.from({length:13},(e,t)=>Math.PI+(16+t/12*148)*Math.PI/180),a=e=>[-t,-t,...i.map(e=>Math.cos(e)*t),t,t].map(t=>H(t,e,0,-1)),o=[H(-t,-z.y,0,-1,-1,-1),H(-t,-z.y,-1,0,-1,-1),...i.map(e=>{let[r,i]=[Math.cos(e)/t,Math.sin(e)/n],a=Math.hypot(r,i);return H(Math.cos(e)*t,-z.y+Math.sin(e)*n,r/a,i/a)}),H(t,-z.y,1,0,1,-1),H(t,-z.y,0,-1,1,-1)],s=_e(B.x,B.y,B.canto,14,a(-B.y)),c=_e(z.x,z.y,V.canto,14,o),l=s.length,u=B.z,d=.055,f=.034;for(let t of[1,-1]){let n=(n,i,a,o,s)=>e.volta(n,i,t*a,o,s,0,r);e.ligar(n(s,-.055,u,U(t),0),n(c,f,u,U(t),0),l),e.ligar(n(s,-.055,u,W(.36,t),1),n(s,0,u-d,W(.93,t),1),l),e.ligar(n(s,0,u-d,G(),0),n(s,0,.016,G(),0),l),e.ligar(n(s,0,.016,G(),0),n(s,-.012,.012,G(),0),l),e.ligar(n(c,f,u,W(-.45,t),2),n(c,0,u-.034,W(-.88,t),2),l),e.ligar(n(c,0,u-.034,G(-1),0),n(c,0,z.z-.004,G(-1),0),l)}e.ligar(e.volta(s,-.012,.012,G(),2,0,r),e.volta(s,-.012,-.012,G(),2,0,r),l);let p=_e(.46,.25,.17,7),m=_e(.23,.065,.0649,7),h=p.length,[g,_]=[.045,.018];for(let t of[1,-1]){let n=(n,r,i,a)=>e.volta(p,n,t*r,i,a,0,-.03),r=(n,r,i,a)=>e.volta(m,n,t*r,i,a);e.ligar(n(-_,g,U(t),0),r(.03,g,U(t),0),h),e.ligar(n(-_,g,W(.4,t),1),n(0,g-_,W(.92,t),1),h),e.ligar(n(0,g-_,G(),0),n(0,0,G(),0),h),e.ligar(r(.03,g,W(.3,t),3),r(.012,g+.008,U(t),3),h),e.ligar(r(.012,g+.008,U(t),3),r(0,g,W(-.7,t),3),h),e.ligar(r(0,g,G(-1),3),r(0,0,G(-1),3),h)}let v=(B.x-B.canto+(B.canto-d)*Math.SQRT1_2+z.x-V.canto+(V.canto+f)*Math.SQRT1_2)/2,y=(B.y-B.canto+(B.canto-d)*Math.SQRT1_2+z.y-V.canto+(V.canto+f)*Math.SQRT1_2)/2;for(let t of[v,-v])for(let n of[y,-y])for(let i of[1,-1])ye(e,t,r+n,u,i,.062);return e.pronta()}function xe(e,t,n,r,i,a){let[o,s]=[30,9],c=e.v.length/7;for(let c=0;c<o;c++){let l=c/o*Math.PI*2,[u,d]=[Math.cos(l),Math.sin(l)],[f,p]=[u*n,d*n+(d>=0?r:-r)];for(let n=0;n<s;n++){let r=n/s*Math.PI*2,[o,c]=[Math.cos(r),Math.sin(r)],l=a?[c,d*o,u*o]:[u*o,d*o,c],m=a?[0,p,f]:[f,p,0];e.por(m[0]+l[0]*i,t+m[1]+l[1]*i,m[2]+l[2]*i,l[0],l[1],l[2],3)}}for(let t=0;t<o;t++)for(let n=0;n<s;n++){let[r,i]=[c+t*s,c+(t+1)%o*s],a=(n+1)%s;e.i.push(r+n,i+n,r+a,r+a,i+n,i+a)}}function K(e,t,n){for(let r=0;r<t.length-1;r++){let[[i,a],[o,s]]=[t[r],t[r+1]],c=Math.hypot(o-i,s-a)||1,[l,u]=[(s-a)/c,(i-o)/c],d=(t,r)=>{let i=e.v.length/7;for(let i=0;i<20;i++){let a=i/20*Math.PI*2;e.por(Math.cos(a)*t,r,Math.sin(a)*t,Math.cos(a)*l,u,Math.sin(a)*l,n)}return i};e.ligar(d(i,a),d(o,s),20)}}function Se(){let e=new ve;return xe(e,.1175,.0835,.034,.027,!1),e.pronta()}function Ce(){let e=new ve;xe(e,.196,.095,.071,.033,!0);let t=(e,t,n,r)=>Array.from({length:7},(e,t)=>(n+(r-n)*t/6)*Math.PI/180).map(n=>[Math.cos(n)*t,e+Math.sin(n)*t]);return K(e,[...t(.366,.052,-90,38),[.05,.402],[.066,.412],[.07,.424],[.07,.447],[.06,.453],[.06,.459],[.07,.465],[.07,.484],[.062,.495],[.029,.499],[.029,.522],...t(he.pino,.053,-56,90)],3),e.pronta()}function we(){let e=new ve,t=_e(.285,he.topo-he.presilha,.04,5),n=t.length,[r,i]=[.078,.02];for(let a of[1,-1]){let o=(n,r,i,o)=>e.volta(t,n,a*r,i,o);e.tampar(o(-i,r,U(a),0),n,0,0,a*r,a,0),e.ligar(o(-i,r,W(.38,a),1),o(0,r-i,W(.92,a),1),n),e.ligar(o(0,r-i,G(),0),o(0,0,G(),0),n);for(let t of[.19,-.19])ye(e,t,0,r,a,.04)}return e.pronta()}var Te=1.05,Ee=[.2,-.34],De=.175,q=26,J=`
uniform vec2 uTela, uFuga;
uniform float uEsc;
vec4 projeta(vec3 q) {
  float w = 1.0 - q.z / 12.0;
  vec2 c = vec2(uFuga.x / uTela.x * 2.0 - 1.0, 1.0 - uFuga.y / uTela.y * 2.0);
  return vec4(c * w + q.xy * uEsc * 2.0 / uTela, -q.z / 14.0, w);
}`,Oe=`
uniform vec3 uLuz;
uniform float uClaro;
const vec3 CAMERA = vec3(0.0, 0.0, 12.0);
float janela(vec3 p, vec3 r, vec3 c, vec3 u, vec3 v, vec2 t, float mole) {
  vec3 n = cross(u, v);
  float e = dot(r, n);
  float d = dot(c - p, n) / (abs(e) < 0.0001 ? 0.0001 : e);
  if (d <= 0.0) return 0.0;
  vec3 h = p + r * d - c;
  vec2 q = abs(vec2(dot(h, u), dot(h, v))) - t;
  float m = mole * (0.6 + d * 0.3);
  return (1.0 - smoothstep(-m, m, q.x)) * (1.0 - smoothstep(-m, m, q.y));
}
vec3 estudio(vec3 p, vec3 r, float mole) {
  // o ambiente: no modo claro a sala inteira é clara
  float alto = r.y * 0.5 + 0.5;
  vec3 c = mix(mix(vec3(0.012, 0.0115, 0.011), vec3(0.075, 0.073, 0.07), alto * alto), mix(vec3(0.34, 0.33, 0.32), vec3(0.86, 0.86, 0.85), alto) * mix(1.0, 0.1, 1.0 - smoothstep(-0.5, 0.35, r.z)), uClaro);
  c += vec3(1.0, 0.97, 0.93) * 2.6 * janela(p, r, vec3(-3.0, 5.4, 3.6), vec3(0.83, 0.46, 0.316), vec3(-0.557, 0.683, 0.473), vec2(2.1, 1.5), mole);
  c += vec3(1.0, 0.98, 0.95) * 2.4 * janela(p, r, vec3(0.5, 5.8, 0.1), vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec2(2.7, 0.85), mole);
  c += vec3(0.86, 0.93, 1.0) * 1.7 * janela(p, r, vec3(5.2, -0.4, 0.3), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.0, 0.0), vec2(0.75, 2.3), mole);
  c += vec3(1.0, 0.95, 0.88) * 1.9 * janela(p, r, vec3(-5.2, 0.7, 0.2), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.0, 0.0), vec2(0.75, 2.4), mole);
  // o chão devolve um pouco de âmbar
  c += vec3(1.0, 0.62, 0.22) * 0.5 * janela(p, r, vec3(0.4, -5.6, 0.2), vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec2(1.7, 0.9), mole);
  // atrás da câmera, bem fraca: é ela que tira o plástico do preto chapado
  c += vec3(0.9, 0.94, 1.0) * 0.42 * janela(p, r, vec3(3.6, 5.2, 10.0), vec3(1.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0), vec2(3.4, 2.8), mole + 0.35);
  // a luz do mouse
  vec3 l = uLuz.xyz;
  vec3 ate = vec3(l.xy, 2.3) - p;
  float fora = length(cross(r, ate));
  float raio = 0.32 + mole * 1.1;
  c += vec3(1.0, 0.95, 0.86) * 2.6 * l.z * step(0.0, dot(r, ate)) * exp(-fora * fora / (2.0 * raio * raio));
  return c;
}
/** Luz que bate de frente, sem reflexo. */
float difusa(vec3 p, vec3 n) {
  float d = mix(0.34, 0.62, uClaro) + 0.62 * max(0.0, dot(n, vec3(-0.334, 0.546, 0.768)));
  vec3 ate = vec3(uLuz.xy, 2.3) - p;
  float l = dot(ate, ate);
  return d + uLuz.z * 0.55 * max(0.0, dot(n, ate / sqrt(l))) / (1.0 + l * 0.22);
}
vec3 fecha(vec3 c) {
  c = mix(c, 1.0 - exp(-c), smoothstep(0.55, 1.5, max(c.r, max(c.g, c.b))));
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}
float acaso(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}`,ke=`#version 300 es
layout(location = 0) in vec3 a;
layout(location = 1) in vec3 n;
layout(location = 2) in float m;
uniform mat3 uGiro;
uniform vec3 uPos;
out vec3 vP, vN, vO;
out float vM;
${J}
void main() {
  vP = uGiro * a + uPos;
  vN = uGiro * n;
  vO = a;
  vM = m;
  gl_Position = projeta(vP);
}`,Ae=`#version 300 es
precision highp float;
in vec3 vP, vN, vO;
in float vM;
out vec4 cor;
${Oe}
void main() {
  vec3 n = normalize(vN);
  vec3 olho = normalize(vP - CAMERA);
  vec3 r = reflect(olho, n);
  float raso = pow(1.0 - clamp(-dot(olho, n), 0.0, 1.0), 5.0);
  vec3 c;
  if (vM < 0.5) {
    // plástico fosco, com um grão bem fino que some de longe
    vec2 g = (abs(vN.z) > abs(vN.x) ? vO.xy : vO.zy) * 104.0;
    float grao = (acaso(floor(g)) - 0.5) * (1.0 - smoothstep(0.35, 0.9, max(fwidth(g.x), fwidth(g.y))));
    c = vec3(0.0128, 0.0124, 0.0119) * difusa(vP, n) * (1.0 + grao * 0.5);
    c += estudio(vP, r, 1.25) * (mix(0.05, 0.026, uClaro) + 0.5 * raso) * (1.0 + grao * 0.35);
  } else if (vM < 1.5) {
    c = estudio(vP, r, 0.32) * mix(vec3(0.7, 0.69, 0.68), vec3(1.0), raso);
  } else if (vM < 2.5) {
    c = vec3(1.0, 0.366, 0.006) * difusa(vP, n) * 0.92 + estudio(vP, r, 0.5) * (0.05 + 0.6 * raso);
  } else if (vM < 3.5) {
    c = estudio(vP, r, 0.5) * mix(vec3(0.44, 0.43, 0.42), vec3(1.0), raso) + 0.006;
  } else {
    c = vec3(0.0035);
  }
  cor = vec4(fecha(c), 1.0);
}`,je=`#version 300 es
precision highp float;
in vec3 vP, vN, vO;
in float vM;
uniform sampler2D uImg;
uniform vec3 uCor;
uniform float uPronta, uLado;
uniform vec2 uFresta;
out vec4 cor;
${Oe}
/** Quanto falta até a beira da janela da moldura, com a meia-lua. */
float dentro(vec2 p) {
  vec2 q = abs(p) - vec2(${z.x}, ${z.y}) + ${V.canto};
  float d = ${V.canto} - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0);
  float lua = (1.0 - length((p + vec2(0.0, ${z.y})) / vec2(${V.lua}, ${V.funda}))) * ${V.funda};
  float h = clamp(0.5 + (lua - d) / 0.12, 0.0, 1.0);
  return mix(d, lua, h) + 0.06 * h * (1.0 - h);
}
void main() {
  vec3 n = normalize(vN);
  vec2 p = vec2(vO.x * uLado, vO.y - (${z.centro}));
  vec2 uv = vec2(p.x / ${z.x*2} + 0.5, 0.5 - p.y / ${z.y*2});
  vec3 c = mix(uCor, texture(uImg, uv, -0.6).rgb, uPronta);
  c = pow(c, vec3(2.2));
  // de frente, o papel sai com a cor dele; de lado, escurece
  float luz = 0.38 + 0.62 * clamp(dot(n, vec3(-0.18, 0.3, 0.937)) / 0.937, 0.0, 1.06);
  vec3 ate = vec3(uLuz.xy, 2.3) - vP;
  float l = dot(ate, ate);
  luz += uLuz.z * 0.1 * max(0.0, dot(n, ate / sqrt(l))) / (1.0 + l * 0.12);
  // a moldura faz sombra na beira do papel
  float beira = dentro(p);
  luz *= 1.0 - 0.34 * exp(-max(beira, 0.0) / 0.045);
  luz *= mix(0.55, 1.0, smoothstep(-0.03, 0.05, dentro(p + uFresta)));
  c *= luz;
  // a capa transparente, por cima, abaulada de leve
  vec3 olho = normalize(vP - CAMERA);
  vec3 nc = normalize(n + (vP - vec3(vP.xy - p, vP.z)) * vec3(0.012, 0.008, 0.0));
  vec3 r = reflect(olho, nc);
  float raso = pow(1.0 - clamp(-dot(olho, nc), 0.0, 1.0), 5.0);
  vec3 sala = estudio(vP, r, 0.07);
  c += max(sala - mix(0.0, 0.7, uClaro), 0.0) * (0.055 + 0.7 * raso) * smoothstep(0.0, 0.03, beira);
  cor = vec4(fecha(c), 1.0);
}`,Me=`#version 300 es
layout(location = 0) in vec3 c;
layout(location = 1) in vec3 l;
layout(location = 2) in vec3 n;
layout(location = 3) in vec2 t;
uniform float uSombra;
out vec3 vP, vN;
out vec2 vT;
${J}
void main() {
  vec3 q = c + l * t.x * ${De} * (1.0 + uSombra * 1.9);
  if (uSombra > 0.0) q = vec3(q.xy + vec2(${Ee[0]}, ${Ee[1]}) * (q.z + ${Te}), -${Te});
  vP = q;
  vN = n;
  vT = t;
  gl_Position = projeta(q);
}`,Ne=`#version 300 es
precision highp float;
in vec3 vP, vN;
in vec2 vT;
uniform sampler2D uImg;
uniform float uSombra, uPronta, uComprida;
uniform float uDensa;
out vec4 cor;
${Oe}
void main() {
  if (uSombra > 0.0) {
    float e = 1.0 - smoothstep(0.0, 1.0, abs(vT.x));
    cor = vec4(0.0, 0.0, 0.0, e * e * uDensa * smoothstep(0.0, 0.7, vT.y));
    return;
  }
  vec3 n = normalize(vN);
  vec3 olho = normalize(vP - CAMERA);
  if (dot(n, olho) > 0.0) n = -n;
  float lado = vT.x;
  // tecido: a trama corre na diagonal e a borda tem uma costura
  vec2 fio = vec2(lado * ${De} * 46.0, vT.y * 46.0);
  float nitido = 1.0 - smoothstep(0.35, 0.8, max(fwidth(fio.x), fwidth(fio.y)));
  float trama = sin((fio.x + fio.y) * 6.283) * 0.5 * nitido;
  n = normalize(n + vec3(trama * 0.1, lado * 0.04, 0.0));
  vec2 uv = vec2(lado * 0.5 + 0.5, 1.0 - vT.y / uComprida);
  vec3 c = mix(vec3(0.082, 0.075, 0.067), texture(uImg, uv, -0.5).rgb, uPronta);
  c = pow(c, vec3(2.2)) * (1.1 + trama * 0.34);
  float borda = abs(lado);
  c *= 1.0 - 0.5 * smoothstep(0.9, 1.0, borda) - 0.32 * (1.0 - smoothstep(0.0, 0.03, abs(borda - 0.86)));
  c *= difusa(vP, n) * 1.15;
  // brilho de poliéster, sempre macio
  c += estudio(vP, reflect(olho, n), 1.6) * (mix(0.026, 0.012, uClaro) + 0.25 * pow(1.0 - clamp(-dot(olho, n), 0.0, 1.0), 4.0)) * (1.0 + trama * 0.5);
  // perto da presilha uma tira cobre a outra
  c *= 0.55 + 0.45 * smoothstep(0.05, 0.5, vT.y);
  cor = vec4(fecha(c), 1.0);
}`,Y=`#version 300 es
uniform vec2 uCentro, uEixo, uMeia;
uniform float uMole;
out vec2 vQ;
${J}
void main() {
  vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vQ = k * (uMeia + uMole * 2.6);
  gl_Position = projeta(vec3(uCentro + vec2(uEixo.y, -uEixo.x) * vQ.x + uEixo * vQ.y, -${Te}));
}`,Pe=`#version 300 es
precision highp float;
in vec2 vQ;
uniform vec2 uMeia;
uniform float uMole, uDensa;
out vec4 cor;
void main() {
  vec2 q = abs(vQ) - uMeia + min(${B.canto}, uMeia.x);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - min(${B.canto}, uMeia.x);
  // uma sombra curta e uma larga, somadas; o acaso tira as faixas do escuro
  float s = 0.55 * (1.0 - smoothstep(-uMole, uMole, d)) + 0.45 * (1.0 - smoothstep(-uMole * 2.2, uMole * 2.4, d));
  float a = s * uDensa + (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) - 0.5) / 255.0;
  cor = vec4(0.0, 0.0, 0.0, max(a, 0.0) * step(0.002, s));
}`;function Fe(e,t){let[n,r,i]=e,[a,o,s]=[-i*n,-i*r,1-i*i],c=Math.hypot(a,o,s)||1;[a,o,s]=[a/c,o/c,s/c];let[l,u,d]=[r*s-i*o,i*a-n*s,n*o-r*a],[f,p]=[Math.cos(t),Math.sin(t)];return[l*f-a*p,u*f-o*p,d*f-s*p,n,r,i,a*f+l*p,o*f+u*p,s*f+d*p]}var Ie=e=>e.getContext(`webgl2`,{antialias:!0,alpha:!0,premultipliedAlpha:!0,depth:!0,powerPreference:`high-performance`});async function Le(e){let t=e.canvas,n=e.getExtension(`KHR_parallel_shader_compile`);function r(t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);e.shaderSource(t,a),e.compileShader(t),e.attachShader(r,t)}return e.linkProgram(r),{p:r,u:{}}}let i=r(ke,Ae),a=r(ke,je),o=r(Me,Ne),s=r(Y,Pe),c=[i,a,o,s];if(n)for(let t=0;t<300&&!c.every(t=>e.getProgramParameter(t.p,n.COMPLETION_STATUS_KHR));t++)await new Promise(e=>setTimeout(e,16));for(let t of c){if(!e.getProgramParameter(t.p,e.LINK_STATUS))return e.isContextLost()||console.error(e.getProgramInfoLog(t.p),...e.getAttachedShaders(t.p).map(t=>e.getShaderInfoLog(t))),null;let n=e.getProgramParameter(t.p,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=e.getActiveUniform(t.p,r).name;t.u[n]=e.getUniformLocation(t.p,n)}}function l(t){let n=e.createVertexArray();e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t.v,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.i,e.STATIC_DRAW);for(let[t,n,r]of[[0,3,0],[1,3,12],[2,1,24]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,28,r);return{vao:n,n:t.i.length}}let u=l(be()),d=l(Se()),f=l(Ce()),p=l(we()),m=e=>{let[t,n,r]=[z.x+.01,z.centro,z.z*e],i=[-t,n-z.y-.11,t,n-z.y-.11,-t,n+z.y+.01,t,n+z.y+.01];return l({v:new Float32Array([0,1,2,3].flatMap(t=>[i[t*2],i[t*2+1],r,0,0,e,0])),i:new Uint16Array([0,1,2,2,1,3])})},h=[m(1),m(-1)],g=new Float32Array(1188),_=e.createVertexArray(),v=e.createBuffer();e.bindVertexArray(_),e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferData(e.ARRAY_BUFFER,g.byteLength,e.DYNAMIC_DRAW);for(let[t,n,r]of[[0,3,0],[1,3,12],[2,3,24],[3,2,36]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,44,r);let y=e.createVertexArray();e.bindVertexArray(null),e.clearColor(0,0,0,0),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.depthFunc(e.LEQUAL);let b=e.getExtension(`EXT_texture_filter_anisotropic`);function x(t){let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),{tex:n,cor:t,pronta:0,carregou:!1}}function S(t,n,r=!1){e.bindTexture(e.TEXTURE_2D,t.tex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,r?e.REPEAT:e.CLAMP_TO_EDGE),b&&e.texParameterf(e.TEXTURE_2D,b.TEXTURE_MAX_ANISOTROPY_EXT,8),t.carregou=!0}let C=x([.08,.07,.07]),w=2.3;function T(e){S(C,e,!0),w=e.height/e.width*De*2}let ee=1,E=1,D=1,O=1;function k(e,n){ee=e,E=n,D=Math.min(2,Math.sqrt(44e5/(e*n)))*O,t.width=Math.round(e*D),t.height=Math.round(n*D)}function A(e){O=e,k(ee,E)}function j(t){let{p:n}=t.fisica,[r,i]=t.desloca,a=(e,t)=>n[Math.min(10,Math.max(0,e))*3+t],o=[];for(let e=0;e<=q;e++){let t=(1-e/q)*10,n=Math.min(9,Math.floor(t)),s=t-n;o.push([0,1,2].map(e=>{let[t,o,c,l]=[a(n-1,e),a(n,e),a(n+1,e),a(n+2,e)];return .5*(2*o+(c-t)*s+(2*t-5*o+4*c-l)*s*s+(3*o-t-3*c+l)*s*s*s)+(e===0?r:e===1?i:0)}))}let s=0;for(let e of[-1,1]){let n=0;for(let r=0;r<=q;r++){let i=o[r],[a,c]=[o[Math.max(0,r-1)],o[Math.min(q,r+1)]],[l,u,d]=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=Math.hypot(l,u,d)||1;[l,u,d]=[l/f,u/f,d/f];let p=r/q,m=Math.hypot(l,u)||1,[h,_]=[u/m,-l/m],v=e*(.085+t.abre*p),y=Math.atan(e*t.abre*q*.5/(f*q/2||1)/q),[b,x]=[Math.cos(y),Math.sin(y)],[S,C]=[h*b-l*x,_*b-u*x],w=e*.62*p,[T,ee]=[Math.cos(w),Math.sin(w)],E=[S*T,C*T,ee],[D,O,k]=[l*b+h*x,u*b+_*x,d],A=[E[1]*k-E[2]*O,E[2]*D-E[0]*k,E[0]*O-E[1]*D];r&&(n+=Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2]));for(let t of[-1,1])g.set([i[0]+h*v,i[1]+_*v,i[2]+e*(.014+.05*p),E[0],E[1],E[2],A[0],A[1],A[2],t,n],s),s+=11}}e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferSubData(e.ARRAY_BUFFER,0,g)}function M(n){let{p:r,dir:c,giro:l}=n.fisica,[m,g]=n.desloca,v=e=>[r[e*3]+m,r[e*3+1]+g,r[e*3+2]],b=(e,t)=>{let[n,r]=[v(e),v(t)],i=Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2])||1;return[(r[0]-n[0])/i,(r[1]-n[1])/i,(r[2]-n[2])/i]};j(n),e.viewport(0,0,t.width,t.height),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let x=t=>(e.useProgram(t.p),e.uniform2f(t.u.uTela,ee*n.janela[2],E*n.janela[2]),e.uniform2f(t.u.uFuga,n.fuga[0]-n.janela[0],n.fuga[1]-n.janela[1]),e.uniform1f(t.u.uEsc,n.escala),t.u.uLuz&&e.uniform3f(t.u.uLuz,n.luz[0],n.luz[1],n.luz[2]),t.u.uClaro&&e.uniform1f(t.u.uClaro,n.claro),t.u),S=v(12),T=Fe([-c[0],-c[1],-c[2]],l),D=[0,1,2].map(e=>S[e]+T[3+e]*z.centro);e.disable(e.DEPTH_TEST),e.enable(e.BLEND);let O=.5-.21*n.claro,k=x(o);e.bindVertexArray(_),e.uniform1f(k.uSombra,1),e.uniform1f(k.uDensa,O*.62);for(let t of[0,1])e.drawArrays(e.TRIANGLE_STRIP,t*27*2,54);let A=x(s);e.bindVertexArray(y);let M=D[2]+Te,N=Math.hypot(T[3],T[4])||1,P=[T[3]/N,T[4]/N],te=e=>Math.abs(T[e]*P[1]-T[e+1]*P[0]),F=.13+.12*Math.max(.2,M),I=(t,n,r,i,a)=>{e.uniform2f(A.uCentro,t+Ee[0]*M,n+Ee[1]*M),e.uniform2f(A.uEixo,r[0],r[1]),e.uniform2f(A.uMeia,i[0],i[1]),e.uniform1f(A.uMole,F),e.uniform1f(A.uDensa,a),e.drawArrays(e.TRIANGLE_STRIP,0,4)},[ne,L]=[v(10),b(12,10)];I((ne[0]+S[0])/2,(ne[1]+S[1])/2,L,[.12,.55],O*.55),I(D[0],D[1],P,[B.x*te(0)+B.z*te(6),B.y*N],O),e.enable(e.DEPTH_TEST),e.disable(e.BLEND);let re=T[6]*-D[0]+T[7]*-D[1]+T[8]*(12-D[2])>0?0:1,ie=n.papeis[re],R=x(a);e.uniformMatrix3fv(R.uGiro,!1,T),e.uniform3f(R.uPos,S[0],S[1],S[2]),e.uniform1i(R.uImg,0),e.bindTexture(e.TEXTURE_2D,ie.tex),e.uniform3f(R.uCor,ie.cor[0],ie.cor[1],ie.cor[2]),e.uniform1f(R.uPronta,ie.pronta),e.uniform1f(R.uLado,re?-1:1);let ae=[-.42,.62,.66],oe=[0,1,2].map(e=>T[e*3]*ae[0]+T[e*3+1]*ae[1]+T[e*3+2]*ae[2]),se=Math.max(.35,Math.abs(oe[2]));e.uniform2f(R.uFresta,oe[0]*(re?-1:1)/se*.075,oe[1]/se*.075),e.bindVertexArray(h[re].vao),e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0);let ce=x(i),le=(t,n,r)=>{e.uniformMatrix3fv(ce.uGiro,!1,n),e.uniform3f(ce.uPos,r[0],r[1],r[2]),e.bindVertexArray(t.vao),e.drawElements(e.TRIANGLES,t.n,e.UNSIGNED_SHORT,0)};le(u,T,S),le(f,Fe(b(12,11),l),S),le(d,Fe(b(11,10),Math.sin(l)*.3),v(11)),le(p,Fe(b(10,9),Math.sin(l)*.12),v(10));let ue=x(o);e.bindVertexArray(_),e.uniform1f(ue.uSombra,0),e.uniform1i(ue.uImg,0),e.uniform1f(ue.uPronta,C.pronta),e.uniform1f(ue.uComprida,w),e.bindTexture(e.TEXTURE_2D,C.tex);for(let t of[0,1])e.drawArrays(e.TRIANGLE_STRIP,t*27*2,54);return e.bindVertexArray(null),{M:T,furo:S,lado:re}}function N(){e.viewport(0,0,t.width,t.height),e.bindTexture(e.TEXTURE_2D,C.tex);for(let[t,n,r]of[[o,_,0],[s,y,0],[a,h[0].vao,6],[i,u.vao,6]])e.useProgram(t.p),e.bindVertexArray(n),r?e.drawElements(e.TRIANGLES,r,e.UNSIGNED_SHORT,0):e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.flush()}return{medida:k,afinar:A,aquecer:N,pintar:M,novaTextura:x,porImagem:S,porEstampa:T,estampa:C}}var{en:Re}=e(location.pathname),ze=Object.assign({"../assets/cracha/atendimento.webp":s,"../assets/cracha/bots.webp":c,"../assets/cracha/cordao.webp":l,"../assets/cracha/dev.webp":u,"../assets/cracha/devolucoes.webp":d,"../assets/cracha/en/atendimento.webp":f,"../assets/cracha/en/bots.webp":p,"../assets/cracha/en/dev.webp":m,"../assets/cracha/en/devolucoes.webp":h,"../assets/cracha/en/garantia.webp":g,"../assets/cracha/en/legados.webp":_,"../assets/cracha/en/lojistas.webp":v,"../assets/cracha/en/maquinas.webp":y,"../assets/cracha/en/notas.webp":b,"../assets/cracha/en/painel.webp":x,"../assets/cracha/en/relatorio.webp":S,"../assets/cracha/en/revisao.webp":C,"../assets/cracha/en/suporte.webp":w,"../assets/cracha/en/whatsapp.webp":T,"../assets/cracha/garantia.webp":ee,"../assets/cracha/legados.webp":E,"../assets/cracha/lojistas.webp":D,"../assets/cracha/maquinas.webp":O,"../assets/cracha/moldura-claro.webp":k,"../assets/cracha/moldura.webp":A,"../assets/cracha/notas.webp":j,"../assets/cracha/painel.webp":M,"../assets/cracha/relatorio.webp":N,"../assets/cracha/revisao.webp":P,"../assets/cracha/suporte.webp":te,"../assets/cracha/whatsapp.webp":F}),Be=e=>Re&&ze[`../assets/cracha/en/${e}.webp`]||ze[`../assets/cracha/${e}.webp`],[Ve,X,He]=[[.902,.89,.867],[1,.643,.051],[.086,.078,.071]],Ue={suporte:Ve,notas:Ve,maquinas:Ve,legados:Ve,atendimento:Ve,dev:X,bots:X,relatorio:X,revisao:X,whatsapp:He,devolucoes:He,garantia:He,painel:He,lojistas:He},We=1,Ge=.073,Z=(e,t,n)=>Math.min(n,Math.max(t,e)),Ke=(e,t,n)=>e+(t-e)*n,qe=(e,t,n)=>{let r=Z((n-e)/(t-e),0,1);return r*r*(3-2*r)},Je=e=>Math.abs(e)%2,Ye=e=>new Promise(t=>setTimeout(t,e)),Xe=(e,t)=>{let n=11/30;return Math.max(0,t-(e<n?15*e*e:5.5*n+11*(e-n)))};async function Ze(e){try{return await createImageBitmap(await(await fetch(e)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{let t=new Image;return t.src=e,await t.decode(),t}}var Qe=class{k;c;p=0;v=0;alvo=0;constructor(e,t){this.k=e,this.c=t}anda(e,t=6e-4){return this.v+=((this.alvo-this.p)*this.k-this.v*this.c)*e,this.p+=this.v*e,Math.abs(this.alvo-this.p)>t||Math.abs(this.v)>t*8||(this.p=this.alvo,this.v=0,!1)}};function Q(e){let s=t=>e.querySelector(t),c=t=>[...e.querySelectorAll(t)],l=s(`.gs-trilho`),u=s(`.gs-estagio`),d=s(`.gs-tela`),f=s(`.gs-regua`),p=s(`.gs-hoje`),m=s(`.gs-desce`);m.addEventListener(`animationend`,()=>setTimeout(()=>m.classList.add(`chama`),900),{once:!0});let h=s(`.gs-textos`),g=s(`.gs-janela`),_=s(`.gs-filme`),v=s(`.gs-anos`),y=s(`.gs-cola`),b=s(`.gs-lista`),x=[...b.children],S=c(`.gs-ano`),C=[`dev`,...[...S,...x].map(e=>e.dataset.papel),`dev`],w=S.length,T=1+w,ee=C.length-1,E=matchMedia(`(min-width: 30rem) and (min-aspect-ratio: 112/100)`),D=matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=`WebGL2RenderingContext`in window,k=()=>e.classList.contains(`viva`);function A(){e.classList.toggle(`viva`,O&&!D),e.classList.toggle(`calma`,!O||D),e.classList.toggle(`sem-gl`,!O)}A();let j=1,M=1,N=!0,P=0,te=0,F={s:1,dura:1},I=1,ne=[0,0],L=[],re=[],ie=1/0,R={x:0,furo:0,esc:100},ae=R,oe=S.map(e=>[...e.querySelectorAll(`p`)]),se=c(`.gs-dezena i`),ce=S.map((e,t)=>S.slice(0,t+1).filter(e=>e.querySelector(`h2`)).length-1),le=oe.map(()=>[]),ue=Array.from({length:10},(e,t)=>new Qe(150-t*8,20-t*.7));function de(e){let t=e=>Object.assign(document.createElement(`span`),{textContent:e}),n=(e.dataset.texto??=e.textContent.trim()).split(/\s+/);if(!k())return e.textContent=e.dataset.texto,[];let r=n.map(t);e.replaceChildren(...r.flatMap((e,t)=>t?[` `,e]:[e]));let i=[],a=-9;r.forEach((e,t)=>{e.offsetTop>a+3&&(i.push([]),a=e.offsetTop),i.at(-1).push(n[t])});let o=i.map(e=>t(e.join(` `)));return e.replaceChildren(...o.map(e=>{let t=document.createElement(`span`);return t.className=`gs-linha`,t.append(e),t})),o}let fe=c(`.gs-dito`),pe=fe[0]?.parentElement,V=S.findIndex(e=>e.contains(pe))+1,H=[],_e=0,ve=0,U=!1;function W(){if(!pe)return;let e=k()?Number(getComputedStyle(pe).getPropertyValue(`--vagas`)):fe.length;H.length!==e&&(H=Array.from({length:e},(e,t)=>t)),fe.forEach((t,n)=>{t.style.gridRow=k()?String(n%e+1):``,t.classList.toggle(`na-vez`,H.includes(n))})}function G(){let e=_e++%H.length,[t,n]=[fe[H[e]],fe[H[e]=(H[e]+H.length)%fe.length]],r=(e,t)=>[...e.querySelectorAll(`.gs-linha > span`)].map((e,n)=>e.animate({transform:t},{duration:640,delay:n*50,easing:`cubic-bezier(0.3, 0.7, 0.2, 1)`,fill:`both`}));t.classList.replace(`na-vez`,`saindo`),n.classList.add(`na-vez`);let[i,a]=[r(t,[`none`,`translateY(-128%)`]),r(n,[`translateY(128%)`,`none`])];Promise.all([...i,...a].map(e=>e.finished)).then(()=>{t.classList.remove(`saindo`);for(let e of[...i,...a])e.cancel()},()=>t.classList.remove(`saindo`))}function ye(){clearTimeout(ve),J===V&&k()&&rt&&!U&&!document.hidden&&(ve=window.setTimeout(()=>{G(),ye()},H.length>1?2200:3600))}for(let[e,t]of[[`pointerenter`,!0],[`pointerleave`,!1],[`pointercancel`,!1]])pe?.addEventListener(e,()=>{U=t,ye()});document.addEventListener(`visibilitychange`,ye);let be=[...s(`.gs-partes`).querySelectorAll(`a`)],xe=be.map(e=>Number(e.dataset.parada)),K=null;function Se(){let t=u.clientHeight;[j,M,N]=[u.clientWidth,f.offsetHeight,E.matches];let n=e=>e.getBoundingClientRect().top+scrollY-P;P=e.getBoundingClientRect().top+scrollY;let r=document.querySelector(`.menu`).getBoundingClientRect().bottom,i=B.x*2;if(N){let e=M*.915,t=Math.min((e-r)/(.62+he.topo+ge),j*.36/i);R=ae={x:parseFloat(getComputedStyle(h).paddingLeft)*2+_.offsetWidth+j*.012+i/2*t,furo:e-ge*t,esc:t}}else{let e=n(p)-M*.03,t=Math.min((e-r)/(.6+he.topo+ge+Ge),j*(j>760?.62:.76)/i);R={x:j/2,furo:e-(ge+Ge)*t,esc:t};let a=M*.495,o=Math.min((a-r)/(.25+he.topo+ge),j*.7/i);ae={x:j/2,furo:a-ge*o,esc:o}}if(W(),le=oe.map(e=>e.flatMap(de)),k()&&!N){let e=M-parseFloat(getComputedStyle(g).top);I=Math.max(1,_.offsetHeight-e),F.dura=M*.43*w,h.style.height=`${F.dura+I+g.offsetHeight}px`,F.s=n(h)-parseFloat(getComputedStyle(g).top);let t=_.getBoundingClientRect().top;L=x.map(e=>e.getBoundingClientRect().top-t),ne=[e*.52,L.at(-1)-I+x.at(-1).offsetHeight*.4]}else h.style.height=``,_.style.transform=``,F.s=n(v),F.dura=Math.max(1,v.offsetHeight-y.offsetHeight),ne=[M*.6,M*.6],L=x.map(n);re=S.map(e=>n(e.querySelector(`h2, .gs-fala`))-M*.5),ie=N?e.offsetHeight-M*.55:1/0,te=l.offsetHeight-t,[Ce.w,Ce.h]=[Math.min(j,Math.ceil(5.7*R.esc)),Math.min(t,Math.ceil(R.furo+(ge+1.05)*R.esc))],d.style.width=`${Ce.w}px`,d.style.height=`${Ce.h}px`,K?.medida(Ce.w,Ce.h)}let Ce={w:1,h:1};function we(){let{fuga:e,escala:t,desloca:n}=X,[r,i]=Y.dir,a=r=>e[0]+(Y.p[r*3]+n[0])*t,[o,s]=[a(12)-r*z.centro*t,e[1]-(Y.p[37]+n[1]-i*z.centro)*t],[c,l]=[(Math.abs(i)*1.65+Math.abs(r)*2.25+.75)*t,(Math.abs(i)*2.25+Math.abs(r)*1.65+1)*t],[u,f]=[Math.min(a(0)-.9*t,o-c),Math.max(a(0)+1.1*t,o+c+.2*t)],p=Math.max(1,Math.min(j,f-u)/Ce.w,Math.min(M*1.1,s+l)/Ce.h),m=Math.round(Z((u+f-Ce.w*p)/2,0,Math.max(0,j-Ce.w*p)));X.janela=[m,0,p],d.style.transform=`translate(${m}px,0)${p>1?` scale(${p.toFixed(4)})`:``}`}let Te=e=>Z(e-F.s-F.dura,0,I);function Ee(e){if(e>ie)return ee;let t=k()&&!N?Te(e):e,n=Ke(ne[0],ne[1],t/I);for(let e=x.length-1;e>=0;e--)if(L[e]-t<n)return e+T;for(let t=w-1;t>=0;t--)if(e>(k()?t?F.s+F.dura*t/w:F.s-M*.42:re[t]))return t+1;return 0}function De(t){if(t===ee)return e.offsetHeight-M*.2;if(!t)return 0;if(t<T)return k()?F.s+F.dura*(t-.5)/w:re[t-1]+M*.3;let n=L[t-T]+x[t-T].offsetHeight*.45-ne[0];return N?n:F.s+F.dura+n/(1+(ne[1]-ne[0])/I)}let q=-1,J=0;b.addEventListener(`pointerover`,e=>{e.pointerType!==`touch`&&(q=x.findIndex(t=>t.contains(e.target)),$())}),b.addEventListener(`pointerleave`,()=>{q=-1,$()});function Oe(){ye(),b.classList.toggle(`com`,J>=T&&J<ee),x.forEach((e,t)=>e.classList.toggle(`na-vez`,t===J-T))}let ke=-1;function Ae(t){let n=xe.map(e=>e?De(e)-M*.12:0),r=n.length-1;for(;r&&t<n[r];)r--;let i=n[r+1]??e.offsetHeight-M,a=Math.round((r+Z((t-n[r])/Math.max(1,i-n[r]),0,1))*500)/500;a!==ke&&(Math.floor(a)!==Math.floor(ke)&&be.forEach((e,t)=>t===r?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)),ke=a,e.style.setProperty(`--lido`,String(a/be.length)))}for(let t of e.querySelectorAll(`[data-parada]`))t.addEventListener(`click`,e=>{e.preventDefault(),scrollTo({top:P+De(Number(t.dataset.parada)),behavior:D?`instant`:`smooth`})});let je=new Map,Me=new Map,Ne=0,Y=me(3);async function Pe(){for(let e=0;e<40&&nt&&Math.abs(Y.vGiro)>1.2;e++)await Ye(50)}function Fe(e){return Me.has(e)||Me.set(e,Ze(Be(e)).then(async t=>{await Pe(),K.porImagem(je.get(e),t),`close`in t&&t.close(),$()})),Me.get(e).catch(()=>{})}let Re=[`dev`,`suporte`],ze=0;function Ve(e,t){if(Fe(e),Re[Je(ze)]===e)return;let n=Math.round(Y.giro/Math.PI);Re[Je(n)]===e?ze=n:(Re[Je(n+1)]=e,ze=n+t)}let X={fuga:[0,0],escala:100,desloca:[0,0],fisica:Y,papeis:[],luz:[0,0,0],claro:0,abre:.46,janela:[0,0,1]},Q={x:0,y:0,x0:0,y0:0,vx:0,vy:0,dentro:!1},$e={x:0,y:0};function et(e,t){let[n,r]=[(e-$e.x)/X.escala,(t-$e.y)/X.escala],i=Math.hypot(Math.max(0,Math.abs(n)-B.x),Math.max(0,Math.abs(r)-B.y));return[Z(n/B.x,-1,1),Z(r/B.y,-1,1),1-qe(0,.7,i)]}let tt=e=>1-qe(.05,.11,Y.balanco(e)),nt=!1,rt=!0,it=!1,at=0,ot=0,st=0,ct=0,lt=0,ut=-1,dt={x:0,y:0,tela:{x:0,y:0}};function $(){!it&&rt&&k()&&(it=!0,at=0,requestAnimationFrame(ht))}function ft(e){let t=N?qe(.04,.94,e/F.s):qe(0,1,e/F.s),n=Ke(R.esc,ae.esc,t);return{x:Ke(R.x,ae.x,t),furo:Ke(R.furo,ae.furo,t),esc:n,cima:-1*n}}function pt(e){let{x:t,furo:n,esc:r,cima:i}=ft(e);return X.escala=r,X.fuga=[t,n-z.centro*r],X.claro=Ne,{x:t,cima:i,esc:r,fita:(n-i)/r}}let mt=i(e=>K?.afinar(e),$);function ht(e){if(!rt||!k()){it=!1;return}mt.comeca(e,at);let t=at?Z((e-at)/1e3,.001,.034):1/120;at||(ct=scrollY),at=e;let n=scrollY-P;lt+=((scrollY-ct)/t-lt)*(1-Math.exp(-t*14)),ct=scrollY;let r=Math.abs(lt)>6;if(!N){let e=Math.round(Te(n)*2)/2;e!==ut&&(_.style.transform=`translate3d(0,${-(ut=e)}px,0)`)}Ae(n);let i=q>=0?q+T:Ee(n);i!==J&&(nt&&Ve(C[i],i>J?1:-1),J=i,Oe());let a=!1;ue.forEach((e,n)=>{e.alvo=gt(n),(e.p!==e.alvo||e.v)&&(a=e.anda(t)||!0)}),a&&_t(),r=a||r,nt&&(r=vt(n,t)||r),r?requestAnimationFrame(ht):it=!1,mt.acaba(r)}function gt(e){let t=Z(J-1,0,w-1);return e?t:ce[t]}function _t(){let e=(e,t)=>{e.style.transform=Math.abs(t)<.05?``:`translateY(${t.toFixed(2)}%)`};se.forEach((t,n)=>e(t,(n-ue[0].p)*128)),le.forEach((t,n)=>t.forEach((t,r)=>e(t,(n-ue[Math.min(9,r+1)].p)*128)))}function vt(e,t){let n=!1,{x:r,cima:i,esc:a,fita:o}=pt(e),s=Math.min(0,te-e),c=o-Y.comprimento,l=Z(c,-4.5*t,4.5*t);l!==c&&Y.esticar(o-l),Y.comprimento=o;let[u,d]=[(r-dt.tela.x)/a,(dt.tela.y-i-s*.45)/a];dt.tela={x:r,y:i+s*.45};let f=14*t,[p,m]=[Z(u,-f,f),Z(d,-f,f)];(p!==u||m!==d)&&Y.levar(u-p,d-m),dt.x+=u,dt.y+=d;let h=0;st&&(ot+=t,h=Xe(ot,st),h||(st=0)),Y.ancora(dt.x,dt.y+h);let g=0,_=(e-F.s)/F.dura*w,v=_-Z(Math.round(_),1,w-1);J&&J<T&&Math.abs(v)<.5&&(g=Math.sign(-v)*.62*(1-2*Math.abs(v))**2);let[y,b,x]=[-.1,0,Z(lt/a/12,-1,1)*3.4],S=X.luz,C=0;if(Q.dentro){let e=1-Math.exp(-t*18);Q.vx+=(Z((Q.x-Q.x0)/t,-3e3,3e3)-Q.vx)*e,Q.vy+=(Z((Q.y-Q.y0)/t,-3e3,3e3)-Q.vy)*e,[Q.x0,Q.y0]=[Q.x,Q.y];let[r,i,o]=et(Q.x,Q.y);y=Ke(y,r*.12,o),b=Z(Q.vx/a*.85,-11,11)*o*tt(0),x-=(i*2.6+Z(Q.vy/a*.4,-6,6)*tt(2))*o,C=1,Math.abs(Q.vx)+Math.abs(Q.vy)>5&&(n=!0)}if(C){let e=S[2]<.02?1:1-Math.exp(-t*16),[r,i]=[(Q.x-X.fuga[0])/a,(X.fuga[1]-Q.y+s)/a];Math.abs(r-S[0])+Math.abs(i-S[1])>.01&&(n=!0),S[0]+=(r-S[0])*e,S[1]+=(i-S[1])*e}Math.abs(C-S[2])>.004?(S[2]+=(C-S[2])*(1-Math.exp(-t*5)),n=!0):S[2]=C;let ee=1-Math.exp(-t*7);[b,x].forEach((e,t)=>{Math.abs(e-Y.vento[t])>.02&&(n=!0),Y.vento[t]+=(e-Y.vento[t])*ee}),Y.alvoGiro=ze*Math.PI+g+y,n=Y.anda(t)||n||!!st;for(let e of[...je.values(),K.estampa])e.carregou&&e.pronta!==1&&(e.pronta=Math.min(1,e.pronta+t*5),n=!0);let[E,D]=[Y.p[0],Y.p[1]-h];X.desloca=[(r-X.fuga[0])/a-E,(X.fuga[1]-i)/a-D],X.papeis=[je.get(Re[0]),je.get(Re[1])],we();let{M:O,furo:k}=K.pintar(X),A=[0,1,2].map(e=>k[e]+O[3+e]*(z.centro+.12)),j=1-A[2]/12;return $e.x=X.fuga[0]+A[0]*a/j,$e.y=X.fuga[1]-A[1]*a/j+s,n}function yt(){addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(Q.dentro||([Q.x0,Q.y0,Q.vx,Q.vy]=[e.clientX,e.clientY,0,0]),[Q.x,Q.y,Q.dentro]=[e.clientX,e.clientY,!0],$())}),document.documentElement.addEventListener(`pointerleave`,()=>{Q.dentro=!1,$()}),addEventListener(`mousedown`,e=>{rt&&k()&&et(e.clientX,e.clientY)[2]===1&&e.preventDefault()}),a((e,t)=>{if(!rt||!k())return;let[n,,r]=et(e,t);r===1&&Y.empurrar(-n*1.6*tt(0),-1.7*tt(2),n*1.6),$()})}function bt(){let t=s(`.gs-parado img`),[n,r]=[``,-1],i=async()=>{let{x:i,furo:a,esc:o}=r?ae:R;if(!K){t.src=Be(n);for(let[t,n]of Object.entries({"--x":i,"--y":a,"--esc":o}))e.style.setProperty(t,`${n}px`);e.style.setProperty(`--folha`,`rgb(${(n===`dev`?He:Ue[n]).map(e=>Math.round(e*255))})`);return}let s=n;if(await Promise.all([Fe(s),wt()]),s!==n)return;let c=je.get(s);c.pronta=K.estampa.pronta=1,Object.assign(X,{escala:o,fuga:[i,a-z.centro*o],claro:Ne,papeis:[c,c]}),Y.comprimento=a/o+We,Y.ancora(0,0),Y.assentar(-.16),X.desloca=[0,X.fuga[1]/o+We],we(),K.pintar(X)};xt=()=>{let e=scrollY-P;Ae(e);let t=N?q>=0?q+T:Ee(e):0,a=N&&e>F.s*.6?1:0;if(t!==J&&(J=t,Oe()),C[t]===n&&a===r)return;let o=r>=0&&a!==r;if([n,r]=[C[t],a],!o)return void i();u.classList.add(`gs-muda`),setTimeout(()=>i().then(()=>u.classList.remove(`gs-muda`)),200)},St=()=>{n=``,xt()},addEventListener(`scroll`,()=>xt(),{passive:!0}),b.addEventListener(`pointerover`,()=>xt()),b.addEventListener(`pointerleave`,()=>xt()),St()}let xt=()=>{},St=()=>{},Ct=null,wt=()=>(Ct??=Ze(Be(`cordao`)).then(e=>{K.porEstampa(e),$()})).catch(()=>{});function Tt(){O=!1,K=null,A();for(let e of se)e.style.transform=``;Se(),bt()}async function Et(){if(Se(),Oe(),!O)return;await n;let e=Ie(d);if(K=e&&await Le(e),K){d.addEventListener(`webglcontextlost`,Tt,{once:!0});for(let e of C)je.set(e,K.novaTextura(Ue[e]));Se(),K.aquecer()}}async function Dt(){if(!K)return Tt();if(!k())return bt();J=Ee(scrollY-P),Oe(),ue.forEach((e,t)=>e.p=e.alvo=gt(t)),_t(),Re[0]=C[J],Re[1]=C[J?J-1:1],await Promise.all([Promise.race([Promise.all([Fe(Re[0]),wt()]),Ye(2600)]),t()]);let e=scrollY-P,{x:n,cima:r,esc:i,fita:a}=pt(e);Y.comprimento=a,dt.tela={x:n,y:r+Math.min(0,te-e)*.45},J!==Ee(e)&&(Re[0]=C[J=Ee(e)]),e<M*.6?(st=(X.fuga[1]+(ge+z.centro)*i)/i+.5,Y.ancora(0,st),Y.soltarEm(N?.3:.17,-1.3,0)):Y.assentar(0),nt=!0,yt(),$();for(let e of C)await Ye(120),await Fe(e)}addEventListener(`scroll`,$,{passive:!0}),new IntersectionObserver(e=>{rt=e[e.length-1].isIntersecting,ye(),$()}).observe(u),o(e=>{Ne=e,$(),St()});let Ot=-1;E.addEventListener(`change`,()=>Ot=rt&&k()&&ct-P>F.s*.7?J:-1);let kt=``;new ResizeObserver(()=>{let e=`${u.clientWidth}x${u.clientHeight}x${f.offsetHeight}`;if(!kt||e===kt)return void(kt=e);kt=e,Se(),Ot>=0&&scrollTo({top:P+De(Ot),behavior:`instant`}),[Ot,ct,lt]=[-1,scrollY,0];let{x:t,cima:n}=ft(scrollY-P);dt.tela={x:t,y:n+Math.min(0,te-scrollY+P)*.45},ut=-1,_t(),$(),St()}).observe(u),Se();let At=document.fonts.ready.then(Et);r(At),At.then(Dt,Tt)}Q(document.querySelector(`.gs`));