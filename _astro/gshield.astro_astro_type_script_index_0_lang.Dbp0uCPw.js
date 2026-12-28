import{n as e}from"./idioma.2Bg6S8Fd.js";import{n as t,t as n}from"./aparece.C-gjKY7d.js";import{a as r,r as i,t as a}from"./folego.B9HbDDgY.js";import{t as o}from"./folha.C0fDgbXi.js";import{t as s}from"./fundo.SRBkgNBr.js";import{t as c}from"./tema.1pAT-eKm.js";var l=`/_astro/atendimento.CZlEidYf.webp`,u=`/_astro/bots.LNKTzoyF.webp`,d=`/_astro/cordao.CA_bCMA_.webp`,f=`/_astro/dev.CA2Fzu4B.webp`,p=`/_astro/devolucoes.DnNHOED-.webp`,m=`/_astro/atendimento.DX4ugu97.webp`,h=`/_astro/bots.DcLzJEJk.webp`,g=`/_astro/dev.HRk480QC.webp`,_=`/_astro/devolucoes.BvifH2pw.webp`,v=`/_astro/lojistas.DRpcHhJT.webp`,y=`/_astro/painel.D4Yfp1_r.webp`,b=`/_astro/revisao.CjOGBqKM.webp`,x=`/_astro/suporte.CJRwv-dm.webp`,S=`/_astro/telas.DQ2Inj58.webp`,C=`/_astro/whatsapp.CX_XP4_l.webp`,w=`/_astro/lojistas.vxOGBIcT.webp`,T=`/_astro/moldura-claro.BPFnA8Cy.webp`,E=`/_astro/moldura.s-_gA3be.webp`,D=`/_astro/painel.DdYqnurt.webp`,ee=`/_astro/revisao.NSvyWNgJ.webp`,te=`/_astro/suporte.z8YTn-At.webp`,O=`/_astro/telas.-6FqVfBw.webp`,k=`/_astro/whatsapp.C5u3yQHf.webp`,A=1/240,j=30,M=12,N=13,P=3.258,[ne,F]=[.297,.703],[I,re]=[1/ne,1/F],L=540,[ie,ae]=[8,24],R=38,oe=6.2,se=(e,t,n)=>Math.min(n,Math.max(t,e));function ce(e){let t=new Float64Array(42),n=new Float64Array(42),r=[0,0],i=0,a=0,o={p:t,dir:[0,-1,0],giro:0,vGiro:0,alvoGiro:0,comprimento:e,vento:[0,0],ancora(e,t){r[0]=e,r[1]=t},levar(e,i){for(let r of[t,n])for(let t=0;t<42;t+=3)r[t]+=e,r[t+1]+=i;r[0]+=e,r[1]+=i},esticar(e){let r=e/o.comprimento-1;o.comprimento=e;for(let e of[t,n]){let t=[0,1,2].map(t=>(e[36+t]-e[t])*r);for(let n=1;n<14;n++)for(let i=0;i<3;i++)e[n*3+i]+=n<M?(e[n*3+i]-e[i])*r:t[i]}},assentar(e=o.alvoGiro){s(0,j/L),n.set(t),o.giro=e,o.vGiro=0,i=0,c()},soltarEm(e,r,i){s(e,0),n.set(t);for(let e=0;e<14;e++)n[e*3+1]+=i*A;o.giro=r,o.vGiro=0,a=0,c()},empurrar(e,t,r){n[39]-=e*A,n[41]-=t*A,o.vGiro+=r,a=0},balanco(e){let[r,i]=[36+e,39+e];return Math.hypot(o.dir[e],(t[i]-n[i]-t[r]+n[r])/A/P/3)},anda(e){i=Math.min(i+e,.05);let n=Math.floor(i/A);i-=n*A;let[o,s]=[t[0],t[1]];for(let e=1;e<=n;e++)d(o+(r[0]-o)*e/n,s+(r[1]-s)*e/n);return n&&c(),a<24}};function s(e,n){let[i,a]=[Math.sin(e),-Math.cos(e)],s=o.comprimento+n-.9;t[0]=r[0],t[1]=r[1];let c=e=>e<=10?s*e/10:e===11?s+.335:e===M?s+.9:s+.9+P;for(let e=1;e<14;e++)t[e*3]=r[0]+i*c(e),t[e*3+1]=r[1]+a*c(e),t[e*3+2]=0}function c(){let[e,n]=[36,39],r=Math.hypot(t[n]-t[e],t[n+1]-t[e+1],t[n+2]-t[e+2])||1;o.dir=[(t[n]-t[e])/r,(t[n+1]-t[e+1])/r,(t[n+2]-t[e+2])/r]}function l(e,r,i,a){let o=e*3,s=[i,-30,a];for(let e=0;e<3;e++){let i=(t[o+e]-n[o+e])*r;n[o+e]=t[o+e],t[o+e]+=i+s[e]*A*A}}function u(e,n,r,i,a){let[o,s]=[e*3,n*3],[c,l,u]=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],d=Math.sqrt(c*c+l*l+u*u)||1e-6,f=(d-r)/d/(i+a);t[o]+=c*f*i,t[o+1]+=l*f*i,t[o+2]+=u*f*i,t[s]-=c*f*a,t[s+1]-=l*f*a,t[s+2]-=u*f*a}function d(e,i){n[0]=t[0],n[1]=t[1],t[0]=e,t[1]=i;let[s,c]=[36,39],d=1-(.95+3.6/(1+(Math.hypot(t[c]-n[c],t[c+1]-n[c+1],t[c+2]-n[c+2])/A/.7)**2))*A,f=t[s]-n[s];l(M,d,0,0),l(N,d,o.vento[0],o.vento[1]);let[p,m,h]=[t[s]-t[0],t[s+1]-t[1],t[s+2]-t[2]],g=Math.sqrt(p*p+m*m+h*h)||1e-6,_=g-o.comprimento;if(_>0){let e=((t[s]-n[s]-t[0]+n[0])*p+(t[s+1]-n[s+1]-t[1]+n[1])*m+(t[s+2]-n[s+2])*h)/g/A,r=Math.max(0,(L*_*(1+(_/.24)**2)+(e>0?ie:ae)*e)*I)*A*A,i=Math.min(r,_+.02)/g;t[s]-=p*i,t[s+1]-=m*i,t[s+2]-=h*i}u(M,N,P,I,re),t[s+2]-=t[s+2]*.0016,t[c+2]-=t[s+2]*.0016;let v=Math.max(1,g/o.comprimento),y=(o.comprimento-.9)/10*v;for(let e=1;e<M;e++)l(e,1-5*A,0,0);for(let e=0;e<7;e++)for(let e=0;e<M;e++){let t=e<10?y:(e===10?.335:.565)*v;u(e,e+1,t,+!!e,e+1===M?0:1)}let b=(t[s]-n[s]-f)/A/A;o.vGiro+=((o.alvoGiro-o.giro)*R-o.vGiro*oe+se(b,-40,40)*.09*Math.cos(o.giro))*A,o.giro+=o.vGiro*A;let x=Math.max(Math.abs(o.vGiro)*.3,Math.abs(o.alvoGiro-o.giro)*2,Math.abs(r[0]-t[0])*9,Math.abs(r[1]-t[1])*9);for(let e of[s,c])x=Math.max(x,Math.hypot(t[e]-n[e],t[e+1]-n[e+1],t[e+2]-n[e+2])/A);for(let e=3;e<s;e+=3)x=Math.max(x,Math.hypot(t[e]-n[e],t[e+1]-n[e+1])/A/4);a=x<.01?a+1:0}return o}var z={x:1.31,y:1.89,centro:-2.29,z:.032},B={x:1.51,y:2.09,z:.1,canto:.36},V={canto:.26,lua:.135,funda:.088},le={presilha:.9,pino:.565,topo:1.015},ue=B.y-z.centro,de=(e,t,n,r,i=n,a=r)=>[e,t,n,r,i,a];function fe(e,t,n,r,i=[]){let a=[];for(let o=0;o<4;o++){let[s,c]=[o===0||o===3?1:-1,o<2?1:-1];for(let i=0;i<=r;i++){let l=(o+i/r)*Math.PI/2,[u,d]=[Math.cos(l),Math.sin(l)];a.push(de(s*(e-n)+u*n,c*(t-n)+d*n,u,d))}o===2&&a.push(...i)}return a}var pe=class{v=[];i=[];por(e,t,n,r,i,a,o){return this.v.push(e,t,n,r,i,a,o),this.v.length/7-1}volta(e,t,n,r,i,a=0,o=0){let s=this.v.length/7;for(let s of e){let[e,c,l]=r(s);this.por(a+s[0]+s[4]*t,o+s[1]+s[5]*t,n,e,c,l,i)}return s}ligar(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;this.i.push(e+r,t+r,e+i,e+i,t+r,t+i)}}tampar(e,t,n,r,i,a,o){let s=this.por(n,r,i,0,0,a,o);for(let n=0;n<t;n++)this.i.push(s,e+n,e+(n+1)%t)}pronta(){return{v:new Float32Array(this.v),i:new Uint16Array(this.i)}}},H=e=>()=>[0,0,e],U=(e,t)=>n=>[n[2]*e,n[3]*e,t*Math.sqrt(1-e*e)],W=(e=1)=>t=>[t[2]*e,t[3]*e,0];function me(e,t,n,r,i,a){let o=(e,t=!1)=>Array.from({length:24},(n,r)=>{let i=r/24*Math.PI*2,a=t?e/Math.cos(i%(Math.PI/3)-Math.PI/6):e;return de(Math.cos(i)*a,Math.sin(i)*a,Math.cos(i),Math.sin(i))}),[s,c,l]=[o(a),o(a*.8),o(a*.44,!0)],u=e=>i*(r+e),d=(r,i)=>e.ligar(e.volta(r[0],0,u(r[1]),r[2],r[3],t,n),e.volta(i[0],0,u(i[1]),i[2],i[3],t,n),24);d([s,-.002,W(),3],[s,.014,W(),3]),d([s,.014,U(.85,i),3],[c,.026,U(.4,i),3]),d([c,.026,H(i),3],[l,.026,H(i),3]),d([l,.026,W(-1),4],[l,.004,W(-1),4]),e.tampar(e.volta(l,0,u(.004),H(i),4,t,n),24,t,n,u(.004),i,4)}function he(){let e=new pe,{lua:t,funda:n}=V,r=z.centro,i=Array.from({length:13},(e,t)=>Math.PI+(16+t/12*148)*Math.PI/180),a=e=>[-t,-t,...i.map(e=>Math.cos(e)*t),t,t].map(t=>de(t,e,0,-1)),o=[de(-t,-z.y,0,-1,-1,-1),de(-t,-z.y,-1,0,-1,-1),...i.map(e=>{let[r,i]=[Math.cos(e)/t,Math.sin(e)/n],a=Math.hypot(r,i);return de(Math.cos(e)*t,-z.y+Math.sin(e)*n,r/a,i/a)}),de(t,-z.y,1,0,1,-1),de(t,-z.y,0,-1,1,-1)],s=fe(B.x,B.y,B.canto,14,a(-B.y)),c=fe(z.x,z.y,V.canto,14,o),l=s.length,u=B.z,d=.055,f=.034;for(let t of[1,-1]){let n=(n,i,a,o,s)=>e.volta(n,i,t*a,o,s,0,r);e.ligar(n(s,-.055,u,H(t),0),n(c,f,u,H(t),0),l),e.ligar(n(s,-.055,u,U(.36,t),1),n(s,0,u-d,U(.93,t),1),l),e.ligar(n(s,0,u-d,W(),0),n(s,0,.016,W(),0),l),e.ligar(n(s,0,.016,W(),0),n(s,-.012,.012,W(),0),l),e.ligar(n(c,f,u,U(-.45,t),2),n(c,0,u-.034,U(-.88,t),2),l),e.ligar(n(c,0,u-.034,W(-1),0),n(c,0,z.z-.004,W(-1),0),l)}e.ligar(e.volta(s,-.012,.012,W(),2,0,r),e.volta(s,-.012,-.012,W(),2,0,r),l);let p=fe(.46,.25,.17,7),m=fe(.23,.065,.0649,7),h=p.length,[g,_]=[.045,.018];for(let t of[1,-1]){let n=(n,r,i,a)=>e.volta(p,n,t*r,i,a,0,-.03),r=(n,r,i,a)=>e.volta(m,n,t*r,i,a);e.ligar(n(-_,g,H(t),0),r(.03,g,H(t),0),h),e.ligar(n(-_,g,U(.4,t),1),n(0,g-_,U(.92,t),1),h),e.ligar(n(0,g-_,W(),0),n(0,0,W(),0),h),e.ligar(r(.03,g,U(.3,t),3),r(.012,g+.008,H(t),3),h),e.ligar(r(.012,g+.008,H(t),3),r(0,g,U(-.7,t),3),h),e.ligar(r(0,g,W(-1),3),r(0,0,W(-1),3),h)}let v=(B.x-B.canto+(B.canto-d)*Math.SQRT1_2+z.x-V.canto+(V.canto+f)*Math.SQRT1_2)/2,y=(B.y-B.canto+(B.canto-d)*Math.SQRT1_2+z.y-V.canto+(V.canto+f)*Math.SQRT1_2)/2;for(let t of[v,-v])for(let n of[y,-y])for(let i of[1,-1])me(e,t,r+n,u,i,.062);return e.pronta()}function ge(e,t,n,r,i,a){let[o,s]=[30,9],c=e.v.length/7;for(let c=0;c<o;c++){let l=c/o*Math.PI*2,[u,d]=[Math.cos(l),Math.sin(l)],[f,p]=[u*n,d*n+(d>=0?r:-r)];for(let n=0;n<s;n++){let r=n/s*Math.PI*2,[o,c]=[Math.cos(r),Math.sin(r)],l=a?[c,d*o,u*o]:[u*o,d*o,c],m=a?[0,p,f]:[f,p,0];e.por(m[0]+l[0]*i,t+m[1]+l[1]*i,m[2]+l[2]*i,l[0],l[1],l[2],3)}}for(let t=0;t<o;t++)for(let n=0;n<s;n++){let[r,i]=[c+t*s,c+(t+1)%o*s],a=(n+1)%s;e.i.push(r+n,i+n,r+a,r+a,i+n,i+a)}}function _e(e,t,n){for(let r=0;r<t.length-1;r++){let[[i,a],[o,s]]=[t[r],t[r+1]],c=Math.hypot(o-i,s-a)||1,[l,u]=[(s-a)/c,(i-o)/c],d=(t,r)=>{let i=e.v.length/7;for(let i=0;i<20;i++){let a=i/20*Math.PI*2;e.por(Math.cos(a)*t,r,Math.sin(a)*t,Math.cos(a)*l,u,Math.sin(a)*l,n)}return i};e.ligar(d(i,a),d(o,s),20)}}function ve(){let e=new pe;return ge(e,.1175,.0835,.034,.027,!1),e.pronta()}function ye(){let e=new pe;ge(e,.196,.095,.071,.033,!0);let t=(e,t,n,r)=>Array.from({length:7},(e,t)=>(n+(r-n)*t/6)*Math.PI/180).map(n=>[Math.cos(n)*t,e+Math.sin(n)*t]);return _e(e,[...t(.366,.052,-90,38),[.05,.402],[.066,.412],[.07,.424],[.07,.447],[.06,.453],[.06,.459],[.07,.465],[.07,.484],[.062,.495],[.029,.499],[.029,.522],...t(le.pino,.053,-56,90)],3),e.pronta()}function be(){let e=new pe,t=fe(.285,le.topo-le.presilha,.04,5),n=t.length,[r,i]=[.078,.02];for(let a of[1,-1]){let o=(n,r,i,o)=>e.volta(t,n,a*r,i,o);e.tampar(o(-i,r,H(a),0),n,0,0,a*r,a,0),e.ligar(o(-i,r,U(.38,a),1),o(0,r-i,U(.92,a),1),n),e.ligar(o(0,r-i,W(),0),o(0,0,W(),0),n);for(let t of[.19,-.19])me(e,t,0,r,a,.04)}return e.pronta()}var xe=1.05,Se=[.2,-.34],Ce=.175,we=26,Te=`
uniform vec2 uTela, uFuga;
uniform float uEsc;
vec4 projeta(vec3 q) {
  float w = 1.0 - q.z / 12.0;
  vec2 c = vec2(uFuga.x / uTela.x * 2.0 - 1.0, 1.0 - uFuga.y / uTela.y * 2.0);
  return vec4(c * w + q.xy * uEsc * 2.0 / uTela, -q.z / 14.0, w);
}`,Ee=`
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
}`,G=`#version 300 es
layout(location = 0) in vec3 a;
layout(location = 1) in vec3 n;
layout(location = 2) in float m;
uniform mat3 uGiro;
uniform vec3 uPos;
out vec3 vP, vN, vO;
out float vM;
${Te}
void main() {
  vP = uGiro * a + uPos;
  vN = uGiro * n;
  vO = a;
  vM = m;
  gl_Position = projeta(vP);
}`,De=`#version 300 es
precision highp float;
in vec3 vP, vN, vO;
in float vM;
out vec4 cor;
${Ee}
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
}`,K=`#version 300 es
precision highp float;
in vec3 vP, vN, vO;
in float vM;
uniform sampler2D uImg;
uniform vec3 uCor;
uniform float uPronta, uLado;
uniform vec2 uFresta;
out vec4 cor;
${Ee}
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
}`,Oe=`#version 300 es
layout(location = 0) in vec3 c;
layout(location = 1) in vec3 l;
layout(location = 2) in vec3 n;
layout(location = 3) in vec2 t;
uniform float uSombra;
out vec3 vP, vN;
out vec2 vT;
${Te}
void main() {
  vec3 q = c + l * t.x * ${Ce} * (1.0 + uSombra * 1.9);
  if (uSombra > 0.0) q = vec3(q.xy + vec2(${Se[0]}, ${Se[1]}) * (q.z + ${xe}), -${xe});
  vP = q;
  vN = n;
  vT = t;
  gl_Position = projeta(q);
}`,ke=`#version 300 es
precision highp float;
in vec3 vP, vN;
in vec2 vT;
uniform sampler2D uImg;
uniform float uSombra, uPronta, uComprida;
uniform float uDensa;
out vec4 cor;
${Ee}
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
  vec2 fio = vec2(lado * ${Ce} * 46.0, vT.y * 46.0);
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
}`,Ae=`#version 300 es
uniform vec2 uCentro, uEixo, uMeia;
uniform float uMole;
out vec2 vQ;
${Te}
void main() {
  vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vQ = k * (uMeia + uMole * 2.6);
  gl_Position = projeta(vec3(uCentro + vec2(uEixo.y, -uEixo.x) * vQ.x + uEixo * vQ.y, -${xe}));
}`,je=`#version 300 es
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
}`;function Me(e,t){let[n,r,i]=e,[a,o,s]=[-i*n,-i*r,1-i*i],c=Math.hypot(a,o,s)||1;[a,o,s]=[a/c,o/c,s/c];let[l,u,d]=[r*s-i*o,i*a-n*s,n*o-r*a],[f,p]=[Math.cos(t),Math.sin(t)];return[l*f-a*p,u*f-o*p,d*f-s*p,n,r,i,a*f+l*p,o*f+u*p,s*f+d*p]}var Ne=e=>e.getContext(`webgl2`,{antialias:!0,alpha:!0,premultipliedAlpha:!0,depth:!0,powerPreference:`high-performance`});async function Pe(e){let t=e.canvas,n=e.getExtension(`KHR_parallel_shader_compile`);function r(t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);e.shaderSource(t,a),e.compileShader(t),e.attachShader(r,t)}return e.linkProgram(r),{p:r,u:{}}}let a=r(G,De),o=r(G,K),s=r(Oe,ke),c=r(Ae,je),l=[a,o,s,c];if(n)for(let t=0;t<300&&!l.every(t=>e.getProgramParameter(t.p,n.COMPLETION_STATUS_KHR));t++)await new Promise(e=>setTimeout(e,16));for(let t of l){if(!e.getProgramParameter(t.p,e.LINK_STATUS))return e.isContextLost()||console.error(e.getProgramInfoLog(t.p),...e.getAttachedShaders(t.p).map(t=>e.getShaderInfoLog(t))),null;let n=e.getProgramParameter(t.p,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=e.getActiveUniform(t.p,r).name;t.u[n]=e.getUniformLocation(t.p,n)}}function u(t){let n=e.createVertexArray();e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t.v,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.i,e.STATIC_DRAW);for(let[t,n,r]of[[0,3,0],[1,3,12],[2,1,24]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,28,r);return{vao:n,n:t.i.length}}let d=u(he()),f=u(ve()),p=u(ye()),m=u(be()),h=e=>{let[t,n,r]=[z.x+.01,z.centro,z.z*e],i=[-t,n-z.y-.11,t,n-z.y-.11,-t,n+z.y+.01,t,n+z.y+.01];return u({v:new Float32Array([0,1,2,3].flatMap(t=>[i[t*2],i[t*2+1],r,0,0,e,0])),i:new Uint16Array([0,1,2,2,1,3])})},g=[h(1),h(-1)],_=new Float32Array(1188),v=e.createVertexArray(),y=e.createBuffer();e.bindVertexArray(v),e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferData(e.ARRAY_BUFFER,_.byteLength,e.DYNAMIC_DRAW);for(let[t,n,r]of[[0,3,0],[1,3,12],[2,3,24],[3,2,36]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,44,r);let b=e.createVertexArray();e.bindVertexArray(null),e.clearColor(0,0,0,0),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.depthFunc(e.LEQUAL);let x=e.getExtension(`EXT_texture_filter_anisotropic`);function S(t){let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),{tex:n,cor:t,pronta:0,carregou:!1}}function C(t,n,r=!1){e.bindTexture(e.TEXTURE_2D,t.tex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,r?e.REPEAT:e.CLAMP_TO_EDGE),x&&e.texParameterf(e.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8),t.lados=[n.width,n.height],t.carregou=!0}function w(t){t.carregou&&=(t.tex=i(e,t.tex,...t.lados),!1)}let T=S([.08,.07,.07]),E=2.3;function D(e){C(T,e,!0),E=e.height/e.width*Ce*2}let ee=1,te=1,O=1,k=1;function A(e,n){ee=e,te=n,O=Math.min(2,Math.sqrt(44e5/(e*n)))*k,t.width=Math.round(e*O),t.height=Math.round(n*O)}function j(e){k=e,A(ee,te)}function M(t){let{p:n}=t.fisica,[r,i]=t.desloca,a=(e,t)=>n[Math.min(10,Math.max(0,e))*3+t],o=[];for(let e=0;e<=we;e++){let t=(1-e/we)*10,n=Math.min(9,Math.floor(t)),s=t-n;o.push([0,1,2].map(e=>{let[t,o,c,l]=[a(n-1,e),a(n,e),a(n+1,e),a(n+2,e)];return .5*(2*o+(c-t)*s+(2*t-5*o+4*c-l)*s*s+(3*o-t-3*c+l)*s*s*s)+(e===0?r:e===1?i:0)}))}let s=0;for(let e of[-1,1]){let n=0;for(let r=0;r<=we;r++){let i=o[r],[a,c]=[o[Math.max(0,r-1)],o[Math.min(we,r+1)]],[l,u,d]=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=Math.hypot(l,u,d)||1;[l,u,d]=[l/f,u/f,d/f];let p=r/we,m=Math.hypot(l,u)||1,[h,g]=[u/m,-l/m],v=e*(.085+t.abre*p),y=Math.atan(e*t.abre*we*.5/(f*we/2||1)/we),[b,x]=[Math.cos(y),Math.sin(y)],[S,C]=[h*b-l*x,g*b-u*x],w=e*.62*p,[T,E]=[Math.cos(w),Math.sin(w)],D=[S*T,C*T,E],[ee,te,O]=[l*b+h*x,u*b+g*x,d],k=[D[1]*O-D[2]*te,D[2]*ee-D[0]*O,D[0]*te-D[1]*ee];r&&(n+=Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2]));for(let t of[-1,1])_.set([i[0]+h*v,i[1]+g*v,i[2]+e*(.014+.05*p),D[0],D[1],D[2],k[0],k[1],k[2],t,n],s),s+=11}}e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferSubData(e.ARRAY_BUFFER,0,_)}function N(n){let{p:r,dir:i,giro:l}=n.fisica,[u,h]=n.desloca,_=e=>[r[e*3]+u,r[e*3+1]+h,r[e*3+2]],y=(e,t)=>{let[n,r]=[_(e),_(t)],i=Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2])||1;return[(r[0]-n[0])/i,(r[1]-n[1])/i,(r[2]-n[2])/i]};M(n),e.viewport(0,0,t.width,t.height),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let x=t=>(e.useProgram(t.p),e.uniform2f(t.u.uTela,ee*n.janela[2],te*n.janela[2]),e.uniform2f(t.u.uFuga,n.fuga[0]-n.janela[0],n.fuga[1]-n.janela[1]),e.uniform1f(t.u.uEsc,n.escala),t.u.uLuz&&e.uniform3f(t.u.uLuz,n.luz[0],n.luz[1],n.luz[2]),t.u.uClaro&&e.uniform1f(t.u.uClaro,n.claro),t.u),S=_(12),C=Me([-i[0],-i[1],-i[2]],l),w=[0,1,2].map(e=>S[e]+C[3+e]*z.centro);e.disable(e.DEPTH_TEST),e.enable(e.BLEND);let D=.5-.21*n.claro,O=x(s);e.bindVertexArray(v),e.uniform1f(O.uSombra,1),e.uniform1f(O.uDensa,D*.62);for(let t of[0,1])e.drawArrays(e.TRIANGLE_STRIP,t*27*2,54);let k=x(c);e.bindVertexArray(b);let A=w[2]+xe,j=Math.hypot(C[3],C[4])||1,N=[C[3]/j,C[4]/j],P=e=>Math.abs(C[e]*N[1]-C[e+1]*N[0]),ne=.13+.12*Math.max(.2,A),F=(t,n,r,i,a)=>{e.uniform2f(k.uCentro,t+Se[0]*A,n+Se[1]*A),e.uniform2f(k.uEixo,r[0],r[1]),e.uniform2f(k.uMeia,i[0],i[1]),e.uniform1f(k.uMole,ne),e.uniform1f(k.uDensa,a),e.drawArrays(e.TRIANGLE_STRIP,0,4)},[I,re]=[_(10),y(12,10)];F((I[0]+S[0])/2,(I[1]+S[1])/2,re,[.12,.55],D*.55),F(w[0],w[1],N,[B.x*P(0)+B.z*P(6),B.y*j],D),e.enable(e.DEPTH_TEST),e.disable(e.BLEND);let L=C[6]*-w[0]+C[7]*-w[1]+C[8]*(12-w[2])>0?0:1,ie=n.papeis[L],ae=x(o);e.uniformMatrix3fv(ae.uGiro,!1,C),e.uniform3f(ae.uPos,S[0],S[1],S[2]),e.uniform1i(ae.uImg,0),e.bindTexture(e.TEXTURE_2D,ie.tex),e.uniform3f(ae.uCor,ie.cor[0],ie.cor[1],ie.cor[2]),e.uniform1f(ae.uPronta,ie.pronta),e.uniform1f(ae.uLado,L?-1:1);let R=[-.42,.62,.66],oe=[0,1,2].map(e=>C[e*3]*R[0]+C[e*3+1]*R[1]+C[e*3+2]*R[2]),se=Math.max(.35,Math.abs(oe[2]));e.uniform2f(ae.uFresta,oe[0]*(L?-1:1)/se*.075,oe[1]/se*.075),e.bindVertexArray(g[L].vao),e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0);let ce=x(a),V=(t,n,r)=>{e.uniformMatrix3fv(ce.uGiro,!1,n),e.uniform3f(ce.uPos,r[0],r[1],r[2]),e.bindVertexArray(t.vao),e.drawElements(e.TRIANGLES,t.n,e.UNSIGNED_SHORT,0)};V(d,C,S),V(p,Me(y(12,11),l),S),V(f,Me(y(11,10),Math.sin(l)*.3),_(11)),V(m,Me(y(10,9),Math.sin(l)*.12),_(10));let le=x(s);e.bindVertexArray(v),e.uniform1f(le.uSombra,0),e.uniform1i(le.uImg,0),e.uniform1f(le.uPronta,T.pronta),e.uniform1f(le.uComprida,E),e.bindTexture(e.TEXTURE_2D,T.tex);for(let t of[0,1])e.drawArrays(e.TRIANGLE_STRIP,t*27*2,54);return e.bindVertexArray(null),{M:C,furo:S,lado:L}}function P(){e.viewport(0,0,t.width,t.height),e.bindTexture(e.TEXTURE_2D,T.tex);for(let[t,n,r]of[[s,v,0],[c,b,0],[o,g[0].vao,6],[a,d.vao,6]])e.useProgram(t.p),e.bindVertexArray(n),r?e.drawElements(e.TRIANGLES,r,e.UNSIGNED_SHORT,0):e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.flush()}return{medida:A,afinar:j,aquecer:P,pintar:N,novaTextura:S,porImagem:C,guardar:w,porEstampa:D,estampa:T}}var{en:q}=e(location.pathname),Fe=Object.assign({"../assets/cracha/atendimento.webp":l,"../assets/cracha/bots.webp":u,"../assets/cracha/cordao.webp":d,"../assets/cracha/dev.webp":f,"../assets/cracha/devolucoes.webp":p,"../assets/cracha/en/atendimento.webp":m,"../assets/cracha/en/bots.webp":h,"../assets/cracha/en/dev.webp":g,"../assets/cracha/en/devolucoes.webp":_,"../assets/cracha/en/lojistas.webp":v,"../assets/cracha/en/painel.webp":y,"../assets/cracha/en/revisao.webp":b,"../assets/cracha/en/suporte.webp":x,"../assets/cracha/en/telas.webp":S,"../assets/cracha/en/whatsapp.webp":C,"../assets/cracha/lojistas.webp":w,"../assets/cracha/moldura-claro.webp":T,"../assets/cracha/moldura.webp":E,"../assets/cracha/painel.webp":D,"../assets/cracha/revisao.webp":ee,"../assets/cracha/suporte.webp":te,"../assets/cracha/telas.webp":O,"../assets/cracha/whatsapp.webp":k}),Ie=e=>q&&Fe[`../assets/cracha/en/${e}.webp`]||Fe[`../assets/cracha/${e}.webp`],[Le,Re,ze]=[[.902,.89,.867],[1,.643,.051],[.086,.078,.071]],Be={suporte:Le,telas:Le,atendimento:Le,dev:Re,devolucoes:Re,revisao:Re,bots:Re,lojistas:ze,whatsapp:ze,painel:ze},Ve=1,He=.073,J=(e,t,n)=>Math.min(n,Math.max(t,e)),Ue=(e,t,n)=>e+(t-e)*n,We=(e,t,n)=>{let r=J((n-e)/(t-e),0,1);return r*r*(3-2*r)},Ge=e=>Math.abs(e)%2,Ke=e=>new Promise(t=>setTimeout(t,e)),qe=(e,t)=>{let n=11/30;return Math.max(0,t-(e<n?15*e*e:5.5*n+11*(e-n)))};async function Je(e){try{return await createImageBitmap(await(await fetch(e)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{let t=new Image;return t.src=e,await t.decode(),t}}var Ye=class{k;c;p=0;v=0;alvo=0;constructor(e,t){this.k=e,this.c=t}anda(e,t=6e-4){return this.v+=((this.alvo-this.p)*this.k-this.v*this.c)*e,this.p+=this.v*e,Math.abs(this.alvo-this.p)>t||Math.abs(this.v)>t*8||(this.p=this.alvo,this.v=0,!1)}};function Xe(e){let i=t=>e.querySelector(t),l=t=>[...e.querySelectorAll(t)],u=i(`.gs-trilho`),d=i(`.gs-estagio`),f=i(`.gs-tela`),p=i(`.gs-regua`),m=i(`.gs-hoje`),h=i(`.gs-desce`);h.addEventListener(`animationend`,()=>setTimeout(()=>h.classList.add(`chama`),900),{once:!0});let g=i(`.gs-textos`),_=i(`.gs-janela`),v=i(`.gs-filme`),y=i(`.gs-anos`),b=i(`.gs-cola`),x=i(`.gs-lista`),S=[...x.children],C=l(`.gs-ano`),w=[`dev`,...[...C,...S].map(e=>e.dataset.papel),`dev`],T=C.length,E=1+T,D=w.length-1,ee=matchMedia(`(min-width: 30rem) and (min-aspect-ratio: 112/100)`),te=matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=`WebGL2RenderingContext`in window,k=()=>e.classList.contains(`viva`);function A(){e.classList.toggle(`viva`,O&&!te),e.classList.toggle(`calma`,!O||te),e.classList.toggle(`sem-gl`,!O)}A();let j=1,M=1,N=!0,P=0,ne=0,F={s:1,dura:1},I=1,re=[0,0],L=[],ie=[],ae=1/0,R={x:0,furo:0,esc:100},oe=R,se=C.map(e=>[...e.querySelectorAll(`p`)]),V=l(`.gs-dezena i`),de=C.map((e,t)=>C.slice(0,t+1).filter(e=>e.querySelector(`h2`)).length-1),fe=se.map(()=>[]),pe=Array.from({length:10},(e,t)=>new Ye(150-t*8,20-t*.7));function H(e){let t=e=>Object.assign(document.createElement(`span`),{textContent:e}),n=(e.dataset.texto??=e.textContent.trim()).split(/\s+/);if(!k())return e.textContent=e.dataset.texto,[];let r=n.map(t);e.replaceChildren(...r.flatMap((e,t)=>t?[` `,e]:[e]));let i=[],a=-9;r.forEach((e,t)=>{e.offsetTop>a+3&&(i.push([]),a=e.offsetTop),i.at(-1).push(n[t])});let o=i.map(e=>t(e.join(` `)));return e.replaceChildren(...o.map(e=>{let t=document.createElement(`span`);return t.className=`gs-linha`,t.append(e),t})),o}let U=l(`.gs-dito`),W=U[0]?.parentElement,me=C.findIndex(e=>e.contains(W))+1,he=[],ge=0,_e=0,ve=!1;function ye(){if(!W)return;let e=k()?Number(getComputedStyle(W).getPropertyValue(`--vagas`)):U.length;he.length!==e&&(he=Array.from({length:e},(e,t)=>t)),U.forEach((t,n)=>{t.style.gridRow=k()?String(n%e+1):``,t.classList.toggle(`na-vez`,he.includes(n))})}function be(){let e=ge++%he.length,[t,n]=[U[he[e]],U[he[e]=(he[e]+he.length)%U.length]],r=(e,t)=>[...e.querySelectorAll(`.gs-linha > span`)].map((e,n)=>e.animate({transform:t},{duration:640,delay:n*50,easing:`cubic-bezier(0.3, 0.7, 0.2, 1)`,fill:`both`}));t.classList.replace(`na-vez`,`saindo`),n.classList.add(`na-vez`);let[i,a]=[r(t,[`none`,`translateY(-128%)`]),r(n,[`translateY(128%)`,`none`])];Promise.all([...i,...a].map(e=>e.finished)).then(()=>{t.classList.remove(`saindo`);for(let e of[...i,...a])e.cancel()},()=>t.classList.remove(`saindo`))}function xe(){clearTimeout(_e),q===me&&k()&&ut&&!ve&&!document.hidden&&(_e=window.setTimeout(()=>{be(),xe()},he.length>1?2200:3600))}for(let[e,t]of[[`pointerenter`,!0],[`pointerleave`,!1],[`pointercancel`,!1]])W?.addEventListener(e,()=>{ve=t,xe()});document.addEventListener(`visibilitychange`,xe);let Se=m.querySelector(`p`),Ce=[];function we(e,t){let{furo:n,esc:r}=yt(e),i=n+(ue+He)*r,a=!1;for(let{el:n,y:r,perto:o,mola:s}of Ce){let c=r-e-i,l=s.p;if(s.alvo=+(c<o),c<=0?[s.p,s.v]=[1,0]:(s.p!==s.alvo||s.v)&&(a=s.anda(t)||a),s.p===l)continue;let u=J(s.p,0,1);n.style.transform=u?`translateY(${(-115*u).toFixed(2)}%)`:``,n.style.clipPath=u?`inset(${(115*u-15).toFixed(2)}% -1em -0.3em)`:``}return a}let Te=[...i(`.gs-partes`).querySelectorAll(`a`)],Ee=Te.map(e=>Number(e.dataset.parada)),G=null;function De(){let t=d.clientHeight;[j,M,N]=[d.clientWidth,p.offsetHeight,ee.matches];let n=e=>e.getBoundingClientRect().top+scrollY-P;P=e.getBoundingClientRect().top+scrollY;let r=document.querySelector(`.menu`).getBoundingClientRect().bottom,i=B.x*2;if(N){let e=M*.915,t=Math.min((e-r)/(.62+le.topo+ue),j*.36/i);R=oe={x:parseFloat(getComputedStyle(g).paddingLeft)*2+v.offsetWidth+j*.012+i/2*t,furo:e-ue*t,esc:t}}else{let e=n(m)-M*.03,t=Math.min((e-r)/(.6+le.topo+ue+He),j*(j>760?.62:.76)/i);R={x:j/2,furo:e-(ue+He)*t,esc:t};let a=M*.495,o=Math.min((a-r)/(.25+le.topo+ue),j*.7/i);oe={x:j/2,furo:a-ue*o,esc:o}}ye(),fe=se.map(e=>e.flatMap(H));for(let{el:e}of Ce)e.style.transform=e.style.clipPath=``;let a=H(Se).map(e=>e.parentElement),o=R.furo+(ue+He)*R.esc;if(Ce=[],k()&&!N)for(let e of[...m.querySelectorAll(`h1 > span`),...a,h]){let t=n(e);Ce.push({el:e,y:t,perto:Math.min(16,(t-o)*.6),mola:new Ye(190,28)})}if(k()&&!N){let e=M-parseFloat(getComputedStyle(_).top);I=Math.max(1,v.offsetHeight-e),F.dura=M*.43*T,g.style.height=`${F.dura+I+_.offsetHeight}px`,F.s=n(g)-parseFloat(getComputedStyle(_).top);let t=v.getBoundingClientRect().top;L=S.map(e=>e.getBoundingClientRect().top-t),re=[e*.52,L.at(-1)-I+S.at(-1).offsetHeight*.4]}else g.style.height=``,v.style.transform=``,F.s=n(y),F.dura=Math.max(1,y.offsetHeight-b.offsetHeight),re=[M*.6,M*.6],L=S.map(n);ie=C.map(e=>n(e.querySelector(`h2, .gs-fala`))-M*.5),ae=N?e.offsetHeight-M*.55:1/0,ne=u.offsetHeight-t,[K.w,K.h]=[Math.min(j,Math.ceil(5.7*R.esc)),Math.min(t,Math.ceil(R.furo+(ue+1.05)*R.esc))],f.style.width=`${K.w}px`,f.style.height=`${K.h}px`,G?.medida(K.w,K.h),Le=Ee.map(Re)}let K={w:1,h:1};function Oe(){let{fuga:e,escala:t,desloca:n}=Z,[r,i]=Y.dir,a=r=>e[0]+(Y.p[r*3]+n[0])*t,[o,s]=[a(12)-r*z.centro*t,e[1]-(Y.p[37]+n[1]-i*z.centro)*t],[c,l]=[(Math.abs(i)*1.65+Math.abs(r)*2.25+.75)*t,(Math.abs(i)*2.25+Math.abs(r)*1.65+1)*t],[u,d]=[Math.min(a(0)-.9*t,o-c),Math.max(a(0)+1.1*t,o+c+.2*t)],p=Math.max(1,Math.min(j,d-u)/K.w,Math.min(M*1.1,s+l)/K.h),m=Math.round(J((u+d-K.w*p)/2,0,Math.max(0,j-K.w*p)));Z.janela=[m,0,p],f.style.transform=`translate(${m}px,0)${p>1?` scale(${p.toFixed(4)})`:``}`}let ke=e=>J(e-F.s-F.dura,0,I);function Ae(e){if(e>ae)return D;let t=k()&&!N?ke(e):e,n=Ue(re[0],re[1],t/I);for(let e=S.length-1;e>=0;e--)if(L[e]-t<n)return e+E;for(let t=T-1;t>=0;t--)if(e>(k()?t?F.s+F.dura*t/T:F.s-M*.42:ie[t]))return t+1;return 0}function je(t){if(t===D)return e.offsetHeight-M*.2;if(!t)return 0;if(t<E)return k()?F.s+F.dura*(t-.5)/T:ie[t-1]+M*.3;let n=L[t-E]+S[t-E].offsetHeight*.45-re[0];return N?n:F.s+F.dura+n/(1+(re[1]-re[0])/I)}let Me=-1,q=0;x.addEventListener(`pointerover`,e=>{e.pointerType!==`touch`&&(Me=S.findIndex(t=>t.contains(e.target)),$())}),x.addEventListener(`pointerleave`,()=>{Me=-1,$()});function Fe(){xe(),x.classList.toggle(`com`,q>=E&&q<D),S.forEach((e,t)=>e.classList.toggle(`na-vez`,t===q-E))}let Le=[];function Re(t){let[n,r]=[0,e.offsetHeight];for(;t&&r-n>1;){let e=(n+r)/2;Ae(e)<t?n=e:r=e}return n}let Xe=-1,Ze=-1;function Qe(t){let n=Le.length-1;for(;n&&t<Le[n];)n--;n!==Ze&&(Ze=n,Te.forEach((e,t)=>t===n?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)));let r=Le[n+1]??e.offsetHeight-M,i=Math.round((n+J((t-Le[n])/Math.max(1,r-Le[n]),0,1))*500)/500;i!==Xe&&(Xe=i,e.style.setProperty(`--lido`,String(i/Te.length)))}for(let t of e.querySelectorAll(`[data-parada]`))t.addEventListener(`click`,e=>{e.preventDefault(),scrollTo({top:P+je(Number(t.dataset.parada)),behavior:te?`instant`:`smooth`})});let $e=new Map,et=new Map,tt=0,Y=ce(3);async function nt(){for(let e=0;e<40&&lt&&Math.abs(Y.vGiro)>1.2;e++)await Ke(50)}function rt(e){return et.has(e)||et.set(e,Je(Ie(e)).then(async t=>{await nt(),G.porImagem($e.get(e),t),`close`in t&&t.close(),$()})),et.get(e).catch(()=>{})}let X=[`dev`,`suporte`],it=0;function at(e,t){if(rt(e),X[Ge(it)]===e)return;let n=Math.round(Y.giro/Math.PI);X[Ge(n)]===e?it=n:(X[Ge(n+1)]=e,it=n+t)}let Z={fuga:[0,0],escala:100,desloca:[0,0],fisica:Y,papeis:[],luz:[0,0,0],claro:0,abre:.46,janela:[0,0,1]},Q={x:0,y:0,x0:0,y0:0,vx:0,vy:0,dentro:!1},ot={x:0,y:0};function st(e,t){let[n,r]=[(e-ot.x)/Z.escala,(t-ot.y)/Z.escala],i=Math.hypot(Math.max(0,Math.abs(n)-B.x),Math.max(0,Math.abs(r)-B.y));return[J(n/B.x,-1,1),J(r/B.y,-1,1),1-We(0,.7,i)]}let ct=e=>1-We(.05,.11,Y.balanco(e)),lt=!1,ut=!0,dt=!1,ft=0,pt=0,mt=0,ht=0,gt=0,_t=-1,vt={x:0,y:0,tela:{x:0,y:0}};function $(){!dt&&ut&&k()&&(dt=!0,ft=0,requestAnimationFrame(St))}function yt(e){let t=N?We(.04,.94,e/F.s):We(0,1,e/F.s),n=Ue(R.esc,oe.esc,t);return{x:Ue(R.x,oe.x,t),furo:Ue(R.furo,oe.furo,t),esc:n,cima:-1*n}}function bt(e){let{x:t,furo:n,esc:r,cima:i}=yt(e);return Z.escala=r,Z.fuga=[t,n-z.centro*r],Z.claro=tt,{x:t,cima:i,esc:r,fita:(n-i)/r}}let xt=r(e=>G?.afinar(e),$);function St(e){if(!ut||!k()){dt=!1;return}xt.comeca(e,ft);let t=ft?J((e-ft)/1e3,.001,.034):1/120;ft||(ht=scrollY),ft=e;let n=scrollY-P;gt+=((scrollY-ht)/t-gt)*(1-Math.exp(-t*14)),ht=scrollY;let r=Math.abs(gt)>6;if(!N){let e=Math.round(ke(n)*2)/2;e!==_t&&(v.style.transform=`translate3d(0,${-(_t=e)}px,0)`),r=we(n,t)||r}Qe(n);let i=Me>=0?Me+E:Ae(n);i!==q&&(lt&&at(w[i],i>q?1:-1),q=i,Fe());let a=!1;pe.forEach((e,n)=>{e.alvo=Ct(n),(e.p!==e.alvo||e.v)&&(a=e.anda(t)||!0)}),a&&wt(),r=a||r,lt&&(r=Tt(n,t)||r),r?requestAnimationFrame(St):dt=!1,xt.acaba(r)}function Ct(e){let t=J(q-1,0,T-1);return e?t:de[t]}function wt(){let e=(e,t)=>{e.style.transform=Math.abs(t)<.05?``:`translateY(${t.toFixed(2)}%)`};V.forEach((t,n)=>e(t,(n-pe[0].p)*128)),fe.forEach((t,n)=>t.forEach((t,r)=>e(t,(n-pe[Math.min(9,r+1)].p)*128)))}function Tt(e,t){let n=!1,{x:r,cima:i,esc:a,fita:o}=bt(e),s=Math.min(0,ne-e),c=o-Y.comprimento,l=J(c,-4.5*t,4.5*t);l!==c&&Y.esticar(o-l),Y.comprimento=o;let[u,d]=[(r-vt.tela.x)/a,(vt.tela.y-i-s*.45)/a];vt.tela={x:r,y:i+s*.45};let f=14*t,[p,m]=[J(u,-f,f),J(d,-f,f)];(p!==u||m!==d)&&Y.levar(u-p,d-m),vt.x+=u,vt.y+=d;let h=0;mt&&(pt+=t,h=qe(pt,mt),h||(mt=0)),Y.ancora(vt.x,vt.y+h);let g=0,_=(e-F.s)/F.dura*T,v=_-J(Math.round(_),1,T-1);q&&q<E&&Math.abs(v)<.5&&(g=Math.sign(-v)*.62*(1-2*Math.abs(v))**2);let[y,b,x]=[-.1,0,J(gt/a/12,-1,1)*3.4],S=Z.luz,C=0;if(Q.dentro){let e=1-Math.exp(-t*18);Q.vx+=(J((Q.x-Q.x0)/t,-3e3,3e3)-Q.vx)*e,Q.vy+=(J((Q.y-Q.y0)/t,-3e3,3e3)-Q.vy)*e,[Q.x0,Q.y0]=[Q.x,Q.y];let[r,i,o]=st(Q.x,Q.y);y=Ue(y,r*.12,o),b=J(Q.vx/a*.85,-11,11)*o*ct(0),x-=(i*2.6+J(Q.vy/a*.4,-6,6)*ct(2))*o,C=1,Math.abs(Q.vx)+Math.abs(Q.vy)>5&&(n=!0)}if(C){let e=S[2]<.02?1:1-Math.exp(-t*16),[r,i]=[(Q.x-Z.fuga[0])/a,(Z.fuga[1]-Q.y+s)/a];Math.abs(r-S[0])+Math.abs(i-S[1])>.01&&(n=!0),S[0]+=(r-S[0])*e,S[1]+=(i-S[1])*e}Math.abs(C-S[2])>.004?(S[2]+=(C-S[2])*(1-Math.exp(-t*5)),n=!0):S[2]=C;let w=1-Math.exp(-t*7);[b,x].forEach((e,t)=>{Math.abs(e-Y.vento[t])>.02&&(n=!0),Y.vento[t]+=(e-Y.vento[t])*w}),Y.alvoGiro=it*Math.PI+g+y,n=Y.anda(t)||n||!!mt;for(let e of[...$e.values(),G.estampa])e.carregou&&e.pronta!==1&&(e.pronta=Math.min(1,e.pronta+t*5),n=!0);let[D,ee]=[Y.p[0],Y.p[1]-h];Z.desloca=[(r-Z.fuga[0])/a-D,(Z.fuga[1]-i)/a-ee],Z.papeis=[$e.get(X[0]),$e.get(X[1])],Oe();let{M:te,furo:O}=G.pintar(Z),k=[0,1,2].map(e=>O[e]+te[3+e]*(z.centro+.12)),A=1-k[2]/12;return ot.x=Z.fuga[0]+k[0]*a/A,ot.y=Z.fuga[1]-k[1]*a/A+s,n}function Et(){addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(Q.dentro||([Q.x0,Q.y0,Q.vx,Q.vy]=[e.clientX,e.clientY,0,0]),[Q.x,Q.y,Q.dentro]=[e.clientX,e.clientY,!0],$())}),document.documentElement.addEventListener(`pointerleave`,()=>{Q.dentro=!1,$()}),addEventListener(`mousedown`,e=>{ut&&k()&&st(e.clientX,e.clientY)[2]===1&&e.preventDefault()}),s((e,t)=>{if(!ut||!k())return;let[n,,r]=st(e,t);r===1&&Y.empurrar(-n*1.6*ct(0),-1.7*ct(2),n*1.6),$()})}function Dt(){let t=i(`.gs-parado img`),[n,r]=[``,-1],a=async()=>{let{x:i,furo:a,esc:o}=r?oe:R;if(!G){t.src=Ie(n);for(let[t,n]of Object.entries({"--x":i,"--y":a,"--esc":o}))e.style.setProperty(t,`${n}px`);e.style.setProperty(`--folha`,`rgb(${(n===`dev`?ze:Be[n]).map(e=>Math.round(e*255))})`);return}let s=n;if(await Promise.all([rt(s),jt()]),s!==n)return;let c=$e.get(s);c.pronta=G.estampa.pronta=1,Object.assign(Z,{escala:o,fuga:[i,a-z.centro*o],claro:tt,papeis:[c,c]}),Y.comprimento=a/o+Ve,Y.ancora(0,0),Y.assentar(-.16),Z.desloca=[0,Z.fuga[1]/o+Ve],Oe(),G.pintar(Z)};Ot=()=>{let e=scrollY-P;Qe(e);let t=N?Me>=0?Me+E:Ae(e):0,i=N&&e>F.s*.6?1:0;if(t!==q&&(q=t,Fe()),w[t]===n&&i===r)return;let o=r>=0&&i!==r;if([n,r]=[w[t],i],!o)return void a();d.classList.add(`gs-muda`),setTimeout(()=>a().then(()=>d.classList.remove(`gs-muda`)),200)},kt=()=>{n=``,Ot()},addEventListener(`scroll`,()=>Ot(),{passive:!0}),x.addEventListener(`pointerover`,()=>Ot()),x.addEventListener(`pointerleave`,()=>Ot()),kt()}let Ot=()=>{},kt=()=>{},At=null,jt=()=>(At??=Je(Ie(`cordao`)).then(e=>{G.porEstampa(e),$()})).catch(()=>{});function Mt(){O=!1,G=null,A();for(let e of V)e.style.transform=``;De(),Dt()}async function Nt(){if(De(),Fe(),!O)return;await n;let e=Ne(f);if(G=e&&await Pe(e),G){f.addEventListener(`webglcontextlost`,Mt,{once:!0});for(let e of w)$e.set(e,G.novaTextura(Be[e]));De(),G.aquecer()}}async function Pt(){if(!G)return Mt();if(!k())return Dt();q=Ae(scrollY-P),Fe(),pe.forEach((e,t)=>e.p=e.alvo=Ct(t)),wt(),X[0]=w[q],X[1]=w[q?q-1:1],await Promise.all([Promise.race([Promise.all([rt(X[0]),jt()]),Ke(2600)]),t()]);let e=scrollY-P,{x:n,cima:r,esc:i,fita:a}=bt(e);Y.comprimento=a,vt.tela={x:n,y:r+Math.min(0,ne-e)*.45},q!==Ae(e)&&(X[0]=w[q=Ae(e)]),e<M*.6?(mt=(Z.fuga[1]+(ue+z.centro)*i)/i+.5,Y.ancora(0,mt),Y.soltarEm(N?.3:.17,-1.3,0)):Y.assentar(0),lt=!0,Et(),$();for(let e of w)await Ke(120),await rt(e)}addEventListener(`scroll`,$,{passive:!0}),new IntersectionObserver(e=>{ut=e[e.length-1].isIntersecting,xe(),$()}).observe(d),c(e=>{tt=e,$(),kt()});let Ft=-1;ee.addEventListener(`change`,()=>Ft=ut&&k()&&ht-P>F.s*.7?q:-1);let It=``;new ResizeObserver(()=>{let e=`${d.clientWidth}x${d.clientHeight}x${p.offsetHeight}`;if(!It||e===It)return void(It=e);It=e,De(),Ft>=0&&scrollTo({top:P+je(Ft),behavior:`instant`}),[Ft,ht,gt]=[-1,scrollY,0];let{x:t,cima:n}=yt(scrollY-P);vt.tela={x:t,y:n+Math.min(0,ne-scrollY+P)*.45},_t=-1,wt(),$(),kt()}).observe(d),De();let Lt=document.fonts.ready.then(Nt);o(Lt),Lt.then(Pt,Mt),a(()=>{for(let e of $e.values())G?.guardar(e);et.clear()},async()=>{if(G){kt();for(let e of[X[0],X[1],...w])await rt(e)}})}Xe(document.querySelector(`.gs`));