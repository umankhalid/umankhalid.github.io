// Optical hardware and additive, concentric beam shells. Lengths are scene units.
function bench(ctx){
 const {root}=ctx, {v,metal,gloss,lit,glass,soft}=K
 function put(m,x=0,y=0,z=0){root.add(m);m.position.set(x,y,z);return m}
 function block(x,y,z,w,h,d,m){return put(K.mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z)}
 function rod(a,b,r,m){let o=K.rod(r,m,false);root.add(o);return o.between(a,b)}
 const alloy=metal(0x99adc4,.27),black=metal(0x31425a,.42),brass=metal(0xf1b369,.23)
 block(0,-.67,0,4.64,.14,2.04,black)
 block(0,-.594,0,4.58,.018,2,alloy)
 const grid=new THREE.InstancedMesh(new THREE.CylinderGeometry(.022,.022,.008,10),black,21*9)
 let index=0
 for(let i=-10;i<=10;i++)for(let j=-4;j<=4;j++)grid.setMatrixAt(index++,new THREE.Matrix4().makeTranslation(i*.21,-.582,j*.21))
 root.add(grid)
 function mount(x,z,top){
 block(x,-.54,z,.32,.084,.32,black);rod(v(x,-.5,z),v(x,top,z),.05,alloy)
 rod(v(x,-.5,z),v(x,-.32,z),.084,black)
 rod(v(x,-.39,z+.04),v(x,-.39,z+.13),.03,brass)}
 function beam(a,b,r,color){
 const group=new THREE.Group();root.add(group)
 for(let i=1;i<=7;i++){
 let m=soft(color,i===1?.94:.14/i);m.blending=THREE.AdditiveBlending;m.side=THREE.FrontSide
 let tube=K.rod(r*i,m,false);tube.between(a,b);group.add(tube);m.userData.peak=m.opacity}
 return power=>{group.visible=power>.001;group.children.forEach(o=>o.material.opacity=o.material.userData.peak*power)}
 }
 return {v,put,block,rod,mount,beam,alloy,black,brass,gloss,lit,glass,soft}
}
// Circuit and parity visualization. The alert bit uses one ideal four-node broadcast.
SCENES.sensing={
 still:.86,view:{yaw:.03,pitch:.16,dist:7.57,target:[0,0,0],sway:.1},
 build(ctx){
  const {root}=ctx,{v}=K
  ctx.ground(-1.21)
  const at=(o,p)=>{root.add(o);o.position.copy(p);return o}
  const pin=(text,x,y,c)=>{let l=ctx.label(text,c);l.pos.set(x,y,.05);return l}
  const axis=(x,y,z)=>at(K.rod(.011,K.lit(pal.indigo,.85),false),v(x,y,z))
  const ghz=at(K.sphere(.293,K.glass(pal.teal,.39),false),v(.33,0,0))
  const halo=at(K.ring(.35,.014,K.lit(pal.teal),false),ghz.position);halo.rotation.x=1.14
  const pairs=[]
  for(let j=0;j<4;j++){
   const p=v(-1.87,.786-j*.524,0),right=v(1.57,p.y,0)
   const ion=at(K.sphere(.095,K.lit(pal.gold),false),p)
   const gate=at(K.mesh(new THREE.BoxGeometry(.385,.31,.23),K.glass(pal.indigo,.56),false),v(-1,p.y,0))
   const dial=at(K.ring(.105,.011,K.lit(pal.gold),false),v(-1,p.y,.124));dial.rotation.x=1.57
   const needle=axis(-1,p.y,.128);needle.scale.y=.174
   const l=pin('?',1.91,p.y,'teal')
   const route=[p,v(-1,p.y,0),v(-.44,p.y*.87,0),ghz.position,v(.93,p.y*.8,0),right]
   let path=K.tube(route,.009,K.lit(pal.indigo,.6),false);root.add(path)
   at(K.sphere(.089,K.gloss(pal.teal),false),right)
   const particle=K.photon(pal.gold,.036);root.add(particle)
   pairs.push({needle,particle,path,l,ion})
  }
  pin('U(θ)',-1,1.16,'gold');pin('GHZ',.33,.63,'teal');pin('Outcomes',1.62,1.16)
  const bits=[1,0,1,1],alert=bits.reduce((p,q)=>p^q,0)
  return {update(u,t){
   halo.rotation.y=t*.78;ghz.material.opacity=.24+.4*smooth(.4,.65,u)
   pairs.forEach(({needle,particle,path,l,ion},j)=>{
    needle.rotation.z=j*.71+smooth(0,.32,u)*4.5
    ion.scale.setScalar(1+.14*sinPhase(t,j))
    l.el.textContent=u>.73?String(bits[j]):'?'
    particle.position.copy(path.userData.curve.getPoint(smooth(.08,.73,u)))
    particle.visible=u<.73
   })
  },readout:()=>[['parity',bits.join(' ⊕ ')+' = '+alert]]}
  function sinPhase(t,j){return Math.sin(t*3+j)}
 }
}
// Two disjoint four-cycles. Nearest neighbors cannot be selected together.
SCENES.atom={
 still:.87,view:{yaw:.09,pitch:.79,dist:7.7,target:[0,-.05,0],sway:.11},
 build(ctx){
  const {v,rod,put,lit,alloy,brass,soft,beam}=bench(ctx)
  const nodes=candidates.map((name,j)=>{
   const x=(j<4?-1.08:1.08)+([-1,1,1,-1][j%4])*.508,z=j%4<2?-.51:.51
   let point=v(x,.03,z)
   rod(v(x,-.56,z),v(x,-.42,z),.133,brass)
   put(K.ring(.132,.022,alloy),x,-.414,z)
   let excite=beam(v(x,-.41,z),point,.017,0x649bff)
   const m=put(K.sphere(.084,lit(pal.indigo,1),false),x,.03,z)
   let circ=put(K.ring(.224,.013,lit(pal.teal),false),x,.03,z)
   let shell=put(K.sphere(.54,soft(0xffb757,.09),false),x,.03,z)
   const l=ctx.label(name,'gold');l.pos.set(x,.36,z)
   return {point,m,circ,shell,excite,l,on:plan.includes(name)}
  })
  const links=conflicts.map(([a,b])=>rod(nodes[a].point,nodes[b].point,.014,lit(pal.indigo,.69)))
  ctx.label('Port 1').pos.set(-1.08,.53,-.99)
  ctx.label('Port 2').pos.set(1.08,.53,-.99)
  return {update(u,t){
   const k=smooth(.42,.77,u)
   for(let n of nodes){
    n.excite(.67+.3*Math.sin(t*3)**2)
    n.m.scale.setScalar(1+(n.on?.68:-.46)*k)
    n.m.material.color.copy(pal.indigo).lerp(n.on?pal.gold:pal.deep,k);n.m.material.emissive.copy(n.m.material.color)
    n.l.show=n.on?1:1-.53*k
    n.circ.visible=n.on&&u>.64;n.shell.visible=n.on&&u>.31&&u<.8
    n.shell.scale.setScalar(.3+1.645*smooth(.31,.65,u))
   }
   for(let l of links)l.material.emissiveIntensity=.32+1.23*Math.sin(Math.PI*smooth(.17,.52,u))
  },readout:()=>[]}
 }
}
SCENES.receiver={
 duration:16,still:.63,view:{yaw:-.24,pitch:.23,dist:7.94,target:[0,.24,0],sway:.22},
 build(ctx){
 const {v,put,block,rod,mount,beam,alloy,black,brass,gloss,lit,glass,soft}=bench(ctx)
 const axis=(x,y)=>v(x,y,0),h=.11
 for(let x of [-1.98,-1.35,1.35,1.98]){
 mount(x,0,h-.1)
 const end=Math.abs(x)>1.5
 rod(axis(x-.13,h),axis(x+.13,h),end?.174:.205,black)
 for(let d of [-.13,-.08,.08,.13])rod(axis(x+d-.009,h),axis(x+d+.009,h),end?.18:.209,d===-.08?brass:alloy)
 rod(axis(x-.146,h),axis(x+.146,h),.129,gloss(0x243c59))
 rod(axis(x-.149,h),axis(x+.149,h),.068,lit(x<0?0xf63552:0x4196ff,.85))
 }
 // Vapor cell and end windows
 rod(axis(-.88,h),axis(.88,h),.327,glass(0x95eaff,.15))
 for(let x of [-.88,.88]){
 rod(axis(x-.025,h),axis(x+.025,h),.337,glass(0xb5ecff,.32))
 let ring=put(K.ring(.342,.022,alloy),x,h,0);ring.rotation.set(0,Math.PI/2,0)
 mount(x,0,-.21)}
 const probe=beam(axis(-1.84,h),axis(1.09,h),.014,0xff2548)
 const blue=beam(axis(1.84,h),axis(-1.84,h),.025,0x185bff)
 // Dichroic pickoff directs transmitted probe to a separate detector.
 let plate=block(1.09,h,0,.027,.28,.38,glass(0x83ffff,.58));plate.rotation.y=-Math.PI/4
 mount(1.09,.76,-.04);block(1.09,h,.76,.33,.31,.29,black)
 rod(v(1.09,h,.57),v(1.09,h,.65),.11,brass)
 const output=beam(v(1.09,h,0),v(1.09,h,.58),.012,0xff4455)
 let light=put(new THREE.PointLight(0x739dff,.2,1.65),0,h,.13)
 const random=rng(131),gas=[]
 for(let i=0;i<90;i++){let x=random()*1.62-.81,a=random()*TAU,r=.24*Math.sqrt(random())
 let m=put(K.mesh(new THREE.IcosahedronGeometry(.01,1),soft(0x98eaff,.66),false),x,h+r*Math.cos(a),r*Math.sin(a))
 gas.push({m,x,a})}
 // Open microwave horn
 const horn=put(K.mesh(new THREE.CylinderGeometry(.105,.4,.42,4,1,true),metalHorn(),false),0,1.18,0)
 function metalHorn(){let m=K.metal(0xc99d68,.31);m.side=THREE.DoubleSide;return m}
 horn.rotation.y=Math.PI/4
 block(0,1.45,0,.157,.16,.157,black)
 let fronts=Array.from({length:4},()=>put(K.ring(.22,.008,soft(0xffbd61,.7),false)))
 ctx.label('RF','gold').pos.set(.52,1.19,0)
 ctx.label('Probe →').pos.set(-1.67,.55,0)
 ctx.label('← Coupling','teal').pos.set(1.67,.55,0)
 let amp=0
 return {update(u,t){
 let c=smooth(.12,.29,u)*(1-smooth(.9,1,u))
 amp=smooth(.34,.61,u)*(1-smooth(.73,.92,u))
 probe(1);blue(c);output(.08+.91*c/(1+14*amp**2))
 light.intensity=.04+.21*c
 fronts.forEach((o,i)=>{let f=(t*.85+i/4)%1;o.position.y=.97-.9*f;o.scale.setScalar(1+f*1.6);o.material.opacity=amp*Math.sin(Math.PI*f)*.9})
 gas.forEach(({m,x,a})=>{m.position.x=x+.026*Math.sin(t*1.2+a);m.material.opacity=.35+.48*Math.sin(a+t)**2})
 },readout:()=>[],spectrum:()=>amp}
 }}
