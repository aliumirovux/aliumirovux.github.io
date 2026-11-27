/*! distortion-waves 0.1.0 — WaveController only, bundled for the portfolio (no React).
 * https://libraries.dev/waves · https://github.com/Jakubantalik/Libraries.dev
 *
 * MIT License
 *
 * Copyright (c) 2026 Jakub Antalik
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
var DistortionWaves=(()=>{var pt=Object.defineProperty;var be=Object.getOwnPropertyDescriptor;var ye=Object.getOwnPropertyNames;var xe=Object.prototype.hasOwnProperty;var Re=(r,t)=>{for(var e in t)pt(r,e,{get:t[e],enumerable:!0})},Ae=(r,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ye(t))!xe.call(r,s)&&s!==e&&pt(r,s,{get:()=>t[s],enumerable:!(i=be(t,s))||i.enumerable});return r};var Ee=r=>Ae(pt({},"__esModule",{value:!0}),r);var Wi={};Re(Wi,{WaveController:()=>st});var X=()=>{},_t=r=>r,J=X,Bt=X,Ut=X,It=X,Wt=X,nt=X,gt=X;var ut={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},ot=(r,t,e)=>[r[0]+(t[0]-r[0])*e,r[1]+(t[1]-r[1])*e,r[2]+(t[2]-r[2])*e];function Te(r){return{colors:[r,ot(r,[255,255,255],.25),r,ot(r,[0,0,0],.15)],ahead:ot(r,[255,255,255],.45),behind:ot(r,[0,0,0],.3)}}function Se(r){let t=parseInt(r.replace("#",""),16);return[t>>16&255,t>>8&255,t&255]}function Ot(r){let t={type:r,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:ut.colorful};return r!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:ut.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function et(r){return r.anticipation+Math.max(r.travel*.6,r.linger+r.rimFade,r.linger+r.hairlineLinger+r.hairlineFade,r.particleLife)}function mt(r,t,e,i){let s=(o,a,l)=>{let n=1-o;return 3*n*n*o*a+3*n*o*o*l+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let a=0,l=1;for(let n=0;n<24;n++){let h=(a+l)/2;s(h,r,e)<o?a=h:l=h}return s((a+l)/2,t,i)}}var ne=mt(.22,1,.36,1),tt=[.22,1,.36,1],Nt=ne;function ke(r){var o,a,l,n;let t=(o=r.easeX1)!=null?o:.22,e=(a=r.easeY1)!=null?a:1,i=(l=r.easeX2)!=null?l:.36,s=(n=r.easeY2)!=null?n:1;return t===.22&&e===1&&i===.36&&s===1?ne:((t!==tt[0]||e!==tt[1]||i!==tt[2]||s!==tt[3])&&(tt=[t,e,i,s],Nt=mt(Math.min(Math.max(t,0),1),e,Math.min(Math.max(i,0),1),s)),Nt)}var qt=mt(.42,0,.58,1),z=(r,t,e)=>{let i=Math.min(Math.max((e-r)/(t-r),0),1);return i*i*(3-2*i)};function Et(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var oe=60,Me=1.4,Fe=.22,Ce=.5,Pe=100,$e=.45,Le=.2,ze=.55;function vt(r,t,e,i,s,o,a){let l=et(s),n=Math.min(Math.max(r,0),1)*l,h=n-s.anticipation,u=z(0,Math.max(s.anticipation,.001),n),c=Math.min(Math.max(h/s.travel,0),1),d=ke(s)(c),m=s.type==="center",v=s.type==="horizontal",w=m?1:Me,E=t.x+t.w/2,f=t.y+t.h/2,p=Math.min(t.w,t.h)/2,y=v?t.h:t.w,b=m?0:Math.max(0,y/2-p),S=v?Math.PI/2:0,P=Math.cos(S),R=Math.sin(S),k=0;if(!m&&o){let Y=v?o.y-f:o.x-E;k=Math.min(Math.max(Y/Math.max(y/2,1),-1),1)}let M=k*y/2*s.orientation,_=k*s.orientation*$e,I=S+_,F=z(0,.45,d),$=Math.cos(I),W=Math.sin(I),U=0;for(let Y=0;Y<4;Y++){let zt=(Y&1?e:0)-E-M*P,Dt=(Y&2?i:0)-f-M*R;U=Math.max(U,Math.hypot(($*zt+W*Dt)*w,-W*zt+$*Dt))}let L=U+(s.swell+oe)*w,g=1-z(Le,ze,c),A=p+Math.max(s.launchGap,0),T=h<0?A+s.inhale*(1-u):A+(L+Pe-A)*d,B=Math.min(Ce*Math.max(s.gatherGlow,0),1),C=p-s.rimSoftness,D=U+(s.rimSoftness+s.swell)*w,x=a!=null?a:Et(),q=z(0,.1,d);return x.ox=E+M*q*P,x.oy=f+M*q*R,x.tilt=S+_*q,x.spine=b*(1-F),x.radius=T,x.moved=d,x.squash=1+(w-1)*z(0,.5,d),x.time=n,x.energy=z(0,.05,c)*g,x.swell=s.swell*z(0,.3,d),x.width=e,x.height=i,x.gravity=s.pull*u*(1-z(0,Fe,h)),x.glow=h<0?B*u:(B+(1-B)*z(0,.07,c))*g,x.clearRadius=C+(D-C)*qt((h-s.linger)/Math.max(s.rimFade,.01)),x.hairClearRadius=C+(D-C)*qt((h-s.linger-s.hairlineLinger)/Math.max(s.hairlineFade,.01)),x.rim=s.rimStrength*z(0,.1,c)*(1-z(.9,1,n/l)),x.sparkle=z(0,Math.max(s.anticipation,.001)*.35,n),x.flying=Math.max(h,0),x.launched=h>0,x.hasCleared=T>L,x.ring=m,x.sideways=v,x.hold=m?p:0,x}var K=7,De=new Float32Array(K*3),wt=(r,t,e)=>{let i=Math.sin(r*t+e)*43758.5453;return i-Math.floor(i)};function Gt(r,t,e,i,s){let o=Math.max(t/2-i,0),a=Math.max(e/2-i,0),l=4*(o+a+.5*Math.PI*i),n=De;for(let h=0;h<K;h++){let u=wt(h,12.9898,1.3),c=wt(h,78.233,4.1),d=wt(h,39.425,2.7),m=l*(h+.35*u)/K+r*(-22+44*c)*(1+2*s),v=l/K*(.2+.25*d),w=(.25+.3*s)*Math.sin(r*(1.1+1.2*u)*(1+s)+h*2.4);n[h*3]=m,n[h*3+1]=v,n[h*3+2]=(.2+2.6*c)*(1+w)}return n}var _e=.22,Be=.3,at=(r,t,e)=>{let i=Math.sin(r*12.9898+t*78.233+e*37.719)*43758.5453;return i-Math.floor(i)};function Ue(r){let t=[];for(let e=0;e<Math.round(r.particleCount);e++){let i=e+1,s=a=>i*a%1,o=s(.5497004779);t.push({index:i,column:(s(.7548776662)*2-1)*.92,heading:s(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(s(.8191725134)),drift:15+50*s(.6710436067),sway:3+11*s(.4142135624),swayRate:2.5+3.5*s(.7320508076),twinkleRate:8+12*s(.2360679775),phase:s(.6180339887)*2*Math.PI,life:r.particleLife*(.4+.6*s(.6457513111)),size:r.particleSize*(.55+.45*o*o),brightness:.3+.7*s(.6055512755),hop:.16+.14*s(.1231056256),hopOffset:s(.472135955)})}return t}function Ie(r,t,e,i,s={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*r.twinkleRate+r.phase),a=r.brightness*(.7+.3*o),l=Math.min(Math.max(i.particleSpread,0),1),n=e.x+e.w/2,h=e.y+e.h/2;if(!t.launched){let p=t.time/r.hop+r.hopOffset,y=Math.floor(p),b=p-y,S=z(0,.25,b)*(1-z(.55,1,b)),P=1-z(i.anticipation*.75,i.anticipation,t.time),R=t.sparkle*S*P*a*i.gatherDots;if(t.ring){let D=at(r.index,y,1)*2*Math.PI,x=Math.min(e.w,e.h)/2+i.particleGap+i.particleFlight,q=x+Math.max(i.particleReach-x,0)*at(r.index,y,2)-i.particleFlight*b*b;return s.x=n+Math.cos(D)*q,s.y=h+Math.sin(D)*q,s.a=R,s}let k=(t.sideways?e.h:e.w)/2,M=(t.sideways?e.w:e.h)/2,_=(at(r.index,y,1)*2-1)*(k+24),I=i.particleGap+i.particleFlight,F=I+Math.max(i.particleReach-I,0)*at(r.index,y,2),$=Math.min(e.w,e.h)/2,W=M+F,U=Math.min(Math.max(_,-k+$),k-$),L=t.sideways?n+W:n+_,g=t.sideways?h+_:h-W,A=(t.sideways?n+M:n+U)-L,T=(t.sideways?h+U:h-M)-g,B=Math.max(Math.hypot(A,T),1),C=i.particleFlight*b*b;return s.x=L+A/B*C,s.y=g+T/B*C,s.a=R,s}let u=(1-z(r.life*.55,r.life,t.flying))*a,c=r.sway*Math.sin(r.swayRate*t.flying+r.phase)*Math.min(t.flying/.25,1);if(t.ring){let p=Math.min(e.w,e.h)/2,y=p+((t.radius-p)*r.pace+r.drift*t.flying)*l,b=Math.cos(r.heading),S=Math.sin(r.heading);return s.x=t.ox+b*y-S*c,s.y=t.oy+S*y+b*c,s.a=u,s}let d=Math.min(e.w,e.h)/2,m=1+_e*t.moved*r.pace*l,v=r.column*(t.sideways?e.h:e.w)/2*m+c,w=(d+(t.radius-d)*r.pace*l)*(1-Be*r.column*r.column)+r.drift*t.flying*l,E=Math.cos(t.tilt),f=Math.sin(t.tilt);return s.x=t.ox+E*v+f*w,s.y=t.oy+f*v-E*w,s.a=u,s}function bt(r){let t=n=>{let h=n/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)},[e,i,s]=[t(r[0]),t(r[1]),t(r[2])],o=Math.cbrt(.4122214708*e+.5363325363*i+.0514459929*s),a=Math.cbrt(.2119034982*e+.6806995451*i+.1073969566*s),l=Math.cbrt(.0883024619*e+.2817188376*i+.6299787005*s);return[.2104542553*o+.793617785*a-.0040720468*l,1.9779984951*o-2.428592205*a+.4505937099*l,.0259040371*o+.7827717662*a-.808675766*l]}var yt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,We=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Oe=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Ne=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${K}];
out vec4 outColor;

const float coverZone = ${oe.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${K}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    if (uSame == 0 && uContent == 1) own = max(own, 1.0 - smoothstep(0.9, 1.0, cover));
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,qe=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Ge=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function Xt(r,t,e){let i=r.createShader(t);if(r.shaderSource(i,e),r.compileShader(i),!r.getShaderParameter(i,r.COMPILE_STATUS))throw new Error(`${t===r.VERTEX_SHADER?"vertex":"fragment"} shader: ${r.isContextLost()?"context lost":r.getShaderInfoLog(i)}`);return i}function lt(r,t,e){let i=r.createProgram();if(r.attachShader(i,Xt(r,r.VERTEX_SHADER,t)),r.attachShader(i,Xt(r,r.FRAGMENT_SHADER,e)),r.bindAttribLocation(i,0,"aPos"),r.bindAttribLocation(i,0,"aDot"),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw new Error(r.getProgramInfoLog(i)||"link");let s=new Map;return{p:i,loc:o=>(s.has(o)||s.set(o,r.getUniformLocation(i,o)),s.get(o))}}var Xe=["uC0","uC1","uC2","uR0","uR1","uR2"],H=7;function Ht(r){let t=r;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var dt=class{constructor(t,e={}){this.canvas=t,this.screens={content:null,revealed:null},this.blank=null,this.sizePt={w:1,h:1},this.farBlur=-1,this.field=new Float32Array(19),this.dotsSize=0,this.pal=new Float32Array(27),this.palKey=null,this.ahead=new Float32Array(3),this.behind=new Float32Array(3),this.scratches=new Map,this.alpha=!!e.alpha;let i=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=lt(i,yt,Ne),this.blur=lt(i,yt,We),this.copy=lt(i,yt,Oe),this.dot=lt(i,qe,Ge),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,e,i,s=!1){let o=this.gl,a=o.createTexture();return o.bindTexture(o.TEXTURE_2D,a),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,i):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,e,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,s?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),s&&o.generateMipmap(o.TEXTURE_2D),a}target(t,e){let i=this.gl,s=this.texture(t,e),o=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,s,0),{tex:s,fb:o,w:t,h:e}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let e=this.gl;e.useProgram(t.p),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLE_STRIP,0,4)}blurred(t,e,i,s,o){let a=this.gl,l=e/this.sizePt.w,n=s*l,h=Math.max(1,Math.round(n/5)),u=Math.max(1,Math.round(e/h)),c=Math.max(1,Math.round(i/h)),d=o;(!d||d.w!==u||d.h!==c)&&(this.drop(d),d=this.target(u,c));let m=this.scratch(u,c);a.viewport(0,0,u,c),a.bindFramebuffer(a.FRAMEBUFFER,d.fb),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,t),a.useProgram(this.copy.p),a.uniform1i(this.copy.loc("uTex"),0),a.uniform1f(this.copy.loc("uLod"),Math.log2(h)),this.quadDraw(this.copy);let v=n/h;return a.useProgram(this.blur.p),a.uniform1i(this.blur.loc("uTex"),0),a.uniform1f(this.blur.loc("uSigma"),Math.max(v,.01)),a.bindFramebuffer(a.FRAMEBUFFER,m.fb),a.bindTexture(a.TEXTURE_2D,d.tex),a.uniform2f(this.blur.loc("uStep"),1/u,0),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,d.fb),a.bindTexture(a.TEXTURE_2D,m.tex),a.uniform2f(this.blur.loc("uStep"),0,1/c),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,null),d}scratch(t,e){let i=`${t}x${e}`,s=this.scratches.get(i);return s||(s=this.target(t,e),this.scratches.set(i,s)),s}setScreen(t,e,i,s,o="content"){if(!this.ok)return;let a=this.gl,{w:l,h:n}=Ht(t);this.sizePt.w=e,this.sizePt.h=i;let h=this.screens[o];h&&(h.w!==l||h.h!==n)&&(this.dropScreen(h),h=null),h?(a.bindTexture(a.TEXTURE_2D,h.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),a.generateMipmap(a.TEXTURE_2D)):h={sharp:this.texture(l,n,t,!0),near:null,far:null,w:l,h:n},h.near=this.blurred(h.sharp,h.w,h.h,H,h.near),h.far=this.blurred(h.sharp,h.w,h.h,Math.max(s,H),h.far),this.screens[o]=h,this.farBlur=s}setSize(t,e){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(e,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,e,i,s){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:a,h:l}=Ht(e);if(i<0||s<0||i+a>o.w||s+l>o.h)return;let n=this.gl;n.bindTexture(n.TEXTURE_2D,o.sharp),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texSubImage2D(n.TEXTURE_2D,0,i,s,n.RGBA,n.UNSIGNED_BYTE,e),n.generateMipmap(n.TEXTURE_2D)}reblur(t){if(!this.ok)return;let e=this.screens[t];e&&(e.near=this.blurred(e.sharp,e.w,e.h,H,e.near),e.far=this.blurred(e.sharp,e.w,e.h,Math.max(this.farBlur,H),e.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let e of[this.screens.content,this.screens.revealed])e&&(e.far=this.blurred(e.sharp,e.w,e.h,Math.max(t,H),e.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,e,i,s,o={}){var b,S,P;if(!this.ok)return;let a=this.screens.content;if(!a&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let l=o.same?a:(b=this.screens.revealed)!=null?b:a,n=this.gl,h=this.canvas.width,u=this.canvas.height;n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,h,u),n.disable(n.BLEND);let c=this.main;n.useProgram(c.p);let d=a?null:this.blankTexture();for(let R=0;R<6;R++){let k=R<3?a:l,M=k?R%3===0?k.sharp:R%3===1?k.near.tex:k.far.tex:d;n.activeTexture(n.TEXTURE0+R),n.bindTexture(n.TEXTURE_2D,M),n.uniform1i(c.loc(Xe[R]),R)}n.uniform2f(c.loc("uSize"),this.sizePt.w,this.sizePt.h),n.uniform2f(c.loc("uPx"),h,u);let m=!!t;if(n.uniform1i(c.loc("uLive"),m?1:0),!t){n.uniform1i(c.loc("uRevealed"),0),this.quadDraw(c);return}let v=a?Math.min(Math.max((S=o.gain)!=null?S:1,0),1):0,w=t.energy*v,E=t.gravity*v,f=this.field;f[0]=t.ox,f[1]=t.oy,f[2]=t.spine,f[3]=t.radius,f[4]=t.squash,f[5]=t.time,f[6]=w,f[7]=t.swell,f[8]=t.width,f[9]=t.height,f[10]=E,f[11]=t.glow,f[12]=t.clearRadius,f[13]=t.rim,f[14]=t.tilt,f[15]=t.ring?1:0,f[16]=t.hold,f[17]=t.launched?1:0,f[18]=t.hairClearRadius,n.uniform1fv(c.loc("uF"),f);let p=w>0;n.uniform1i(c.loc("uContent"),t.hasCleared?0:1),n.uniform1i(c.loc("uRevealed"),t.launched?1:0),n.uniform1i(c.loc("uLens"),p||E>0?1:0),n.uniform1i(c.loc("uSame"),o.same||l===a?1:0),n.uniform1i(c.loc("uRound"),o.round?1:0),n.uniform1f(c.loc("uFloor"),Math.min(Math.max((P=o.floor)!=null?P:this.alpha?0:1,0),1)),n.uniform1f(c.loc("uAmplitude"),e.amplitude),n.uniform1f(c.loc("uLensWidth"),e.lensWidth),n.uniform1f(c.loc("uAberration"),e.aberration),n.uniform1f(c.loc("uBlur"),p?Math.max(e.blur,H):0),n.uniform1f(c.loc("uBlurAhead"),e.blurAhead),n.uniform1f(c.loc("uBlurBehind"),e.blurBehind),n.uniform1f(c.loc("uNear"),H);let y=Math.min(e.palette.colors.length,9);if(this.palKey!==e.palette){this.palKey=e.palette;for(let R=0;R<y;R++)this.pal.set(bt(e.palette.colors[R]),R*3);this.ahead.set(bt(e.palette.ahead)),this.behind.set(bt(e.palette.behind))}if(n.uniform3fv(c.loc("uPal"),this.pal),n.uniform1i(c.loc("uPalCount"),Math.max(y,1)),n.uniform3fv(c.loc("uAhead"),this.ahead),n.uniform3fv(c.loc("uBehind"),this.behind),n.uniform1f(c.loc("uLead"),e.lead),n.uniform1f(c.loc("uTail"),e.tail),n.uniform1f(c.loc("uStrength"),e.strength),n.uniform1f(c.loc("uRimWidth"),e.rimWidth),n.uniform1f(c.loc("uRimSoftness"),e.rimSoftness),n.uniform1f(c.loc("uCorner"),e.cornerRadius),n.uniform1f(c.loc("uUneven"),e.rimUnevenness),n.uniform1f(c.loc("uPulse"),e.rimPulse),n.uniform1f(c.loc("uHairW"),e.hairlineWidth),n.uniform1f(c.loc("uHairO"),e.hairlineOpacity),n.uniform1f(c.loc("uHairWhite"),e.hairlineWhite),n.uniform3fv(c.loc("uLumps"),i),this.quadDraw(c),s&&s.count>0){let R=this.dot;n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(R.p),n.uniform2f(R.loc("uSize"),this.sizePt.w,this.sizePt.h);let k=h/this.sizePt.w;n.uniform1f(R.loc("uScale"),k),n.uniform1f(R.loc("uPoint"),Math.ceil((e.particleSize+1)*k)+2),n.bindBuffer(n.ARRAY_BUFFER,this.dots),this.dotsSize<s.data.length&&(n.bufferData(n.ARRAY_BUFFER,s.data.byteLength,n.DYNAMIC_DRAW),this.dotsSize=s.data.length),n.bufferSubData(n.ARRAY_BUFFER,0,s.data,0,s.count*3),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,0,0),n.drawArrays(n.POINTS,0,s.count),n.disable(n.BLEND)}}prime(t,e,i,s,o={}){if(!this.ok)return;let a=this.gl;a.enable(a.SCISSOR_TEST),a.scissor(0,0,1,1),this.render(t,e,i,s,o),a.disable(a.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let e of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(e.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}},rt="http://www.w3.org/1999/xhtml",Z="http://www.w3.org/2000/svg",He=new RegExp("^(?:"+["animation","transition","view-timeline","scroll-timeline","timeline-scope","view-transition","scroll-behavior","scroll-snap","scroll-margin","scroll-padding","scroll-marker","scroll-target","overscroll-behavior","anchor-","position-anchor","position-area","position-try","position-visibility","cursor$","pointer-events$","user-select$","-webkit-user-","-moz-user-","touch-action$","will-change$","resize$","caret-","interactivity$","app-region$","-webkit-app-region$","-webkit-tap-highlight","orphans$","widows$","page","break-","speak","interpolate-size$","field-sizing$","reading-flow$","reading-order$","-moz-window","-moz-force-broken","-moz-context-properties$","-moz-orient$","-webkit-line-grid","-webkit-nbsp-mode","-webkit-cursor","-webkit-touch-callout"].join("|")+")"),je=/(?:^|-)(?:block|inline)(?:-|$)|^border-(?:start|end)-(?:start|end)-radius$/,Ve=new Set("border-collapse border-spacing caption-side color color-scheme direction empty-cells font-family font-feature-settings font-kerning font-language-override font-optical-sizing font-palette font-size font-size-adjust font-stretch font-width font-style font-synthesis-weight font-synthesis-style font-synthesis-small-caps font-synthesis-position font-variant-alternates font-variant-caps font-variant-east-asian font-variant-emoji font-variant-ligatures font-variant-numeric font-variant-position font-variation-settings font-weight forced-color-adjust hanging-punctuation hyphenate-character hyphenate-limit-chars hyphens image-orientation image-rendering letter-spacing line-break line-height line-height-step list-style-image list-style-position list-style-type math-depth math-shift math-style overflow-wrap paint-order print-color-adjust quotes ruby-align ruby-position tab-size text-align text-align-last text-anchor text-autospace text-combine-upright text-decoration-skip-ink text-emphasis-color text-emphasis-position text-emphasis-style text-indent text-justify text-orientation text-rendering text-shadow text-size-adjust text-spacing-trim text-transform text-underline-offset text-underline-position text-wrap-mode text-wrap-style text-wrap white-space-collapse white-space visibility word-break word-spacing writing-mode fill fill-opacity fill-rule stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width clip-rule color-interpolation color-interpolation-filters color-rendering shape-rendering marker-start marker-mid marker-end -webkit-font-smoothing -moz-osx-font-smoothing -webkit-text-fill-color -webkit-text-stroke-color -webkit-text-stroke-width -webkit-text-security -webkit-locale -webkit-rtl-ordering -webkit-text-orientation -webkit-writing-mode -webkit-line-break -webkit-border-horizontal-spacing -webkit-border-vertical-spacing -webkit-print-color-adjust -webkit-text-decorations-in-effect -webkit-text-size-adjust -webkit-hyphenate-character -webkit-text-emphasis-color -webkit-text-emphasis-position -webkit-text-emphasis-style -webkit-text-combine -webkit-ruby-position -webkit-text-zoom -webkit-box-direction -webkit-user-modify -moz-text-size-adjust -moz-tab-size -moz-box-direction -webkit-hyphens -webkit-text-underline-position -webkit-font-kerning -webkit-font-feature-settings".split(" ")),Ye=new Set(["border-top-color","border-right-color","border-bottom-color","border-left-color","outline-color","text-decoration-color","column-rule-color","-webkit-text-decoration-color"]),Ke=new Set(["script","style","noscript","template","link","meta","title","head","base","source","track","param","datalist"]),Ze=new Set(["area","br","col","embed","hr","img","input","wbr"]),Qe=/^[A-Za-z_][\w.-]*$/,Je=/^(?:(?:xlink|xml):)?[A-Za-z_][\w.-]*$/,jt={"*":["dir","lang"],input:["type","placeholder","disabled","min","max","step","size","multiple","readonly"],textarea:["placeholder","rows","cols","disabled","readonly"],select:["multiple","size","disabled"],button:["disabled","type"],option:["disabled","label"],optgroup:["disabled","label"],progress:["value","max"],meter:["value","min","max","low","high","optimum"],td:["colspan","rowspan"],th:["colspan","rowspan"],col:["span"],colgroup:["span"],ol:["start","reversed","type"],li:["value"],details:["open"],dialog:["open"]},O=null,N=[],G=[],Ct=[],Pt=0,ct=0,ae=-1,le=-1,he=-1,it=-1,Tt=[],ce=[],$t={inh:[],non:[]},St=new Map;function ti(){var s;if(O&&O.frame.isConnected&&O.frame.contentDocument===O.doc&&O.hidden.isConnected)return!0;if(typeof document>"u")return!1;O==null||O.frame.remove(),O=null,St.clear();let r=document.createElement("iframe");r.setAttribute("aria-hidden","true"),r.setAttribute("tabindex","-1"),r.setAttribute("data-dw-skip",""),r.style.cssText="position:fixed;left:0;top:0;width:0;height:0;border:0;margin:0;padding:0;visibility:hidden;pointer-events:none;",((s=document.body)!=null?s:document.documentElement).appendChild(r);let t=r.contentDocument,e=r.contentWindow;if(!t||!e)return r.remove(),!1;t.open(),t.write(`<!doctype html><html><head></head><body><div id="h" style="display:none"><svg xmlns="${Z}"></svg></div></body></html>`),t.close();let i=t.getElementById("h");if(!i)return r.remove(),!1;if(O={frame:r,win:e,doc:t,hidden:i,svg:i.firstElementChild},!N.length){let o=t.createElement("div");i.appendChild(o);let a=e.getComputedStyle(o),l=[],n=[];for(let d=0;d<a.length;d++){let m=a[d];m.startsWith("--")||He.test(m)||je.test(m)||(Ve.has(m)?l:n).push(m)}o.remove(),N=l,G=n,Ct=n.map(d=>Ye.has(d)),Pt=l.indexOf("color"),ct=l.indexOf("font-family"),ae=n.indexOf("transform"),le=n.indexOf("transform-origin"),he=n.indexOf("perspective-origin"),it=n.indexOf("appearance"),it<0&&(it=n.indexOf("-webkit-appearance"));let h=/^border-(?:top|right|bottom|left)-(?:width|style|color)$/,u=/^background-(?:color|image)$/,c=/^padding-(?:top|right|bottom|left)$/;ce=n.map(d=>h.test(d)||u.test(d)||c.test(d)),Tt=n.map((d,m)=>h.test(d)||u.test(d)?m:-1).filter(d=>d>=0)}return $t=ue("div",rt,""),!0}function ue(r,t,e){let i=t===Z,s=i?"svg:"+r:e?r+":"+e:r,o=St.get(s);if(o)return o;let a=O,l;try{l=i?a.doc.createElementNS(Z,r):a.doc.createElement(r)}catch{l=a.doc.createElement("span")}e&&l.setAttribute("type",e),(i&&r!=="svg"?a.svg:a.hidden).appendChild(l);let n=a.win.getComputedStyle(l),h={inh:N.map(u=>n.getPropertyValue(u)),non:G.map(u=>n.getPropertyValue(u))};return l.remove(),St.set(s,h),h}var V=new Map,xt=new Map,ei=400;function ii(r,t){if(V.size>=ei){let e=V.keys().next().value;e!==void 0&&V.delete(e)}V.set(r,t)}function de(r){return new Promise(t=>{let e=new FileReader;e.onload=()=>t(typeof e.result=="string"?e.result:null),e.onerror=()=>t(null),e.readAsDataURL(r)})}async function ri(r){try{let t=new AbortController,e=setTimeout(()=>t.abort(),4e3),i=await fetch(r,{signal:t.signal});return clearTimeout(e),i.ok?await i.text():null}catch{return null}}async function Q(r){try{let t=new AbortController,e=setTimeout(()=>t.abort(),4e3),i=await fetch(r,{signal:t.signal});return clearTimeout(e),i.ok?await de(await i.blob()):null}catch{return null}}async function si(r,t,e,i){try{let s=document.createElement("canvas");s.width=e,s.height=i;let o=s.getContext("2d");if(!o)return Q(t);o.imageSmoothingQuality="high",o.drawImage(r,0,0,e,i);let a=await new Promise(l=>s.toBlob(l,"image/webp",.96));if(a)return await de(a)}catch{}return Q(t)}function fe(r,t){let e=xt.get(r);return e||(e=t().catch(()=>null).then(i=>{ii(r,i),xt.delete(r)}),xt.set(r,e)),e}var Vt=[],kt="",Yt=new Map,me=r=>r.trim().replace(/^(["'])(.*)\1$/,"$2"),Lt=r=>me(r).toLowerCase(),ni=r=>r.trim().toLowerCase().replace(/\bnormal\b/g,"400").replace(/\bbold\b/g,"700")||"400",oi=r=>r.toLowerCase().split(",").map(t=>t.trim().replace(/^u\+/,"").split("-").map(e=>e.replace(/^0+(?=.)/,"")).join("-")).filter(Boolean).join(",")||"0-10ffff",pe=(r,t,e,i)=>`${Lt(r)}|${t.trim().toLowerCase()||"normal"}|${ni(e)}|${oi(i)}`;function ai(r){let t={},e=0,i="",s=0,o=a=>{let l=r.slice(s,a),n=l.indexOf(":");n>0&&(t[l.slice(0,n).trim().toLowerCase()]=l.slice(n+1).trim())};for(let a=0;a<r.length;a++){let l=r[a];i?l==="\\"?a++:l===i&&(i=""):l==='"'||l==="'"?i=l:l==="("?e++:l===")"?e=Math.max(0,e-1):l===";"&&e===0&&(o(a),s=a+1)}return o(r.length),t}var li=["font-style","font-weight","font-stretch","font-width","unicode-range","font-feature-settings","font-variation-settings","ascent-override","descent-override","line-gap-override","size-adjust"];function Kt(r,t,e){var o,a,l;let i=/@font-face\s*\{([^}]*)\}/gi,s;for(;s=i.exec(r);){let n=ai(s[1]),h=n["font-family"],u=n.src;if(!h||!u)continue;let c=`font-family:"${me(h).replace(/["\\]/g,"\\$&")}";`;for(let d of li)n[d]&&(c+=`${d}:${n[d]};`);e.push({family:Lt(h),key:pe(h,(o=n["font-style"])!=null?o:"",(a=n["font-weight"])!=null?a:"",(l=n["unicode-range"])!=null?l:""),descriptors:c,src:u,base:t})}}async function hi(){let r=Array.from(document.styleSheets),t=r.length+"|"+r.map(o=>{var n,h;var a,l;return(h=(n=o.href)!=null?n:(l=(a=o.ownerNode)==null?void 0:a.textContent)==null?void 0:l.length)!=null?h:0}).join(",");if(t===kt)return Vt;let e=[],i=[],s=(o,a)=>{var u;let l=(u=o.href)!=null?u:document.baseURI,n;try{n=o.cssRules}catch{if(o.href){let c=o.href,d=Yt.get(c);d||Yt.set(c,d=ri(c)),i.push(d.then(m=>{m&&Kt(m,c,e)}))}return}let h=c=>{for(let d=0;d<c.length;d++){let m=c[d];if(m.constructor.name==="CSSFontFaceRule"||m.cssText.startsWith("@font-face"))Kt(m.cssText,l,e);else if(m.styleSheet&&a<4)s(m.styleSheet,a+1);else if(m.cssRules&&!m.cssText.startsWith("@keyframes"))try{h(m.cssRules)}catch{}}};h(n)};for(let o of r)s(o,0);if(document.adoptedStyleSheets)for(let o of document.adoptedStyleSheets)s(o,0);return await Promise.all(i),Vt=e,kt=t,e}function ci(r,t){var o,a,l,n;let e=/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)(?:\s*format\(\s*["']?([\w-]+)["']?\s*\))?/g,i=null,s;for(;s=e.exec(r);){let h=(l=(a=(o=s[1])!=null?o:s[2])!=null?a:s[3])!=null?l:"",u=h;if(!h.startsWith("data:"))try{u=new URL(h,t).href}catch{continue}let c=((n=s[4])!=null?n:"").toLowerCase();if(c==="woff2"||/\.woff2(?:[?#]|$)/i.test(u))return{url:u,format:"woff2"};i!=null||(i={url:u,format:c})}return i}async function ui(r){if(!r.size||!document.fonts)return"";let t=await hi();if(!t.length)return"";let e=new Set;document.fonts.forEach(l=>{l.status==="loaded"&&e.add(pe(l.family,l.style,l.weight,l.unicodeRange))});let i=t.filter(l=>r.has(l.family)&&(e.has(l.key)||!/url\(/i.test(l.src))),s=[],o=i.map(l=>{if(!/url\(/i.test(l.src))return{f:l,source:null};let n=ci(l.src,l.base);return n&&!n.url.startsWith("data:")&&V.get("u:"+n.url)===void 0&&s.push(fe("u:"+n.url,()=>Q(n.url))),{f:l,source:n}});s.length&&await Promise.all(s);let a="";for(let{f:l,source:n}of o){if(!n){a+=`@font-face{${l.descriptors}src:${l.src};}`;continue}let h=n.url.startsWith("data:")?n.url:V.get("u:"+n.url);h&&(a+=`@font-face{${l.descriptors}src:url("${h}")${n.format?` format("${n.format}")`:""};}`)}return a}var ge=/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,Mt=r=>/[&<>\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/.test(r)?r.replace(ge,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):r,j=r=>/[&<"\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/.test(r)?r.replace(ge,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"):r;function ft(r,t,e){let i=V.get(t);return i!==void 0?i:(r.missing.has(t)||r.missing.set(t,e),null)}var di=/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/g;function ve(r,t){return r.replace(di,(e,i,s,o)=>{var u,c;let a=(c=(u=i!=null?i:s)!=null?u:o)!=null?c:"";if(!a||a.startsWith("data:")||a.startsWith("#"))return e;let l;try{l=new URL(a,document.baseURI).href}catch{return e}let n=l.indexOf("#");if(n>=0&&l.slice(0,n)===location.href.split("#")[0])return`url("${l.slice(n)}")`;let h=ft(t,"u:"+l,()=>Q(l));return h?`url("${h}")`:"none"})}function fi(r,t){for(let e of r.split(","))t.families.add(Lt(e))}function mi(r,t){let e=r.currentSrc||r.src;if(!e)return null;if(e.startsWith("data:"))return e;if(!r.complete||!r.naturalWidth)return null;let i=r.naturalWidth,s=r.naturalHeight,o=Math.max(r.clientWidth,1)*t.o.scale,a=Math.max(r.clientHeight,1)*t.o.scale,l=Math.min(1,Math.max(o/i,a/s));if(l>.62||i*s<4e5||/\.svg(?:[?#]|$)/i.test(e))return ft(t,"u:"+e,()=>Q(e));let n=Math.max(1,Math.ceil(i*l/16)*16),h=Math.max(1,Math.round(n*s/i));return ft(t,`i:${e}|${n}`,()=>si(r,e,n,h))}function pi(r){try{if(r instanceof HTMLCanvasElement)return r.width&&r.height?r.toDataURL():null;if(!r.videoWidth||r.readyState<2)return null;let t=document.createElement("canvas");return t.width=r.videoWidth,t.height=r.videoHeight,t.getContext("2d").drawImage(r,0,0),t.toDataURL("image/jpeg",.92)}catch{return null}}function gi(r){if(!r)return"";let t="";for(let e in r)t+=`${e}:${r[e]};`;return t}function Zt(r,t,e,i){let s=getComputedStyle(r,t),o=s.getPropertyValue("content");if(!o||o==="none"||o==="normal"||o==="-moz-alt-content"||s.getPropertyValue("display")==="none")return"";let a="",l="";for(let u=0;u<N.length;u++){let c=s.getPropertyValue(N[u]);u===Pt&&(l=c),c!==e[u]&&(a+=`${N[u]}:${c};`)}let n=$t.non;for(let u=0;u<G.length;u++){let c=s.getPropertyValue(G[u]);c!==n[u]&&(Ct[u]&&c===l||(c.indexOf("url(")>=0&&(c=ve(c,i)),a+=`${G[u]}:${c};`))}let h="dw"+i.classes++;return i.rules.push(`.${h}${t}{${a}}`),h}function we(r,t,e,i,s){var L;var o,a,l,n;if(r!==s.root&&(a=(o=s.o).skip)!=null&&a.call(o,r))return;let h=r.namespaceURI,u=h===Z;if(!u&&h!==rt)return;let c=r.localName;if(!u&&Ke.has(c)||!Qe.test(c))return;let d=getComputedStyle(r);if(d.getPropertyValue("display")==="none")return;s.nodes++;let m="",v=null,w=!1;if(!u)if(c==="img"){let g=mi(r,s);g&&(m+=` src="${j(g)}"`)}else if(c==="canvas"||c==="video"){let g=pi(r);c="img",g&&(m+=` src="${j(g)}"`)}else if(c==="iframe"||c==="object"||c==="embed"||c==="audio")c="div",w=!0;else if(c==="textarea")v=r.value;else if(c==="input"){let g=r;g.type!=="file"&&(m+=` value="${j(g.value)}"`),g.checked&&(m+=' checked=""')}else c==="option"&&r.selected&&(m+=' selected=""');let E=!u&&(c==="input"||c==="button")?((L=r.getAttribute("type"))!=null?L:"").toLowerCase():"",f=ue(c,h,E),p=u?f:$t,y=new Array(N.length),b="",S=f.inh,P=p.inh;for(let g=0;g<N.length;g++){let A=d.getPropertyValue(N[g]);y[g]=A,(t===null||S[g]!==P[g]||A!==t[g])&&(b+=`${N[g]}:${A};`)}let R=y[Pt];(t===null||y[ct]!==t[ct])&&fi(y[ct],s);let k=f.non,M=p.non,_=!i&&d.getPropertyValue("transform")==="none"&&(d.getPropertyValue("translate")||"none")==="none"&&(d.getPropertyValue("rotate")||"none")==="none"&&(d.getPropertyValue("scale")||"none")==="none"&&(d.getPropertyValue("offset-path")||"none")==="none",I=!1;if(!u&&it>=0&&k[it]!=="none")for(let g=0;g<Tt.length;g++){let A=Tt[g];if(d.getPropertyValue(G[A])!==k[A]){I=!0;break}}for(let g=0;g<G.length;g++){let A=d.getPropertyValue(G[g]),T=M[g],B=k[g]===T&&!(I&&ce[g]);if(g===ae&&i)A=A==="none"?i:`${i} ${A}`;else if(B&&(A===T||Ct[g]&&A===R||g===le&&_||g===he&&d.getPropertyValue("perspective")==="none"))continue;A.indexOf("url(")>=0&&(A=ve(A,s)),b+=`${G[g]}:${A};`}b+=gi((n=(l=s.o).force)==null?void 0:n.call(l,r));let F=Zt(r,"::before",y,s),$=Zt(r,"::after",y,s);if(u){let g=r.attributes;for(let A=0;A<g.length;A++){let{name:T,value:B}=g[A];if(T==="style"||T==="class"||T==="xmlns"||T.startsWith("on")||T.startsWith("xmlns:")||!Je.test(T))continue;let C=B;if((T==="href"||T==="xlink:href")&&C&&!C.startsWith("#")&&!C.startsWith("data:")){let D=C;try{D=new URL(C,document.baseURI).href}catch{continue}let x=ft(s,"u:"+D,()=>Q(D));if(!x)continue;C=x}m+=` ${T}="${j(C)}"`}}else{for(let A of jt["*"]){let T=r.getAttribute(A);T!==null&&(m+=` ${A}="${j(T)}"`)}let g=jt[c];if(g)for(let A of g){let T=r.getAttribute(A);T!==null&&(m+=` ${A}="${j(T)}"`)}}let W=F&&$?`${F} ${$}`:F||$,U=`<${c}${h!==e?` xmlns="${h}"`:""}${W?` class="${W}"`:""} style="${j(b)}"${m}`;if(!u&&Ze.has(c)){s.out.push(U+"/>");return}if(s.out.push(U+">"),v!==null)s.out.push(Mt(v));else if(!w){let g=r.scrollLeft,A=r.scrollTop,T=g||A?`translate(${-g}px,${-A}px)`:"",B=r.shadowRoot,C=B?B.childNodes:r.childNodes;if(!u&&c==="slot"){let D=r.assignedNodes({flatten:!0});D.length&&(C=D)}for(let D=0;D<C.length;D++){let x=C[D];x.nodeType===1?we(x,y,h,T,s):x.nodeType===3&&s.out.push(Mt(x.data))}}s.out.push(`</${c}>`)}function Qt(r,t){let e={o:t,root:r,out:[],rules:[],classes:0,nodes:0,missing:new Map,families:new Set};return we(r,null,rt,"",e),e}var vi={"%":"%25","#":"%23","\n":"%0A","\r":"%0D","	":"%09"};function wi(r){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("distortion-waves: the snapshot would not load")),i.src="data:image/svg+xml;charset=utf-8,"+r.replace(/[%#\n\r\t]/g,s=>vi[s])})}function bi(r){return!r||r==="transparent"||/(?:,|\/)\s*0(?:\.0+)?%?\s*\)$/.test(r)}function yi(r){for(let t=r.parentElement;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(!bi(e))return e}return"#fff"}var xi=typeof navigator<"u"&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//.test(navigator.userAgent),Ri=typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("zoom","2")&&!(typeof navigator<"u"&&/Firefox\//.test(navigator.userAgent));async function Ai(r,t){var f;if(!ti())throw new Error("distortion-waves: no document to read styles in");let e=performance.now(),i=Qt(r,t),s=performance.now()-e;if(i.missing.size){await Promise.all(Array.from(i.missing,([y,b])=>fe(y,b)));let p=performance.now();i=Qt(r,t),s+=performance.now()-p}let o=await ui(i.families),a=performance.now(),l=+t.width.toFixed(3),n=+t.height.toFixed(3),h=Math.max(1,Math.round(t.width*t.scale)),u=Math.max(1,Math.round(t.height*t.scale)),c=o.length>0||i.out.some(p=>p.indexOf("data:")>=0),d=`<style>${Mt(o+i.rules.join(""))}</style>`+i.out.join(""),m=Ri&&t.scale!==1?`<svg xmlns="${Z}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${h}" height="${u}" viewBox="0 0 ${h} ${u}"><foreignObject x="0" y="0" width="${h}" height="${u}"><div xmlns="${rt}" style="position:relative;width:${h}px;height:${u}px;overflow:hidden;"><div style="position:relative;width:${l}px;height:${n}px;overflow:hidden;zoom:${+t.scale.toFixed(4)};">`+d+"</div></div></foreignObject></svg>":`<svg xmlns="${Z}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${l}" height="${n}" viewBox="0 0 ${l} ${n}"><foreignObject x="0" y="0" width="${l}" height="${n}"><div xmlns="${rt}" style="position:relative;width:${l}px;height:${n}px;overflow:hidden;">`+d+"</div></foreignObject></svg>",v=await wi(m);try{await v.decode()}catch{}xi&&c&&await new Promise(p=>setTimeout(p,60));let w=(f=t.into)!=null?f:document.createElement("canvas");(w.width!==h||w.height!==u)&&(w.width=h,w.height=u);let E=w.getContext("2d",{alpha:!1});if(!E)throw new Error("distortion-waves: no 2D canvas");return E.setTransform(1,0,0,1,0,0),E.fillStyle="#fff",E.fillRect(0,0,h,u),E.fillStyle=t.background,E.fillRect(0,0,h,u),E.drawImage(v,0,0,h,u),{canvas:w,walk:s,raster:performance.now()-a,nodes:i.nodes,size:m.length}}function Ei(){kt=""}var Ti=393*852,Si=mt(.22,1,.36,1),Jt=r=>r,ki=.12,Mi=150,Fi=300,Ci=9e6,Pi=3e4,$i=2e3,Li="button, a[href], [role=button], input, select, textarea, summary, label, [data-wave-source]",te=(r,t,e)=>Math.min(Math.max(r,t),e),ht=r=>parseFloat(r)||0,ee=r=>{let t=window;typeof t.requestIdleCallback=="function"?t.requestIdleCallback(r,{timeout:600}):window.setTimeout(r,1)},ie=new Map;function zi(r,t){if(!r)return t;if(typeof r!="string")return r;if(r in ut)return ut[r];if(!/^#?[0-9a-f]{6}$/i.test(r))return t;let e=r.replace("#","").toLowerCase(),i=ie.get(e);return i||(i=Te(Se(e)),ie.set(e,i)),i}function Di(r,t){if(r===t)return!0;if(!r||!t)return!1;let e=Object.keys(r);if(e.length!==Object.keys(t).length)return!1;let i=r,s=t;for(let o of e)if(i[o]!==s[o])return!1;return!0}var _i=["content"],Bi=["content","revealed"],Rt=()=>({canvas:null,ready:!1,stale:!0,busy:!1,dirty:0,cost:0,last:0,began:0,broken:!1,nodes:0,size:0,walk:0,raster:0,count:0});function At(r,t,e){r.style.opacity=t>=1?"":String(Math.max(t,0)),r.style.pointerEvents=e?"":"none",r.toggleAttribute("inert",!e),e?r.removeAttribute("aria-hidden"):r.setAttribute("aria-hidden","true")}var st=class{constructor(t,e,i=null){this.opts={},this.first=!0,this.destroyed=!1,this.canvas=null,this.renderer=null,this.failed=!1,this.positioned=!1,this.geom=null,this.geomDirty=!0,this.epoch=0,this.style=Ot("vertical"),this.styleDirty=!0,this.total=et(this.style),this.particles=[],this.particlesKey="",this.dots={data:new Float32Array(0),count:0},this.front=Et(),this.probe=Et(),this.spot={x:0,y:0,a:0},this.frame={floor:0,gain:0,round:!0,same:!0},this.patch=null,this.primed=!1,this.slots={content:Rt(),revealed:Rt()},this.waiting={content:!1,revealed:!1},this.p=0,this.run=null,this.runAt=0,this.raf=0,this.scrubbing=!1,this.fading=!1,this.mode=null,this.lensAt=null,this.lastProp=void 0,this.shown=NaN,this.srcEl=null,this.srcCss={x:0,y:0,w:1,h:1},this.focusCss=null,this.src={x:0,y:0,w:1,h:1},this.focus=null,this.held=!1,this.playOpts=null,this.launchAt=0,this.clearAt=1,this.press=null,this.pointerInside=!1,this.focusInside=!1,this.refreshTimer=0,this.releaseTimer=0,this.abort=new AbortController,this.still=null,this.lastGain=0,this.lastFloor=0,this.lastDraw=0,this.tick=s=>{this.raf=0;let o=this.run;if(!o){this.scrubbing&&this.paint(s);return}o.t0<0&&(o.t0=s);let a=o.dur>0?(s-o.t0)/o.dur:1;if(a>=1){this.finish();return}this.p=o.from+(o.to-o.from)*o.ease(a),this.paint(s),this.raf=requestAnimationFrame(this.tick)},this.root=t,this.a=e,this.b=i,getComputedStyle(t).position==="static"&&(t.style.position="relative",this.positioned=!0),this.still=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,this.observer=new MutationObserver(s=>this.onMutations(s)),this.observer.observe(t,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),this.resizer=new ResizeObserver(()=>this.onResize()),this.resizer.observe(t),this.listen()}update(t){if(this.destroyed)return;let e=this.opts;this.opts=t;let i=this.first;this.first=!1,(i||e.type!==t.type||e.palette!==t.palette||!Di(e.waveStyle,t.waveStyle))&&(this.styleDirty=!0),(i||e.scale!==t.scale||e.resolution!==t.resolution||e.cornerRadius!==t.cornerRadius)&&(this.geomDirty=!0);let s=t.revealed,o=s!==void 0&&s!==this.lastProp;if(s!==void 0&&(this.lastProp=s),t.scrub!=null){this.scrubTo(t.scrub);return}if(this.scrubbing){this.scrubbing=!1,this.go((s!=null?s:this.p>=.5)?1:0);return}if(i){this.p=s?1:0,this.held=!1,this.show(this.p),t.prewarm!==!1&&this.warm();return}if(o){this.go(s?1:0);return}(this.styleDirty||this.geomDirty)&&!this.run&&this.p>0&&this.p<1&&this.invalidate()}setRevealedLayer(t){var e;t!==this.b&&(this.b=t,this.slots.revealed=Rt(),(e=this.renderer)==null||e.clearScreen("revealed"),this.shown=NaN,!this.run&&!this.scrubbing&&this.show(this.p>=1?1:0))}play(t){this.destroyed||(this.halt(),this.scrubbing=!1,this.p=0,this.held=!1,this.show(0),this.playOpts=t!=null?t:null,this.go(1))}reverse(){this.destroyed||(this.scrubbing=!1,this.go(0))}reset(){var t;this.destroyed||(this.halt(),this.scrubbing=!1,this.p=0,this.held=!1,this.mode=null,(t=this.renderer)==null||t.clear(),this.canvas&&(this.canvas.style.display="none"),this.show(0),this.rest())}async prepare(){this.destroyed||this.opts.capture===!1||this.motionless()||!this.ensureRenderer()||(this.flush(),await Promise.all(this.needed().map(t=>this.fresh(t)?void 0:this.capture(t))))}get debug(){let t=e=>({ready:e.ready,stale:e.stale,busy:e.busy,cost:e.cost,walk:e.walk,raster:e.raster,nodes:e.nodes,size:e.size,count:e.count});return{progress:this.p,running:!!this.run,mode:this.fading?"fade":this.mode,gain:this.lastGain,floor:this.lastFloor,draw:this.lastDraw,clearAt:this.clearAt,duration:this.total,geometry:this.geom,source:this.src,webgl:!!this.renderer&&!this.renderer.lost,content:t(this.slots.content),revealed:t(this.slots.revealed)}}destroy(){this.destroyed||(this.destroyed=!0,this.halt(),clearTimeout(this.refreshTimer),clearTimeout(this.releaseTimer),this.abort.abort(),this.observer.disconnect(),this.resizer.disconnect(),this.dropRenderer(),this.positioned&&(this.root.style.position=""))}measure(){var B;var t,e;this.geomDirty=!1;let i=this.root,s=i.getBoundingClientRect(),o=getComputedStyle(i),a=i.offsetWidth,l=a>0&&s.width>0?s.width/a:1;(!(l>0)||Math.abs(l-1)<.01)&&(l=1);let n=ht(o.borderLeftWidth),h=ht(o.borderTopWidth),u=ht(o.borderRightWidth),c=ht(o.borderBottomWidth),d=s.width/l,m=s.height/l,v=Math.max(d-n-u,1),w=Math.max(m-h-c,1),E=Math.min(d,m)/2,f=(C,D)=>{let x=C.split(" ")[0],q=parseFloat(x)||0;return Math.max(Math.min(x.endsWith("%")?q/100*d:q,E)-D,0)},p=f(o.borderTopLeftRadius,n),y=f(o.borderTopRightRadius,u),b=f(o.borderBottomRightRadius,u),S=f(o.borderBottomLeftRadius,n),P=this.opts.cornerRadius,R=P!=null&&P>=0?P:Math.max(p,y,b,S),k=P!=null&&P>=0&&p+y+b+S===0?`${P}px`:`${p}px ${y}px ${b}px ${S}px`,M=(B=this.opts.scale)!=null?B:"auto",_=typeof M=="number"&&M>0?M:te(Math.sqrt(v*w/Ti),.6,2.2),I=((t=this.renderer)==null?void 0:t.maxTextureSize)||4096,F=this.opts.resolution&&this.opts.resolution>0?this.opts.resolution:(window.devicePixelRatio||1)*l,$=Math.min(F,Math.sqrt(Ci/(v*w)),I/v,I/w),W=Math.max(1,Math.round(v*$)),U=Math.max(1,Math.round(w*$)),L=this.geom,g=!L||L.W!==W||L.H!==U||L.w!==v||L.h!==w||L.bl!==n||L.bt!==h,A=!L||L.k!==_||L.radius!==R;this.geom={w:v,h:w,bw:d,bh:m,bl:n,bt:h,anc:l,k:_,vw:v/_,vh:w/_,bs:$,W,H:U,radius:R,radii:k};let T=this.canvas;if(T&&((T.width!==W||T.height!==U)&&(T.width=W,T.height=U),T.style.borderRadius!==k&&(T.style.borderRadius=k)),g&&(this.epoch++,this.slots.content.stale=!0,this.slots.revealed.stale=!0),(g||A||this.styleDirty)&&(this.restyle(),this.run||this.scrubbing)){if((e=this.srcEl)!=null&&e.isConnected){let C=this.srcEl.getBoundingClientRect();C.width>0&&C.height>0&&(this.srcCss=this.local(C))}this.retime()}}local(t){let e=this.geom,i=this.root.getBoundingClientRect();return{x:(t.left-i.left)/e.anc-e.bl,y:(t.top-i.top)/e.anc-e.bt,w:t.width/e.anc,h:t.height/e.anc}}restyle(){var l,n;let t=this.geom;if(!t)return;this.styleDirty=!1;let e=this.opts,i=Ot((l=e.type)!=null?l:"vertical"),s=e.waveStyle;if(s){let h=i,u=s;for(let c in u){let d=u[c];c!=="palette"&&c!=="type"&&c!=="cornerRadius"&&typeof d=="number"&&isFinite(d)&&(h[c]=d)}}i.palette=zi((n=e.palette)!=null?n:s==null?void 0:s.palette,i.palette),i.cornerRadius=t.radius/t.k;let o=Math.sqrt(t.k);i.hairlineWidth/=o,i.particleSize/=o,this.style=i,this.total=et(i);let a=`${Math.round(i.particleCount)}|${i.particleSize}|${i.particleLife}`;a!==this.particlesKey&&(this.particlesKey=a,this.particles=Ue(i),this.dots.data.length<this.particles.length*3&&(this.dots={data:new Float32Array(this.particles.length*3),count:0}))}aim(t){var w,E;var e,i;let s=this.opts,o=(w=(e=this.playOpts)==null?void 0:e.source)!=null?w:s.source;if(t===0&&this.held&&o==null)return;let a=this.geom,l=performance.now(),n=this.press&&l-this.press.t<$i?this.press:null,h=null,u=null;if(o&&typeof o.getBoundingClientRect=="function"?h=o:o&&"current"in o?h=o.current:o&&(u=o),!h&&!u){if((i=n==null?void 0:n.el)!=null&&i.isConnected)h=n.el;else if(!n){let f=document.activeElement;f&&f!==this.root&&this.root.contains(f)&&(h=f)}}if(h){let f=h.getBoundingClientRect();f.width>0&&f.height>0?u=this.local(f):h=null}let c=(E=s.type)!=null?E:"vertical",d=n?this.local({left:n.x,top:n.y,width:0,height:0}):null,m=null,v=this.playOpts&&"focus"in this.playOpts?this.playOpts.focus:s.focus;if(v!==void 0?m=v:d&&(!h||h===n.el)&&(m={x:d.x,y:d.y}),!u){let f=a.k;if(c==="center"){let p=d!=null?d:{x:a.w/2,y:a.h/2};u={x:p.x-29*f,y:p.y-29*f,w:58*f,h:58*f}}else if(c==="horizontal"){let p=Math.min(a.h*.5,240*f);u={x:-20*f,y:(a.h-p)/2,w:40*f,h:p}}else{let p=Math.min(a.w-48*f,345*f);u={x:(a.w-p)/2,y:a.h-82*f,w:p,h:58*f}}}this.srcEl=h,this.srcCss=u,this.focusCss=m}retime(){let t=this.geom,e=this.style,i=t.k,s=this.srcCss;this.src={x:s.x/i,y:s.y/i,w:s.w/i,h:s.h/i},this.focus=this.focusCss?{x:this.focusCss.x/i,y:this.focusCss.y/i}:null,this.total=et(e),this.launchAt=e.anticipation/this.total;let o=n=>vt(n,this.src,t.vw,t.vh,e,this.focus,this.probe).hasCleared;if(!o(1)){this.clearAt=1;return}let a=this.launchAt,l=1;for(let n=0;n<22;n++){let h=(a+l)/2;o(h)?l=h:a=h}this.clearAt=l}motionless(){var i;var t;let e=(i=this.opts.reducedMotion)!=null?i:"system";return e==="always"||e==="system"&&!!((t=this.still)!=null&&t.matches)}needed(){return this.b?Bi:_i}fresh(t){let e=this.slots[t];return e.ready&&!e.stale}halt(){cancelAnimationFrame(this.raf),this.raf=0,this.run=null,this.fading=!1,this.playOpts=this.playOpts&&null}go(t){var e;if(this.destroyed)return;clearTimeout(this.refreshTimer),clearTimeout(this.releaseTimer),this.flush();let i=!this.run&&(this.p<=0||this.p>=1);if(i&&this.p===t){this.playOpts=null;return}if(cancelAnimationFrame(this.raf),this.raf=0,this.motionless()||!this.ensureRenderer()){(e=this.renderer)==null||e.clear(),this.canvas&&(this.canvas.style.display="none"),this.fading=!0,this.mode=null,this.run={from:this.p,to:t,t0:-1,dur:Fi*Math.abs(t-this.p),ease:Jt},this.raf=requestAnimationFrame(this.tick);return}this.fading=!1,this.measure(),(i||this.geomDirty)&&(this.aim(t),this.mode=null),this.retime(),this.playOpts=null;let s=this.total;if(this.run={from:this.p,to:t,t0:-1,dur:(t===1?s:s/Math.max(this.style.returnSpeed,.05))*1e3,ease:t===1?Jt:Si},i){let o=this.opts.capture!==!1;this.runAt=performance.now();let a=o;for(let l of this.needed()){let n=this.fresh(l);this.waiting[l]=o&&!n,n||(a=!1,o&&!this.slots[l].busy&&this.capture(l))}this.lensAt=a?-1/0:null}this.canvas.style.display="block",this.raf=requestAnimationFrame(this.tick)}paint(t){if(this.fading||!this.renderer||this.renderer.lost){this.show(this.p);return}let e=performance.now();this.draw(t),this.lastDraw=performance.now()-e}invalidate(){!this.raf&&!this.destroyed&&(this.raf=requestAnimationFrame(this.tick))}finish(){var t,e;let i=this.run.to;this.run=null,this.p=i,this.fading=!1,this.mode=null,this.lensAt=null,this.waiting.content=this.waiting.revealed=!1,this.lastGain=this.lastFloor=0,this.held=i===1,this.renderer&&!this.renderer.lost&&this.renderer.clear(),this.canvas&&(this.canvas.style.display="none"),this.show(i),this.rest(),(e=(t=this.opts).onFinish)==null||e.call(t,i===1)}scrubTo(t){let e=te(t,0,1);if(!this.scrubbing){let i=!this.run&&(this.p<=0||this.p>=1);if(this.halt(),this.scrubbing=!0,clearTimeout(this.refreshTimer),clearTimeout(this.releaseTimer),this.flush(),this.motionless()||!this.ensureRenderer())this.fading=!0;else{if(this.measure(),i&&(this.aim(1),this.mode=null),this.retime(),this.waiting.content=this.waiting.revealed=!1,this.lensAt=-1/0,this.opts.capture!==!1)for(let s of this.needed())!this.fresh(s)&&!this.slots[s].busy&&this.capture(s);this.canvas.style.display="block"}}e===this.p&&this.shown===this.shown&&!this.styleDirty&&!this.geomDirty||(this.p=e,this.invalidate())}draw(t){let e=this.renderer;this.geomDirty?this.measure():this.styleDirty&&(this.restyle(),this.retime());let i=this.geom,s=this.style,o=this.p;if(o<=0||o>=1){e.clear(),this.lastGain=this.lastFloor=0,this.show(o>=1?1:0);return}let a=!!this.b,l=vt(o,this.src,i.vw,i.vh,s,this.focus,this.front),n=this.slots.content,h=this.slots.revealed,u=this.opts.capture!==!1,c=u&&n.ready&&!this.waiting.content&&(!a||h.ready&&!this.waiting.revealed),d=0;c&&(this.lensAt===null&&(this.lensAt=t),d=this.scrubbing||this.lensAt===-1/0?1:z(0,Mi,t-this.lensAt));let m=0,v=!0,w=c,E=ki/this.total;a&&(!this.scrubbing&&this.mode===null&&o>this.launchAt&&o<this.clearAt+E&&(this.mode=c?"lens":"plain"),!this.scrubbing&&this.mode!==null&&(w=this.mode==="lens"),w?(v=!1,o>=this.clearAt?(this.show(1),m=1-z(this.clearAt,this.clearAt+E,o)):this.show(0)):(d=0,this.show(l.hasCleared?1:l.launched?z(.08,.7,l.moved):0))),this.lastGain=d,this.lastFloor=m,e.setSize(i.vw,i.vh),e.setBlur(s.blur);let f=Gt(o*this.total,i.vw,i.vh,s.cornerRadius,s.rimPulse),p=this.dots,y=0;if(l.time>0){let S=this.src,P=this.particles,R=this.spot;for(let k=0;k<P.length;k++){let M=P[k];Ie(M,l,S,s,R),!(R.a<=.002)&&(p.data[y*3]=R.x,p.data[y*3+1]=R.y,p.data[y*3+2]=Math.floor(M.size*10)+Math.min(R.a,.999),y++)}}p.count=y;let b=this.frame;b.floor=m,b.gain=d,b.same=v,c&&this.patchLive(),e.render(l,s,f,p,b),u&&this.chase(t,l,d>0&&(l.energy>0||l.gravity>0)||m>0||a&&w&&l.launched&&o<this.clearAt+E)}patchLive(){let t=this.renderer,e=this.geom;if(!t||!e)return;let i=this.root.querySelectorAll("canvas[data-dw-live]");if(!i.length)return;let s=!1,o=!1;for(let a=0;a<i.length;a++){let l=i[a],n=this.a.contains(l)?"content":this.b&&this.b.contains(l)?"revealed":null;if(!n||!l.width||!l.height)continue;let h=this.slots[n].canvas;if(!h||!t.has(n))continue;let u=this.local(l.getBoundingClientRect()),c=e.bs,d=u.x*c,m=u.y*c,v=Math.max(0,Math.floor(d)),w=Math.max(0,Math.floor(m)),E=Math.min(h.width,Math.ceil(d+u.w*c)),f=Math.min(h.height,Math.ceil(m+u.h*c));if(E<=v||f<=w)continue;let p=E-v,y=f-w,b=this.patch;b||(b=this.patch=document.createElement("canvas")),(b.width!==p||b.height!==y)&&(b.width=p,b.height=y);let S=b.getContext("2d");if(!S)return;S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="copy",S.drawImage(h,v,w,p,y,0,0,p,y),S.globalCompositeOperation="source-over",S.drawImage(l,0,0,l.width,l.height,d-v,m-w,u.w*c,u.h*c),t.patchScreen(n,b,v,w),n==="content"?s=!0:o=!0}s&&t.reblur("content"),o&&t.reblur("revealed")}chase(t,e,i){var a;let s=(a=this.opts.live)!=null?a:!0,o=this.needed();for(let l=0;l<o.length;l++){let n=o[l],h=this.slots[n];if(!(h.busy||h.broken)){if(this.waiting[n]||!h.ready){this.capture(n);continue}if(s===!1||!i||this.scrubbing){this.scrubbing&&h.stale&&this.capture(n);continue}t-h.last<Math.max(90,h.cost*6)||(!h.stale&&s==="animations"&&this.animating(n)&&(h.stale=!0),h.stale&&this.capture(n))}}}animating(t){let e=t==="content"?this.a:this.b;return!e||typeof e.getAnimations!="function"?!1:e.getAnimations({subtree:!0}).some(i=>i.playState==="running")}show(t){if(t===this.shown)return;this.shown=t;let e=this.b;if(!e)At(this.a,1,!0);else{let i=t>.5;At(this.a,t>=1?0:1,!i),At(e,t,i)}this.flush()}ensureRenderer(){if(this.renderer)return this.renderer.lost?null:this.renderer;if(this.failed||this.destroyed)return null;let t=document.createElement("canvas");t.setAttribute("data-dw-skip",""),t.setAttribute("aria-hidden","true");let e=t.style;e.position="absolute",e.left=e.top="0",e.width=e.height="100%",e.pointerEvents="none",e.zIndex="1",e.display="none";let i=new dt(t,{alpha:!0});if(!i.ok)return this.failed=!0,null;let s={signal:this.abort.signal};return t.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.slots.content.ready=this.slots.revealed.ready=!1,this.run&&this.finish()},s),t.addEventListener("webglcontextrestored",()=>{this.destroyed||this.canvas!==t||(this.renderer=new dt(t,{alpha:!0}),this.primed=!1,this.slots.content.stale=this.slots.revealed.stale=!0,this.scheduleRefresh(!0))},s),this.root.appendChild(t),this.canvas=t,this.renderer=i,this.primed=!1,this.slots.content.ready=this.slots.revealed.ready=!1,this.geomDirty=!0,this.flush(),i}dropRenderer(){var t,e;let i=this.renderer,s=this.canvas;this.renderer=null,this.canvas=null;for(let o of["content","revealed"]){let a=this.slots[o];a.ready=!1,a.stale=!0,a.canvas=null}i!=null&&i.ok&&(i.dispose(),(e=(t=s==null?void 0:s.getContext("webgl2"))==null?void 0:t.getExtension("WEBGL_lose_context"))==null||e.loseContext()),s==null||s.remove(),this.destroyed||this.flush()}async capture(t){var m;let e=this.slots[t],i=t==="content"?this.a:this.b,s=this.renderer;if(e.busy||this.destroyed||!i||!s||s.lost)return;this.flush(),(this.geomDirty||!this.geom)&&this.measure();let o=this.geom,a=this.root,l=this.canvas,n=t==="content"?this.b:this.a,h=e.dirty,u=this.epoch,c=performance.now();e.busy=!0,e.began=c;let d=!1;try{let v=p=>p===l||p===n||p.hasAttribute("data-dw-skip")||p.hasAttribute("data-dw-live"),w=yi(a),E,f=this.opts.capture;if(typeof f=="function")E=await f({element:a,slot:t,width:o.w,height:o.h,scale:o.bs,background:w,ignore:v});else{let p={"border-radius":"0",position:"absolute",left:`${-o.bl}px`,top:`${-o.bt}px`,right:"auto",bottom:"auto",margin:"0",transform:"none",translate:"none",rotate:"none",scale:"none",opacity:"1",visibility:"visible",width:`${o.bw}px`,height:`${o.bh}px`,"box-sizing":"border-box","min-width":"0","min-height":"0","max-width":"none","max-height":"none"},y={opacity:"1",visibility:"visible"},b=await Ai(a,{width:o.w,height:o.h,scale:o.bs,background:w,skip:v,force:S=>S===a?p:S===i?y:void 0,into:(m=e.canvas)!=null?m:void 0});e.canvas=b.canvas,e.walk=b.walk,e.raster=b.raster,e.nodes=b.nodes,e.size=b.size,E=b.canvas}if(this.destroyed||this.renderer!==s||s.lost||u!==this.epoch)return;s.setScreen(E,o.vw,o.vh,this.style.blur,t),e.ready=!0,e.stale=e.dirty!==h,e.broken=!1,e.count++,d=!0}catch(v){e.broken=!0,typeof console<"u"&&console.warn("distortion-waves: could not picture the element; the wave runs without its lens.",v)}finally{e.busy=!1,e.last=performance.now(),e.cost=e.last-c}this.destroyed||(d&&(c>=this.runAt||!e.stale)&&(this.waiting[t]=!1),e.broken&&(this.waiting[t]=!1),this.scrubbing?this.invalidate():this.run||(d&&this.prime(),this.scheduleRefresh()))}prime(){let t=this.renderer,e=this.geom;if(this.primed||!t||t.lost||!e)return;let i=this.needed();for(let h=0;h<i.length;h++)if(!this.slots[i[h]].ready)return;this.primed=!0;let s=this.style,o=Math.min(e.vw,e.vh)/4,a={x:(e.vw-o)/2,y:(e.vh-o)/2,w:o,h:o},l=vt((s.anticipation+s.travel*.1)/et(s),a,e.vw,e.vh,s,null,this.probe),n=this.dots.data.length>=3?this.dots:null;n&&(n.data[0]=e.vw/2,n.data[1]=e.vh/2,n.data[2]=10.5,n.count=1),t.setSize(e.vw,e.vh),t.setBlur(s.blur),t.prime(l,s,Gt(0,e.vw,e.vh,s.cornerRadius,s.rimPulse),n,{floor:0,gain:1,round:!0,same:!this.b}),n&&(n.count=0)}warm(){this.opts.capture!==!1&&ee(()=>{this.destroyed||this.run||this.scrubbing||this.motionless()||!this.ensureRenderer()||(this.refresh(),this.rest())})}refresh(){if(!(this.destroyed||this.run||this.scrubbing||this.opts.capture===!1||!this.renderer||this.renderer.lost)){this.flush();for(let t of this.needed()){let e=this.slots[t];!this.fresh(t)&&!e.busy&&!e.broken&&this.capture(t)}}}scheduleRefresh(t=!1){if(this.destroyed||this.run||this.scrubbing||this.opts.capture===!1||!this.renderer||this.renderer.lost||!t&&!this.pointerInside&&!this.focusInside||this.fresh("content")&&(!this.b||this.fresh("revealed")))return;clearTimeout(this.refreshTimer);let e=Math.max(this.slots.content.cost,this.slots.revealed.cost);this.refreshTimer=window.setTimeout(()=>ee(()=>this.refresh()),Math.max(140,e*8))}rest(){this.destroyed||(this.scheduleRefresh(),clearTimeout(this.releaseTimer),!(this.pointerInside||this.focusInside||!this.renderer)&&(this.releaseTimer=window.setTimeout(()=>{this.destroyed||this.run||this.scrubbing||this.pointerInside||this.focusInside||this.dropRenderer()},Pi)))}mark(t){if(t&&t!==this.root){let o=t.nodeType===1?t:t.parentElement,a=o&&typeof o.closest=="function"?o.closest("[data-dw-skip],canvas[data-dw-live]"):null;if(a&&this.root.contains(a))return!1}let e=this.slots.content,i=this.slots.revealed,s=!!t&&this.a.contains(t);return!s&&t&&this.b&&this.b.contains(t)||(e.dirty++,e.stale=!0,e.broken=!1),s||(i.dirty++,i.stale=!0,i.broken=!1),!0}onMutations(t){let e=!1;for(let i of t){let s=i.target;if(s!==this.canvas){if(i.type==="attributes"){if((s===this.a||s===this.b)&&(i.attributeName==="style"||i.attributeName==="inert"||i.attributeName==="aria-hidden"))continue}else if(i.type==="childList"&&s===this.root){let o=!0;for(let a of[i.addedNodes,i.removedNodes])for(let l=0;l<a.length;l++){let n=a[l];n.nodeType===1&&n.hasAttribute("data-dw-skip")||(o=!1)}if(o)continue}this.mark(s)&&(e=!0)}}e&&this.scheduleRefresh()}flush(){let t=this.observer.takeRecords();t.length&&this.onMutations(t)}onResize(){let t=this.geom;this.geomDirty=!0,t&&(this.scrubbing?this.invalidate():this.run||this.scheduleRefresh(!0))}listen(){var t;let e=this.root,i={signal:this.abort.signal,passive:!0},s={...i,capture:!0},o=l=>{this.mark(l.target)&&this.scheduleRefresh()};e.addEventListener("pointerdown",l=>{let n=l.target,h=n&&typeof n.closest=="function"?n.closest(Li):null;this.press={el:h&&e.contains(h)?h:null,x:l.clientX,y:l.clientY,t:performance.now()}},s),e.addEventListener("pointerenter",()=>{this.pointerInside=!0,clearTimeout(this.releaseTimer),!this.renderer&&!this.run&&this.opts.capture!==!1?this.warm():this.scheduleRefresh()},i),e.addEventListener("pointerleave",()=>{this.pointerInside=!1,!this.run&&!this.scrubbing&&this.rest()},i),e.addEventListener("pointerover",o,i),e.addEventListener("pointerout",o,i),e.addEventListener("focusin",l=>{this.focusInside=!0,clearTimeout(this.releaseTimer),o(l)},i),e.addEventListener("focusout",l=>{let n=l.relatedTarget;this.focusInside=!!n&&e.contains(n),o(l),!this.focusInside&&!this.run&&!this.scrubbing&&this.rest()},i);for(let l of["input","change","transitionend","animationend"])e.addEventListener(l,o,i);e.addEventListener("scroll",o,s),e.addEventListener("load",l=>{this.mark(l.target),this.scheduleRefresh(!0)},s);let a=document.fonts;(t=a==null?void 0:a.addEventListener)==null||t.call(a,"loadingdone",()=>{Ei(),this.mark(null),this.scheduleRefresh(!0)},i)}},re=typeof window<"u"?It:Wt,Ft={gridArea:"1 / 1",minWidth:0,minHeight:0,isolation:"isolate"},se={...Ft,opacity:0,pointerEvents:"none"},Ui={gridArea:"1 / 1",minWidth:0,minHeight:0,position:"relative",zIndex:2,pointerEvents:"none"},Ii=':where([data-dw-layer="overlay"])>*{pointer-events:auto}',Xi=_t(function(r,t){let{children:e,revealedContent:i,overlay:s,revealed:o,type:a,source:l,focus:n,waveStyle:h,palette:u,scale:c,cornerRadius:d,scrub:m,capture:v,live:w,prewarm:E,resolution:f,reducedMotion:p,onFinish:y,style:b,...S}=r,P=J(null),R=J(null),k=J(null),M=J(null),[_]=Bt(()=>!!o),I=i!=null&&i!==!1;return re(()=>{let F=new st(P.current,R.current,k.current);return M.current=F,()=>{F.destroy(),M.current=null}},[]),re(()=>{let F=M.current;F&&(F.setRevealedLayer(k.current),F.update({revealed:o,type:a,source:l,focus:n,waveStyle:h,palette:u,scale:c,cornerRadius:d,scrub:m,capture:v,live:w,prewarm:E,resolution:f,reducedMotion:p,onFinish:y}))}),Ut(t,()=>({play:F=>{var $;return($=M.current)==null?void 0:$.play(F)},reverse:()=>{var F;return(F=M.current)==null?void 0:F.reverse()},reset:()=>{var F;return(F=M.current)==null?void 0:F.reset()},prepare:()=>{var $;var F;return($=(F=M.current)==null?void 0:F.prepare())!=null?$:Promise.resolve()},get element(){return P.current},get controller(){return M.current}}),[]),gt("div",{ref:P,"data-distortion-wave":"",...S,style:{display:"grid",isolation:"isolate",...b},children:[nt("div",{ref:R,"data-dw-layer":"content",style:I&&_?se:Ft,children:e}),I?nt("div",{ref:k,"data-dw-layer":"revealed",style:_?Ft:se,children:i}):null,s!=null&&s!==!1?gt("div",{"data-dw-layer":"overlay","data-dw-skip":"",style:Ui,children:[nt("style",{"data-dw-skip":"",children:Ii}),s]}):null]})});return Ee(Wi);})();
