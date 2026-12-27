// A slowed-down example with two intervening frames. No recorded robot data.
async function setupReplay(container,markup) {
 const image = container.querySelector('.diagram img')
 if (!markup) {
  if (location.protocol === 'file:') return
  const response = await fetch(image.src)
  if (!response.ok) return
  markup = await response.text()
 }
 const svg = new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement
 if (svg.localName !== 'svg') return
 const host = document.createElement('div')
 host.className = 'replay-art'
 const root = host.attachShadow({mode:'open'})
 root.append(svg)
 svg.removeAttribute("width")
 svg.removeAttribute("height")
 svg.style.cssText = 'width:100%;height:auto;display:block'
 const el = id => root.getElementById(id)
 const desktopBox = svg.getAttribute('viewBox')
 const resize = new ResizeObserver(([entry])=>{
  const compact=entry.contentRect.width<600
  svg.setAttribute('viewBox',compact?'350 -12 420 664':desktopBox)
  root.querySelectorAll('.wide').forEach(n=>n.style.display=compact?'none':'')
  el('compact').style.display=compact?'':'none'
 })
 const reduced = matchMedia('(prefers-reduced-motion: reduce)')
 let visible = false, raf = 0, last = 0, elapsed = 0, stage = -1
 // Illustrative clock. The policy runs twice per tracking period, including during replay.
 const policyPeriod = 240
 const trackPeriod = 2 * policyPeriod
 let idlePeriods = 3
 // Each particle uses its own path's coordinate system, including group transforms.
 const flowAliases={proprio:'command',sense:'command',sendFrame:'request',sendMask:'return',trackFrame:'write',sendUpdate:'publish',actuate:'command'}
 const flows = ['camera','write','request','return','replay1','replay2','publish','command',...Object.keys(flowAliases)].map(id => {
  const path = el(id)
  const dot = document.createElementNS(svg.namespaceURI,'circle')
  dot.setAttribute('fill',path.getAttribute('stroke'))
  dot.setAttribute('r','6')
  dot.setAttribute('stroke','white')
  dot.setAttribute('stroke-width','1.5')
  path.parentNode.append(dot)
  return {id:flowAliases[id] || id,path,dot,length:path.getTotalLength()}
 })
 // Durations in tracking periods. Only the idle interval varies between requests.
 const phases = [
  {length:0, sam3:'Standby', sam2:'Live tracking', ring:'Live', obs:'Live'},
  {length:1, sam3:'Receiving t₀', sam2:'Tracking t₀', ring:'Save t₀', obs:'t₀'},
  {length:5, sam3:'Segmenting t₀', sam2:'Tracking t₁ and t₂', ring:'Buffer t₁, t₂', obs:'t₁ → t₂'},
  {length:1, sam3:'Returning mask for t₀', sam2:'Resetting at t₀', ring:'Correct t₀', obs:'t₂'},
  {length:1, sam3:'Standby', sam2:'Replaying t₁', ring:'Replay t₁', obs:'t₂'},
  {length:1, sam3:'Standby', sam2:'Replaying t₂', ring:'Replay t₂', obs:'t₂'},
  {length:2, sam3:'Standby', sam2:'Tracking t₃', ring:'Caught up', obs:'t₃ · Updated'}
 ]
 const write = (id,value) => {el(id).textContent=value}
 function renderStep(i) {
  const state=phases[i]
  const busy=i>=1 && i<=3
  const replay=i>=3 && i<=5
  write('segmentStatus',state.sam3)
  write('trackerStatus',state.sam2)
  write('trackerDetail',i===3?'New anchor mask':replay?'Using buffered frames':'Live camera stream')
  write('ringStatus',state.ring)
  write('policyRead','Latest visual observation')
  write('policyStatus',state.obs)
  write('label1',i===4?'Replay':i>4?'Updated':'Buffered')
  write('label2',i===5?'Replay':i>5?'Updated':'Buffered')
  root.querySelectorAll('[data-copy]').forEach(n=>n.textContent=el(n.dataset.copy).textContent)
  for(const box of [el('segmenter'),el('mobileSegmenter')]){
   box.style.strokeWidth=busy?'3':'1'
   box.style.fill=busy?'#ffead1':'#fffaf6'
  }
  el('tracker').style.strokeWidth='2'
  el('policy').style.strokeWidth='2'
  for (const [id,selected] of [['anchor',[1,3]],['frame1',[2,4]],['frame2',[2,5,6]]]) {
   el(id).style.opacity=!i || selected.includes(i)?1:0.42
   el(id).style.strokeWidth=selected.includes(i)?'76':'68'
  }
  const active=['command',...(replay?[]:['camera','write','publish']),[null,'request',null,'return','replay1','replay2'][i]]
  for(const flow of flows){
   flow.on=active.includes(flow.id)
   flow.path.style.opacity=flow.on?1:0.25
   flow.path.style.strokeWidth=flow.on?'3':'2'
   flow.dot.style.display=flow.on?'':'none'
  }
 }
 let phaseStart=0
 function draw(){
  if(stage<0){stage=0;renderStep(stage)}
  const length=(phases[stage].length || idlePeriods)*trackPeriod
  if(elapsed-phaseStart>=length){
   phaseStart+=length
   stage=(stage+1)%phases.length
   if(!stage) idlePeriods=4+Math.random()*10
   renderStep(stage)
  }
  const track=(elapsed%trackPeriod)/trackPeriod
  const progress=(elapsed-phaseStart)/trackPeriod
  const positions={
   command:(elapsed%policyPeriod)/policyPeriod,
   camera:track*3, write:(track-.1)/.8, publish:(track-.65)/.35,
   request:progress, return:progress, replay1:progress, replay2:progress
  }
  for(const {id,path,dot,length,on} of flows){
   if(!on) continue
   const u=positions[id]
   dot.style.opacity=u>=0 && u<1?1:0
   if(u<0 || u>=1) continue
   const pt=path.getPointAtLength(length*u)
   dot.setAttribute('cx',pt.x)
   dot.setAttribute('cy',pt.y)
  }
 }
 function tick(now){
  if(last) elapsed+=Math.min(now-last,100)
  last=now
  draw()
  raf=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(raf)
  last=0
  if(!reduced.matches && visible && !document.hidden) raf=requestAnimationFrame(tick)
 }
 reduced.onchange=sync
 document.addEventListener('visibilitychange',sync)
 draw()
 image.replaceWith(host)
 resize.observe(host)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(host)
 sync()
}
