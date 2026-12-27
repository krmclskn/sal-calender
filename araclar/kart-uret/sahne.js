// SDF sahneleri: malzeme 1 krom 2 altin 3 cam 4 isik 10+ parlak renk (c0..c3)
const ORTAK=`#version 300 es
precision highp float;out vec4 O;uniform vec2 R,J;uniform int A;
uniform vec3 S0,S1,F0,c0,c1,c2,c3;
#define PI 3.14159265
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sph(vec3 p,float r){return length(p)-r;}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float tor(vec3 p,float a,float b){return length(vec2(length(p.xy)-a,p.z))-b;}
float cyl(vec3 p,float r,float h,float k){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h)+k;return min(max(d.x,d.y),0.)+length(max(d,0.))-k;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float r=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);vec3 w=mix(1.-f,f,o);r+=w.x*w.y*w.z*h3(i+o);}return r;}
float fb(vec3 p){return vn(p)*.55+vn(p*2.1)*.28+vn(p*4.3)*.17;}
`
const SON=`
vec2 M(vec3 p){return U(vec2(p.y,0.),map(p));}
vec3 N(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*M(p+e.xyy).x+e.yyx*M(p+e.yyx).x+e.yxy*M(p+e.yxy).x+e.xxx*M(p+e.xxx).x);}
vec3 env(vec3 d){
 float t=clamp(d.y*.95+.05,0.,1.);vec3 c=mix(S1,S0,smoothstep(0.,.75,t));
 if(d.y<0.)c=mix(S1*.8,F0,smoothstep(0.,-.3,d.y));
 vec3 q=d;q.xz*=r2(.5);
 float k=smoothstep(.13,.02,abs(q.x-.62))*smoothstep(-.1,.2,d.y)*smoothstep(1.,.7,d.y)*step(q.z,.45);
 float k2=smoothstep(.07,.0,abs(q.x+.8))*smoothstep(-.05,.1,d.y)*step(q.z,.5);
 float u=smoothstep(.8,.95,d.y);
 return c+vec3(1.,.96,.9)*(k*2.6+k2*1.6+u*1.7);}
float go(vec3 o,vec3 d,float s,float m){float t=.004;for(int i=0;i<170;i++){float h=M(o+d*t).x*s;if(h<.0007*(1.+t*.3))break;t+=h*.82;if(t>m)break;}return t;}
float ao(vec3 p,vec3 n){float a=0.,w=1.;for(int i=1;i<6;i++){float h=.05*float(i*i)*.6+.02;a+=(h-M(p+n*h).x)*w;w*=.62;}return clamp(1.-1.5*a,0.,1.);}
float sh(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<46;i++){float h=M(o+d*t).x;r=min(r,9.*h/t);t+=clamp(h,.02,.25);if(r<.01||t>9.)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
vec3 renk(vec3 o,vec3 d){
 vec3 T=vec3(1.),C=vec3(0.);float s=1.;vec3 L=normalize(vec3(-.55,.85,-.6));
 for(int b=0;b<7;b++){
  float t=go(o,d,s,26.);
  if(t>=26.){vec3 e=env(d);if(b==0){vec2 g=d.xy*190.;float st=step(.9965,h1(floor(g)))*smoothstep(.05,.4,d.y);e=mix(S1,S0,smoothstep(-.02,.42,d.y));e+=st*.7*smoothstep(.12,.0,dot(e,vec3(.33)));}C+=T*e;break;}
  vec3 p=o+d*t,n=N(p)*s;float m=map(p).y;bool yer=p.y<map(p).x;if(yer)m=0.;
  float f=pow(1.-max(dot(-d,n),0.),5.);
  if(m==4.){C+=T*(c0*1.55+vec3(1.,.8,.5)*.42*pow(max(dot(-d,n),0.),2.5));break;}
  if(m==3.){
   float e=s>0.?1./1.42:1.42;vec3 rr=refract(d,n,e);
   if(s>0.)C+=T*env(reflect(d,n))*(.05+.95*f)*.8;
   if(dot(rr,rr)<.01){d=reflect(d,n);o=p+n*.006;}
   else{o=p-n*.008;d=rr;s=-s;T*=s<0.?mix(vec3(1.),c3,.16):vec3(.97);}
   continue;}
  float A0=ao(p,n);
  if(m==1.||m==2.||m==5.){vec3 k=m==1.?vec3(.9,.92,.96):m==2.?vec3(1.,.72,.34):mix(vec3(.75),iri(dot(n,-d)*1.3+p.y*.25),.75);T*=mix(k,vec3(1.),f)*mix(.45,1.,A0);d=reflect(d,n);o=p+n*.006;continue;}
  vec3 k;float kr=.045,pa=60.;
  if(m==0.){
   k=F0;kr=.2;float z=p.z;
   #ifdef ZEMIN
   k=zemin(p);
   #endif
  }else{k=m<10.5?c0:m<11.5?c1:m<12.5?c2:c3;
   #ifdef DOKU
   k=doku(p,k,m);
   #endif
  }
  float df=max(dot(n,L),0.)*sh(p+n*.01,L);
  vec3 am=mix(F0*.6+S1*.35,S0*.6+.32,n.y*.5+.5);
  C+=T*k*(df*vec3(1.35,1.25,1.12)+am*.62*A0)*(1.-kr);
  if(m!=0.)C+=T*pow(max(dot(reflect(d,n),L),0.),110.)*.9*df;
  if(m==0.){float dist=length(p.xz-vec2(0.,.4));C+=T*c0*isik()*.9/(1.+dist*dist*3.);}
  float w=mix(kr,1.,f);if(m==0.){w=mix(.26,.92,pow(1.-max(dot(-d,n),0.),3.));}
  T*=w*mix(.5,1.,A0);if(max(T.x,max(T.y,T.z))<.02)break;
  d=reflect(d,n);if(m==0.){d=normalize(d+(vec3(h3(p*91.+J.x),h3(p*57.+J.y),h3(p*33.+J.x))-.5)*.045);}
  o=p+n*.006;}
 return C;}
void main(){vec2 u=((gl_FragCoord.xy+J)*2.-R)/R.x;
 vec3 ro=KAM,ta=BAK,w=normalize(ta-ro),r=normalize(cross(vec3(0,1,0),w)),q=cross(w,r);
 vec3 c=renk(ro,normalize(u.x*r+u.y*q+w*ODAK));
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.05));
 c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.16);
 O=vec4(c,1.);}`
const h=x=>[1,3,5].map(i=>Math.pow(parseInt(x.slice(i,i+2),16)/255,2.1))
// [ad, gok ust, gok ufuk, zemin, c0,c1,c2,c3, map, ek]
const SAHNE={
1:['#0b1238','#ff6a3c','#1a0d10','#ffb24a','#f4eedb','#ff582d','#ffd9a0',`
 float k=box(p-vec3(0,1.25,0),vec3(1.02,1.75,.26),.05);vec3 q=p-vec3(0,1.62,0);float d=length(q.xy)-.66;d=min(d,max(abs(p.x)-.66,p.y-1.62));k=max(k,-d);
 vec2 r=vec2(k,11.);r=U(r,vec2(sph(p-vec3(0,1.3,.75),.5),4.));for(int i=0;i<3;i++)r=U(r,vec2(box(p-vec3(0,.07+.14*float(i),-.95+.33*float(i)),vec3(1.02-.0*float(i),.07,.19),.02),11.));return r;`,{isik:1.1}],
2:['#1c5b4a','#e9e4bf','#0d1f1a','#ff3d2e','#f4eedb','#c5afff','#ffffff',`
 vec3 q=p-vec3(0,1.42,.25);q.yz*=r2(.12);q.xz*=r2(.35);vec2 r=vec2(tor(q,1.16,.13),2.);r=U(r,vec2(max(length(q.xy)-1.1,abs(q.z+.02)-.03),1.));
 r=U(r,vec2(sph(p-vec3(.62,.36,-1.15),.36),10.));r=U(r,vec2(sph(p-vec3(-.75,.17,-1.35),.17),12.));r=U(r,vec2(cyl(p-vec3(0,.09,.3),.5,.09,.05),2.));return r;`],
3:['#f7b6cf','#ffe9c9','#3a1220','#39a845','#244eff','#ffffff','#c5ed96',`
 vec2 r=vec2(sph(p-vec3(0,.98,0),.68),1.);float s=cap(p,vec3(0,1.6,0),vec3(.05,2.25,0),.05);vec3 a=p-vec3(-.36,2.42,0);a.xy*=r2(.62);vec3 b=p-vec3(.46,2.55,0);b.xy*=r2(-.75);
 s=smin(s,ell(a,vec3(.44,.19,.1)),.12);s=smin(s,ell(b,vec3(.52,.22,.11)),.12);r=U(r,vec2(s*.8,10.));float k=9.;for(int i=0;i<7;i++){float g=float(i)*.9+.3;vec3 e=vec3(cos(g)*1.25,.05,sin(g)*1.05);vec3 o=vec3(cos(g+.5)*.6,.42,sin(g+.5)*.5);k=smin(k,min(cap(p,o*vec3(.8,1.1,.8),o,.085),cap(p,o,e,.06)),.14);}r=U(r,vec2(k*.9,10.));return r;`],
4:['#2a2350','#d9ccff','#141022','#ff582d','#f4eedb','#c5afff','#c5afff',`
 vec3 q=p-vec3(0,1.42,.1);q.xz*=r2(.42);vec2 r=vec2(tor(q,1.02,.3),3.);r=U(r,vec2(sph(p-vec3(.98,.2,-1.),.2),10.));return r;`],
5:['#0a0710','#6b1a12','#0e0608','#ff5a1e','#ffbc36','#1c1c20','#ffd2a8',`
 vec3 q=p-vec3(0,1.12,0);q.xz*=r2(.62);vec2 r=vec2(abs(box(q,vec3(.98),.13)+.05)-.05,3.);vec3 w=q;float g=sph(w,.5)+(fb(w*5.)-.5)*.16;r=U(r,vec2(g*.8,4.));return r;`,{isik:1.6}],
6:['#ff4f7d','#ffd3c2','#3b0a1c','#ff2e63','#f4eedb','#244eff','#ffffff',`
 vec2 r=vec2(sph(p-vec3(0,1.38,-.7),.2),1.);for(int i=0;i<5;i++){float f=float(i);vec3 q=p-vec3(0,1.38,-.45+f*.42);r=U(r,vec2(tor(q,.42+f*.27,.075+f*.012),mod(f,2.)<.5?11.:10.));}return r;`],
7:['#8fd0f0','#f7f0d6','#23323a','#ff582d','#244eff','#ffbc36','#f4eedb',`
 vec2 r=vec2(ell(p-vec3(0,.36,0),vec3(1.02,.37,.8)),13.);vec3 q=p-vec3(.14,.98,0);q.xy*=r2(.1);r=U(r,vec2(ell(q,vec3(.76,.28,.62)),10.));q=p-vec3(-.1,1.46,0);q.xy*=r2(-.12);r=U(r,vec2(ell(q,vec3(.54,.24,.46)),11.));r=U(r,vec2(sph(p-vec3(.06,1.96,0),.29),1.));q=p-vec3(0,2.4,0);q.xy*=r2(.2);r=U(r,vec2(ell(q,vec3(.4,.15,.32)),12.));r=U(r,vec2(sph(p-vec3(.03,2.69,0),.14),10.));r.x*=.8;return r;`],
8:['#d8d2c4','#fff8ea','#26282f','#1f49d8','#f4eedb','#ffbc36','#ffffff',`
 vec3 q=p-vec3(0,1.02,0);float o=ell(q,vec3(1.14,1.,1.14));float i=ell(q-vec3(0,.1,0),vec3(1.04,.96,1.04));float k=max(max(o,-i),q.y-.42);float v=min(abs(fb(q*1.25+3.)-.5),abs(fb(q*1.1+9.)-.47));
 vec2 r=vec2((k-.018*smoothstep(.018,.0,v))*.62,v<.013?2.:10.);r=U(r,vec2(cyl(p-vec3(0,.07,0),.5,.07,.03),10.));return r;`],
9:['#123b2a','#ffbc36','#1c1408','#ff3d2e','#f4eedb','#1c1c20','#ffffff',`
 vec3 q=p-vec3(0,1.32,.1);q.yz*=r2(1.12);vec2 r=vec2(cyl(q,1.2,.16,.07),2.);r=U(r,vec2(cyl(q-vec3(0,.13,0),1.04,.05,.01),11.));vec3 n=q-vec3(0,.27,0);n.xz*=r2(.62);
 float a=max(abs(n.x)*.97+abs(n.z)*.2-.17,abs(n.y)-.045);r=U(r,vec2(a*.9,n.z>0.?10.:12.));r=U(r,vec2(sph(q-vec3(0,.29,0),.11),1.));for(int i=0;i<12;i++){vec3 t=q-vec3(0,.19,0);t.xz*=r2(float(i)*PI/6.);r=U(r,vec2(box(t-vec3(0,0,.9),vec3(i%3==0?.035:.015,.012,i%3==0?.1:.05),.005),12.));}return r;`],
10:['#274a1c','#d9f0a3','#0f1a0a','#ffbc36','#2f8f3c','#f4eedb','#ffffff',`
 vec3 q=p-vec3(0,.98,0);q.xy*=r2(.42);float o=ell(q,vec3(1.5,.6,.6)),i=ell(q-vec3(0,.05,-.08),vec3(1.4,.52,.54));float k=max(max(o,-i),dot(q,normalize(vec3(0,.45,-1.)))-.12);vec2 r=vec2(k*.75,11.);
 for(int j=0;j<4;j++){float f=float(j)-1.5;r=U(r,vec2(sph(q-vec3(f*.56,.0,-.1),.3-.045*f*f*.6),j==2?10.:1.));}r=U(r,vec2(smin(cap(q,vec3(-1.45,0,0),vec3(-1.75,.18,0),.05),cap(q,vec3(-1.75,.18,0),vec3(-1.82,.42,0),.035),.08),11.));return r;`],
11:['#ff7a3c','#ffe2a8','#3a1408','#ffb24a','#f4eedb','#1c1c20','#ffffff',`
 vec3 q=p-vec3(0,1.42,0);float y=abs(q.y);float w=.09+.62*smoothstep(0.,.62,y)*(1.-.35*smoothstep(.7,1.15,y));float d=length(q.xz)-w;vec2 r=vec2(max(abs(d)-.035,y-1.13)*.62,3.);
 float s=max(length(q.xz)-w+.07,max(q.y+.52-.28*exp(-6.*dot(q.xz,q.xz)),-q.y-1.12));s=min(s,max(length(q.xz)-w+.07,max(q.y-.5,.1-q.y)));s=min(s,max(length(q.xz)-.016,abs(q.y+.2)-.5));r=U(r,vec2(s*.62,10.));
 r=U(r,vec2(cyl(vec3(q.x,y-1.2,q.z),.72,.09,.04),2.));for(int i=0;i<3;i++){float a=float(i)*2.094+.55;r=U(r,vec2(cap(q,vec3(cos(a)*.62,-1.15,sin(a)*.62),vec3(cos(a)*.62,1.15,sin(a)*.62),.035),2.));}return r;`],
12:['#244eff','#bfe0ff','#0a1440','#ff582d','#f4eedb','#c5ed96','#ffffff',`
 vec3 q=p;q.xz*=r2(.42);float b=box(q-vec3(0,.78,0),vec3(1.75,.78,.3),.03);float y=1.45+.18*cos(q.x*.95);b=max(b,q.y-y);for(int i=0;i<3;i++){float x=float(i-1)*1.1;b=max(b,-max(min(length(q.xy-vec2(x,.62))-.42,max(abs(q.x-x)-.42,q.y-.62)),-2.));}
 vec2 r=vec2(b,11.);r=U(r,vec2(sph(q-vec3(-1.02,1.9,0),.33),10.));r=U(r,vec2(sph(q-vec3(1.02,1.88,0),.33),12.));return r;`],
13:['#e9b43a','#fff0c4','#3a2206','#ff6a1a','#2f8f3c','#f4eedb','#c92a1e',`
 vec3 q=p-vec3(0,.62,0);float o=ell(q,vec3(1.35,.62,1.35)),i=ell(q-vec3(0,.09,0),vec3(1.27,.59,1.27));vec2 r=vec2(max(max(o,-i),q.y-.12)*.8,1.);
 float k=.006*sin(p.x*70.)*sin(p.y*70.)*sin(p.z*70.);r=U(r,vec2(sph(p-vec3(-.52,.92,-.1),.5)+k,10.));r=U(r,vec2(sph(p-vec3(.52,.9,-.2),.48),13.));r=U(r,vec2(sph(p-vec3(.02,1.02,.5),.52)+k,10.));r=U(r,vec2(sph(p-vec3(.05,1.5,.02),.44)+k,10.));
 r=U(r,vec2(cap(p,vec3(.05,1.9,.02),vec3(.12,2.18,.02),.03),11.));vec3 l=p-vec3(.46,2.2,.02);l.xy*=r2(-.35);l.y-=.12*l.x*l.x;r=U(r,vec2(ell(l,vec3(.38,.045,.17))*.7,11.));return r;`],
14:['#070a24','#3b3f9e','#05060f','#ffe08a','#f4eedb','#c5afff','#ffffff',`
 vec3 q=p-vec3(0,1.75,0);q.xy*=r2(-.35);float k=max(cyl(q.xzy,.98,.2,.12),-(length(q.xy-vec2(.46,.1))-.78));vec2 r=vec2(k,10.);r=U(r,vec2(cap(p,vec3(-.3,2.6,0),vec3(-.3,6.,0),.008),1.));
 r=U(r,vec2(sph(p-vec3(.55,1.62,-.1),.13),4.));r=U(r,vec2(cap(p,vec3(.55,1.7,-.1),vec3(.55,6.,-.1),.005),1.));r=U(r,vec2(sph(p-vec3(-1.15,2.55,.4),.09),1.));r=U(r,vec2(sph(p-vec3(1.2,2.5,.5),.12),12.));return r;`,{isik:.5}],
'sinema':['#5a0f1c','#ff6a3c','#1a0508','#ff3d2e','#f4eedb','#ffbc36','#ffffff',`
 vec3 q=p-vec3(0,1.42,.2);q.xz*=r2(.5);float d=length(q.xy);float k=max(d-1.32,abs(q.z)-.05);for(int i=0;i<5;i++){float a=float(i)*1.2566+.3;k=max(k,-(length(q.xy-vec2(cos(a),sin(a))*.78)-.3));}k=max(k,-(d-.13));vec3 z=q;z.z=abs(q.z)-.2;float m=max(d-1.32,abs(z.z)-.03);for(int i=0;i<5;i++){float a=float(i)*1.2566+.3;m=max(m,-(length(q.xy-vec2(cos(a),sin(a))*.78)-.3));}m=max(m,-(d-.13));
 vec2 r=vec2(m-.012,11.);r=U(r,vec2(max(d-1.12,abs(q.z)-.17),12.));float hh=9.;for(int i=0;i<5;i++){float a=float(i)*1.2566+.3;hh=min(hh,length(q.xy-vec2(cos(a),sin(a))*.78)-.3);}r.x=max(r.x,-hh);
 r=U(r,vec2(ell(p-vec3(.75,.32,-1.2),vec3(.36,.32,.36)),10.));r=U(r,vec2(cap(p,vec3(.75,.6,-1.2),vec3(.95,.98,-1.1),.025),13.));return r;`],
'kosu':['#0a1036','#244eff','#c8371a','#c5ed96','#f4eedb','#ffbc36','#ffffff',`
 vec3 q=p-vec3(0,1.3,1.2);vec2 r=vec2(tor(q,1.15,.07),4.);r=U(r,vec2(sph(p-vec3(-.35,.3,-.9),.3),1.));return r;`,{isik:1.2,zemin:`vec3 zemin(vec3 p){float x=length(p.xz-vec2(-7.,1.))-7.;float l=abs(fract(x*1.15)-.5);return mix(F0,vec3(.95),smoothstep(.455,.47,l));}`}],
'serigrafi':['#ff9fc6','#fff0e2','#f4eedb','#ff2e84','#c98a4a','#1c1c20','#ffffff',`
 vec3 q=p-vec3(0,.72,.35);q.yz*=r2(-.42);q.xz*=r2(.0);vec2 r=vec2(box(q-vec3(0,.42,0),vec3(1.18,.3,.17),.12),11.);r=U(r,vec2(box(q-vec3(0,-.25,0),vec3(1.1,.42,.05),.015),12.));
 float w=.05+.035*sin(p.x*5.+sin(p.z*2.))+.02*sin(p.z*9.);float pn=box(p-vec3(0,.02,-1.75),vec3(1.06+.03*sin(p.z*11.),w*.6,1.95),.03);r=U(r,vec2(pn*.8,10.));r=U(r,vec2(cap(p,vec3(-1.0,.09,.12),vec3(1.0,.09,.12),.12+.03*sin(p.x*7.))*.8,10.));return r;`],
'lehim':['#13351f','#c5ed96','#0b1a10','#ff3d2e','#f4eedb','#ffbc36','#ff8a7a',`
 vec3 q=p-vec3(0,1.75,0);q.xy*=r2(.12);float g=q.y>0.?sph(q-vec3(0,.12,0),.6):cyl(q-vec3(0,-.2,0),.6,.34,.02);g=min(sph(q-vec3(0,.12,0),.6),cyl(q-vec3(0,-.2,0),.6,.33,.02));vec2 r=vec2(g,10.);r=U(r,vec2(cyl(q-vec3(0,-.6,0),.7,.08,.03),13.));
 r=U(r,vec2(min(sph(q-vec3(0,.05,0),.2),box(q-vec3(.0,-.25,0),vec3(.12,.2,.05),.03)),4.));r=U(r,vec2(min(box(q-vec3(-.24,-1.4,0),vec3(.07,.85,.07),.01),box(q-vec3(.24,-1.25,0),vec3(.07,.68,.07),.01)),1.));return r;`,{isik:1.3}],
'sessiz':['#c5afff','#f4eedb','#2a2146','#ff582d','#1c1c20','#f4eedb','#ffffff',`
 vec3 q=p-vec3(0,1.32,0);q.xz*=r2(.5);float a=max(tor(q*vec3(1.,.95,1.),1.02,.1),-q.y-.1);vec2 r=vec2(a*.9,1.);vec3 z=q;z.x=abs(z.x)-1.;z.y+=.42;vec3 y=z.yxz;r=U(r,vec2(cyl(y,.52,.17,.1),10.));r=U(r,vec2(cyl(y-vec3(0,-.2,0),.44,.1,.09),12.));r=U(r,vec2(cyl(y-vec3(0,.19,0),.26,.03,.02),2.));r=U(r,vec2(max(tor(q*vec3(1.,.95,1.),1.02,.16),.45-q.y)*.9,12.));return r;`],
'espresso':['#ffbc36','#fff0c9','#3a1c06','#ff582d','#f4eedb','#2a1208','#ffffff',`
 vec3 q=p-vec3(0,.95,0);float R1=.62+.24*smoothstep(-.6,.6,q.y);float o=max(length(q.xz)-R1,abs(q.y)-.62)-.03,i=max(length(q.xz)-R1+.07,-q.y-.5);vec2 r=vec2(max(o,-i)*.8,10.);r=U(r,vec2(max(length(q.xz)-R1+.05,abs(q.y-.38)-.02)*.8,12.));vec3 k=q-vec3(.95,.08,0);r=U(r,vec2(tor(k,.3,.075),10.));r.x=max(r.x,-(max(length(q.xz)-R1+.07,abs(q.y-.6)-.2)));
 r=U(r,vec2(ell(p-vec3(0,.13,0),vec3(1.35,.12,1.35))*.8,11.));vec3 b=p-vec3(-1.05,.2,-1.15);b.xz*=r2(.6);r=U(r,vec2(max(ell(b,vec3(.24,.15,.17)),-(length(vec2(b.z+.02*sin(b.x*16.),b.y-.15))-.028))*.8,12.));return r;`]
}
const KAMERA={1:[0,1.5,-6.2,1.4],8:[0,2.6,-5.6,.95],9:[0,1.9,-5.6,1.25],13:[0,2.3,-5.6,1.15],5:[0,2.,-5.6,1.15],espresso:[0,2.9,-5.4,.95],kosu:[0,1.35,-5.6,1.2],serigrafi:[0,2.7,-5.2,.75],lehim:[0,1.4,-5.8,1.35],14:[0,1.5,-5.8,1.55],7:[0,1.7,-6,1.42]}
function ciz(k,W,H,odak=2.5,ORN=1){
 const [g0,g1,z,a,b,c,d,map,ek={}]=SAHNE[k],cv=document.createElement('canvas');cv.width=W;cv.height=H
 const gl=cv.getContext('webgl2',{preserveDrawingBuffer:true}),km=KAMERA[k]||[0,1.7,-5.8,1.3]
 const f=x=>Number(x).toFixed(3)
 const src=ORTAK+`\n#define KAM vec3(${km.slice(0,3).map(f)})\n#define BAK vec3(0.,${f(km[3])},0.)\n#define ODAK ${f(odak)}\nfloat isik(){return ${f(ek.isik||0)};}\nvec2 map(vec3 p){${map}}\n${ek.zemin?'#define ZEMIN\n'+ek.zemin:''}`+SON
 const P=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'],[gl.FRAGMENT_SHADER,src]]){const s1=gl.createShader(t);gl.shaderSource(s1,s);gl.compileShader(s1);if(!gl.getShaderParameter(s1,gl.COMPILE_STATUS))throw Error(k+': '+gl.getShaderInfoLog(s1));gl.attachShader(P,s1)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(k+' '+gl.getProgramInfoLog(P));gl.useProgram(P)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0)
 const u=n=>gl.getUniformLocation(P,n);gl.uniform2f(u('R'),W,H);const top=new Float32Array(W*H*4),buf=new Uint8Array(W*H*4);for(const [n,v] of [['S0',g0],['S1',g1],['F0',z],['c0',a],['c1',b],['c2',c],['c3',d]])gl.uniform3fv(u(n),h(v))
 gl.enable(gl.SCISSOR_TEST);const px=new Uint8Array(4)
 for(let i=0;i<ORN;i++){
  gl.uniform2f(u('J'),ORN>1?((i*.7548)%1-.5)*1.1:0,ORN>1?((i*.5698)%1-.5)*1.1:0)
  for(let y=0;y<H;y+=128)for(let x=0;x<W;x+=256){gl.scissor(x,y,256,128);gl.drawArrays(gl.TRIANGLES,0,3);gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}
  gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,buf);for(let j=0;j<buf.length;j++)top[j]+=buf[j]
 }
 const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d'),im=x.createImageData(W,H)
 for(let y=0;y<H;y++)for(let i=0;i<W*4;i++)im.data[(H-1-y)*W*4+i]=i%4===3?255:top[y*W*4+i]/ORN+(Math.random()-.5)*5
 x.putImageData(im,0,0);gl.getExtension('WEBGL_lose_context')?.loseContext();return o
}
