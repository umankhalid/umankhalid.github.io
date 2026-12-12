// Each application is a second 3D set, kept alive across the two camera cuts.
function application(i){
 const pitch=[.26,.36,.65,.45,.53,.62,.36,.31,.53,.21][i]
 return {view:{yaw:[.32,-.17,.27,-.16,.23,-.18,.18,.12,.2,-.16][i],pitch,dist:[8.9,8.1,7.6,8.8,8.7,8.8,8,8.3,8.1,8.4][i],target:[0,0,0],sway:.21},build(ctx){
 const {root}=ctx,{v}=K,rand=rng(242+i),{sin,cos,PI}=Math
 const gold=0xffb04b,mint=0x2de6cf,ink=0x122444,sky=0x6396fa,white=0xd2eeff,red=0xff613e
 const actions=[],cache=new Map()
 function mat(c,glow=false){
  if(c.isMaterial)return c
  let key=c+'-'+glow
  if(!cache.has(key))cache.set(key,glow?K.lit(c,1.6):new THREE.MeshStandardMaterial({color:c,roughness:.43,metalness:.28}))
  return cache.get(key)
 }
 function put(o,p,g=root){o.position.copy(p);g.add(o);return o}
 const group=(p,g)=>put(new THREE.Group(),p,g)
 function box(p,w,h,d,c,g,lit=false){return put(K.mesh(new THREE.BoxGeometry(w,h,d),mat(c,lit),!lit),p,g)}
 function bead(p,r,c,g,lit=true){return put(K.mesh(new THREE.SphereGeometry(r,20,14),mat(c,lit),false),p,g)}
 function rod(a,b,r,c,g=root,lit=false){let o=K.rod(r,mat(c,lit),false);g.add(o);return o.between(a,b)}
 function ring(p,r,c,g,thin=.009){return put(K.ring(r,thin,mat(c,true),false),p,g)}
 function track(pts,r,c,g=root){let o=K.tube(pts,r,mat(c,true),false);g.add(o);return o}
 function label(s,p,tone='teal'){let l=ctx.label(s,tone);l.pos.copy(p);return l}
 function pulse(p,c,g,delay=0){
  let o=put(K.ring(1,.012,K.soft(c,.8),false),p,g)
  actions.push((t,f)=>{let a=(t*.75+(1-f)*delay)%1;o.scale.setScalar(.07+a*.76);o.material.opacity=.22+(1-a)*.72})
 }
 function packet(pts,c,speed=1){
  let path=new THREE.CatmullRomCurve3(pts),m=bead(pts[0],.041,c)
  actions.push((t,f)=>{m.visible=f>.1;m.position.copy(path.getPoint((t*speed)%1))})
 }
 function ground(y=-.69,w=4.9,d=2.44,col=ink){
  box(v(0,y-.09,0),w,.16,d,0x0b142b)
  box(v(0,y,0),w,.038,d,col)
  box(v(0,y-.07,d/2),w-.045,.012,.01,sky,root,true)
 }
 function towers(x,z,y,h=1.13){
  for(let side of [-1,1]){
   rod(v(x+side*.145,y,z),v(x,y+h,z),.022,white)
   for(let j=0;j<5;j++)rod(v(x+side*.145*(1-j/5),y+h*j/5,z),v(x-side*.145*(1-(j+1)/5),y+h*(j+1)/5,z),.009,sky)
   box(v(x+side*.085,y+h-.14,z),.055,.3,.055,white)
  }
  rod(v(x,y,z),v(x,y+h+.08,z),.017,white)
  bead(v(x,y+h+.085,z),.044,gold)
  return v(x,y+h+.085,z)
 }
 function city(x,z,y,n=3,m=2,scale=1){
  for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   let X=x+(j-(n-1)/2)*.34*scale,Z=z+(k-(m-1)/2)*.34*scale,H=(.28+rand()*.73)*scale
   box(v(X,y+H/2,Z),.25*scale,H,.25*scale,[0x355989,0x233962,0x4770ac][(j+k)%3])
   box(v(X,y+H,Z),.22*scale,.026,.22*scale,ink)
   for(let a=1;a<H/(.115*scale);a++)box(v(X,y+a*.107*scale,Z+.126*scale),.17*scale,.019*scale,.01,rand()<.23?gold:sky,root,true)
  }
 }
 function satellite(x,y,z){
  let s=group(v(x,y,z));box(v(0,0,0),.36,.32,.32,0xc79654,s)
  rod(v(0,-.1,0),v(0,-.31,0),.103,white,s)
  for(let a of [-1,1]){
   box(v(a*.54,0,0),.71,.055,.41,0x7c9cc8,s)
   for(let j=0;j<5;j++)for(let k of [-1,1])box(v(a*(.266+j*.135),.034,k*.098),.117,.014,.18,0x163687,s)
  }
  actions.push(t=>{s.position.x=x+.31*sin(t*.68);s.rotation.set(.36,.17,.14*sin(.85*t))})
  return s
 }
 function screen(x,y,z,w,h){
  let g=group(v(x,y,z));box(v(0,0,0),w+.1,h+.1,.09,0x405777,g);box(v(0,0,.056),w,h,.03,0x061329,g)
  for(let a=-2;a<=2;a++)box(v(0,a*h/5,.078),w,.006,.005,0x224464,g)
  for(let a=-4;a<=4;a++)box(v(a*w/9,0,.078),.006,h,.005,0x224464,g)
  return g
 }
 let stat=''
 if(i===0){
  // Cutaway of a concrete-lined rail tunnel, viewed from track level.
  ground(-.94,5.25,2.12,0x47586a)
  for(let [y,h,c] of [[-.99,.22,0x544746],[-.77,.21,0x966d48],[-.61,.11,0x665b55]])
   box(v(0,y,0),5.27,h,2.17,c)
  box(v(0,.17,-.97),5.2,1.54,.15,0x5e6572)
  box(v(0,1.03,-.5),5.3,.24,1.16,0x76583d)
  box(v(0,1.19,-.5),5.3,.09,1.16,0x4e8759)
  for(let j=0;j<9;j++){
   let x=-2.5+j*.62
   let arch=Array.from({length:27},(_,k)=>v(x,.082+.81*sin(PI*k/26),.83*cos(PI*k/26)))
   let pts=[v(x,-.55,.83),...arch,v(x,-.55,-.83)]
   if(j===0||j===8)track(pts,.077,mat(0x8597a9))
   else track(pts.slice(14),.045,mat(0x8a9cb1))
   box(v(x,.55,-.69),.26,.034,.072,white,root,true)
   if(j%2===0){
    let tree=v(x,1.232,-.53)
    rod(tree,tree.clone().add(v(0,.17,0)),.021,0x6e4b34)
    put(K.mesh(new THREE.ConeGeometry(.125,.28,9),mat(0x4f9867)),tree.clone().add(v(0,.23,0)))
   }
  }
  for(let j=0;j<28;j++)box(v(-2.51+.185*j,-.526,0),.09,.056,1.05,0x493629)
  for(let a of [-1,1]){box(v(0,-.455,a*.35),5.24,.075,.061,white);box(v(0,.28+a*.044,-.78),5.15,.02,.025,a===1?mint:gold)}
  const lamps=[]
  for(let j=0;j<4;j++){
   let p=v(-1.8+j*1.2,-.13,-.535)
   box(p,.29,.58,.2,ink);box(p.clone().add(v(0,.056,.112)),.23,.26,.03,0x315a78)
   lamps.push(bead(p.clone().add(v(0,.09,.15)),.063,mint))
   let r=ring(p.clone().add(v(0,.04,0)),.3,mint)
   actions.push(t=>r.scale.setScalar(.84+.15*sin(4*t)))
  }
  let report=label('Anonymous alert',v(0,.67,.1),'gold')
  actions.push((t,f)=>{report.show=f;lamps.forEach(l=>l.material=mat(f>.3?gold:mint,true));stat=f>.4?'Alert = 1   ·   ID hidden':'4 magnetometers'})
 }
 if(i===1){
  ground(-.67,5,1.98,0x134169)
  for(let a of [-1,1]){
   box(v(a*1.77,-.59,0),1.36,.15,1.89,0x355468)
   city(a*1.8,-.28,-.51,4,3,.87)
   let p=v(a*1.5,-.16,.56);rod(v(p.x,-.52,.56),p,.095,white)
   bead(p,.102,mint);pulse(p,mint,root,.33*a+1)
   let pts=[p,v(a*.75,-.29,.55),v(0,-.15,.47)]
   track(pts,.018,mint)
   label(a<0?'City A':'City B',v(a*1.76,.87,0))
  }
  box(v(0,-.41,.47),.39,.51,.36,ink);bead(v(0,-.15,.47),.12,gold)
  label('Repeater',v(0,.12,.47),'gold')
  let arch=track([v(-1.5,-.16,.56),v(0,1.1,.56),v(1.5,-.16,.56)],.018,gold)
  actions.push((t,f)=>arch.geometry.setDrawRange(0,Math.floor(f*120)*48))
  stat='Two fiber spans'
 }
 if(i===2){
  ground(-.32,3.5,2.55,0x203662)
  for(let a of [-1,1])for(let j=-5;j<=5;j++){
   box(v(j*.258,-.28,a*1.11),.094,.05,.39,0xc29556)
   box(v(a*1.61,-.28,j*.184),.33,.05,.063,0xc29556)
  }
  box(v(0,-.18,0),2.82,.18,1.96,0x53759f);box(v(0,-.07,0),2.69,.05,1.81,ink)
  for(let x=-2;x<=2;x++)for(let z=-1;z<=1;z++){
   let active=z===0&&(x===0||x===1),p=v(x*.52,.03,z*.55)
   ring(p,.17,active?gold:sky,root,.013)
   let q=bead(p,.081,active?gold:mint)
   if(active)actions.push((t,f)=>{q.scale.setScalar(1+.27*sin(t*5));q.material=mat(f>.4?mint:gold,true)})
   if(x<2)box(v(p.x+.26,0,p.z),.185,.024,.029,0xd2a967)
   if(z<1)box(v(p.x,0,p.z+.275),.028,.022,.22,0xd2a967)
  }
  let arc=track([v(0,.04,0),v(.26,.68,0),v(.52,.04,0)],.022,mint)
  actions.push((t,f)=>{arc.visible=f>.2;stat=f>.2?'p = 0.80   ·   C = 0.70':'Two-qubit test'})
  label('Qubit pair',v(.26,.93,0),'gold')
 }
 if(i===3){
  const sat=satellite(-1.14,1.18,-.72)
  ground(-.61,4.56,2.61,0x44694e)
  const cone=K.rod(.011,K.soft(0x62caff,.11),false,1.01);root.add(cone)
  let screenG=screen(1.41,.24,-.38,1.42,1.46)
  screenG.rotation.y=-.25
  const status=label('Flood mask',v(1.36,1.28,-.36))
  const overlay=[]
  for(let n=0;n<36;n++){
   const x=n%6,z=Math.floor(n/6),p=v(-2.01+.405*x,-.548,(z-2.5)*.414)
   box(p,.4,.084,.409,[0x5e8943,0x6f914c,0x888852,0x568267][n%4])
   if(z===3){
    box(p.clone().add(v(0,.063,0)),.411,.033,.24,0x374452)
    box(p.clone().add(v(0,.085,0)),.19,.009,.018,white)
   }else if(!flood[n]){
    for(let a of [-1,1]){
     let loc=p.clone().add(v(a*.095,.12,.065*a))
     if(rand()>.29){box(loc,.125,.174,.16,0xc4bca9);box(loc.clone().add(v(0,.105,0)),.146,.045,.18,0x9a4933)}
     else put(K.mesh(new THREE.ConeGeometry(.082,.31,8),mat(0x164836)),loc)
    }
   }
   if(flood[n]){
    box(p.clone().add(v(0,.094,0)),.409,.056,.417,0x167db8)
    for(let j=0;j<3;j++)box(p.clone().add(v(rand()*.28-.14,.126,rand()*.36-.18)),.08,.006,.008,0x68cde4)
    if(z===3)overlay.push(box(p.clone().add(v(0,.142,0)),.385,.025,.082,gold,root,true))
   }
   let tile=box(v((x-2.5)*.22,(2.5-z)*.22,.092),.209,.209,.02,decodedFlood[n]?(z===3?gold:mint):0x263d57,screenG)
   actions.push((t,f)=>{tile.visible=f*6>z+.2})
  }
  actions.push((t,f)=>{cone.between(sat.position.clone().add(v(0,-.25,0)),v(-1,-.45,0));status.show=f;overlay.forEach(o=>o.visible=f>.55);stat=f>.55?'3 road cells flooded':'Earth observation'})
 }
 if(i===4){
  // Orthographic, synthetic nadir view. Render the same harbor into the classifier input.
  const water=K.mesh(new THREE.PlaneGeometry(9,5),new THREE.ShaderMaterial({
   vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 q;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(a),h(a+vec2(1,0)),f.x),mix(h(a+vec2(0,1)),h(a+1.),f.x),f.y);}
   void main(){float m=n(q*8.)+.44*n(q*35.)+.35*n(q*vec2(121,521))+.21*n(q*1000.);
   gl_FragColor=vec4(mix(vec3(.015,.13,.2),vec3(.10,.52,.51),m*.52),1.);}`
  }),false);put(water,v(0,-.011,0)).rotation.x=-PI/2
  const palette=[0xb54528,0xeccd77,0x4170ae,0x2f9992,0xe2dfcf,0xb23626]
  box(v(-2.6,.007,0),2.66,.015,4.82,0x536367)
  for(let j=0;j<4;j++){
   let z=-1.5+j*.94
   box(v(-1.09,.023,z),1.06,.028,.29,0x797f81)
   box(v(-1.08,.044,z),1.02,.01,.018,0xddc589)
   for(let k=0;k<3;k++){
    let x=-1.22+k*.26
    box(v(x,.13,z),.051,.19,.12,0xbc6233)
    box(v(x,.244,z+.08),.032,.028,.48,0xebb645)
   }
  }
  for(let a=0;a<4;a++)for(let b=0;b<7;b++){
   let x=-1.57-a*.346,z=-1.65+b*.55
   box(v(x,.046,z),.29,.058,.46,0x343c46)
   for(let k=0;k<7;k++)for(let l of [-1,1])box(v(x+l*.066,.099,z+(k-3)*.06),.117,.044,.046,palette[Math.floor(rand()*6)])
  }
  const shipPositions=[[.2,.05,-.24,1],[-.66,-1.01,0,.83],[-.64,.836,0,.8],[1.48,-1.02,.55,.89],[1.74,.69,-.84,.76],[-.83,-.116,0,.69],[.58,1.08,.2,.64]]
  let frames=[]
  for(const [x,z,yaw,size] of shipPositions){
   let hull=group(v(x,.027,z));hull.rotation.y=yaw;hull.scale.setScalar(size)
   for(let a of [-1,1]){
    rod(v(-.47,.006,.107*a),v(-.92,.006,.196*a),.007,0x7eaaa4,hull)
    rod(v(.51,.007,0),v(.21,.007,.157*a),.009,0x97bdb1,hull)
   }
   let shape=new THREE.Shape()
   shape.moveTo(-.48,-.116);shape.lineTo(.283,-.116);shape.quadraticCurveTo(.442,-.108,.54,0);shape.quadraticCurveTo(.442,.108,.283,.116);shape.lineTo(-.48,.116);shape.closePath()
   const deck=put(K.mesh(new THREE.ExtrudeGeometry(shape,{depth:.063,bevelEnabled:false}),mat(0xd1d4c4)),v(0,0,0),hull);deck.rotation.x=-PI/2
   box(v(-.354,.119,0),.134,.12,.194,white,hull);box(v(-.326,.19,0),.036,.027,.232,ink,hull)
   for(let a=0;a<6;a++)for(let b=-1;b<=1;b++)box(v(-.211+.105*a,.108,.065*b),.094,.077,.057,palette[Math.floor(rand()*6)],hull)
   const frame=group(v(0,.249,0),hull);frames.push(frame)
   for(let a of [-1,1]){
    box(v(0,0,.18*a),1.19,.01,.012,mint,frame,true)
    box(v(.589*a,0,0),.012,.01,.36,mint,frame,true)
   }
  }
  const cropCamera=new THREE.OrthographicCamera(-.71,.71,.46,-.46,.01,12)
  function overhead(cam,x,z){cam.position.set(x,4,z);cam.up.set(0,0,-1);cam.lookAt(x,0,z);cam.updateMatrixWorld()}
  overhead(cropCamera,.2,.05)
  const crop=new THREE.WebGLRenderTarget(512,332)
  frames.forEach(o=>o.visible=false)
  const old=engine.renderer.getRenderTarget()
  engine.renderer.setRenderTarget(crop);engine.renderer.render(root,cropCamera);engine.renderer.setRenderTarget(old)
  const cam=new THREE.OrthographicCamera(-3,3,1.6,-1.6,.01,12)
  return {crop,cam,update(t,f){
   let z=smooth(1.35,4,t)*(1-smooth(12,14,t))
   let asp=engine.camera.aspect,half=lerp(Math.max(1.63,2.52/asp),Math.max(.46,.71/asp),z)
   cam.left=-half*asp;cam.right=half*asp;cam.top=half;cam.bottom=-half;cam.updateProjectionMatrix()
   overhead(cam,.2*z,.05*z)
   frames.forEach((o,j)=>o.visible=j===0?t>1.1:f>j*.137)
   this.stat=t<1.35?'Satellite view · synthetic':t<14?'Ship crop':frames.filter(o=>o.visible).length+' / 7 vessels'
  },stat:''}
 }
 if(i===5){
  ground(-.54,4.65,2.76,0x263d58)
  for(let a of [-1.94,-.68,.68,1.94])box(v(a,-.51,0),.237,.03,2.6,ink)
  for(let z of [-1.07,0,1.07])box(v(0,-.51,z),4.38,.03,.248,ink)
  for(let a of [-1.31,0,1.31])for(let z of [-.535,.535])city(a,z,-.52,3,2,.66)
  let paths=[[[-1.94,1.07],[-1.94,-1.07],[1.94,-1.07],[1.94,0]],[[-1.94,1.07],[.68,1.07],[.68,0],[1.94,0]]]
  let curves=paths.map((points,j)=>{
   let path=new THREE.CurvePath(),p=points.map(([x,z])=>v(x,-.435,z))
   for(let k=1;k<p.length;k++){
    path.add(new THREE.LineCurve3(p[k-1],p[k]))
    const seg=rod(p[k-1],p[k],.024,j?mint:gold,root,true)
    if(!j)actions.push((t,f)=>seg.visible=f<.35)
   }
   return path
  })
  let car=group(v(0,0,0))
  box(v(0,.047,0),.31,.095,.163,white,car);box(v(-.008,.124,0),.163,.078,.144,0x237bbd,car)
  for(let a of [-1,1])for(let b of [-1,1])bead(v(a*.093,.01,b*.078),.034,ink,car,false)
  box(v(2.12,-.3,0),.127,.396,.22,white);box(v(2.12,-.185,.116),.093,.091,.02,mint,root,true)
  let charge=label('Charger',v(2,.12,0))
  let battery=box(v(2.12,.13,0),.16,.07,.18,mint,root,true)
  actions.push((t,f)=>{battery.visible=f>.93;battery.scale.y=1+smooth(16,19,t)*3;charge.el.textContent=f>.93?'Charging':'Charger';charge.pos.y=f>.93?.52:.12})
  actions.push((t,f)=>{let path=curves[1],q=.975*f;car.position.copy(path.getPoint(q));car.rotation.y=-Math.atan2(path.getTangent(q).z,path.getTangent(q).x)
   stat=curves.map(c=>c.getLength().toFixed(2)).join(' vs ')+' units'})
 }
 if(i===6){
  ground(-.72,4.7,2.5,0x1b465c)
  let mesh=new THREE.PlaneGeometry(4.66,2.47,45,28);mesh.rotateX(-PI/2)
  for(let n=0;n<mesh.attributes.position.count;n++){
   let p=mesh.attributes.position,x=p.getX(n),z=p.getZ(n)
   p.setY(n,-.68+(.16+.45*Math.abs(sin(x*2.1+z*3.1)))*Math.pow((1-z/1.25)/2,1.7)+.045*rand())
  }
  mesh.computeVertexNormals();put(K.mesh(mesh,new THREE.MeshStandardMaterial({color:0x3d806d,flatShading:true})),v(0,0,0))
  satellite(.13,1.07,-.46)
  const hub=v(0,-.21,1)
  box(v(0,-.427,1),.36,.43,.28,ink);bead(hub,.068,gold)
  for(let a of [-1,0,1]){
   let x=a*1.64,z=a?.08:-.56,p=v(x,.08,z)
   rod(v(x,-.67,z),p,.039,white)
   let dish=put(K.mesh(new THREE.SphereGeometry(.265,24,12,0,TAU,PI/2,PI/2),K.metal(white)),p)
   dish.scale.y=.54;dish.rotation.z=a*.77
   bead(p,.049,gold);pulse(p,mint,root,.19*a+1)
   let pts=[p,v(x*.52,.26,.5),hub];let arc=track(pts,.011,mint);packet(pts,gold)
   actions.push((t,f)=>arc.visible=f>.1)
  }
  label('Fusion station',v(0,-.26,1.58),'gold');stat='3 sensing sites'
 }
 if(i===7){
  ground(-.67,4.96,2.37,0x24395c)
  for(let a of [-1,0,1]){
   let x=a*1.66,z=a?.44:-.41
   city(x,z-.52,-.65,4,2,.6)
   const p=towers(x,z,-.65,1.31)
   pulse(p,mint,root,.37*(a+1))
   let marker=box(v(x,-.53,1.08),1.17,.054,.13,ink)
   let tick=box(v(x,-.48,1.08),.044,.086,.15,mint,root,true)
   actions.push((t,f)=>{tick.position.x=x+1.07*((t*.75+(1-f)*.37*(a+1))%1-.5)})
   let dot=bead(p,.061,gold)
   actions.push((t,f)=>dot.scale.setScalar(.9+.85*Math.exp(-Math.pow(((t*.75+(1-f)*.37*(a+1))%1)*8,2))))
  }
  actions.push((t,f)=>stat=f>.98?'Shared frame boundary':'Independent clocks')
 }
 if(i===8){
  ground(-.54,4.7,2.7,0x364259)
  for(let x of [-1.84,0,1.84])box(v(x,-.51,0),.026,.013,2.38,white)
  const colors=[0xffac43,0xf05d4c,0x2fcbda,0x7a96ec]
  for(let a=0;a<2;a++){
   let x=a? .94:-.94
   box(v(x,-.071,-.99),.49,.89,.31,white)
   box(v(x,.094,-.815),.37,.34,.055,ink)
   let power=box(v(x,.086,-.777),.28,.14,.035,mint,root,true)
   box(v(x,.394,-.99),.55,.056,.35,0x2a456a)
   label('Port '+(a+1),v(x,.72,-.984))
   track([v(x+.21,.22,-.923),v(x+.45,.07,-.86),v(x+.45,-.35,-.83),v(x+.24,-.22,-.9)],.027,mat(ink))
   actions.push((t,f)=>{power.scale.x=.07+.93*Math.max(smooth(12.5,14.55,t)*(1-smooth(14.67,15.1,t)),smooth(16.1,19.68,t))})
  }
  for(let j=0;j<4;j++){
   const id='ABCD'[j],x=j<2?-.94:.94,first=pairAt(1).includes(id),c=colors[j]
   let car=group(v(x,-.35,0))
   box(v(0,0,0),.545,.214,.924,c,car)
   box(v(0,.153,.028),.46,.126,.54,0x11253d,car)
   box(v(0,.224,.048),.42,.036,.338,c,car)
   for(let a of [-1,1]){
    box(v(.171*a,.051,-.462),.125,.05,.024,white,car,true)
    box(v(.171*a,.03,.462),.125,.04,.023,red,car,true)
    for(let b of [-1,1])rod(v(a*.228,-.072,.296*b),v(a*.299,-.072,.296*b),.118,ink,car)
   }
   let tag=label('EV '+id,v(x,.166,0),'gold')
   actions.push(t=>{
    let q=smooth(14.53,15.75,t)
    car.position.set(x+(first?Math.sign(x)*.68*q:0),-.35,first?-.205+.75*q:.865-1.07*smooth(15.1,16.32,t))
    car.rotation.y=first?Math.sign(x)*q*PI/2:0
    tag.pos.set(car.position.x,.12,car.position.z+.025)
    tag.el.textContent=first&&q>.96?id+' ✓':'EV '+id
    if(t>=12&&t<14.6)tag.show=first?1:.5;else tag.show=1
   })
  }
  actions.push(t=>stat=t<12?'2 ports  ·  4 EVs':t<14.64?'Slot 1  ·  '+pairAt(1).join(' + '):t<16.28?'Changing vehicles':'Slot 2  ·  '+pairAt(2).join(' + '))
 }
 if(i===9){
  ground(-.68,4.92,1.74)
  let p=towers(-1.94,0,-.65,1.43)
  city(-1.96,-.48,-.65,3,1,.74)
  let s=screen(1.17,.01,0,1.88,1.19);s.rotation.y=-.13
  rod(v(1.17,-.67,0),v(1.17,-.44,0),.07,white)
  const bits=[1,0,1,1,0,1,0,0],samples=128
  // Binary on-off keying. Probe transmission decreases at the operating point.
  let transmission=bits.map(b=>1/(1+14*b*b))
  let decoded=transmission.map(x=>Number(x<.5))
  let points=Array.from({length:samples},(_,j)=>v(-1.78+1.84*j/(samples-1),.29,0))
  let wave=K.path(points,K.line(gold,1));root.add(wave)
  for(let j=0;j<8;j++){
   let x=-.82+j*.204,y=decoded[j]?.29:-.29
   let o=box(v(x+.102,y,.105),.209,.022,.016,mint,s,true)
   let side=j&&decoded[j]!==decoded[j-1]?box(v(x,0,.105),.02,.58,.016,mint,s,true):null
   actions.push((t,f)=>{o.visible=f>j/8;if(side)side.visible=o.visible})
  }
  label('RF transmitter',v(-1.91,1.14,0),'gold');label('Recovered data',v(1.19,.9,0))
  for(let n=0;n<3;n++){
   let o=put(K.ring(.17,.009,K.soft(gold,.8),false),p);o.rotation.set(0,PI/2,0)
   actions.push(t=>{let q=(t*.57+n/3)%1;o.position.set(-1.79+1.78*q,.32,0);o.scale.setScalar(1+2*q);o.material.opacity=1-q})
  }
  actions.push((t,f)=>{
   let pos=wave.geometry.attributes.position
   for(let j=0;j<samples;j++){
    let bit=bits[(Math.floor(t*3-j/16)+64)%8]
    pos.setY(j,.32+bit*.134*sin(TAU*(j/11-t*2.8)))
   }
   pos.needsUpdate=true;stat=f>0?'RX   '+decoded.slice(0,Math.ceil(f*8)).join(''):'TX   '+bits.join('')
  })
 }
 return {update(t,f){actions.forEach(fn=>fn(t,f))},get stat(){return stat}}
 }}
}
