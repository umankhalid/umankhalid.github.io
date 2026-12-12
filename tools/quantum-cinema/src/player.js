const stories=[
['Anonymous sensing','Tune the sensing circuit|Sense the field|Encode the alert on a shared GHZ state|Read the parity',[.2,.39,.73],'A variational circuit senses the field. In a separate anonymous broadcast, the four measurement bits add modulo two to reveal the alert.'],
['Entanglement swapping','Distribute two pairs|Store the pairs|Measure at the repeater|Connect the outer memories',[.3,.5,.7],'A Bell measurement and a classical correction establish entanglement between the distant memories.'],
['Inside a two-qubit state','Mix in a Bell state|Entanglement appears|CHSH inequality violated|Entanglement remains|Return to white noise',[.196,.318,.682,.804],'The bars show density matrix entries. As the Bell weight p rises, entanglement appears at p > ⅓ and CHSH violation at p > 1/√2.'],
['Flood encoding','Extract the flood mask|Choose the nearest template|Send its three-bit index|Decode the flooded area',[.24,.48,.74],'Three computational-basis qubits carry the index of one of eight shared flood shapes. This example illustrates task-oriented encoding.'],
['Vessel recognition','Isolate the image crop|Encode image features|Apply the quantum circuit|Classify the measurements|Update the circuit',[.24,.385,.61,.82],'A ship crop supplies features to four qubits. A classical network uses their measurements to classify the image and update the circuit.'],
['Searching an energy landscape','Descend the surface|Reach a local minimum|Restart the search|Find the lower minimum',[.4,.52,.89],'Two starting points lead to different solutions on this illustrative variational energy surface.'],
['A shared satellite pass','Approach the stations|Distribute photon pairs|Leave the common view',[.41,.62],'A satellite can distribute entangled photon pairs when both stations have a clear downlink. Distances are exaggerated.'],
['Synchronizing distant clocks','Clocks drift|Distribute correlated photons|Compare arrival times|Correct the offsets',[.28,.56,.76],'With calibrated path delays, correlated arrival times reveal relative clock offsets. Timing values are illustrative.'],
['EV assignment','One atom per assignment|Connect conflicting assignments|Rydberg blockade constrains neighbors|Read four compatible assignments',[.19,.44,.76],'A1 means car A in slot 1. Linked choices compete for a port or assign a car twice. Rydberg blockade suppresses simultaneous excitation of neighbors.'],
['Reading an RF field with light','Send the probe|Open a transparency window|Apply resonant RF|Resolve two peaks|Reduce the RF field',[.12,.34,.55,.73],'Radio waves couple two Rydberg levels. In the resolved regime, peak separation tracks field amplitude. The spectrum is schematic.']
]
const keys=Object.keys(SCENES)
const host=document.querySelector('quantum-cinema')
const dom=host.attachShadow({mode:'open'})
dom.innerHTML=`<style>
:host{display:block;color:var(--text-primary,inherit);font:15px/1.48 var(--font-sans,system-ui,sans-serif);--qc-accent:#52e6d4}
*{box-sizing:border-box} h2{font:700 clamp(27px,3vw,39px) var(--font-sans,Georgia,serif);margin:0 0 22px}
.layout{display:grid;grid-template-columns:31% minmax(0,1fr);gap:22px;align-items:start}
button{color:inherit;background:transparent;border:0;cursor:pointer;font:inherit}button:focus-visible{outline:2px solid var(--accent,#52e6d4);outline-offset:2px}
nav button{display:flex;align-items:center;text-align:left;width:100%;gap:13px;min-height:50px;font-size:14px;font-weight:600;line-height:1.3;border-radius:var(--radius,9px);padding:10px 12px}
nav button:hover{background:var(--bg-tertiary,#7193a525)}nav [aria-pressed=true],nav [aria-pressed=true]:hover{color:white;background:#123b50}
nav b{font:500 12px var(--font-mono,monospace);color:var(--c2,#489b9a)}nav [aria-pressed=true] b{color:var(--qc-accent)}
article{min-width:0;background:transparent;color:var(--text-primary,inherit);overflow:hidden}
header,footer{padding:20px 24px}header{position:relative;padding-bottom:10px}
small{color:var(--accent,#2148c0);letter-spacing:.16em;font:600 11px var(--font-mono,monospace);text-transform:uppercase}
h3{margin:6px 48px 0 0;font:600 clamp(21px,2.1vw,28px)/1.2 var(--font-sans,Georgia,serif);font-stretch:var(--semi-wide,100%)}
header button{position:absolute;right:18px;top:20px;width:38px;height:38px;border-radius:50%;border:1px solid var(--border-color,#d3d9e0)}header button:hover{background:var(--bg-tertiary,#7193a525)}
figure{margin:0;position:relative;aspect-ratio:1.94;overflow:hidden}
canvas,.tags,.interest-label-set{position:absolute;inset:0;width:100%;height:100%}
.interest-label{position:absolute;font-size:12px;color:#f4fbff;white-space:nowrap;text-shadow:0 1px 3px black;background:#06142599;padding:2px 5px;border-radius:4px}
.is-gold{color:#ffcc7a}.is-teal{color:var(--qc-accent)}
section{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:0 24px 13px;min-height:66px;flex-wrap:wrap}
strong{font-size:16px;color:var(--text-primary,inherit);font-weight:600}output{font:13px var(--font-mono,monospace);color:var(--text-secondary,inherit)}
footer{border-top:1px solid var(--border-color,#d3d9e0);min-height:90px;font-size:14px;color:var(--text-secondary,inherit)}
i{display:block;height:2px;background:var(--accent,#2148c0);transform-origin:left}
svg{width:110px;height:42px;vertical-align:middle} [hidden]{display:none!important}
@media(max-width:959px){.layout{display:block}nav{display:flex;overflow:auto;gap:4px;margin-bottom:10px}nav button{min-width:190px;font-size:13px}figure{aspect-ratio:1.48}header,footer{padding:14px}header{padding-bottom:6px}section{padding:0 14px 10px}.interest-label{font-size:10px}h2{margin-bottom:12px}footer{font-size:13px}}
footer{padding:14px 23px 19px}footer p{margin:0;min-height:63px}
:host([external-heading]) h2{display:none}
.stage{display:flex;margin:0 22px 12px;gap:11px}
.stage div{flex:1;color:var(--text-muted,#5d6979);font:12px var(--font-sans,system-ui);border-top:2px solid var(--border-color,#d3d9e0);padding-top:6px}
.stage .active{color:var(--accent,#2148c0);border-color:var(--accent,#2148c0)}
figure{will-change:opacity}section{padding-bottom:6px}
i{height:1px} @media(max-width:959px){.stage{margin:0 14px 10px;gap:6px}.stage div{font-size:11px}footer{padding:12px 14px}footer p{min-height:88px}header h3{font-size:21px;min-height:50px}section{min-height:98px;display:grid;align-content:center;gap:3px}}
</style><h2>Research Interests</h2><div class="layout"><nav aria-label="Research interests"></nav><article><header><small></small><h3></h3><button aria-label="Pause animation">II</button></header><figure><canvas role="img"></canvas><div class="tags"></div></figure><section><strong></strong><output aria-live="off"></output></section><div class="stage"><div>Challenge</div><div>Principle</div><div>Application</div></div><i></i><footer><p></p></footer></article></div>`
const $=q=>dom.querySelector(q),canvas=$('canvas'),wrap=$('figure'),labelLayer=$('.tags')
let current=-1,app,inst,elapsed=0,prev=0,paused=reduceMotion.matches,visible=false,raf=0
const engine={}
function chapter(j){
 if($('article').dataset.stage===String(j))return
 $('article').dataset.stage=j
 Array.from($('.stage').children).forEach((o,n)=>o.classList.toggle('active',n===j))
 const c=chapters[current]
 $('footer p').textContent=[c[3],stories[current][3],c[4]][j]
}
function dispose(obj){
 if(!obj)return
 obj.crop?.dispose()
 obj.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.geometry?.dispose();o.shadow?.dispose();if(o.material)[o.material].flat().forEach(m=>m.dispose())})
 obj.layer.remove()
}
function start(){
 const r=engine.renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true})
 r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap
 r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15
 engine.camera=new THREE.PerspectiveCamera(30,1,.1,60)
 readPalette();K=makeKit();engine.env=makeEnvironment()
}
function choose(i){
 if(i===current)return
 current=i
 const [title,,,note]=stories[i]
 $('small').textContent='Interest   /   '+String(i+1).padStart(2,'0')+'   of   10'
 $('h3').textContent=chapters[i][0];$('article').dataset.stage='';chapter(0);canvas.setAttribute('aria-label',topics[i]+' — '+note)
 Array.from($('nav').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 elapsed=paused?4+SCENES[keys[i]].still*8:0
 release();$('output').replaceChildren();$('strong').textContent=stories[i][1].split('|')[0]
 if(visible)load()
}
function release(){
 dispose(app);dispose(inst);app=null;inst=null
}
function load(){
 if(!engine.renderer&&!engine.failed){
  try{start()}catch(err){engine.failed=true;console.warn('Quantum cinema: WebGL unavailable, showing still images.',err)}
 }
 if(engine.failed){
  // Without WebGL each topic shows its pre-rendered principle still.
  chapter(1);const [,steps,breaks]=stories[current]
  $('strong').textContent=steps.split('|')[breaks.filter(b=>SCENES[keys[current]].still>=b).length]
  $('header button').hidden=true
  wrap.style.background='center / contain no-repeat url('+posters[current]+')'
  return
 }
 if(!inst){
  inst=buildScene(SCENES[keys[current]])
  const set=application(current)
  app=buildScene(set);app.view=set.view
 }
 resize();wake()
}
function resize(){
 if(!inst)return
 let w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return
 engine.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));engine.renderer.setSize(w,h,false)
 engine.camera.aspect=w/h;engine.camera.updateProjectionMatrix();draw()
}
function draw(){
 if(!inst)return
 const t=elapsed%20,stage=t<4?0:t<12?1:2
 chapter(stage)
 const model=stage===1,d=SCENES[keys[current]],cam=engine.camera
 const u=model?(t-4)/8:stage===0?t/12:(t-12)/16+.45
 const scene=model?inst:app,v=model?d.view:app.view
 const f=smooth(12.1,16.2,t)
 const fade=smooth(0,.35,Math.min(Math.abs(t-4),Math.abs(t-12),20-t,t+.25))
 wrap.style.opacity=paused||current===4&&t<6?1:fade
 inst.layer.hidden=!model;app.layer.hidden=model
 
 let yaw=v.yaw+v.sway*Math.sin(TAU*u)*.76,pitch=v.pitch+.035*Math.cos(TAU*u),dist=v.dist*Math.max(.91,1.45/cam.aspect)*(1+.032*Math.cos(TAU*u))
 dist*=1-.085*(1-fade)
 cam.position.set(v.target[0]+dist*Math.sin(yaw)*Math.cos(pitch),v.target[1]+dist*Math.sin(pitch),v.target[2]+dist*Math.cos(yaw)*Math.cos(pitch))
 cam.lookAt(...v.target);cam.updateMatrixWorld()
 if(model)inst.update(u,elapsed,Math.floor(elapsed/20),d.param?.auto?.(u)??d.param?.value??0,cam)
 else app.update(t,f)
 engine.renderer.render(scene.root,scene.cam||cam)
 const w=wrap.clientWidth,h=wrap.clientHeight
 for(const l of scene.labels){
 let p=l.pos.clone().project(cam),x=(p.x+1)*w/2,y=(1-p.y)*h/2
 l.el.style.opacity=l.show
 l.el.style.transform='translate(-50%,-50%) translate('+clamp(x,l.el.offsetWidth/2,w-l.el.offsetWidth/2)+'px,'+clamp(y,12,h-12)+'px)'
 }
 $('i').style.transform='scaleX('+t/20+')'
 if(!model){
  const caption=chapters[current][stage===0?1:2]
  $('strong').textContent=current===4&&stage===0&&t>1.35?'Zoom into a single ship':current===8&&t>14.6&&t<16.3?'Switch vehicles at both ports':caption
  $('output').textContent=app.stat
  return
 }
 const [,steps,breaks]=stories[current],rows=inst.readout()
 let phase=steps.split('|')[breaks.filter(b=>u>=b).length]
 if(current===2){const p=d.param.auto(u);phase=p>Math.SQRT1_2?'CHSH inequality violated':p>1/3?'Entangled pair':'Separable mixture'}
 if(current===6)phase=rows[2][1]==='both stations'?'Two simultaneous downlinks':'Satellite in transit'
 $('strong').textContent=phase
 let stat=[u>.73?rows[0]?.[1]:'Variational sensing',u>.7?'F ≈ '+rows[2]?.[1]:'','p = '+rows[0]?.[1]+'   ·   C = '+rows[1]?.[1]+'   ·   S = '+rows[3]?.[1],u>.32?'Code '+maskID.toString(2).padStart(3,'0'):'12 × 12 mask',u<.24?'Input':'Hybrid model','⟨H⟩ = '+rows[0]?.[1],'A  '+rows[0]?.[1]+'   B  '+rows[1]?.[1],rows.map(row=>row[1]).join('   '),u>.72?plan.join('  '):'8 atoms'][current]
 if(current===9){
 const a=inst.spectrum(),c=smooth(.12,.29,u)*(1-smooth(.9,1,u))
 let pts=[]
 for(let i=-50;i<=50;i++){let f=x=>1/(1+(x/6)**2);pts.push([i+55,36-21*c*(f(i-23*a)+f(i+23*a))/(1+f(46*a))])}
 $('output').innerHTML='<svg style="width:104px;height:50px" viewBox="0 0 104 54" role="img" aria-label="Four atomic levels coupled by probe, coupling and RF fields"><path stroke="#b3d0ed" d="M2 51h39 M2 34h39 M2 16h39 M2 3h39"/><path stroke="#ff7e84" stroke-width="3" d="M11 50V35"/><path stroke="#60bbff" stroke-width="3" opacity="'+c+'" d="M20 33V17"/><path stroke="#ffd071" stroke-width="3" opacity="'+a+'" d="M29 15V4"/><g fill="#d8eafb" font-size="11" font-family="system-ui"><text x="45" y="13">RF</text><text x="45" y="29">Coupling</text><text x="45" y="46">Probe</text></g></svg> <svg viewBox="0 0 110 42" role="img" aria-label="Schematic probe transmission against probe detuning"><text x="7" y="10" fill="#b7ccde" font-size="10">Schematic</text><path d="M3 3V39H108" fill="none" stroke="#608099"/><polyline points="'+pts.join(' ')+'" fill="none" stroke="#59eddd" stroke-width="2"/></svg>'
 }else $('output').textContent=stat

}
function tick(now){
 if(!visible||paused||document.hidden||!inst)return
 if(now-prev>=1000/40){elapsed+=Math.min(.8,(now-prev)/1000);prev=now;draw()}
 raf=requestAnimationFrame(tick)
}
function wake(){
 cancelAnimationFrame(raf);prev=performance.now()
 if(!inst&&$('header button').hidden)return
 $('header button').textContent=paused?'▷':'II'
 $('header button').setAttribute('aria-label',paused?'Play animation':'Pause animation')
 if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(tick)
}
$('header button').onclick=()=>{paused=!paused;draw();wake()}
document.addEventListener('visibilitychange',wake)
reduceMotion.addEventListener('change',e=>{paused=e.matches;wake()})
topics.forEach((name,i)=>{
 const b=document.createElement('button');b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b>'+name
 b.onclick=()=>{choose(i);if($('nav').scrollWidth>$('nav').clientWidth)$('nav').scrollLeft=b.offsetLeft-$('nav').children[0].offsetLeft}
 b.onkeydown=e=>{let m={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(m){e.preventDefault();let j=(i+m+10)%10;$('nav').children[j].focus();choose(j)}}
 $('nav').append(b)
})
// preview-instrumentation
const initial=Math.max(0,keys.indexOf(location.hash.slice(1)))
choose(initial)
if(initial>0)$('nav').scrollLeft=$('nav').children[initial].offsetLeft-$('nav').children[0].offsetLeft
new ResizeObserver(resize).observe(wrap)
new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;if(visible)load();else wake()}).observe(host)