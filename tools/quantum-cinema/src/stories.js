// Application, question, response, opening caption, closing caption.
const chapters=[
 ['Anonymous sensing in a rail tunnel','Can a sensor report a magnetic anomaly privately?','An alert without a sender ID',
 'Four stations monitor the magnetic field near a rail line. One station needs to report an unusual reading without identifying itself.',
 'The network recovers a one-bit alert. In the ideal protocol, the broadcast reveals neither the reporting station nor its location.'],
 ['Linking distant cities','How can two cities share entanglement?','The outer memories share a pair',
 'A central repeater holds one end of each short link. The other ends are stored in the two cities.',
 'A successful swap and correction leave the city memories entangled. The gold arch represents their shared state.'],
 ['Checking a processor’s qubits','Are these two qubits entangled?','The selected pair passes the test',
 'Two qubits can look random in isolation. A joint test reveals correlations between them.',
 'For the illustrated Bell mixture, a Bell weight of 0.80 gives a concurrence of 0.70. The highlighted pair is entangled.'],
 ['Mapping a flood from orbit','Is the crossing still usable?','The flood overlaps the road',
 'A satellite sees a river spreading across a settlement. The response team needs the flooded area and the affected road.',
 'The receiver reconstructs a coarse flood mask from a shared set of eight shapes. Amber marks the road segments to inspect.'],
 ['Finding ships in satellite imagery','Which objects are vessels?','Classify vessel candidates',
 'The overhead view contains cargo ships, piers and storage yards. A crop isolates one ship for classification.',
 'Repeating the classification step covers the harbor. The seven boxes illustrate vessel detections in a simulated satellite image.'],
 ['Routing an electric vehicle','Which route reaches the charger sooner?','Take the shorter route',
 'Two routes reach the same charger. Assume equal speed and no waiting time.',
 'The shorter street path leads to the charger. Its length is calculated from the model geometry in arbitrary units.'],
 ['Coordinating remote sensors','How can distant sites measure together?','Combine observations across the network',
 'A common field spans three separated sites. A satellite can distribute probes across the network.',
 'Each site measures locally. Classical results travel to the central station for joint analysis.'],
 ['Keeping 6G sites in time','Three stations transmit out of step','Align the station timing pulses',
 'Independent clocks drift. Each ring marks the start of a transmission frame.',
 'Correcting the estimated offsets aligns the frame boundaries. Propagation delays still depend on distance.'],
 ['Scheduling EV charging with atoms','Four EVs need two charging ports','Two rounds serve all four EVs',
 'Each car needs one time slot. A and B use port 1. C and D use port 2. A port can charge only one car at a time.',
 'The first pair charges, then the second pair takes over. The example schedule is checked by exhaustive search.'],
 ['Receiving a wireless message','How can atoms read a radio signal?','Recover a digital message',
 'A transmitter switches a radio carrier on and off. The receiver needs to distinguish these two field levels.',
 'A photodetector reads the probe. Applying a threshold to inverted transmission recovers the bits in this ideal example.']
]
// Three qubits in the computational basis index eight possible flood masks.
const masks=Array.from({length:8},(_,id)=>Array.from({length:36},(_,n)=>{
 const r=Math.floor(n/6),x=n%6,center=[1,1,2,3,3,4][r]+(id%4-2)
 return +(Math.abs(x-center)<=(id>=4&&r>=1&&r<=3?1:0))
}))
const flood=masks[6]
const observation=Array.from({length:144},(_,n)=>{
 const x=n%12,r=Math.floor(n/12)
 return flood[Math.floor(r/2)*6+Math.floor(x/2)]^(n===28||n===65||n===125?1:0)
})
const errors=masks.map(mask=>observation.reduce((e,v,n)=>e+(v!==mask[Math.floor(n/24)*6+Math.floor(n%12/2)]),0))
const maskID=errors.indexOf(Math.min(...errors)),decodedFlood=masks[maskID]
// Candidate order for each port is A1,A2,B2,B1 or C1,C2,D2,D1.
const candidates=['A1','A2','B2','B1','C1','C2','D2','D1']
const conflicts=candidates.flatMap(([car,slot],j)=>candidates.map(([other,time],k)=>j<k&&(car===other||(slot===time&&(j>>2)===(k>>2)))?[j,k]:null).filter(Boolean))
let plan=[]
for(let n=0;n<256;n++){
 const selected=candidates.filter((_,j)=>(n>>j)&1)
 if(selected.length>plan.length&&!conflicts.some(([a,b])=>((n>>a)&1)&&((n>>b)&1)))plan=selected
}
const pairAt=slot=>plan.filter(x=>x[1]===String(slot)).map(x=>x[0])
