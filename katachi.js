// 生きものや道具の立体を組み立てる部品。部位の番号 q を頂点にもたせて、一つの形にまとめる
export function katachi(T){
const V=(a)=>new T.Vector3(...a);
// 左右対称のからだ。S=[x,y,たての太さ,よこの太さ] を、しっぽから頭へ
const loft=(S,seg=56,rad=28)=>{const p=[],uv=[],id=[],cr=(a,b,c,d,t)=>.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),at=u=>{const f=Math.min(S.length-1.0001,u*(S.length-1)),i=f|0,t=f-i,g=j=>S[Math.max(0,Math.min(S.length-1,j))];return[0,1,2,3].map(k=>cr(g(i-1)[k],g(i)[k],g(i+1)[k],g(i+2)[k],t))};
 for(let i=0;i<=seg;i++){const u=i/seg,c=at(u),a=at(Math.max(0,u-.01)),b=at(Math.min(1,u+.01));let tx=b[0]-a[0],ty=b[1]-a[1];const L=Math.hypot(tx,ty)||1;tx/=L;ty/=L;for(let j=0;j<=rad;j++){const w=Math.PI+j/rad*Math.PI*2,q=Math.cos(w)*Math.max(.002,c[2]);p.push(c[0]-ty*q,c[1]+tx*q,Math.sin(w)*Math.max(.002,c[3]));uv.push(u,j/rad);if(i<seg&&j<rad){const k=i*(rad+1)+j;id.push(k,k+1,k+rad+1,k+1,k+rad+2,k+rad+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();return g};
// 手足・枝。P=通る点, R=太さ
const limb=(P,R,seg=20,rad=10,fl=1)=>{const cv=new T.CatmullRomCurve3(P.map(V)),F=cv.computeFrenetFrames(seg),p=[],uv=[],id=[],c=new T.Vector3();for(let i=0;i<=seg;i++){const u=i/seg;cv.getPointAt(u,c);const f=u*(R.length-1),k=Math.min(R.length-2,f|0),r=R.length<2?R[0]:R[k]+(R[k+1]-R[k])*(f-k);for(let j=0;j<=rad;j++){const a=j/rad*Math.PI*2,x=Math.cos(a)*r,y=Math.sin(a)*r*fl,n=F.normals[i],b=F.binormals[i];p.push(c.x+n.x*x+b.x*y,c.y+n.y*x+b.y*y,c.z+n.z*x+b.z*y);uv.push(u,j/rad);if(i<seg&&j<rad){const q=i*(rad+1)+j;id.push(q,q+rad+1,q+1,q+1,q+rad+1,q+rad+2)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();return g};
const ell=(c,s,a=20,b=14)=>new T.SphereGeometry(1,a,b).scale(...s).translate(...c);
// 平たい板（とさか・尾羽・葉）。O=輪郭の点 [x,y]、厚み d
const plate=(O,d=.03)=>{const s=new T.Shape(O.map(a=>new T.Vector2(...a)));return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:d*.6,bevelThickness:d*.6,bevelSegments:2,curveSegments:4}).translate(0,0,-d/2)};
const fuse=L=>{const p=[],n=[],uv=[],q=[],id=[];for(const[g,k]of L){const b=p.length/3,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;for(let i=0;i<P.count;i++){p.push(P.getX(i),P.getY(i),P.getZ(i));n.push(N.getX(i),N.getY(i),N.getZ(i));uv.push(U?U.getX(i):0,U?U.getY(i):0);q.push(k)}if(g.index)for(const i of g.index.array)id.push(i+b);else for(let i=0;i<P.count;i++)id.push(i+b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('q',new T.Float32BufferAttribute(q,1));g.setIndex(id);return g};
return{loft,limb,ell,plate,fuse}}
