// 場：候ごとの空・光・天気・地面。言葉の中身に合う場所と時刻を、段ごとに変える
import*as T from'three';
export const baU={env:{value:0},s0:{value:new T.Color()},s1:{value:new T.Color()},s2:{value:new T.Color()},hc:{value:new T.Color()},gc:{value:new T.Color()},wc:{value:new T.Color()},cc:{value:new T.Color()},cl:{value:0},cs:{value:1},fg:{value:0},fl:{value:0},fx:{value:new T.Vector2(.5,.8)},sn:{value:new T.Vector3(.3,.2,0)},mn:{value:1},yw:{value:0},hy:{value:.4},full:{value:0},day:{value:0},asp:{value:1}};
// [天頂, 中ほど, 地平, 山, 地面, 水, 雲の量, 雲の色, 霞, 日(x,地平からの高さ,強さ), 月]
const P={
yoru:['#0a1230','#12224c','#223a6c','#0b1430','#080e20','#0c1a3a',.12,'#1b2b52',.25,[.3,.3,0],1],
yami:['#03050c','#070b18','#0e1526','#04060d','#04060d','#060a16',.3,'#0a0f1c',.2,[.3,.3,0],0],
yoake:['#0f1c40','#46507c','#d98f74','#1f2748','#141a30','#2b3a60',.35,'#5a4a68',.55,[.62,.02,.7],0],
asa:['#1d3a5c','#4f7286','#d3a87c','#2b4353','#1e2c30','#355a68',.25,'#a98d80',.6,[.72,.16,.8],0],
asagiri:['#33485a','#5f747c','#8f9a94','#4a5e66','#2a363a','#445a62',.2,'#7c8a8a',1,[.6,.3,.25],0],
haru:['#2b4a6c','#66758e','#b58d8c','#43546c','#2c3638','#4a6478',.3,'#b49aa0',.85,[.3,.34,.4],0],
kasumi:['#3a4d6e','#8a7d92','#c59a8e','#6a6a82','#3a3f48','#68748a',.35,'#c0a0a0',1.2,[.68,.2,.55],0],
natsu:['#0c3a6a','#26698e','#7fae9f','#17464e','#12302a','#1d5a6c',.42,'#a9c3bd',.35,[.24,.62,.55],0],
nyudo:['#0c3a6a','#2b7093','#9cb89c','#17464e','#12302a','#1d5a6c',.78,'#d8e0d4',.3,[.24,.6,.5],0],
mushi:['#26382f','#5f6a48','#b89a56','#3a4a38','#26301f','#4c5a42',.45,'#8c8452',1.1,[.5,.42,.6],0],
mugi:['#33485c','#8e7550','#e2a552','#4a4438','#4a3818','#6a5c40',.3,'#c89658',.7,[.7,.12,1],0],
yudachi:['#10171f','#26323a','#59645f','#141d22','#10181a','#22302f',.95,'#1a2329',.8,[.5,.3,0],0],
arashi:['#05070d','#121824','#3a424c','#080b12','#07090e','#141b24',1,'#0c1018',.5,[.5,.3,0],0],
ame:['#1d2a34','#3d4c54','#6f7a76','#2a383e','#1c2628','#33444a',.85,'#33424a',1,[.5,.3,0],0],
ameagari:['#1b3c5c','#5b7c88','#d8b684','#2c4652','#1d2e2c','#3d626c',.55,'#7d8a8e',.6,[.24,.24,1],0],
aki:['#0e3768','#2f6a98','#b9b48c','#2a4a5c','#2e3022','#2a5c78',.38,'#b8c4c0',.3,[.72,.5,.45],0],
yuu:['#1f1f48','#8a3d48','#ee8b48','#2a1a30','#1c1420','#7a3e44',.5,'#a5454a',.35,[.36,.05,1.2],0],
tasogare:['#14142e','#443254','#a5625a','#17142a','#100e1c','#3a2e48',.4,'#4c3450',.4,[.4,-.02,.5],0],
hiru:['#1c5285','#5189ad','#a3bfc4','#3f6172','#4a5a50','#33698a',.3,'#ccd6d4',.4,[.3,.66,.5],0],
hanagumori:['#5d6a80','#8a8798','#b9a09f','#6b6c80','#3e4640','#74808c',.6,'#b7aab0',1.1,[.4,.5,.3],0],
akebono:['#231f4e','#77508a','#e09a94','#38305c','#2a2540','#54487a',.28,'#a87896',.5,[.4,.03,.7],0],
kogare:['#0a2236','#2c5f72','#b9bd84','#1f3f4a','#263a3c','#2a5866',.12,'#8c9c8c',.3,[.24,.04,.6],0],
yuki:['#2b3644','#4d5a69','#7f8a95','#3b4856','#8793a3','#4a5a68',.8,'#55616f',1.1,[.5,.3,0],0],
yukimoyoi:['#0f1723','#212d3d','#56636c','#18222e','#1b2530','#22323f',.97,'#1a2430',.75,[.5,.3,0],0],
yukiyoru:['#0c1424','#172238','#2c3b56','#121b2e','#33415c','#16233a',.7,'#1c2840',.6,[.5,.3,0],0],
fuyu:['#11335a','#47708f','#d0b49e','#3c5670','#7c8ea2','#3a6078',.16,'#b8b0ac',.5,[.74,.14,.7],0],
tsuchi:['#2a1d14','#1c130e','#0e0a08','#0e0a08','#0e0a08','#0e0a08',0,'#000000',0,[.5,.3,0],0,1],
oku:['#120d0a','#2a1d13','#3c2917','#120d0a','#1a120c','#120d0a',0,'#000000',0,[.16,.6,.35],0,1],
mizu:['#2a7480','#12465a','#061c2c','#061c2c','#061c2c','#0c3344',0,'#000000',0,[.5,.98,.8],0,1]};
// 候: [場所, 地面(k草 s土 t田 y雪 -なし), [段ごとの空]]
const BA={ume:['sato','k',['yoru','fuyu','haru']],kari:['no','-',['asagiri','haru','yuu']],hasu:['sato','-',['yoake','yoake','asa']],momiji:['yama','-',['aki','yuu','ame']],tsubaki:['yama','-',['asagiri','fuyu']],
haruUoKoori:['yama','-',['yuki','fuyu','asa']],haruDomyaku:['sato','s',['asagiri','ame','haru']],haruKasumiS:['yama','s',['fuyu','haru','kasumi']],haruSoumoku:['no','-',['asagiri','haru','hiru']],haruSugomori:['sato','s',['hanagumori','hanagumori','hanagumori']],haruMomoEmu:['sato','-',['asa','ame','haru']],haruSuzumeSu:['no','t',['asa','haru','yuu']],haruInabikari:['no','-',['arashi','haru','arashi']],haruTsubameKuru:['no','t',['haru','asa','kasumi']],haruNijiS:['umi','-',['ame','ameagari','ameagari']],haruAshiS:['no','-',['asagiri','haru','hiru']],haruBotanNae:['sato','-',['asa','kasumi','fuyu']],haruNaeBotan:['sato','k',['haru','asagiri','kasumi']],
natsuKaeru:['sato','-',['tasogare','natsu','yoru']],natsuMimizu:['no','-',['tsuchi','natsu','ame']],natsuTake:['yama','k',['mushi','asagiri','natsu']],natsuKaiko:['sato','k',['natsu','oku','oku']],natsuBeni:['no','k',['mushi','asa','natsu']],natsuMugi:['no','k',['natsu','mugi','yuu']],natsuKama:['sato','k',['asagiri','asa','natsu']],natsuUme:['sato','-',['yudachi','ame','ameagari']],natsuShika:['yama','k',['asagiri','tasogare','natsu','mugi']],natsuAyame:['no','-',['natsu','yudachi','ameagari']],natsuHange:['no','-',['ame','ame','ameagari']],natsuKaze:['no','k',['mushi','natsu','yuu']],natsuTaka:['yama','-',['asa','natsu','nyudo']],natsuKiri:['sato','-',['yami','natsu','mushi']],natsuTsuchi:['no','s',['mushi','mushi','tasogare']],natsuOoame:['umi','-',['nyudo','yudachi','ameagari']],
akiKaze:['sato','-',['mushi','aki','yoru']],akiTsuyu:['yama','-',['asa','asagiri','yuu']],akiKiri:['yama','s',['yuu','asagiri','asagiri']],akiWata:['no','k',['aki','yuu','aki','hiru']],akiTenchi:['umi','-',['nyudo','aki','yuu']],akiInaho:['no','t',['aki','aki','mugi']],akiKusa:['no','k',['yuu','yoake','asa']],akiSekirei:['yama','-',['mugi','asagiri','aki']],akiTsubameSaru:['umi','-',['aki','yuu','tasogare']],akiRai:['no','k',['arashi','aki','ameagari']],akiTozasu:['no','k',['yuu','tasogare','yoru']],akiMizu:['no','-',['aki','mugi','mugi']],akiGan:['no','k',['tasogare','aki','yuu']],akiKiku:['sato','k',['aki','asa','yoru']],akiShimo:['yama','s',['tasogare','yoake','fuyu']],akiKaede:['yama','-',['tsuchi','aki','yuu']],
fuyuTsuchi:['no','s',['yoru','yoake','fuyu']],shin:['umi','-',['yukimoyoi','yukimoyoi','ame','akebono']],fuyuNiji:['umi','-',['ameagari','yuki','yuki']],fuyuTenchi:['yama','-',['yoake','aki','kogare']],fuyuTachi:['yama','y',['yuki','fuyu','hiru']],fuyuYamadori:['yama','y',['yuki','yuki','yukiyoru']],fuyuNira:['no','y',['yuki','fuyu','mizu']],fuyuShika:['yama','-',['yukiyoru','yuki','kogare']],fuyuIzumi:['sato','y',['yukiyoru','yuki','hiru']],fuyuSeri:['yama','-',['tasogare','fuyu','asa']],fuyuKasasagi:['sato','-',['akebono','yuki','asagiri']],fuyuKiji:['no','y',['yuki','fuyu','kogare']],fuyuFuki:['sato','-',['asa','yuki','asa']],fuyuTaka:['no','-',['fuyu','yuki','yuki']],fuyuTamago:['no','y',['yuki','yoake','asa']],fuyuMimizu:['no','-',['yukiyoru']],haruRaiSakura:['no','k',['arashi']]};
export const skyGL=`uniform float env,cl,cs,fg,fl,hy,full,asp,yw;uniform vec2 fx;uniform vec3 s0,s1,s2,cc,sn;
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float F(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*N(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 ba(vec2 u){float y=full>.5?u.y:(u.y-hy)/(1.-hy);vec3 e=mix(s2,s1,smoothstep(0.,.42,y));e=mix(e,s0,smoothstep(.3,1.05,y));vec2 sd=(u-vec2(sn.x,full>.5?sn.y:hy+sn.y*(1.-hy)))*vec2(asp,1.);float d=length(sd);e+=sn.z*(vec3(1.,.72,.42)*exp(-d*d*9.)*.3+vec3(1.,.86,.62)*exp(-d*d*160.)*.38);
if(full>.5){if(sn.z>.6){float r=0.;for(int i=0;i<4;i++){float k=float(i);r+=pow(.5+.5*sin((u.x+(1.-u.y)*.25)*(9.+k*7.)+t*(.2+k*.07)+k*2.),9.);}e+=s0*r*.16*smoothstep(.1,1.,u.y);}return e;}
if(cl>.01&&y>-.02){float Y=max(y,0.);vec2 q=vec2((u.x-.5)*asp*1.6,1.7)/(Y+.17);q=mat2(cos(yw),-sin(yw),sin(yw),cos(yw))*q;q.x+=t*.045*cs;q.y-=t*.012*cs;float f=F(q*.62+F(q*.4+t*.008*cs)*1.3),g=F(q*.62+vec2(.16,-.34)+F(q*.4+t*.008*cs)*1.3),D=smoothstep(.78-cl*.58,1.02-cl*.42,f)*smoothstep(0.,.13,Y);float li=clamp((f-g)*2.6+.42,0.,1.);float st=smoothstep(.9,1.,cl);vec3 c=mix(cc*mix(.55,.25,st),mix(cc,s2,.35+.3*st)*1.12,mix(li,li*li*1.25,st));e=mix(e,c,D*.92);float b=exp(-pow(distance(u*vec2(asp,1.),fx*vec2(asp,1.))*2.1,2.));e+=vec3(.62,.7,1.)*fl*(b*(.12+1.5*li*li)*(.35+D)+.05+.12*li*D);}
else e+=vec3(.62,.7,1.)*fl*.05;
return mix(e,s2,clamp(fg,0.,1.)*.55*exp(-abs(y)*9.));}`;
export function ba({scene,cam,GE,HA,HB,hills,mkMoon,M7,U,snd,rand}){
const all=['s0','s1','s2','hc','gc','wc','cc'],num=['cl','fg','mn','day'],tg=Object.fromEntries(all.map(k=>[k,new T.Color()])),tn={cl:0,fg:0,mn:0,sn:new T.Vector3()};let rate=1,on=0,key='',storm=0,nx=0,fT=-9,fA=0,full=0,cur='';
// 場所：山（けわしい）・里（まるい）・野（低い木立）・海（なし）
const PL={yama:new T.Group(),sato:new T.Group(),no:new T.Group(),umi:new T.Group()};for(const k in PL){PL[k].visible=false;GE.add(PL[k])}
hills(PL.yama,31,-60,3.4,5.6);hills(PL.yama,37,-50,.9,3.2);hills(PL.sato,41,-54,1.1,1.5);hills(PL.sato,46,-40,-.1,1);hills(PL.no,52,-60,.35,.55);
const moon=mkMoon(M7?-8:-14,M7?16:12.5,-61.5,1.2);GE.add(moon);
{const r=rng(61),p=[];for(let i=0;i<150;i++){const x=(r()-.5)*120,h=.8+r()*2.2,w=.6+r()*1.3;for(let j=0;j<46;j++){const a=r()*6.283,q=Math.sqrt(r());p.push(x+Math.cos(a)*w*q,.4+h*(.55+.45*Math.sin(a)*q),-58)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:'uniform float px;void main(){vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=5.*px;}',fragmentShader:'uniform vec3 hc,s2;uniform float fl;void main(){vec2 q=abs(gl_PointCoord-.5);if(q.x+q.y>.5)discard;gl_FragColor=vec4(mix(hc,s2,.12)+fl*.05,.85);}'}));m.frustumCulled=false;PL.no.add(m)}
// 地面：草・土・田の畝・雪
const gt={value:0},gr=new T.Mesh(new T.PlaneGeometry(300,100).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:{...U,gt},vertexShader:'varying vec3 w;varying float d;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 e=viewMatrix*q;d=-e.z;gl_Position=projectionMatrix*e;}',fragmentShader:`varying vec3 w;varying float d;uniform float gt,fl,fg,t;uniform vec3 gc,s2,s1;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec2 p=w.xz;float a=n(p*vec2(.35,.9))*.6+n(p*vec2(1.3,3.1))*.4,g=h(floor(p*34.)),k;vec3 c=gc*(.62+.55*a);if(gt>2.5){c=gc*(.7+.42*a);c+=step(.988,g)*(.5+.5*sin(t*2.+g*900.))*.35*smoothstep(24.,6.,d);}else if(gt>1.5){float r=p.x/(1.+max(0.,-p.y)*.0),l=.5+.5*sin(r*2.1+sin(p.y*.2)*.4);c*=.55+.75*pow(l,2.);c+=(g-.5)*.03;}else c+=(g-.5)*.035*smoothstep(30.,6.,d);
c+=vec3(.5,.58,.85)*fl*.16*(.4+a);k=smoothstep(9.,64.,d);gl_FragColor=vec4(mix(c,mix(gc,s2,.72),k*(.55+.4*min(1.,fg))),1.);}`}));gr.position.set(0,-.06,-21);gr.renderOrder=-6;GE.add(gr);
const flash=(a=1,x=.5,y=.8)=>{fT=U.t.value;fA=a;U.fx.value.set(x,y)};
const thunder=(v=1,dl=0,far=.5)=>{const a=snd.ac;if(!a)return;const t=a.currentTime+dl,L=3.4+far*2,b=a.createBuffer(1,a.sampleRate*L|0,a.sampleRate),d=b.getChannelData(0);let x=0,e=0,c=0;for(let i=0;i<d.length;i++){const u=i/a.sampleRate;if(rand()<9/a.sampleRate)c=.5+rand();e+=(c-e)*.0009;c*=.99997;x+=(rand()*2-1-x)*(.035-.02*far);d[i]=x*6*(e*.8+.25)*Math.exp(-u*(1.15-.35*far))*Math.min(1,u*(30-24*far))+(far<.3&&u<.22?(rand()*2-1)*.5*Math.exp(-u*26):0)}const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=v*.9;s.connect(g);g.connect(snd.out);s.start(t)};
const set=(name,sec=4)=>{const p=P[name];if(!p)return;cur=name;all.forEach((k,i)=>tg[k].set(p[[0,1,2,3,4,5,7][i]]));if(gt.value>2.5&&['asa','asagiri','yoake'].includes(name))tg.gc.set(name=='yoake'?'#4a5068':P.fuyu[4]);tn.cl=p[6];tn.fg=p[8];tn.sn.set(...p[9]);tn.mn=p[10];{const h=parseInt(p[2].slice(1),16),l=((h>>16)*.3+(h>>8&255)*.59+(h&255)*.11)/255;tn.day=p[11]?(name=='mizu'?.25:0):Math.max(0,Math.min(1,(l-.2)/.3))}storm=name=='arashi'?1:0;nx=U.t.value+1.5+rand()*2;const f=p[11]?1:0,jump=f!=full;full=f;rate=sec?3/sec:0;if(!sec){all.forEach(k=>U[k].value.copy(tg[k]));num.forEach(k=>U[k].value=tn[k]);U.sn.value.copy(tn.sn);U.full.value=f}else if(jump)U.full.value=f;GE.userData.under=f};
return{set,flash,thunder,P,gr,PL,sn:tn.sn,place:n=>{BA[key][0]=n},get cur(){return cur},set storm(v){storm=v},
 enter(k){key=k;const b=BA[k];on=b?1:0;U.env.value=on;fA=0;U.fl.value=0;for(const n in PL)PL[n].visible=on&&n==b[0];moon.visible=!!on;gr.visible=on&&b[1]!='-';gt.value={k:0,s:1,t:2,y:3}[b?.[1]]||0;if(on){HA.visible=HB.visible=false;set(b[2][0],0)}},
 at(j){const b=BA[key];if(b&&j)set(b[2][Math.min(j,b[2].length-1)],full?2.2:5)},
 off(){on=0;U.env.value=0;U.fl.value=0;U.day.value=0;U.mn.value=1;moon.visible=false;for(const n in PL)PL[n].visible=false;gr.visible=false},
 step(dt,t){if(!on)return;const k=Math.min(1,dt*rate);if(rate){all.forEach(n=>U[n].value.lerp(tg[n],k));num.forEach(n=>U[n].value+=(tn[n]-U[n].value)*k);U.sn.value.lerp(tn.sn,k)}
  const m=cam.matrixWorld.elements,p=Math.atan2(-m[9],Math.hypot(m[8],m[10]));U.hy.value=.5-Math.tan(p)/Math.tan(cam.fov*Math.PI/360)*.5;U.asp.value=cam.aspect;const hid=!!full;for(const n in PL)if(BA[key]?.[0]==n)PL[n].visible=!hid;moon.visible=!hid&&U.mn.value>.01;moon.gl.material.opacity=.4*U.mn.value;gr.visible=!hid&&BA[key]?.[1]!='-';
  if(storm&&t>nx){nx=t+2.2+rand()*4.5;const a=.35+rand()*.5;flash(a,.12+rand()*.76,.62+rand()*.3);thunder(.35*a,.5+rand()*1.2,.9)}
  const u=t-fT;U.fl.value=u<0||u>1.4?0:fA*(Math.exp(-u*7)*(.55+.45*Math.cos(u*70))+.35*Math.exp(-Math.pow((u-.2)*16,2)))}}}
