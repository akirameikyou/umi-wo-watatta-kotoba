// 獺祭魚: 寄って切る → 残すものを絞る → 光の粒と金の線に置きかえる → 意味を一つずらす（目の朱が芽になる）
// 残したもの＝大きな弧・目・一つの朱。水の粒が截金の魚になり、山に見えた弧が正面の顔になり、目の朱が土に落ちて芽になる
export function pack(H){
const{T,U,PU,scene,cam,tw,wait,snd,say,hint,cap,wordTo,ending,camP,look,ptr,SC}=H,BD=document.body.classList;
const ry=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,0,1),0),hv=new T.Vector3(),on=()=>H.held()||H.hover();
const arrow=()=>{const k=H.keys();return[(k.ArrowRight?1:0)-(k.ArrowLeft?1:0),(k.ArrowUp?1:0)-(k.ArrowDown?1:0)]};
let maN=0;const ma=s=>{const n=++maN;hint('');BD.add('ma');wait(s,()=>n==maN&&BD.remove('ma'))};
const NF=5,NP=20,KEY='haruUo';
const s=SC[KEY]={i:3,k:'春',f:'haruUso',cam:[0,0,10],lk:[0,0,0],st:[{w:'獺祭魚',c:'雨水 初候　中国の暦'}],rows:[['獺祭魚','中国の暦'],['土脉潤起','貞享暦　渋川春海'],['土脉潤起','いま']],ps:'かわうそが魚を並べる候を、<br>春海は、雨にうるおう土に書きかえました。<br>この言葉は、いまの暦にも残っています。'};
const NOI=`float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float px;float in_(float d){return smoothstep(px,-px,d);}float ln(float d,float w){return smoothstep(w+px,max(w-px,0.),abs(d));}
vec3 gold(float k){return mix(vec3(.34,.20,.07),vec3(1.,.83,.50),k);}`;
const UN=`varying vec2 p;uniform float t,A,WY,R,fh,face,lid,bow,earth,rain,sink,bud,dawn,ten,conv;uniform vec2 C,L,bp;uniform vec4 F[${NF}];uniform float sv[${NF}],W[${NP}];uniform vec4 rg[6];`;
// 奥：銀箔の空・弧・岸・水
const BG=UN+NOI+`
void main(){px=fwidth(p.x)*.9;float fib=n(p*vec2(38.,210.))*.5+n(p*vec2(170.,26.)+9.)*.5;
vec3 sky=mix(vec3(.80,.80,.765),vec3(.885,.865,.80),smoothstep(-.2,1.,p.y+.2*p.x/A));sky=mix(sky,mix(vec3(.60,.625,.62),vec3(.71,.72,.69),smoothstep(-.2,1.,p.y)),rain);sky=mix(sky,mix(vec3(.95,.80,.60),vec3(.90,.87,.78),smoothstep(-.1,.9,p.y)),dawn);
{vec2 g=(p+vec2(.013*n(p*3.),.011*n(p*3.+7.)))/.235,i=floor(g),f=fract(g);float a=h(i+3.),e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));sky*=.978+.032*a+.012*sin(f.x*3.+f.y*5.+a*20.);sky+=.020*smoothstep(.030,.0,e)*(.4+.6*n(p*30.));sky*=.985+.03*n(p*vec2(7.,60.)+a*30.);sky+=.05*exp(-pow(distance(p,L)*1.5,2.));}
float dep=clamp((WY-p.y)/(1.+WY),0.,1.);vec3 wat=mix(vec3(.058,.098,.118),vec3(.022,.036,.046),smoothstep(0.,.8,dep));wat=mix(wat,mix(vec3(.105,.075,.055),vec3(.040,.030,.026),smoothstep(0.,.7,dep)),max(earth*.75,dawn*.9));
vec2 c0=C-vec2(0.,bow*.04);vec2 q=p-c0;float r=length(q),ed=R-r,iw=step(p.y,WY),near=exp(-pow(distance(p,L)*2.2,2.));
// 流水（銀の細い線）
{float g=0.;for(int k=0;k<8;k++){float f=float(k),y=WY-.035-f*.055-f*f*.006+.012*sin(p.x*5.+f*1.9+t*.25)+.006*sin(p.x*13.-f*2.7-t*.2),b=smoothstep(.42,.72,n(vec2(p.x*2.6+f*9.+t*.03,f*3.)));g+=ln(p.y-y,.0006+.0014*b)*b;}wat+=mix(vec3(.46,.55,.57),gold(.7),max(dawn,near*.6))*g*(.20+.6*near)*(1.-earth*.6);}
for(int k=0;k<6;k++){float e=t-rg[k].z;if(e<0.||e>4.)continue;float l=length((p-rg[k].xy)*vec2(1.,2.8));wat+=gold(.9)*(ln(l-e*.17,.0016)+.5*ln(l-e*.17+.05,.001))*exp(-e*1.1)*.8;}
// 弧と耳と岸
float ear=9.;if(face>.01){vec2 e=vec2(abs(q.x),q.y)/R-vec2(.868,.565)*mix(.80,1.,smoothstep(.0,.6,face));ear=(length(e)-.140)*R;}
float gy=(p.y-WY-.30)*.95+.010*n(vec2(p.x*7.,1.)),kk=mix(.62,.12,smoothstep(0.,.55,face)),kq=max(kk-abs(-ed-gy),0.)/kk,s0=min(-ed,gy)-kq*kq*kk*.25,sh=min(s0,ear),dpt=-s0;
vec3 fur=mix(vec3(.135,.095,.070),vec3(.030,.024,.024),smoothstep(0.,.42*R,ed));fur=mix(fur,vec3(.032,.025,.024),smoothstep(.05,-.25,(p.y-C.y)/R));fur*=.88+.2*fib;fur=mix(fur,vec3(.030,.022,.020),smoothstep(-.02,-.09,ear/R)*step(0.,-ear)*face);
// 蒔きぼかし
{vec2 g=p*190.,i=floor(g);float a=h(i),dn=.012+.10*smoothstep(.10*R,.0,ed)*step(0.,ed)+.05*smoothstep(.16,.0,p.y-WY);fur+=gold(.3+.7*h(i+5.))*step(1.-dn,a)*smoothstep(.5,.28,length(fract(g)-.5))*(.14+.8*near)*(.3+.7*pow(.5+.5*sin(a*4000.+L.x*7.+L.y*5.),4.));}
if(earth>.001){float f=dpt/(.095*R),i=floor(f),z=fract(f),an=atan(q.y,q.x);vec3 so=mix(vec3(.175,.112,.078),vec3(.060,.042,.036),smoothstep(0.,.75*R,dpt));so*=.62+.62*smoothstep(.0,.55,z)*smoothstep(1.,.62,z);float gr=n(p*vec2(120.,150.));so*=.72+.42*gr*(.4+n(p*18.));so+=gold(.5)*step(.988,h(floor(p*230.)))*.35;
 float xb=clamp((p.x/A*.5+.5)*${NP}.,0.,${NP}.-.001),wt=0.;for(int j=0;j<${NP};j++)wt+=W[j]*max(0.,1.-abs(xb-.5-float(j)));wt=clamp(wt,0.,1.);
 float g=min(z,1.-z)*.095*R+.0035*sin(an*70.+i*2.)*n(vec2(an*20.,i)),fl=.55+.45*n(vec2(an*34.+t*(.35+.2*h(vec2(i,3.)))*(mod(i,2.)*2.-1.),i*7.)),vf=smoothstep(.60,.95,fl);
 so=mix(so,so*.62,wt*.5);so+=mix(vec3(.60,.70,.72),gold(1.),dawn*.75)*(ln(g,.0006+.0036*vf*vf)*(.14+.86*vf)+.10*exp(-g*150.)*vf)*wt;so+=gold(.8)*ln(g,.0005)*.16*earth;fur=mix(fur,so,earth);}
c0=p;vec3 c=mix(sky,fur,in_(sh));
// ふちの砂子
{vec2 g=p*170.,i=floor(g);float a=h(i),b=exp(-abs(sh)*15.)*(1.-iw);c=mix(c,gold(.25+.6*h(i+2.)),step(1.-.15*b,a)*step(length(fract(g)-.5),.34)*(.4+.6*pow(.5+.5*sin(a*900.+L.x*5.),2.)));}
vec2 m=vec2(p.x+.008*sin(p.y*80.+t*.9)*(1.+dep*3.),2.*WY-p.y);wat*=1.-.35*smoothstep(.03,-.10,length(m-C)-R*1.02)*(1.-dep);wat+=(fib-.5)*.012;
c=mix(c,wat,iw);c+=gold(.8)*ln(p.y-WY,.0010)*(.16+.8*near);
if(rain>.001){float x=p.x*46.+p.y*1.2,i=floor(x),a=h(vec2(i,2.)),y=fract(p.y*.55+t*(.75+.5*a)+a*17.),o=smoothstep(.10,.0,abs(fract(x)-.5))*smoothstep(.0,.03,y)*smoothstep(.22+.2*a,.03,y)*step(.45,a);c=mix(c,vec3(.88,.90,.88),o*rain*.40);}
c+=(h(gl_FragCoord.xy)-.5)*.010;gl_FragColor=vec4(c,1.);}`;
// 手前：目・鼻・截金の魚・朱・芽
const FG=UN+NOI+`vec4 o;void ov(vec3 c,float a){a=clamp(a,0.,1.);o=vec4(c*a,a)+o*(1.-a);}
float hw(float u,float a){float k=clamp((1.-u)/1.85,0.,1.);return a*(2.32*pow(k,.5)*pow(1.-k,.75)+.17*smoothstep(0.,.2,k));}
void main(){px=fwidth(p.x)*.9;o=vec4(0.);vec2 c0=C-vec2(0.,bow*.04),f=(p-c0)/R;float pr=px/R,near=exp(-pow(distance(p,L)*2.2,2.));
if(face>.01){vec2 m=vec2(abs(f.x),f.y);float vis=smoothstep(.25,.6,face);
 // 目
 vec2 e=m-vec2(.405,.585);e=vec2(e.x*.98+e.y*.17,-e.x*.17+e.y*.98);float ra=.088,el=length(e*vec2(.96,1.10)),op=(1.-lid)*smoothstep(.35,.85,face),x=e.x/ra,up=sqrt(max(0.,1.-x*x)),sh=mix(-up*.80,up,op);
 float bl=smoothstep(ra+pr,ra-pr,el),dt=.55+.45*step(.35,fract(atan(e.y,e.x)*19.));vec3 ic=vec3(.008,.007,.009)+vec3(.20,.105,.045)*smoothstep(ra*.55,ra*.98,el)*(.25+.75*smoothstep(.5,-.9,e.y/ra));{float mo=smoothstep(.96,.88,el/ra)*smoothstep(.90,.98,length(e-vec2(0.,.13)*ra)/ra);ic+=gold(.85)*mo*.40;ic+=gold(.6)*step(.90-.22*smoothstep(.45,.95,el/ra),h(floor(p*300.)))*.42*smoothstep(1.,.85,el/ra);}
 vec2 g=vec2(f.x-sign(f.x)*.405,f.y-.585);ic+=vec3(.95,.97,.93)*smoothstep(ra*.13,ra*.07,length(g-vec2(-.36,.40)*ra))*.9;
 float lo=smoothstep(.06,-.06,e.y/ra-sh);ov(ic,bl*lo*vis);
 float lw=e.y/ra+up*.80;vec3 lc=vec3(.040,.030,.026);for(int k=0;k<4;k++){float fk=float(k);lc+=gold(1.-.12*fk)*smoothstep(.055,.012,abs(lw-fk*.34-.05))*(k==0?1.35:.72-.14*fk)*(k==0?1.:dt)*smoothstep(1.,.55+.1*fk,abs(x));}ov(lc,bl*(1.-lo)*vis);
 // 鼻：金粉のぼかし
 vec2 q=vec2(m.x,f.y-.248);float tw=.142*(1.+q.y*3.4),ny=q.y/.084+.18*smoothstep(.09,.0,m.x)*step(0.,q.y);float nd=(pow(pow(abs(m.x/tw),2.6)+pow(abs(ny),2.6),1./2.6)-1.)*.080;vec2 jg=p*250.+vec2(n(p*90.),n(p*90.+5.))*2.5;
 float gr=h(floor(jg)),li=.12+.95*pow(max(0.,1.-length((f-vec2(-.030,.292))*vec2(6.5,15.))),1.3)+.22*smoothstep(-.02,.08,q.y);vec2 no=m-vec2(.082,.228);no=vec2(no.x*.86+no.y*.5,-no.x*.5+no.y*.86);float nh=length(no*vec2(1.,1.75))-.034;li*=smoothstep(-.004,.020,nh);li*=1.-.8*smoothstep(.010,.002,m.x)*step(q.y,.0);
 vec3 nc=vec3(.016,.012,.013)+gold(.55+.45*h(floor(jg)+7.))*step(1.-li*.80,gr)*smoothstep(.55,.25,length(fract(jg)-.5))*(.50+.6*li);nc+=gold(.9)*smoothstep(.0045+pr,.0008,abs(nh))*.55*step(no.y,.012);nc+=gold(.9)*smoothstep(.0032+pr,.0006,abs(nd+.004))*(.16+.55*smoothstep(-.03,.08,q.y));
 ov(nc,smoothstep(pr*1.5,-pr*1.5,nd)*vis);
 float ms=smoothstep(.0028+pr,.0006,m.x)*step(.090,f.y)*step(f.y,.163),mo=smoothstep(.0036+pr,.0008,abs(f.y-(.088-.055*sin(min(m.x,.30)*8.5)+.42*max(0.,m.x-.17))))*smoothstep(.27,.13,m.x);ov(gold(.85),max(ms*.5,mo*.8)*vis*.85);}
// 魚
for(int k=0;k<${NF};k++){vec4 G=F[k];float v=sv[k];if(v<.01)continue;vec2 e=p-G.xy;e.y+=sink*fh*3.4;float sa=sin(G.z),ca=cos(G.z);e=vec2(e.x*ca+e.y*sa,-e.x*sa+e.y*ca);if(abs(e.x)>fh*.8||abs(e.y)>fh*1.5)continue;float cl=mix(1.,step(WY,p.y),step(.99,v))*smoothstep(.05,.75,v);if(cl<=0.)continue;
 float a=fh*.285,u=e.y/fh,w=hw(u,a),kk=(1.-u)/1.85,bd=max(abs(e.x)-w,max(u-1.,-.87-u)*fh)*.8,lx=e.x*3.1+(L.x-G.x)*2.6+(L.y-G.y)*1.7,fk=float(k);
 // 尾とひれ（截金の細線）
 {float z=clamp((-.80-u)/.50,0.,1.),tw=a*(.15+1.05*pow(z,.8)),tb=-1.30+.23*(1.-smoothstep(0.,1.,abs(e.x)/(a*1.05)));float td=max(abs(e.x)-tw,max(u+.80,tb-u)*fh)*.8;float ry=abs(fract(e.x/max(tw,.0001)*5.5+.5)-.5);vec3 tc=vec3(.055,.045,.035)+gold(.55+.4*sin(lx*2.+u*4.))*(smoothstep(.20,.05,ry)*(.35+.4*z)+.75*ln(td,.0007));ov(tc,in_(td)*cl*.96);
  float s0=clamp((.30-u)/.55,0.,1.),dh=a*.62*pow(s0,.35)*(1.-s0*s0)*1.5,dd=max(max(e.x-w-dh,w*.8-e.x),max(u-.30,-.25-u)*fh)*.7;float dr=abs(fract((u+e.x/a*.16)*17.)-.5);ov(vec3(.05,.04,.03)+gold(.7)*(smoothstep(.22,.08,dr)*.55+.8*ln(e.x-w-dh,.0007)),in_(dd)*cl*.9);
  s0=clamp((.02-u)/.26,0.,1.);dh=a*.50*pow(s0,.4)*(1.-s0)*1.9;dd=max(max(-e.x-w-dh,w*.8+e.x),max(u-.02,-.24-u)*fh)*.7;ov(vec3(.05,.04,.03)+gold(.7)*smoothstep(.22,.08,dr)*.6,in_(dd)*cl*.9);
  s0=clamp((-.42-u)/.22,0.,1.);dh=a*.42*pow(s0,.4)*(1.-s0)*1.9;dd=max(max(-e.x-w-dh,w*.8+e.x),max(u+.42,-.64-u)*fh)*.7;ov(vec3(.05,.04,.03)+gold(.7)*smoothstep(.22,.08,dr)*.6,in_(dd)*cl*.9);}
 if(bd<px){float sx=clamp(e.x/max(w,.0001),-1.,1.),rd=sqrt(1.-sx*sx*.92);vec2 q=vec2(asin(sx)/1.5708*3.6,u*15.);vec2 id=vec2(0.);float d=9.,hit=0.;vec2 lc=vec2(0.);for(int j=2;j>=0;j--){float ro=floor(q.y)+float(j),of=.5*mod(ro,2.),cx=floor(q.x-of+.5)+of;vec2 z=vec2(q.x-cx,(q.y-ro)*.45);float dd=length(z);if(hit<.5&&dd<.64&&q.y<=ro+.6){hit=1.;id=vec2(cx,ro);d=dd;lc=z;}}
  float hh=h(id+fk*13.7),an=.5+.5*sin(hh*6.28+lx*2.2+u*2.),sl=smoothstep(.9,-.9,sx+.25*sin(u*3.));vec3 leaf=mix(mix(vec3(.42,.30,.13),vec3(1.,.82,.48),an),mix(vec3(.40,.43,.43),vec3(.97,.97,.91),an),sl*.85);
  vec3 b=leaf*(.34+.42*an+.10*hh);b*=.72+.28*smoothstep(.62,.10,d);float eg=smoothstep(.075,.02,abs(d-.60));b=mix(b,vec3(.10,.070,.035),smoothstep(.62,.50,d)*0.+smoothstep(.13,.07,abs(d-.52))*.55);b=mix(b,vec3(1.,.88,.58),eg*.85);b+=leaf*smoothstep(.030,.008,abs(lc.x))*step(lc.y,-.12)*.50;b+=leaf*smoothstep(.022,.006,abs(abs(lc.x)-.20+lc.y*.18))*step(lc.y,-.16)*.32;b+=vec3(1.,.95,.80)*smoothstep(.10,.04,abs(lc.x)+abs(lc.y+.02)*1.5)*step(.45,hh)*.75;
  b*=.35+.75*rd;b+=vec3(1.,.93,.75)*pow(max(0.,1.-abs(sx+.28)*2.2),3.)*.10;b+=gold(1.)*ln(e.x-a*.10-a*.10*sin(u*2.),.0006)*step(kk,.92)*.5;
  // 頭
  float gl=length((e-vec2(-a*.12,fh*.83))*vec2(1.,.82))-fh*.36,hd=in_(gl);vec3 hc=mix(vec3(.86,.66,.32),vec3(.96,.96,.90),sl*.85)*(.26+.56*rd*rd+.14*sin(lx*2.+1.));hc*=.86+.14*smoothstep(.3,.1,abs(fract(length(e-vec2(0.,fh*1.02))/fh*17.)-.5));hc+=.10*(n(e/fh*vec2(60.,60.))-.5);hc+=gold(1.)*(ln(gl+fh*.045,.0006)*.8+ln(gl+fh*.10,.0005)*.35*step(e.x,a*.3));b=mix(b,hc,hd);b+=gold(1.)*ln(gl,.0011)*.95;
  vec2 pe=e-vec2(-a*.18,fh*.40);float pd=length(pe*vec2(2.1,1.)-vec2(0.,-fh*.06))-fh*.105;b=mix(b,b*.45+gold(.9)*smoothstep(.25,.06,abs(fract(pe.x/a*9.+pe.y/fh*3.)-.5))*.55,in_(pd)*step(pe.y,.0));
  b+=gold(1.)*ln(bd,.0010)*.9;ov(b,in_(bd)*cl);
  vec2 ec=e-vec2(-a*.05,fh*.735);float er=a*.245,ee=length(ec);ov(vec3(.035,.026,.020),in_(ee-er*1.16)*cl);ov(gold(.72+.28*sin(lx+atan(ec.y,ec.x)*2.)),in_(ee-er)*cl);ov(vec3(.010,.012,.016),in_(ee-er*.60)*cl);ov(vec3(.95,.97,.95),in_(length(ec-vec2(-.20,.22)*er)-er*.15)*cl);}}
// 朱：目に宿り、土へ落ちて一つになる
if(ten>.001){vec2 bb=bp;float ra=.088*R;for(int k=0;k<2;k++){float s=k==0?-1.:1.;vec2 e0=c0+vec2(s*.405,.585)*R,c1=mix(e0,bb,smoothstep(0.,1.,conv));c1.y+=sin(conv*3.1416)*.03;float d=length(p-c1),rr=ra*mix(.27,.34,conv)*(.5+.5*ten);vec3 rc=mix(vec3(.66,.075,.035),vec3(.86,.17,.085),smoothstep(rr,.0,length(p-c1-vec2(-.25,.3)*rr)));float th=1.-lid*(1.-smoothstep(.0,.12,conv));ov(rc,smoothstep(rr*1.10,rr*.86,d)*ten*th);ov(vec3(.86,.17,.085),exp(-pow(d/(rr*1.9),2.))*.16*ten*th);}}
// 双葉（截金の葉脈）
if(bud>.001){vec2 b=p-bp;float g=bud,sx=.010*sin(b.y*18.)*g,H=fh*1.15*g;float st=ln(b.x-sx,.0030*(1.2-b.y/max(H,.01)*.5))*step(0.,b.y)*step(b.y,H);ov(mix(vec3(.62,.12,.06),vec3(.36,.40,.17),clamp(b.y/max(H,.01),0.,1.)),st);
 for(int k=0;k<2;k++){float sg=k==0?-1.:1.,an=sg*mix(.06,.98,smoothstep(.35,1.,g))+.03*sin(t*.8+sg),s2=sin(an),c2=cos(an),l0=fh*(.10+.46*g);vec2 q=b-vec2(.010*sin(H*18.)*g,H);q=vec2(q.x*c2-q.y*s2,q.x*s2+q.y*c2);q.x-=sg*.18*l0*pow(q.y/l0/2.,2.);float y=q.y/(l0*2.),wd=l0*.62*pow(max(0.,y),.62)*pow(max(0.,1.-y),.70)*1.55,d=max(abs(q.x)-wd,max(-y,y-1.)*l0)*.8;if(y<0.||y>1.)continue;
  vec3 lc=mix(vec3(.62,.13,.06),mix(vec3(.13,.23,.10),vec3(.50,.58,.24),y*.7+.3*step(0.,q.x*sg)),smoothstep(.40,.95,g));lc*=.70+.45*n(q*vec2(160.,40.));float ve=abs(fract((y-abs(q.x)/l0*.55)*9.)-.5);lc+=gold(1.)*(smoothstep(.07,.02,ve)*.42+ln(q.x,.0008)*.85+ln(d,.0010)*.85)*smoothstep(.5,1.,g)*(.6+.4*sin(t*.9+y*5.));ov(lc,in_(d));}
 float dp=length(p-bp-vec2(fh*.62,fh*1.62))-fh*.045;ov(vec3(.80,.86,.84),in_(dp)*smoothstep(.85,1.,g)*.75);}
gl_FragColor=o;}`;
// 毛：光の粒の線。散っていた金粉が流れにそって並び、線の上を光がわたる
const TON=`varying vec4 c;uniform float t,hh,R,face,bow,earth,lid,WY,px;uniform vec2 C,L;attribute vec4 a,b;
void main(){float k=a.w,s=b.x,sd=b.y,rn=b.z,g=smoothstep(a.z,a.z+.26,face*1.30),r2=fract(rn*91.7),an=rn*6.2832;vec2 f=a.xy+vec2(cos(an),sin(an))*(.05+.24*r2)*(1.-g)*(1.-g);f+=vec2(.0016*sin(t*.9+sd*30.),.0016*cos(t*.8+sd*22.));float fa=earth*earth*(.15+1.1*r2);vec2 P=C-vec2(0.,bow*.04)+f*R-vec2(0.,fa*R);gl_Position=projectionMatrix*modelViewMatrix*vec4(P*hh,.01,1.);
float w=.5+.5*sin(s*9.-t*1.15+sd*6.2832),pu=pow(w,7.),near=exp(-pow(distance(P,L)*2.6,2.));vec3 cc=mix(vec3(.86,.52,.20),vec3(1.,.80,.44),smoothstep(.05,.45,k));cc=mix(cc,vec3(1.,.97,.88),smoothstep(.50,.95,k));
float al=(.13+.66*k)*(.62+.38*fract(rn*37.))+pu*(.16+.50*k)+near*.22;al=mix(.10*step(.72,r2)*step(length(f),.96)*step(.0,f.y),al,g)*(1.-smoothstep(.35,1.,earth));float zz=clamp((R-.47)/.625,0.,1.);al*=mix(.70,1.,zz);gl_PointSize=max(1.,px*mix(.60,1.,zz)*(1.05+1.05*k+.55*r2+.8*pu+max(0.,b.w)));if(b.w<0.)al*=1.-.75*lid;c=vec4(cc,al*smoothstep(WY,WY+.03,P.y));}`;
const TFS='varying vec4 c;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q)*4.;if(d>1.)discard;gl_FragColor=vec4(c.rgb,c.a*(1.-d*.55));}';
const hwJ=(u,a)=>{const k=clamp((1-u)/1.85);return a*(2.32*Math.sqrt(k)*Math.pow(1-k,.75)+.17*Math.min(1,k/.2))};
const mk=()=>{const G=new T.Group();scene.add(G);const v2=(x=0,y=0)=>new T.Vector2(x,y),r=rng(303);
 const un={A:{value:1.7},WY:{value:-.2},R:{value:1.7},C:{value:v2()},bp:{value:v2()},hh:{value:1},L:{value:v2()},fh:{value:.2},F:{value:[...Array(NF)].map(()=>new T.Vector4())},sv:{value:new Array(NF).fill(0)},W:{value:new Array(NP).fill(0)},rg:{value:[...Array(6)].map(()=>new T.Vector4(0,0,-99,0))}};for(const k of['face','lid','bow','earth','rain','sink','bud','dawn','ten','conv'])un[k]={value:0};
 const VS='uniform float hh;varying vec2 p;void main(){p=position.xy/hh;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',pg=new T.PlaneGeometry(90,60),pn=(fs,ro,ex)=>{const m=new T.Mesh(pg,new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:{...U,...un},vertexShader:VS,fragmentShader:fs,...ex}));m.renderOrder=ro;m.frustumCulled=false;G.add(m)};
 pn(BG,-3,{});pn(FG,6,{transparent:true,premultipliedAlpha:true});
 // 顔の明暗と、毛の流れ（目をよけて流れる水のように）
 const MB=innerWidth<700,gs=(x,y,a,b)=>Math.exp(-(x*x)/(a*a)-(y*y)/(b*b)),EX=.405,EY=.585,tone=(x,y)=>{const m=Math.abs(x);let k=.23+.07*y;k+=.52*gs(m-.17,y-.125,.15,.10)+.48*gs(m-.50,y-.27,.20,.15)+.46*gs(m,y+.04,.40,.12)+.26*gs(m-.36,y-.765,.15,.055)+.22*gs(m,y-.47,.055,.20)+.20*gs(m-.72,y-.50,.09,.17);k-=.12*gs(m-.235,y-.385,.07,.12);k+=.10*clamp((-x*.6+y-.75)*2);return clamp(k*(y<-.08?Math.max(0,1+(y+.08)*4.5):1)*(1-.35*clamp((y-.80)*5)),0,1)};
 const flow=(x,y)=>{const s=x<0?-1:1,m=Math.abs(x);let vx=x*1.5+s*.012,vy=(y-.20)*1.4-m*.45;if(y<.17){vx=x*1.7+s*.01;vy=-.16-m*.35}const l=Math.hypot(vx,vy)||1;vx/=l;vy/=l;const dx=x-s*EX,dy=y-EY,d2=dx*dx+dy*dy,k=Math.min(1,.0165/d2),d=Math.sqrt(d2)||1,nx=dx/d,ny=dy/d,un=vx*nx+vy*ny;let wx=vx-k*(2*un*nx-vx),wy=vy-k*(2*un*ny-vy);const q=Math.hypot(wx,wy)||1;return[wx/q,wy/q]};
 const okP=(x,y)=>{const m=Math.abs(x);return Math.hypot(x,y)<.975&&y>-.27&&Math.hypot((m-EX)*.92,(y-EY)*1.05)>.104&&!(m<.138+(y-.245)*.55&&Math.abs(y-.245)<.088)&&!(Math.hypot(x,y)>.80&&Math.hypot(m-.885,y-.575)<.135)};
 {const PA=[],PB=[],put=(x,y,dl,k,s,sd,b=0)=>{PA.push(x,y,dl,k);PB.push(s,sd,r(),b)};
  // 等しい間でならぶ線をひく
  const cs=.012,GR=new Map(),key=(x,y)=>(Math.floor(x/cs)+200)*1000+Math.floor(y/cs)+200,free=(x,y,d,id)=>{const n=Math.ceil(d/cs);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const g=GR.get(key(x+i*cs,y+j*cs));if(g)for(const e of g)if(e[2]!==id&&Math.hypot(e[0]-x,e[1]-y)<d)return false}return true},sep=(x,y)=>(MB?.0215:.0145)-(MB?.006:.0050)*tone(x,y),st=.0056;
  for(let n=0,id=0;n<(MB?9000:20000);n++){const x=r()*1.96-.98,y=r()*1.24-.26;if(!okP(x,y)||!free(x,y,sep(x,y),-1))continue;const half=[[],[]];for(const h of[0,1]){let X=x,Y=y;for(let i=0;i<(h?26:46);i++){const[f,g]=flow(X,Y),z=h?-1:1,[f2,g2]=flow(X+f*st*.5*z,Y+g*st*.5*z);X+=f2*st*z;Y+=g2*st*z;if(!okP(X,Y)||!free(X,Y,sep(X,Y)*.62,id))break;half[h].push([X,Y])}}
   const Ln=[...half[1].reverse(),[x,y],...half[0]];if(Ln.length<9)continue;const sd=r(),de=Math.hypot(Math.abs(x)-EX,y-EY);Ln.forEach(([X,Y],i)=>{const k=key(X,Y);(GR.get(k)??GR.set(k,[]).get(k)).push([X,Y,id]);const u=i/(Ln.length-1),tn=tone(X,Y)*(.45+.55*Math.sin(Math.min(1,u*1.25+.12)*Math.PI*.92));if(r()<.50+tn*1.1){put(X,Y,.12+de*.62+u*.10,clamp(tn+(r()-.5)*.10,.02,1),i*st*3,sd);if(tn>.30&&r()<.8){const[f,g]=flow(X,Y);put(X+f*st*.5,Y+g*st*.5,.12+de*.62+u*.10,clamp(tn+(r()-.5)*.1,.02,1),i*st*3,sd)}}});id++}
  // 目のまわりの輪・耳の輪・ひげ
  for(const sd of[-1,1]){for(let q=0;q<4;q++){const N=MB?60:110,ph=r()*6;for(let i=0;i<N;i++){const a=i/N*6.2832,w=.5+.5*Math.sin(a*2+ph+q);if(r()>.35+.6*w)continue;const rx=.098+q*.010,ry=.087+q*.0095,x=Math.cos(a)*rx,y=Math.sin(a)*ry+.010*Math.cos(a)*1;put(sd*(EX+x),EY+y,.05+q*.05,(.50-.09*q)*(.35+.65*Math.max(0,Math.sin(a*1+.5))+.35*Math.max(0,-Math.sin(a+.2)))*(.5+.5*w),a*.35,q*.2+.1,-.001)}}
   const eN=MB?95:190;for(let i=0;i<eN;i++){const a=-1.15+3.55*(i+r()*.7)/eN,l=.045+.055*r(),n=MB?9:16,R1=.045+.050*r(),cu=(r()-.5)*.5,b0=.40+.35*r();for(let j=0;j<n;j++){const w=j/n,A=a+cu*w,x=.868+Math.cos(A)*(R1+l*w),y=.565+Math.sin(A)*(R1+l*w);if(Math.hypot(x,y)<.955||Math.hypot(x-.868,y-.565)>.137)continue;put(sd*x,y,.45+w*.12,b0*(.35+.65*w)*(.6+.4*Math.sin(A)),w*.7,i*.137)}}
   for(let i=0;i<(MB?13:19);i++){const u=r(),v=(i+.5)/(MB?13:19),x0=sd*(.11+.10*u),y0=.170-.095*v,an=(sd>0?0:Math.PI)+sd*(.34-1.0*v),l=.48+.40*r(),cu=-sd*(.16+.24*r()),n=MB?70:130,q=r();for(let j=0;j<n;j++){const w=j/n,c=Math.cos(an),e=Math.sin(an),b=cu*l*w*w;put(x0+c*l*w-e*b,y0+e*l*w+c*b,.55+w*.35,.62*(1-w*.70),w*1.4,q,.1)}}}
  const g=new T.BufferGeometry();g.setAttribute('a',new T.BufferAttribute(new Float32Array(PA),4));g.setAttribute('b',new T.BufferAttribute(new Float32Array(PB),4));g.setAttribute('position',new T.BufferAttribute(new Float32Array(PA.length/4*3),3));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,uniforms:{...U,...un},vertexShader:TON,fragmentShader:TFS}));m.renderOrder=2;m.frustumCulled=false;G.add(m);m.userData.n=PA.length/4}
 // 水のなかの魚：粒
 const NQ=innerWidth<700?900:1500,Q=[];while(Q.length<NQ){const u=r()*2.32-1.31,x=(r()*2-1)*.52,a=.265;let k=0;if(u>-.86&&u<1){const w=hwJ(u,a);if(Math.abs(x)<w){const e=Math.hypot(x+.013,u-.735),gl=Math.abs(Math.hypot(x+.03,(u-.83)*.82)-.36);k=e<.040?0:e<.082?1:gl<.022?.95:Math.abs(Math.abs(x)-w)<.022?.85:.16+.30*(Math.sin(u*47+x*9)*Math.sin(u*47-x*40)>.1?1:0)}else if(x>0&&u<.3&&u>-.25&&x<w+.13*(1-Math.abs(u-.1)/.4))k=.35;else if(x<0&&u<.02&&u>-.22&&-x<w+.09)k=.3}if(u<-.8){const z=(-.8-u)/.5,w=a*(.15+1.05*Math.pow(z,.8));if(Math.abs(x)<w&&u>-1.30+.23*(1-Math.abs(x)/(a*1.05)))k=.45+.4*(Math.abs(x)/w>.8?1:0)}if(r()<k)Q.push([x,u,k,r()])}
 const qg=new T.InstancedBufferGeometry(),qp=new Float32Array(NQ*3),qk=new Float32Array(NQ);Q.forEach((q,i)=>{qp.set([q[0],q[1],q[3]],i*3);qk[i]=q[2]});qg.setAttribute('position',new T.BufferAttribute(qp,3));qg.setAttribute('k',new T.BufferAttribute(qk,1));const io=new Float32Array(NF*4);qg.setAttribute('f',new T.InstancedBufferAttribute(io,4));qg.instanceCount=NF;
 const qm=new T.Points(qg,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,uniforms:{...U,...un},vertexShader:'attribute float k;attribute vec4 f;uniform float t,hh,fh,px;uniform vec2 L;varying vec4 c;void main(){float u=position.y,s=position.z,un=1.-smoothstep(.15,.85,f.w);vec2 e=vec2(position.x+.10*sin(t*3.2+f.x*3.+u*2.6)*(1.-u)*.55*un,u)*fh;float bs=smoothstep(.0,.3,f.w)*(1.-smoothstep(.3,1.,f.w));e+=vec2(sin(s*91.),cos(s*57.))*fh*.22*bs*s;float a=f.z,S=sin(a),K=cos(a);vec2 P=f.xy+vec2(e.x*K-e.y*S,e.x*S+e.y*K);vec4 q=modelViewMatrix*vec4(P*hh,.02,1.);gl_Position=projectionMatrix*q;float tw=.5+.5*sin(t*2.+s*60.);float nr=exp(-pow(distance(P,L)*3.,2.));gl_PointSize=max(1.,px*(1.1+.9*k+.6*s)*(1.+bs));vec3 g=mix(vec3(.72,.86,.88),vec3(1.,.84,.52),clamp(.25+.7*s+nr*.5,0.,1.));c=vec4(g,(.30+.70*k)*(.55+.45*tw)*(.75+.6*nr)*un+bs*.5);}',fragmentShader:'varying vec4 c;void main(){vec2 q=abs(gl_PointCoord-.5);if(q.x+q.y>.5)discard;gl_FragColor=c;}'}));qm.renderOrder=5;qm.frustumCulled=false;G.add(qm);
 const L=un.L.value;let WY=-.4, hh=1,A=1,B=[],ph=0,held=-1,np=0,nx=0,still=0,go=0,sp=0,ts=0,ri=0,X0=0,DX=.2,lp=v2(),tq=[],nl=0,rt=0;
 const slot=i=>{const j=i-2;return[X0+j*DX,WY+.030+un.fh.value*1.30+.030*(1-j*j/4)]},ORD=[2,1,3,0,4];
 const fit=()=>{hh=(cam.position.z||10)*Math.tan(cam.fov*Math.PI/360);A=cam.aspect;un.hh.value=hh;const k=clamp((A-.5)/1.18);un.A.value=A;WY=un.WY.value=-.30-.12*k;const R=un.R.value=.47+.625*k,cx=A<.9?-.06-.5*(A-.5):-.26+.24*clamp((A-.9)/.78);un.C.value.set(cx,.045+.07*k);un.fh.value=.116+.080*k;X0=cx;DX=.160+.135*k;un.bp.value.set(cx,un.C.value.y+.12*R)};
 const ring=(x,y,t)=>un.rg.value[ri++%6].set(x,y,t,0);
 const mieru=()=>{ph=2;go=0;ma(20.5);tw(un.face,'value',1,4.2);tw(un.ten,'value',0,3.6);wait(3.8,()=>{tw(un.ten,'value',1,1.6);snd.pl(587.3,0,.16)});snd.seq([146.8,220,293.7],.9,.26);wait(5,()=>say('かわうそは、とった魚を岸にならべる。<br>むかしの人は、それを祭りと見た。',5.5));
  wait(9.6,()=>{tw(un.lid,'value',1,1.6);tw(un.bow,'value',1,2.4);snd.pl(220,0,.2);snd.pl(329.6,.5,.16)});
  wait(13,()=>{ph=3;H.mark(4);tw(un.rain,'value',1,3);tw(un.face,'value',0,3.4);tw(un.earth,'value',1,4.2);tw(un.sink,'value',1,4.6);wait(1.2,()=>tw(un.conv,'value',1,4.2));wait(1,()=>{wordTo('土脉潤起');cap('雨水 初候　貞享暦　渋川春海');snd.seq([293.7,261.6,220,196],.6,.22)});wait(2.2,()=>say('春海が書いたのは、雨をふくんで、うるおう土。',5.5))});
  wait(20.5,()=>{ph=4;tq.fill(0);hint('土の上を、ゆっくり、横になでる')})};
 const mebuki=()=>{ph=5;go=0;ma(11);tq.fill(1);H.mark(9);cap('雨水 初候　いま');tw(un.rain,'value',0,4);wait(1.6,()=>{tw(un.bud,'value',1,5);tw(un.dawn,'value',1,5);snd.seq([293.7,329.6,440,493.9,587.3,880],.42,.26)});wait(3,()=>say('この言葉は、いまの暦にも残っている。',6));wait(11,()=>{BD.remove('ma');ending(s.rows,s.ps,()=>H.play(KEY))})};
 return{G,un,get ph(){return ph},get B(){return B},get hh(){return hh},slot,start(){U.day.value=0;fit();for(const k of['face','lid','bow','earth','rain','sink','bud','dawn','ten','conv'])un[k].value=0;un.W.value.fill(0);un.rg.value.forEach(q=>q.z=-99);tq=new Array(NP).fill(0);ph=np=nx=still=go=ts=nl=rt=0;held=-1;L.set(-A*.2,.2);lp.copy(L);const wx=Math.min(A*.78,1.25);
   B=[...Array(NF)].map((_,i)=>({x:(A>1?.18:0)+(i-2)*wx*.36+(r()-.5)*.06,y:WY-.13-(i%2)*.10-r()*.03,a:1.57+(r()-.5)*.3,s:r()*6.28,st:0,v:0,to:-1,u:0}));B.forEach(b=>{b.hx=b.x;b.hy=b.y;b.dir=r()<.5?-1:1;b.a=b.dir*1.4});
   camP.set(0,0,10);look.set(0,0,0);say('獺、魚を祭る。<br>かわうそが、魚を祭ると書かれた。',6);wait(2.6,()=>ph==0&&hint('水のなかの魚に、ふれて、すくいあげる'));snd.seq([146.8,196,220,293.7],.5,.22)},
 step(dt,t){ts+=dt;hh=cam.position.z*Math.tan(cam.fov*Math.PI/360);un.hh.value=hh;const[ax,ay]=arrow();let q=null;if(on()){ry.setFromCamera(ptr,cam);q=ry.ray.intersectPlane(pl,hv)}let act=0;if(!go){if(ax||ay){L.x+=ax*dt*.9;L.y+=ay*dt*.9;act=1}else if(q){L.x+=(q.x/hh-L.x)*Math.min(1,dt*9);L.y+=(q.y/hh-L.y)*Math.min(1,dt*9);act=1}}L.x=clamp(L.x,-A,A);L.y=clamp(L.y,-1,1);
  const v=Math.hypot(L.x-lp.x,L.y-lp.y)/Math.max(dt,.008);sp+=(v-sp)*Math.min(1,dt*7);lp.copy(L);if(act&&L.y<WY&&v>.25&&t>rt){rt=t+.45;ring(L.x,L.y,t)}
  if(ph==0){
   if(go&&held<0&&ts>nx){const i=B.findIndex(b=>b.st==0);if(i>=0){lift(i,t);nx=ts+.42}}
   if(!go&&held<0&&act){let bi=-1,bd=un.fh.value*.95;B.forEach((b,i)=>{if(b.st==0){const d=Math.hypot(b.x-L.x,b.y-L.y);if(d<bd){bd=d;bi=i}}});if(bi>=0){held=bi;B[bi].st=1;ring(B[bi].x,B[bi].y,t);snd.pl(196,0,.12)}}
   if(held>=0){const b=B[held];if(!act&&!go){b.st=0;held=-1}else if(b.y>WY+.015||go){const i=held;held=-1;lift(i,t)}}
  }
  for(let i=0;i<NF;i++){const b=B[i];if(b.st==0){const tx=b.hx+Math.sin(t*.23+b.s)*.10,ty=b.hy+Math.sin(t*.51+b.s*2)*.018,dx=tx-b.x;b.x+=dx*dt*1.1;b.y+=(ty-b.y)*dt*1.1;const w=Math.cos(t*.23+b.s)>0?-1.5:1.5;b.a+=(w+.1*Math.sin(t*2.1+b.s)-b.a)*dt*1.2;b.v+=(0-b.v)*dt*3}
   else if(b.st==1){b.x+=(L.x-b.x)*Math.min(1,dt*7);b.y+=(L.y-b.y)*Math.min(1,dt*7);b.a+=(clamp((b.x-L.x)*2,-.5,.5)+.10*Math.sin(t*9)-b.a)*Math.min(1,dt*5);b.v=Math.min(.55,b.v+dt*1.2)}
   else if(b.st>=2){b.u=Math.min(1,b.u+dt/.85);const e=b.u*b.u*(3-2*b.u),[sx,sy]=slot(b.to);b.x=b.x0+(sx-b.x0)*e;b.y=b.y0+(sy-b.y0)*e+Math.sin(b.u*Math.PI)*.10;b.a=b.a0*(1-e);b.v=Math.max(b.v,Math.min(1,.4+b.u*.7));if(b.u>=1){b.v=1;if(b.st==2){b.st=3;np++;snd.pl([293.7,329.6,440,493.9,587.3][Math.min(4,np-1)],0,.2);if(np==NF)wait(.7,()=>{ph=1;still=0;hint('そのまま、手をとめる')})}}}
  }
  const FV=un.F.value,SV=un.sv.value;let c=[0,1,3,4],n=0;for(let i=0;i<NF;i++){const b=B[i],k=b.k??=(i==NF-1?2:c[n]);if(k!=2)n++;FV[k].set(b.x,b.y,b.a,0);SV[k]=b.v;io.set([b.x,b.y,b.a,b.v],i*4)}qg.attributes.f.needsUpdate=true
  if(ph==1){still=sp<.12||go?still+dt:0;if(still>1.5)mieru()}
  if(ph==4){if(go){const a=(ts*.55)%2;L.x=A*(-1+(a<1?a:2-a)*2);L.y=.25}if(act||go){const i=clamp(Math.floor((L.x/A*.5+.5)*NP),0,NP-1)|0;if(L.y>WY-.1)for(const j of[i-1,i,i+1])if(j>=0&&j<NP&&!tq[j]){tq[j]=1;if(++nl%2==0)snd.pl([293.7,329.6,392,440,493.9,587.3,659.3,784,880,987.8][Math.min(9,nl/2|0)],0,.12)}}if(tq.reduce((a,b)=>a+b)>=NP-3)mebuki()}
  const W=un.W.value;for(let i=0;i<NP;i++)W[i]+=(tq[i]-W[i])*Math.min(1,dt*1.5)},
 skip(){if(ph==0||ph==1||ph==4)go=1}};
 function lift(i,t){const b=B[i];b.st=2;b.u=0;b.x0=b.x;b.y0=b.y;b.a0=b.a;b.to=slotOf(i);ring(b.x,WY-.01,t);snd.pl(392,0,.08)}
 function slotOf(i){let n=0;const c=[0,1,3,4];for(let j=0;j<=i;j++){if(j==NF-1)return 2;if(j==i)return c[n];n++}}
};
let o=null;s.own={start(){o??=mk();PU.op.value=0;BD.remove('ma');BD.add('kg','gin');o.G.visible=true;o.start()},step(d,t){o.step(d,t)},stop(){if(!o)return;o.G.visible=false;BD.remove('kg','gin','ma');maN++},skip(){o.skip()},get o(){return o}};
return{FORMS:{},SC:{},YOMI:{}}}
