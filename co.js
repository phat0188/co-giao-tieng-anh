/* CÔ GIÁO 3D: cảnh, nhân vật, vải áo dài, cử động. Trang hologram dùng tệp này. */
const $=i=>document.getElementById(i), cap=$('cap');
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp;
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt)), ease=t=>t*t*(3-2*t);

/* ───── CẢNH ───── */
const stage=$('stage'),ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
ren.outputEncoding=T.sRGBEncoding;ren.setClearColor(0,1);stage.prepend(ren.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,40);
scene.add(new T.HemisphereLight('#dffcf5','#38504a',.62));
const key=new T.DirectionalLight('#fff3e2',.95);key.position.set(2.2,4,4);scene.add(key);
const back=new T.DirectionalLight('#59e6d0',.8);back.position.set(-3,2.5,-3);scene.add(back);
function size(){const w=stage.clientWidth||1,h=stage.clientHeight||1,a=w/h;
 ren.setPixelRatio(Math.min(devicePixelRatio||1,1.75));ren.setSize(w,h,false);cam.aspect=a;
 const d=Math.max(4.75,3.95/(2*Math.tan(16*Math.PI/180)*a)+.35);
 cam.position.set(0,1.3,d);cam.lookAt(0,1.04,0);cam.updateProjectionMatrix();ren.render(scene,cam)}
new ResizeObserver(size).observe(stage);size();

/* vật liệu có viền sáng, giúp nổi khối khi chiếu qua mica */
function mat(c,rim='#6ff0dc',o={}){const m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.42,metalness:.12,side:T.DoubleSide},o));
 m.onBeforeCompile=s=>{s.uniforms.rimC={value:new T.Color(rim)};
  s.fragmentShader='uniform vec3 rimC;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=rimC*.75*pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);')};
 return m}
const glow=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,side:T.DoubleSide,depthWrite:o>=1});
const M={ivory:mat('#f3efe4'),suit:mat('#1d8c80'),dark:mat('#27443f','#2fd0b8',{roughness:.3}),coral:mat('#ff6b4a','#ffc0a0'),visor:mat('#06211f','#2fd0b8',{roughness:.12,metalness:.4}),eye:glow('#c9fff4'),lit:glow('#ff9a78')};

/* khối dựng hình */
const sp=(pts,n=22)=>new T.SplineCurve(pts.map(p=>new T.Vector2(p[0],p[1]))).getPoints(n).map(p=>new T.Vector2(Math.max(p.x,0),p.y));
const lathe=(pts,m,{sx=1,sz=1,a=0,w=Math.PI*2,n=22,seg=26}={})=>{const g=new T.LatheGeometry(sp(pts,n),w>6?seg:12,a-w/2,w);const o=new T.Mesh(g,m);o.scale.set(sx,1,sz);return o};
const limb=(r1,r2,L,m)=>{const p=[];for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI/2;p.push(new T.Vector2(Math.cos(a)*r2,-L+Math.sin(a)*r2))}
 for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;p.push(new T.Vector2(Math.max(0,Math.cos(a)*r1),Math.sin(a)*r1))}return new T.Mesh(new T.LatheGeometry(p,18),m)};
const ball=(r,m,x=0,y=0,z=0)=>{const o=new T.Mesh(new T.SphereGeometry(r,20,14),m);o.position.set(x,y,z);return o};
function plate(shape,d,m){return new T.Mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:8}),m)}
const poly=(a)=>{const s=new T.Shape();a.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();return s};
const add=(p,...c)=>{c.forEach(o=>p.add(o));return p};

/* ───── NHÂN VẬT: CÔ GIÁO ÁO DÀI ─────
   Đơn vị dựng: điểm ảnh của ảnh ba góc; U đổi điểm ảnh sang mét trong cảnh */
const U=.00175,CX=298.5,CZ=768,CB=1228,Y0=998,wy=p=>(Y0-p)*U;
const tex=(s)=>{const t=new T.Texture(),i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=s;t.generateMipmaps=true;t.anisotropy=8;t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const TX={face:tex(ANH.MAT),body:tex(ANH.NGUOI),side:tex(ANH.NGHIENG)};
const EX={blink:{value:0},mouth:{value:V()}};
const VS=`attribute vec2 uvF,uvS,uvB;varying vec2 F,S,B;varying vec3 N,O,P;
void main(){F=uvF;S=uvS;B=uvB;O=normal;vec4 m=modelViewMatrix*vec4(position,1.);P=-m.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*m;}`;
const FS=`uniform sampler2D face,body,side;uniform vec3 col;uniform int kind;uniform float noF,blink,amb;uniform vec3 mouth;varying vec2 F,S,B;varying vec3 N,O,P;
vec3 cell(float i,vec2 u){return texture2D(face,vec2((i+clamp(u.x,.006,.994))/7.,u.y)).rgb;}
vec3 sd(float i,vec2 p){return texture2D(side,vec2((i+clamp((p.x-680.)/210.,.006,.994))/3.,1.-(p.y-10.)/205.)).rgb;}
float bx(vec2 u,vec4 r,float s){vec2 a=smoothstep(r.xy-s,r.xy+s,u)*(1.-smoothstep(r.zw-s,r.zw+s,u));return a.x*a.y;}
void main(){vec3 c=col,n=normalize(N),o=normalize(O);float al=1.;if(!gl_FrontFacing)n=-n;vec2 px=vec2(S.x*1536.,(1.-S.y)*1024.);
 if(kind==1){vec2 t=vec2(F.x,1.-F.y);c=cell(0.,F);float lid=mix(.455,.69,blink),e=bx(t,vec4(.2,.46,.85,.67),.03)*(1.-smoothstep(lid-.02,lid+.02,t.y))*step(.01,blink),m=bx(t,vec4(.33,.735,.72,.965),.022);
  c=mix(c,cell(4.,F),e);vec3 mo=c*(1.-mouth.x-mouth.y-mouth.z)+cell(1.,F)*mouth.x+cell(2.,F)*mouth.y+cell(3.,F)*mouth.z;c=mix(c,mo,m);c=mix(cell(0.,vec2(.03,.45)),c,smoothstep(-.08,.12,o.z));c=mix(c,vec3(.27,.15,.11),smoothstep(803.,807.,px.x));}
 else if(kind==4){float f=smoothstep(.35,.65,o.z)*(1.-noF),b=smoothstep(.45,.8,-o.z),s=1.-f-b;c=cell(5.,F)*f+sd(0.,px)*s+texture2D(body,B).rgb*b;
  float a=mix(cell(6.,F).r,sd(1.,px).r,smoothstep(744.,760.,px.x));a=min(a,mix(.5+(107.+sin(px.x*.35)*.7-(px.x-752.)*.07-px.y)*.2,1.,smoothstep(781.,786.,px.x)));a=max(a,noF);al=clamp((a-.5)/max(fwidth(a),.02)+.5,0.,1.);if(al<.02)discard;c=mix(c,vec3(.36,.21,.16),smoothstep(.5,.62,c.b));if(!gl_FrontFacing)c*=.55;}
 else if(kind==5){c=sd(2.,px);c=mix(c,vec3(.93,.72,.6),smoothstep(.8,.86,c.b));}
 else if(kind==2){float f=smoothstep(.2,.48,o.z),b=smoothstep(.3,.75,-o.z),s=max(0.,1.-f-b);vec3 q=O.x<0.?vec3(.3,.83,.8):texture2D(body,S).rgb;c=texture2D(body,F).rgb*f+q*s+texture2D(body,B).rgb*b;}
 else if(kind==3){c=texture2D(body,F).rgb;if(!gl_FrontFacing)c=col*.8;}
 float l=dot(n,normalize(vec3(.35,.55,.8)))*.5+.5;c*=mix(amb,1.07,smoothstep(.1,.95,l));
 c+=vec3(.75,1.,.95)*.16*pow(1.-abs(dot(n,normalize(P))),3.5);gl_FragColor=vec4(c,al);}`;
const tm=(kind,col='#fff',o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,alphaToCoverage:kind===4,extensions:{derivatives:true},uniforms:{face:{value:TX.face},body:{value:TX.body},side:{value:TX.side},col:{value:new T.Color(col)},kind:{value:kind},noF:{value:o.noF||0},amb:{value:o.amb??.68},blink:EX.blink,mouth:EX.mouth}});
const K={head:tm(1,'#fff',{amb:.8}),hair:tm(4,'#fff',{noF:1,amb:.72}),shell:tm(4,'#fff',{amb:.76}),ear:tm(5,'#fff',{amb:.8}),body:tm(2,'#fff',{amb:.74}),cloth:tm(3,'#2fc4b2',{amb:.66}),teal:tm(0,'#4ad5cb',{amb:.7}),skin:tm(0,'#fbd0b6',{amb:.74}),neck:tm(0,'#f0bfa3',{amb:.74}),white:tm(0,'#f3f2f1',{amb:.62}),shoe:tm(0,'#ffffff',{amb:.6}),lock:tm(0,'#7a4a38',{amb:.6})};
/* gán toạ độ ảnh cho ba hướng nhìn, theo vị trí thật của từng điểm */
function proj(g,ox,oy,oz,face){const p=g.attributes.position,n=p.count,f=new Float32Array(n*2),s=new Float32Array(n*2),b=new Float32Array(n*2);
 for(let i=0;i<n;i++){const x=(p.getX(i)+ox)/U,y=Y0-(p.getY(i)+oy)/U,z=(p.getZ(i)+oz)/U,v=1-y/1024;
  if(face){f[i*2]=((252.5+x/.519)-92)/320;f[i*2+1]=1-((11+(y-15.7)/.519)-4)/340}else{f[i*2]=(CX+x)/1536;f[i*2+1]=v}
  s[i*2]=(CZ-z)/1536;s[i*2+1]=v;b[i*2]=(CB-x)/1536;b[i*2+1]=v}
 g.setAttribute('uvF',new T.BufferAttribute(f,2));g.setAttribute('uvS',new T.BufferAttribute(s,2));g.setAttribute('uvB',new T.BufferAttribute(b,2));return g}
/* bọc mặt qua các vòng: [y, nửa rộng, mép trước, mép sau] đo từ ảnh */
function loft(R,o,{seg=56,n=46,pw=.88,zm=null,bump=null,cap=false,k=1,dx=0}={}){
 const c=[0,1,2,3].map(j=>new T.SplineCurve(R.map(r=>new T.Vector2(r[0],j?r[j]:r[0])))),pos=[],ix=[];
 for(let i=0;i<=n;i++){const t=i/n,q=c.map(e=>e.getPoint(t)),y=q[0].x,w=q[1].y*k,zf=CZ-q[2].y,zb=CZ-q[3].y,m=zm!=null?clamp(CZ-zm,zb+(zf-zb)*.3,zf-(zf-zb)*.3):(zf+zb)/2;
  for(let j=0;j<=seg;j++){const a=-Math.PI+j/seg*Math.PI*2,ca=Math.cos(a),x=Math.sin(a)*w;let z=m+(ca>0?(zf-m)*Math.pow(ca,pw):-(m-zb)*Math.pow(-ca,pw))*k;if(bump&&ca>0)z+=bump(x,y);pos.push((x+dx)*U-o.x,wy(y)-o.y,z*U-o.z)}}
 for(let i=0;i<n;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
 const N=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*(seg+1),b=a+seg,v=V(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}
 return g}
const C={root:new T.Group(),hips:new T.Group(),torso:new T.Group(),head:new T.Group(),yaw:0,face:0,pos:V(0,0,.15),vel:V(),phase:0,w:0,turn:0,look:null,talk:0,lookY:0,lookX:0,blink:2,
 L1:.195,L2:.222,G1:.4,G2:.402,arms:[],legs:[]};
scene.add(C.root);C.root.add(C.hips);C.hips.add(C.torso);C.torso.position.y=.07;
const OH=V(0,.885,0),OT=V(0,.955,0),HP=V(0,wy(180),(CZ-784)*U);
const TR=[[211,30,752,809],[216,42,750,812],[222,55,746,815],[230,66,738,818],[240,70,729,819],[254,67,712,819],[268,64,700,818],[285,62,695,813],[300,60,698,809],[320,55.5,706,803],[345,49.5,709,801],[365,50,710,801],[385,54.5,706,803],[400,60,703,810],[420,68,700,820],[440,75,699,828],[460,80,698,832],[480,82,697,834]];
{const cg=loft(TR.slice(0,15),OT);proj(cg,0,OT.y,0);C.torso.add(new T.Mesh(cg,K.body));
 const co=loft([[186,25.5,757,807],[196,27,755,807],[206,29,753,808],[214,32,751,810]],OT,{n:10,pw:1});proj(co,0,OT.y,0);C.torso.add(new T.Mesh(co,K.body));
 const ne=loft([[158,21,763,802],[180,21.5,761,803],[200,23,760,804],[216,26,758,806]],OT,{n:8,pw:1});C.torso.add(new T.Mesh(ne,K.neck));
 C.hips.add(new T.Mesh(loft([[396,53,709,804],[430,68,706,820],[470,77,704,828],[520,80,704,830],[560,76,712,824]],OH,{n:12}),K.white));
 // đầu và tóc
 const H=C.head;H.position.copy(HP).sub(OT);C.torso.add(H);
 const HR=[[15.6,3,770,790],[17,16,752,808],[21,30,733,826],[28,44,716,838],[38,56,702,846],[50,64.5,697,851],[64,70,693,855],[78,72.5,693,857],[92,74.5,699,857.5],[102,74,706,856],[112,72,711,852],[122,67,713,845],[132,62,713,834],[142,57,712,822],[150,51,712,811],[158,43.5,714,800],[166,33,717,788],[173,21.5,722,774],[178,11,729,760],[180.5,2,738,750]];
 const g=(x,y,cx,cy,sx,s1,s2)=>Math.exp(-(((x-cx)/sx)**2)-(((y-cy)/(y<cy?s1:s2))**2));
 // khối tóc: vỏ ngoài, khoét chừa khuôn mặt theo đường chân tóc trong ảnh
 const hg=loft(HR,HP,{n:84,seg:72,pw:.8,zm:776});proj(hg,0,HP.y,HP.z,true);const sh=new T.Mesh(hg,K.shell);sh.renderOrder=1;H.add(sh);
 // khối mặt: hẹp hơn, nằm trong vỏ tóc
 const FR=[[28,4,765,790],[33,24,740,815],[42,40,724,832],[54,49,715.5,838],[68,53.5,711.5,840],[84,54.5,710.5,840],[100,53.5,711,838],[112,52,713,832],[122,51.5,713.5,824],[132,51,713,814],[141,49.5,712.5,805],[149,47,712.5,797],[156,43,714,790],[163,37,716.5,782],[169,30,719.5,775],[174,21.5,723,768],[178,12,729,760],[180.5,2,738,749]];
 const fg=loft(FR,HP,{n:96,seg:80,pw:.9,zm:768,dx:2.5,bump:(x,y)=>11.5*g(x,y,.5,134,7,15,4.5)+2.5*g(x,y,.5,154,13,5,5)-3.5*(g(x,y,-27,109,13,9,9)+g(x,y,24,109,13,9,9))+3*g(x,y,0,171,14,8,8)});
 proj(fg,0,HP.y,HP.z,true);H.add(new T.Mesh(fg,K.head));
 for(const s of[-1,1]){const e=new T.SphereGeometry(1,24,20);e.scale(4.6*U,16*U,11.6*U);e.rotateY(-s*.22);e.translate(0,wy(122)-HP.y,(CZ-795)*U-HP.z);proj(e,0,HP.y,HP.z,true);const m=new T.Mesh(e,K.ear);m.position.x=(s*52+2)*U;H.add(m)}
 const el=(cy,cz,rx,ry,rz)=>{const e=new T.SphereGeometry(1,36,24);e.scale(rx*U,ry*U,rz*U);e.translate(0,wy(cy)-HP.y,(CZ-cz)*U-HP.z);proj(e,0,HP.y,HP.z,true);H.add(new T.Mesh(e,K.hair))};
 el(157,840,42,33,34);el(143,812,50,36,33);
 C.locks=[-1,1].map(s=>{const gr=new T.Group();gr.position.set((s*55+2)*U,wy(104)-HP.y,(CZ-775)*U-HP.z);const c=new T.CatmullRomCurve3([[0,-4,0],[3,12,2],[4,26,3],[1,40,9],[-2,51,14],[0,62,8]].map(p=>V(s*p[0]*U,-p[1]*U,p[2]*U)));
  const tg=new T.TubeGeometry(c,30,2.1*U,7),p=tg.attributes.position;for(let i=0;i<=30;i++){const q=c.getPointAt(i/30),k=1-.75*(i/30)**2;for(let j=0;j<=7;j++){const a=i*8+j;p.setXYZ(a,q.x+(p.getX(a)-q.x)*k,q.y+(p.getY(a)-q.y)*k,q.z+(p.getZ(a)-q.z)*k)}}gr.add(new T.Mesh(tg,K.lock));H.add(gr);return gr})}
/* ống mềm: tay áo, ống quần */
function hose(n,seg,mat,par){const g=new T.BufferGeometry(),p=new Float32Array((n+1)*(seg+1)*3),ix=[];for(let i=0;i<n;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,a+1,b,b,a+1,b+1)}
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(p.length),3));g.setIndex(ix);const m=new T.Mesh(g,mat);m.frustumCulled=false;m.raycast=()=>{};par.add(m);
 const c=[...Array(n+1)].map(()=>V()),t=V(),x=V(),y=V(),N=g.attributes.normal.array;
 return(S,M,E,rad,bend,ref,ez=1)=>{const l1=S.distanceTo(M),l2=M.distanceTo(E),L=l1+l2,a=(l1-bend)/L,b=(l1+bend)/L;
  for(let i=0;i<=n;i++){const u=i/n;if(u<a)c[i].lerpVectors(S,M,u*L/l1);else if(u>b)c[i].lerpVectors(M,E,(u*L-l1)/l2);else{const k=(u-a)/(b-a),A=_q.lerpVectors(S,M,a*L/l1),B=_z.lerpVectors(M,E,(b*L-l1)/l2);c[i].copy(A).multiplyScalar((1-k)**2).addScaledVector(M,2*k*(1-k)).addScaledVector(B,k*k)}}
  for(let i=0;i<=n;i++){t.subVectors(c[Math.min(n,i+1)],c[Math.max(0,i-1)]).normalize();x.crossVectors(ref,t).normalize();y.crossVectors(t,x);const r=rad(i/n);
   for(let j=0;j<=seg;j++){const w=j/seg*Math.PI*2,A=Math.cos(w),B=Math.sin(w),k=(i*(seg+1)+j)*3;for(let d=0;d<3;d++){const e='xyz'[d],nn=x[e]*A+y[e]*B;N[k+d]=nn;p[k+d]=c[i][e]+r*(x[e]*A+y[e]*B*ez)}}}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}
const curve=(...k)=>u=>{const i=Math.min(k.length-2,Math.floor(u*(k.length-1))),f=u*(k.length-1)-i;return lerp(k[i],k[i+1],ease(f))*U};
const RA=curve(24,23,21,19.5,17.5,16.2,16.8),RL=curve(38,41,42,43,45,48,52);
for(const s of[-1,1]){const u=new T.Group(),f=new T.Group(),h=new T.Group();h.position.y=-C.L2;f.add(h);add(C.torso,u,f);
 const b=ball(24.5*U,K.teal);u.add(b);const wr=limb(.0135,.016,.034,K.skin);wr.position.y=.008;h.add(wr);
 const pm=new T.Mesh(new T.SphereGeometry(1,20,16),K.skin);pm.scale.set(.0265,.041,.0135);pm.position.y=-.046;h.add(pm);
 const fg=[];for(let i=0;i<5;i++){const g=new T.Group(),g2=new T.Group(),L=[.031,.034,.032,.026,.03][i];
  if(i<4){g.position.set(s*(1.5-i)*.0118,-.076+[.003,0,.002,.009][i],0);g.rotation.z=s*(1.5-i)*.05}else{g.position.set(s*.019,-.028,.006);g.rotation.z=s*.6}
  g2.position.y=-L;g2.add(limb(.0062,.0048,L*.82,K.skin));add(g,limb(.0072,.0062,L,K.skin),g2);h.add(g);fg.push([g,g2])}
 C.arms.push({s,u,f,h,fg,S:V(s*.092,.349,-.02),S0:V(s*.092,.349,-.02),v:V(),q:new T.Quaternion(),pose:'rest',cur:V(s*.17,-.03,.05),tgt:V(),mode:'rest',t:V(),curl:.3,curlT:.3,end:V(),sleeve:hose(20,16,K.teal,C.torso)})}
for(const s of[-1,1]){const a=new T.Group(),b=new T.Group(),ft=new T.Group();
 const sh=new T.Mesh(new T.SphereGeometry(1,22,14),K.shoe);sh.scale.set(.041,.027,.098);sh.position.set(0,-.036,.05);
 const hl=new T.Mesh(new T.CylinderGeometry(.021,.015,.05,14),K.shoe);hl.position.set(0,-.04,-.04);const sk=new T.Mesh(new T.SphereGeometry(1,18,12),K.skin);sk.scale.set(.031,.032,.06);sk.position.set(0,-.012,.028);
 add(ft,sh,hl,sk);add(C.root,a,b,ft);C.legs.push({s,a,b,ft,K:V(),A:V(),S:V(),pant:hose(20,20,K.white,C.root)})}

const _d=V(),_p=V(),_e=V(),_q=V(),_x=V(),_y=V(),_z=V(),_m=new T.Matrix4(),XA=V(1,0,0),ZA=V(0,0,1);
function orient(o,dir,hint){_y.copy(dir).negate().normalize();_z.copy(hint).addScaledVector(_y,-hint.dot(_y)).normalize();_x.crossVectors(_y,_z);_m.makeBasis(_x,_y,_z);o.quaternion.setFromRotationMatrix(_m)}
function ik(S,E,l1,l2,pole,A,B,sg){_d.subVectors(E,S);const L=clamp(_d.length(),.1,l1+l2-.002);_d.normalize();
 const a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a));_p.copy(pole).addScaledVector(_d,-pole.dot(_d)).normalize();
 _e.copy(S).addScaledVector(_d,a).addScaledVector(_p,h);const end=S.clone().addScaledVector(_d,L),hint=_p.clone().multiplyScalar(sg);
 A.position.copy(S);orient(A,_q.subVectors(_e,S),hint);B.position.copy(_e);orient(B,_q.subVectors(end,_e),hint);return end}
/* tư thế bàn tay [hướng ngón x,y,z | lòng bàn tay x,y,z | mềm cổ tay], x dương = phía ngoài */
const _Q=new T.Quaternion(),HAND={rest:[0,-1,.15,-1,0,-.15,.8],hip:[-.8,-.15,.35,-.2,.15,-1,.7],talk:[.2,.1,.95,-.45,.9,.1,.6],wave:[.05,1,.05,0,0,1,.35],cheer:[.15,1,.05,0,.1,1,.35],clap:[-.12,.8,.6,-1,0,-.1,.3],think:[-.5,.85,-.15,-.3,-.2,-1,.25],
 present:[.8,.12,.5,-.05,.75,.6,.8],swipe:[.15,.9,.35,-.2,-.25,1,.5],touch:[0,.75,.6,0,-.6,.8,.6],hold:[-.5,.12,.8,-.85,.1,-.35,.6],open:[.6,.35,.65,-.25,.7,.65,.7]};
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));

/* ───── TÀ ÁO: vải mô phỏng, bay theo bước đi ───── */
const COT=11,RO=24,PT=394,HOLD=4;
const flaps=[1,-1].map(sd=>{const n=COT*RO,rest=[],p=new Float32Array(n*3),q=new Float32Array(n*3),bot=sd>0?911:906;
 const ey=curveAt([[394,58],[420,68],[450,77],[480,83],[600,93],[750,99],[911,104]]),cf=curveAt(sd>0?[[394,704],[420,699],[450,697.5],[480,696],[600,692],[750,685],[911,679]]:[[394,807],[420,821],[450,831],[480,836],[600,841],[750,855],[911,869]]),ce=sd>0?750:782;
 for(let r=0;r<RO;r++)for(let c=0;c<COT;c++){const y=lerp(PT,bot,r/(RO-1)),a=c/(COT-1)*2-1,x=a*ey(y),e=lerp(sd>0?757:757,ce,clamp((y-394)/90,0,1)),z=e+(cf(y)-e)*Math.pow(1-Math.abs(a)**2.3,.62);
  rest.push(V(x*U*1.012,wy(y),(CZ-z)*U+sd*.003))}
 const ix=[];for(let r=0;r<RO-1;r++)for(let c=0;c<COT-1;c++){const a=r*COT+c,b=a+COT;sd>0?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry(),uv=new Float32Array(n*2);rest.forEach((v,i)=>{v.toArray(p,i*3);const y=Y0-v.y/U;uv[i*2]=((sd>0?CX:CB)+sd*v.x/U*.965)/1536;uv[i*2+1]=1-Math.min(y,sd>0?908:900)/1024});
 q.set(p);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uvF',new T.BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,K.cloth);m.frustumCulled=false;m.raycast=()=>{};scene.add(m);const E=[],lk=(a,b,k)=>E.push([a*3,b*3,rest[a].distanceTo(rest[b]),k]);
 for(let r=0;r<RO;r++)for(let c=0;c<COT;c++){const i=r*COT+c;if(c<COT-1)lk(i,i+1,.9);if(r<RO-1){lk(i,i+COT,1);if(c<COT-1){lk(i,i+COT+1,.45);lk(i+1,i+COT,.45)}}if(c<COT-2)lk(i,i+2,.35);if(r<RO-2)lk(i,i+COT*2,.3)}
 return{sd,rest,p,q,g,E,n}});
function curveAt(k){return y=>{for(let i=0;i<k.length-1;i++)if(y<=k[i+1][0]||i===k.length-2){const f=(y-k[i][0])/(k[i+1][0]-k[i][0]);return lerp(k[i][1],k[i+1][1],f)}}}
let cAcc=0,cInit=false;const H1=1/90,_a=V(),_b=V(),LG=[0,1].map(()=>[...Array(RO)].map(()=>V()));
function cloth(dt,t){const cy=Math.cos(C.yaw),sy=Math.sin(C.yaw);
 // tâm hai ống quần theo độ cao
 C.legs.forEach((l,k)=>{for(let r=0;r<RO;r++){const y=lerp(wy(PT),wy(911),r/(RO-1));y>l.K.y?_a.lerpVectors(l.K,l.S,clamp((y-l.K.y)/(l.S.y-l.K.y),0,1)):_a.lerpVectors(l.A,l.K,clamp((y-l.A.y)/(l.K.y-l.A.y||1),0,1));_a.y=y;LG[k][r].copy(C.root.localToWorld(_a))}});
 for(const f of flaps){f.goal=f.goal||new Float32Array(f.n*3);for(let i=0;i<f.n;i++){const r=(i/COT)|0;_b.copy(f.rest[i]);if(r<HOLD){_a.copy(_b).sub(OT);C.torso.localToWorld(_a);_b.sub(OH);C.hips.localToWorld(_b);_b.lerp(_a,1-r/(HOLD-1))}else{_b.sub(OH);C.hips.localToWorld(_b)}_b.toArray(f.goal,i*3)}
  if(!cInit){f.p.set(f.goal);f.q.set(f.goal)}}
 cInit=true;cAcc=Math.min(cAcc+dt,.07);
 while(cAcc>=H1){cAcc-=H1;for(const f of flaps){const{p,q,E,n,sd,goal}=f,fx=sy*sd,fz=cy*sd;
  for(let i=0;i<n;i++){const r=(i/COT)|0,k=i*3;if(r<HOLD){for(let d=0;d<3;d++){q[k+d]=p[k+d];p[k+d]+=(goal[k+d]-p[k+d])*.6}continue}
   const u=r/(RO-1),st=.03*(1-u)**2+.0035,w=.00006*u*(1+Math.sin(t*1.3+i*.21))*(1+Math.sin(t*2.9+r*.3)*.5);
   for(let d=0;d<3;d++){const v=(p[k+d]-q[k+d])*.972;q[k+d]=p[k+d];p[k+d]+=v+(goal[k+d]-p[k+d])*st}p[k+1]-=4.5*H1*H1;p[k]+=fx*w;p[k+2]+=fz*w}
  for(let it=0;it<5;it++){for(const[a,b,L,s]of E){const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],D=Math.sqrt(x*x+y*y+z*z)||1e-6,A=a<HOLD*COT*3?0:1,B=b<HOLD*COT*3?0:1;if(!(A+B))continue;const c=(D-L)/D*s/(A+B);p[a]+=x*c*A;p[a+1]+=y*c*A;p[a+2]+=z*c*A;p[b]-=x*c*B;p[b+1]-=y*c*B;p[b+2]-=z*c*B}
   if(it>1)for(let i=HOLD*COT;i<n;i++){const r=(i/COT)|0,k=i*3,R=RL(clamp((r/(RO-1))*1.02,0,1))*1.13+.011;
    for(let g=0;g<2;g++){const c=LG[g][r],x=p[k]-c.x,z=p[k+2]-c.z,s=x*fx+z*fz,o=Math.abs(x*fz-z*fx);if(o<R){const need=Math.sqrt(R*R-o*o);if(s<need){const m=Math.min(need-s,.05);p[k]+=fx*m;p[k+2]+=fz*m}}}
    if(p[k+1]<.03)p[k+1]=.03}}}}
 for(const f of flaps){f.g.attributes.position.needsUpdate=true;f.g.computeVertexNormals()}}

function animate(dt,t){
 const c=C;const dy=angle(c.face-c.yaw),r=clamp(dy*4.2,-2.9,2.9);c.turn=damp(c.turn,r,10,dt);c.yaw+=c.turn*dt;
 const spd=c.vel.length();c.w=damp(c.w,clamp(spd/.55,0,1),9,dt);const tw=clamp(Math.abs(c.turn)/2.2-c.w,0,1);
 c.phase+=(spd/.68+tw*1.1)*dt;c.pos.addScaledVector(c.vel,dt);c.root.position.copy(c.pos);c.root.rotation.y=c.yaw;
 const cy=Math.cos(c.yaw),sy=Math.sin(c.yaw),n=spd>.02?spd:1,lx=(c.vel.x*cy-c.vel.z*sy)/n,lz=(c.vel.x*sy+c.vel.z*cy)/n,P=c.phase*Math.PI*2,br=Math.sin(t*1.7);
 c.hips.position.set(Math.sin(P)*.014*c.w+Math.sin(t*.6)*.005,.885-.012*c.w+Math.cos(P*2)*.009*c.w+br*.002-(c.hop||0)*.028*Math.abs(Math.sin(t*6)),0);
 c.hips.rotation.set(0,Math.sin(P)*.09*c.w*lz,Math.sin(P)*.03*c.w);c.torso.rotation.set(.02*c.w*lz+br*.008,-Math.sin(P)*.13*c.w*lz,-Math.sin(P)*.035*c.w-c.turn*.008);
 for(const g of c.legs){const p=(c.phase+(g.s>0?.5:0))%1,sw=p>=.5,q=sw?(p-.5)*2:p*2,off=.34*(sw?-.5+ease(q):.5-q)*c.w,lift=sw?Math.sin(q*Math.PI)*(.055*c.w+.03*tw):0;
  g.S.set(g.s*.046+c.hips.position.x,c.hips.position.y-.03,0);const E=V(g.s*.056+lx*off,.064+lift,lz*off-.005);
  const e=ik(g.S,E,c.G1,c.G2,V(g.s*.08,0,1),g.a,g.b,1);g.ft.position.copy(e);g.ft.rotation.set((sw?Math.sin(q*Math.PI*1.2-.5)*.35:0)*c.w*lz,g.s*.1,0);
  g.K.copy(g.b.position);g.A.copy(e);_a.copy(e);_a.y+=.004;_a.z-=.004+lz*off*.12;g.pant(g.S.clone(),g.K,_a.clone(),RL,.16,XA,1.12)}
 c.root.updateMatrixWorld(true);
 for(const a of c.arms){const s=a.s;let ps=a.mode;
  if(a.mode==='rest')a.tgt.set(s*.165,-.03+br*.003,.05+Math.sin(P)*s*.1*c.w*lz);
  else if(a.mode==='talk')a.tgt.set(s*(.175+.025*Math.sin(t*1.7+s)),.13+.035*Math.sin(t*2.3+s*2),.235+.02*Math.sin(t*1.9));
  else if(a.mode==='hip')a.tgt.set(s*.112,.078+br*.003,.168);
  else if(a.mode==='wave')a.tgt.set(s*(.245+.02*Math.sin(t*7)),.46,.1);
  else if(a.mode==='clap'){const q=Math.abs(Math.sin(t*8.5));a.tgt.set(s*(.028+.075*q),.2,.25)}
  else if(a.mode==='cheer')a.tgt.set(s*(.25+.03*Math.sin(t*9)),.5+.03*Math.sin(t*9+1),.09);
  else if(a.mode==='think')a.tgt.set(s*.055,.395,.185);
  else if(a.mode==='world')a.tgt.copy(c.torso.worldToLocal(_q.copy(a.t)));
  else a.tgt.copy(a.t);
  if(a.mode==='local'||a.mode==='world')ps=a.pose||'rest';
  // lò xo tắt dần: bắt đầu và dừng êm
  const om=(a.k||8)*1.05;for(let h=dt;h>0;h-=1/60){const d=Math.min(h,1/60);_d.subVectors(a.tgt,a.cur).multiplyScalar(om*om).addScaledVector(a.v,-2*om);a.v.addScaledVector(_d,d);a.cur.addScaledVector(a.v,d)}
  // vai nhấc và đưa ra trước theo tay
  const up=clamp((a.cur.y-.12)/.4,0,1),fw=clamp(a.cur.z/.35,0,1);a.S.copy(a.S0);a.S.y+=up*.02;a.S.z+=fw*.022;a.S.x+=s*up*.004;
  _x.subVectors(a.cur,a.S);const mx=(c.L1+c.L2)*.945;if(_x.length()>mx)a.cur.copy(a.S).addScaledVector(_x.normalize(),mx);
  const out=ps==='hold'?1.1:ps==='hip'?.8:.42;
  a.end.copy(ik(a.S,a.cur,c.L1,c.L2,V(s*out,-.95,-.45),a.u,a.f,-1));a.sleeve(a.S,a.f.position.clone(),a.end,RA,.055,Math.abs(a.end.z-a.S.z)>.25?XA:ZA);
  // hướng bàn tay: F = hướng ngón, N = lòng bàn tay
  const H=HAND[ps]||HAND.rest,F_=_a.set(H[0]*s,H[1],H[2]),N_=_b.set(H[3]*s,H[4],H[5]);if(ps==='wave')F_.x+=Math.sin(t*7)*.32;
  F_.normalize().addScaledVector(_y.subVectors(a.end,a.f.position).normalize(),H[6]??.6).normalize();
  _z.copy(N_).addScaledVector(F_,-N_.dot(F_)).normalize();_y.copy(F_).negate();_x.crossVectors(_y,_z);_Q.setFromRotationMatrix(_m.makeBasis(_x,_y,_z));
  a.q.slerp(_Q,1-Math.exp(-9*dt));a.h.quaternion.copy(a.f.quaternion).invert().multiply(a.q);
  a.curl=damp(a.curl,a.curlT,8,dt);a.fg.forEach(([g,g2],i)=>{if(i<4){const k=a.curl*(1+i*.12)+.05*i*(1-a.curl);g.rotation.x=-k*.85;g2.rotation.x=-k*1.05-.06}else{g.rotation.x=-.18-a.curl*.45;g2.rotation.x=-a.curl*.5}})}
 let yw=Math.sin(t*.5)*.1,pt=Math.sin(t*.8)*.025;
 if(c.look){const l=c.torso.worldToLocal(_q.copy(c.look));l.y-=.6;yw=clamp(Math.atan2(l.x,l.z),-1,1);pt=clamp(-Math.atan2(l.y,Math.hypot(l.x,l.z)),-.32,.32)}
 c.lookY=damp(c.lookY,yw,6,dt);c.lookX=damp(c.lookX,pt,6,dt);
 c.head.rotation.set(c.lookX+(c.nod||0)+(c.talk?Math.sin(t*4.3)*.022:0),c.lookY+(c.shake||0),(c.talk?Math.sin(t*2.1)*.035:Math.sin(t*.7)*.015));
 c.locks.forEach((l,i)=>{l.rotation.z=Math.sin(t*2+i)*.03-c.turn*.03;l.rotation.x=c.w*lz*.12+Math.sin(P*2)*.05*c.w});
 // chớp mắt và khẩu hình
 c.blink-=dt;if(c.blink<-.17)c.blink=2.2+Math.random()*3;EX.blink.value=c.blink<0?clamp(1.35*Math.sin(-c.blink/.17*Math.PI),0,1):0;
 const M_=EX.mouth.value;c.mt=(c.mt||0)-dt;if(c.talk&&c.am!=null){if(c.mt<0){c.mt=.075;c.ms=c.am>.42?2:c.am>.16?(Math.random()<.35?3:2):0}}else if(c.talk&&c.mt<0){c.mt=.13+Math.random()*.09;c.ms=c.ms!==0?0:Math.random()<.8?2:3}if(!c.talk)c.ms=c.mood??1;
 const k=1-Math.exp(-30*dt);M_.x+=((c.ms===1?1:0)-M_.x)*k;M_.y+=((c.ms===2?1:0)-M_.y)*k;M_.z+=((c.ms===3?1:0)-M_.z)*k;
 c.root.updateMatrixWorld(true);cloth(dt,t)}
const handW=(a,o=V())=>a.h.localToWorld(o.set(0,-.09,0));

/* ───── SÀN VÀ BỤI SÁNG ───── */
const floor=new T.Group();scene.add(floor);
const ring=(a,b,c,o)=>{const m=new T.Mesh(new T.RingGeometry(a,b,72),glow(c,o));m.rotation.x=-Math.PI/2;floor.add(m);return m};
ring(1.72,1.735,'#2fd0b8',.55);ring(1.4,1.404,'#2fd0b8',.3);
const ticks=new T.Group();for(let i=0;i<48;i++){const m=new T.Mesh(new T.PlaneGeometry(.008,i%4?.05:.11),glow('#2fd0b8',.5));const a=i/48*Math.PI*2;m.rotation.set(-Math.PI/2,0,-a);m.position.set(Math.sin(a)*1.58,0,-Math.cos(a)*1.58);ticks.add(m)}floor.add(ticks);
const foot=ring(.2,.215,'#ff9a78',.8);

function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const F='"Be Vietnam Pro",system-ui,sans-serif';
function wrapT(g,s,x,y,w,lh){let l='';for(const k of s.split(' ')){if(g.measureText(l+k).width>w){g.fillText(l.trim(),x,y);y+=lh;l=''}l+=k+' '}g.fillText(l.trim(),x,y);return y+lh}
let now=0,token=0;const jobs=new Set();
const until=(fn,k)=>{const p=new Promise((ok,no)=>jobs.add({fn,ok,no,k}));p.catch(()=>{});return p};
const wait=(s,k)=>{const e=now+s;return until(()=>now>=e,k)};
const tween=(s,f,k)=>{const b=now;return until(()=>{const u=clamp((now-b)/s,0,1);f(ease(u));return u>=1},k)};
const walk=(x,z,k,{v=.74,face=null}={})=>until(()=>{const dx=x-C.pos.x,dz=z-C.pos.z,d=Math.hypot(dx,dz);if(d<.025){C.vel.set(0,0,0);return true}
  const h=Math.atan2(dx,dz);C.face=face??(d>.12?h:C.face);const al=face==null&&d>.12?Math.max(0,Math.cos(angle(h-C.yaw)))**2:1,s=Math.min(v,.12+d*2.6)*al,q=C.vel.length(),n=damp(q,s,10,1/60);C.vel.set(dx/d*n,0,dz/d*n);return false},k);
const turn=(a,k)=>{C.face=a;return until(()=>Math.abs(angle(a-C.yaw))<.12,k)};
const arm=s=>C.arms[s>0?1:0];
function hand(s,mode,p,o={}){const a=arm(s);a.mode=mode;if(p)a.t.copy(p);a.curlT=o.curl??.35;a.k=o.k||8;a.pose=o.pose||''}
const rest=()=>{hand(1,'rest');hand(-1,'rest')};

const guard=f=>f.catch(e=>{if(e!=='hủy')console.error(e)});
/* sao bay khi trả lời đúng */
const SN=90,sp_=new Float32Array(SN*3),sv=[],sg=new T.BufferGeometry(),sc=new Float32Array(SN*3);sg.setAttribute('position',new T.BufferAttribute(sp_,3));sg.setAttribute('color',new T.BufferAttribute(sc,3));
const scv=document.createElement('canvas');scv.width=scv.height=64;{const g=scv.getContext('2d');g.fillStyle='#fff';g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?12:30;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}g.fill()}
const sm=new T.PointsMaterial({size:.21,map:new T.CanvasTexture(scv),vertexColors:true,transparent:true,opacity:0,depthWrite:false}),stars=new T.Points(sg,sm);stars.frustumCulled=false;stars.visible=false;scene.add(stars);let sL=0;
function burst(x,y,z){const col=['#ffd23e','#ff8d73','#6ff0dc','#f47fb4','#ffffff'].map(c=>new T.Color(c));for(let i=0;i<SN;i++){sp_.set([x,y,z],i*3);const a=Math.random()*6.28,u=Math.random()*1.9+.5;sv[i]=[Math.cos(a)*u,Math.random()*2.1+.7,Math.sin(a)*u*.6];col[i%5].toArray(sc,i*3)}sg.attributes.color.needsUpdate=true;sL=2.2}
function starStep(dt){stars.visible=sL>0;if(sL<=0)return;sL-=dt;for(let i=0;i<SN;i++){const v=sv[i];v[1]-=2.9*dt;for(let d=0;d<3;d++)sp_[i*3+d]+=v[d]*dt}sg.attributes.position.needsUpdate=true;sm.opacity=clamp(sL/.7,0,1)}
const pick=a=>a[Math.floor(Math.random()*a.length)];
function begin(){const k=++token;for(const j of[...jobs])if(j.k!==k){jobs.delete(j);j.no('hủy')}C.vel.set(0,0,0);C.nod=C.shake=0;C.mood=null;C.hop=0;return k}
