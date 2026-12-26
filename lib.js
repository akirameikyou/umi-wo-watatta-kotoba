// 描画の土台。世界の大きさは 1600×1000。すべて手続きで描く（画像素材なし）。
const W=1600,H=1000,TAU=Math.PI*2;
let g=null;                       // いま描いている先
const INK='#2b2622';
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
const seg=(p,a,b)=>ease((p-a)/(b-a));           // p の a〜b の間を 0〜1 に
const S=Math.sin,C=Math.cos;
function rng(s){let a=s*2654435761>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hx=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]};
const _mc=new Map();
function mix(a,b,t){t=Math.round(clamp(t)*64)/64;const k=a+b+t;let r=_mc.get(k);if(r)return r;const x=hx(a),y=hx(b);r='#'+x.map((v,i)=>Math.round(lerp(v,y[i],t)).toString(16).padStart(2,'0')).join('');if(_mc.size>6000)_mc.clear();_mc.set(k,r);return r}
const rgba=(c,a)=>{const v=hx(c);return`rgba(${v[0]},${v[1]},${v[2]},${clamp(a)})`};
function curve(P,closed){ // Catmull-Rom
  const n=P.length;g.beginPath();g.moveTo(P[0][0],P[0][1]);
  for(let i=0;i<(closed?n:n-1);i++){const a=P[closed?(i-1+n)%n:Math.max(0,i-1)],b=P[i%n],c=P[(i+1)%n],d=P[closed?(i+2)%n:Math.min(n-1,i+2)];
    g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}
  if(closed)g.closePath()}
function poly(P){g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}
// 色版をわずかにずらして刷り、墨の線を重ねる
function shape(P,fill,lw=3,ink=INK,off=2){if(fill){g.save();g.translate(off,off*.7);curve(P,true);g.fillStyle=fill;g.fill();g.restore()}
  if(lw){curve(P,true);g.strokeStyle=ink;g.lineWidth=lw;g.lineJoin='round';g.stroke()}}
function samp(P,m=8){const o=[],n=P.length;for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)];
  for(let j=0;j<m;j++){const t=j/m,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}
  o.push(P[n-1]);return o}
// 太さの変わる筆の線
function brush(P,w0,w1,col=INK,mid=null,line=0){const q=samp(P),n=q.length,L=[],R=[];
  for(let i=0;i<n;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const s=i/(n-1);
    const w=(mid==null?lerp(w0,w1,s):s<.5?lerp(w0,mid,S(s*Math.PI)):lerp(w1,mid,S(s*Math.PI)))/2;L.push([q[i][0]-dy/d*w,q[i][1]+dx/d*w]);R.push([q[i][0]+dy/d*w,q[i][1]-dx/d*w])}
  poly(L.concat(R.reverse()));g.fillStyle=col;g.fill();if(line){g.strokeStyle=INK;g.lineWidth=line;g.lineJoin='round';g.stroke()}}
function line(x1,y1,x2,y2,w=2,col=INK){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.stroke()}
function dot(x,y,r,col,lw=0,ry=null,rot=0){g.beginPath();g.ellipse(x,y,Math.max(0,r),Math.max(0,ry??r),rot,0,TAU);if(col){g.fillStyle=col;g.fill()}if(lw){g.strokeStyle=INK;g.lineWidth=lw;g.stroke()}}
function at(x,y,rot,sc,fn){g.save();g.translate(x,y);if(rot)g.rotate(rot);if(Array.isArray(sc))g.scale(sc[0],sc[1]);else if(sc!==1)g.scale(sc,sc);fn();g.restore()}
function alpha(a,fn){if(a<=.004)return;g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
function grad(x0,y0,x1,y1,st){const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>q.addColorStop(clamp(o),c));return q}
function rgrad(x,y,r,st){const q=g.createRadialGradient(x,y,0,x,y,Math.max(1,r));st.forEach(([o,c])=>q.addColorStop(o,c));return q}
function glow(x,y,r,c,a=1){g.fillStyle=rgrad(x,y,r,[[0,rgba(c,a)],[.35,rgba(c,a*.4)],[1,rgba(c,0)]]);g.fillRect(x-r,y-r,r*2,r*2)}
// 葉：付け根(x,y)から角度angへ
function leaf(x,y,len,wid,ang,col,o={}){at(x,y,ang,1,()=>{const b=o.bend||0;
  const P=[[0,0],[len*.28,-wid*.5+b*.3],[len*.65,-wid*.42+b*.7],[len,b],[len*.65,wid*.42+b*.8],[len*.28,wid*.5+b*.3]];
  shape(P,col,o.lw??2.2,o.ink||INK);if(o.shade){g.save();curve(P,true);g.clip();g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,b*.4,len,b);g.lineTo(len,wid);g.lineTo(0,wid);g.fillStyle=o.shade;g.fill();g.restore()}
  if(o.vein!==0){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,b*.4,len*.94,b);g.strokeStyle=o.ink||INK;g.lineWidth=1.4;g.stroke();
   if(o.veins){for(let i=1;i<=o.veins;i++){const s=i/(o.veins+1),yy=b*s*s;[-1,1].forEach(d=>{g.beginPath();g.moveTo(len*s,yy);g.quadraticCurveTo(len*(s+.08),yy+d*wid*.18,len*(s+.13),yy+d*wid*.36*(1-Math.abs(s-.4)));g.lineWidth=1;g.stroke()})}}}})}
// 五弁などの花。open 0=つぼみ 1=満開
function flower(x,y,r,o){const n=o.n||5,op=o.open??1,rot=o.rot||0;if(r<=0)return;
  if(op<.25){at(x,y,rot,1,()=>{const q=.45+op*1.2;shape([[0,-r*q*1.1],[r*q*.62,-r*.1],[0,r*q*.7],[-r*q*.62,-r*.1]],o.col,o.lw??2);if(o.calyx)shape([[-r*q*.5,r*.12],[0,-r*.05],[r*q*.5,r*.12],[0,r*q*.85]],o.calyx,1.6)});return}
  const rr=r*(.5+.5*op),ig=o.inner&&rgrad(0,0,rr*.8,[[0,o.inner],[1,o.col]]);at(x,y,rot,[1,o.flat||1],()=>{for(let i=0;i<n;i++)at(0,0,i*TAU/n,1,()=>{const w=rr*(o.w||.62)*(.5+.5*op);
    const tip=o.notch?[[-w*.35,-rr*1.0],[0,-rr*(1-o.notch)],[w*.35,-rr*1.0]]:o.point?[[-w*.3,-rr*.86],[0,-rr*1.12],[w*.3,-rr*.86]]:[[-w*.4,-rr*.97],[w*.4,-rr*.97]];
    const P=[[0,0],[-w*.72,-rr*.5],...tip,[w*.72,-rr*.5]];shape(P,o.inner?ig:o.col,o.lw??2,o.ink||INK,1.2)});
   const m=o.st??14;for(let i=0;i<m;i++){const a=i*TAU/m+.2,q=rr*(i%2?.42:.3)*op;line(0,0,C(a)*q,S(a)*q,1,o.stc||'#8a4a3a');dot(C(a)*q,S(a)*q,Math.max(1.4,rr*.035),o.anth||'#e8b93a')}
   if(o.core)dot(0,0,rr*.13,o.core,1.2)})}
// 粒をひとまとめに刷る（穂など）
function grains(A,col,lw){g.beginPath();for(const[x,y,rx,ry,ro]of A){g.moveTo(x+C(ro)*rx,y+S(ro)*rx);g.ellipse(x,y,rx,ry,ro,0,TAU)}g.fillStyle=col;g.fill();if(lw){g.strokeStyle=INK;g.lineWidth=lw;g.stroke()}}
function branch(P,w0,w1,col='#5a4636'){brush(P,w0+3,w1+2,INK);brush(P,w0,w1,col);const q=samp(P,5);for(let i=1;i<q.length-1;i+=2){const w=lerp(w0,w1,i/q.length);line(q[i][0]-w*.2,q[i][1]-w*.15,q[i][0]+w*.25,q[i][1]-w*.05,1.3,rgba(INK,.55))}}
function wind(t,y0,y1,n,col='#fff',a=.6,dir=1,seed=1,sp=420){const r=rng(seed);for(let i=0;i<n;i++){const y=lerp(y0,y1,r()),L=220+r()*320,ph=r()*3000,v=sp*(.7+r()*.6);let x=((t*v+ph)%2600)-500;if(dir<0)x=W-x;
  const P=[];for(let j=0;j<=8;j++)P.push([x-dir*L*(1-j/8),y+S(j*.7+i*2)*9]);if(i%3==0){const e=P[8];P.push([e[0]+dir*36,e[1]-14],[e[0]+dir*30,e[1]-40],[e[0]+dir*4,e[1]-30])}
  brush(P,.4,.8,rgba(col,a),3.2)}}
function rain(t,n,len,slant,col,a,lw=1.6,seed=3,sp=1500){const r=rng(seed);g.beginPath();for(let i=0;i<n;i++){const x=r()*(W+400)-200,v=sp*(.8+r()*.4),y=((r()*1400+t*v)%1400)-200,l=len*(.6+r()*.8);const xx=x-y*slant;g.moveTo(((xx%(W+400))+W+400)%(W+400)-200,y);g.lineTo(((xx%(W+400))+W+400)%(W+400)-200-l*slant,y+l)}g.strokeStyle=rgba(col,a);g.lineWidth=lw;g.stroke()}
function snow(t,n,a=1,seed=5,sz=1){const r=rng(seed);for(let i=0;i<n;i++){const z=r(),v=40+z*70,x=(r()*1800+S(t*.6+i)*26+t*14*z)%1800-100,y=(r()*1100+t*v)%1100-50;dot(x,y,(1.8+z*z*7)*sz,rgba('#ffffff',a*(.55+z*.45)))}}
function ripple(x,y,r,a,col='#ffffff',fl=.32){g.beginPath();g.ellipse(x,y,Math.max(0,r),Math.max(0,r*fl),0,0,TAU);g.strokeStyle=rgba(col,a);g.lineWidth=2.4;g.stroke()}
// やわらかい湯気・霧の玉
function puff(x,y,rx,ry,col,a){if(a<=.004)return;at(x,y,0,[1,ry/rx],()=>{g.fillStyle=rgrad(0,0,rx,[[0,rgba(col,a)],[.45,rgba(col,a*.55)],[1,rgba(col,0)]]);g.fillRect(-rx,-rx,rx*2,rx*2)})}
// 入道雲（下から順に重ねる玉）
function cumulus(x,y,s,grow){const r=rng(23),Q=[];for(let j=0;j<6;j++){const n=[6,6,5,4,3,2][j];for(let i=0;i<n;i++)Q.push([x+((i-(n-1)/2)*(92-j*3)+(r()-.5)*30)*s,y-j*82*s*grow+(r()-.5)*26*s,(74+r()*26-j*3)*s])}
  Q.reverse().forEach(([a,b,c])=>dot(a,b,c+3,INK));Q.forEach(([a,b,c])=>{dot(a,b,c,'#fbf7ea');g.beginPath();g.arc(a,b,c*.74,2.5,4.3);g.strokeStyle='#c3d2d8';g.lineWidth=4;g.stroke()});g.fillStyle=grad(0,y-20*s,0,y+110*s,[[0,'rgba(224,238,230,0)'],[.7,'#dfeae0']]);}
// 手前の土・草の地面
function bank(y,col,o={}){const r=rng(o.seed||9),P=[[-60,H+60]];for(let i=0;i<=12;i++)P.push([-60+i*145,y+S(i*1.3+(o.seed||0))*(o.amp??10)+(r()-.5)*8]);P.push([W+60,H+60]);
  g.beginPath();g.moveTo(...P[0]);for(let i=1;i<P.length;i++)g.lineTo(...P[i]);g.closePath();g.fillStyle=o.dark?grad(0,y-10,0,H,[[0,col],[1,o.dark]]):col;g.fill();
  if(o.line!==0){curve(P.slice(1,-1));g.strokeStyle=INK;g.lineWidth=3;g.stroke()}
  if(o.snow){const Q=P.slice(1,-1);brush(Q.map(p=>[p[0],p[1]+o.snow*.3]),o.snow,o.snow,'#f4f3ec')}
  if(o.dots){for(let i=0;i<o.dots;i++){const x=r()*W,yy=y+24+r()*(H-y-20);g.fillStyle=rgba(o.dc||INK,.12+r()*.22);g.fillRect(x,yy,3+r()*9,2+r()*2)}}}
function blades(x0,x1,y,n,h,cols,t=0,o={}){const r=rng(o.seed||4);for(let i=0;i<n;i++){const x=lerp(x0,x1,(i+r())/n),hh=h*(.45+r()*.75),b=(r()-.5)*hh*.7+S(t*1.4+x*.01)*hh*(o.sway??.06)+(o.lean||0)*hh;const c=cols[r()*cols.length|0];
  brush([[x,y+8],[x+b*.25,y-hh*.55],[x+b,y-hh]],o.w||7,.5,c);if(o.ink)brush([[x+1,y+8],[x+1+b*.25,y-hh*.55],[x+b,y-hh]],1.2,.3,rgba(INK,.6))}}
// 読みのむずかしい言葉にフリガナ
const RUBY=Object.entries({貞享暦:'じょうきょうれき',渋川春海:'しぶかわはるみ',七十二候:'しちじゅうにこう',蜃気楼:'しんきろう',立春:'りっしゅん',雨水:'うすい',啓蟄:'けいちつ',春分:'しゅんぶん',清明:'せいめい',穀雨:'こくう',立夏:'りっか',小満:'しょうまん',芒種:'ぼうしゅ',夏至:'げし',小暑:'しょうしょ',大暑:'たいしょ',立秋:'りっしゅう',処暑:'しょしょ',白露:'はくろ',秋分:'しゅうぶん',寒露:'かんろ',霜降:'そうこう',立冬:'りっとう',小雪:'しょうせつ',大雪:'たいせつ',冬至:'とうじ',小寒:'しょうかん',大寒:'だいかん',初候:'しょこう',次候:'じこう',末候:'まっこう',田鼠:'でんそ',腐草:'ふそう',楼閣:'ろうかく',大水:'たいすい',菜虫:'なむし',金盞:'きんせん',改訂:'かいてい',鷹:'たか',雀:'すずめ',雉:'きじ',蛤:'はまぐり',蜃:'しん',蛍:'ほたる',候:'こう',盃:'さかずき'}),RUBX=new RegExp(RUBY.map(r=>r[0]).join('|'),'g'),RUBM=Object.fromEntries(RUBY),ruby=t=>t.replace(/<[^>]*>|[^<]+/g,x=>x[0]=='<'?x:x.replace(RUBX,k=>`<ruby>${k}<rt>${RUBM[k]}</rt></ruby>`));
// 改行は「、」「。」のあとだけ。それでも長ければ文節で折る
const ph=t=>t.split('<br>').map(l=>l.replace(/[^、。]+[、。]*/g,m=>`<span class="ph">${ruby(m)}</span>`)).join('<br>');
