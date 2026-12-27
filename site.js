function videoURL(file) {
 return 'assets/'+file
}

const $ = s => document.querySelector(s)
const icons = {
 CV:'M5 2h9l5 5v15H5z M14 2v6h5M9 12h6M9 16h6',
 'Google Scholar':'M2 9l10-6 10 6-10 6zM6 12v6q6 4 12 0v-6M22 9v8',
 Email:'M2 5h20v14H2zM2 6l10 8L22 6',
 LinkedIn:'M3 3h18v18H3zM7 11v6M7 7v.5M11 11v6M11 14c0-4 6-4 6 0v3',
 expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name]}"/></svg>`
const p=profile
$('#intro').innerHTML=`<div><h1>${p.name}</h1>
<div class="grad">Expected graduation · ${p.graduation}</div>
<p>${p.bio.introduction}</p>
<p>${p.bio.background} <strong>${p.bio.question}</strong></p>
<p>${p.bio.approach}</p>
<div class="links">${Object.entries(p.links).map(([name,url])=>url?`<a href="${url}" ${name==='Google Scholar'?'title="Search publications on Google Scholar"':''}>${icon(name)}${name}</a>`:`<span title="Profile unavailable">${icon(name)}${name}</span>`).join('')}</div></div>
<img class="${p.portrait?'portrait':''}" src="${p.portrait||p.illustration}" alt="${p.portrait?p.name:p.illustrationAlt}">`
function player(id,title,pair=false){
 return `<div class="player ${pair?'pair':''}"><button class="zoom" aria-label="Enlarge video — ${title}" data-title="${title}">
 <video aria-hidden="true" preload="none" playsinline muted loop data-src="${videoURL(id.includes('.')?id:id+'.mp4')}"></video>
 ${pair?'<span class="tag">Real robot</span><span class="tag sim">Simulation</span>':''}
 <span class="expand">${icon('expand')}</span></button>
 <button class="pause" aria-label="Pause video">${icon('pause')}</button></div>`
}
const paperLink=(url,t)=>`<a href="${url}">${t} ↗</a>`
const demoButton=x=>x.demo?`<button class="demo" data-clip="${x.id}">▷ ${x.demoLabel || 'Watch successful insertion'}</button>`:''
const comparisonClip=x=>`<div>${player(x.id,x.title,true)}${demoButton(x)}</div>`
$('#projects').innerHTML=projects.map(x=>`<article class="${x.clips?'comparison':'lead'}"><h3>${x.title}</h3>
 ${x.clips?`<div class="comparison-videos">${x.clips.map(comparisonClip).join('')}</div>`:player(x.id,x.title,true)}
 <p>${x.text}</p>${x.paper?paperLink(x.paper,'ActuatorTwin · arXiv 2026'):''}${demoButton(x)}</article>`).join('')
const dep=deployment
$('#projects').insertAdjacentHTML('beforeend',`
 <article id="deployment" class="deployment">
  <h3>${dep.title}</h3><p>${dep.claim}</p>
  <div id="ring-buffer">
   ${dep.diagrams.map(([file,title,alt])=>`<figure class="pipeline">
     <div class="diagram" role="region" aria-label="${title}" tabindex="0"><img loading="lazy" src="assets/${file}.svg" alt="${alt}"></div>
   </figure>`).join('')}
  </div>
 </article>`)
const taskOrder=new Map(infra.featuredTasks.map((title,i)=>[title,i]))
const priority=clip=>taskOrder.get(clip.title) ?? taskOrder.size
const tasks=[...(localClips.length?localClips:infra.clips)].sort((a,b)=>priority(a)-priority(b))
function benchCell({file,preview,title,sps},index){
 const label=title||('Simulation '+(index+1))
 const metric=sps?(sps/1e6).toFixed(2)+'M SPS':''
 return `<figure ${index>=infra.visibleCount?'hidden':''}>${player(preview||file,label+' · '+metric)}
 <figcaption><span>${label}</span><b>${metric}</b></figcaption></figure>`
}
const benchmark=tasks.length?`<div class="benchTitle"><h3>${infra.benchmarkTitle}</h3><span>${infra.benchmarkNote}</span></div>
 <div class="grid" id="benchGrid">${tasks.map(benchCell).join('')}</div>
 ${tasks.length>infra.visibleCount?`<button class="showMore" aria-expanded="false" aria-controls="benchGrid">Show all ${tasks.length} tasks ↓</button>`:''}`:''
function gallery(clips,note='',group=''){
 if(!clips.length)return ''
 return `${note?`<p class="simulation-note">${note}</p>`:''}
  <div class="simulation-clips ${group}">${clips.map(([file,label,metrics=[],vertices])=>
  `<figure>${player(file,label)}<figcaption>${label}${vertices?` <small>${vertices.toLocaleString('en-US')} vertices</small>`:''}${[metrics].flat().map(metric=>`<span>${metric}</span>`).join('')}</figcaption></figure>`).join('')}</div>`
}
const cloth=infra.clothComparison
$('#simulation h2').textContent=infra.simulatorTitle
$('#infra').innerHTML=`<div class="infra-intro">
 <p>${infra.text}</p>
 <div class="coupling"><h3>${infra.clothTitle} <small>(${infra.couplingNote})</small></h3>
  ${gallery(infra.clothClips,infra.clothNote,'cloth-clips')}
  <div id="cloth-comparison">
   <h4>${cloth.demoTitle}</h4>
   ${player(cloth.demo,cloth.demoTitle)}
   ${renderBenchmark(cloth.benchmark)}
  </div>
  <h4 id="elastic-bodies">Elastic Body Simulation</h4>
  ${gallery(infra.fingertipClips,infra.elasticNote,'fingertip-clips')}
  <p class="simulation-note">${infra.fingertipCredit}</p>
  ${gallery(infra.elasticClips,'','elastic-clips')}
 </div>
 <div><h3>${infra.diffTitle}</h3><p>${infra.diffText}</p>${gallery(infra.diffClips)}</div>
</div>${benchmark}`
$('#yarn h2').textContent=yarnTitle
$('#yarn .yarn').innerHTML=yarnClips.map(([id,title])=>`<figure>${player(id,title)}<figcaption>${title}</figcaption></figure>`).join('')
$('#positions').innerHTML=positions.map(({company,role,dates,work})=>
 `<article><h3>${company} · ${role}</h3>${dates?`<span>${dates}</span>`:''}<p>${work}</p></article>`
).join('')
$('#papers').innerHTML=papers.map(([id,title,authors,venue,url])=>`<article>${id==='actuator'?'<a href="assets/actuator.jpg?v=fig1" aria-label="View ActuatorTwin Figure 1"><img loading="lazy" alt="ActuatorTwin trajectory comparisons for the Franka FR3, SO101 and OMX" src="assets/actuator-trajectories.jpg"></a>':`<img loading="lazy" alt="" src="assets/${id}.jpg">`}<div><h3><a href="${url}">${title} ↗</a></h3><p>${authors.replace(p.name,'<b>'+p.name+'</b>')}</p><strong>${venue}</strong></div></article>`).join('')
document.querySelectorAll('.grid video').forEach((v,i)=>v.dataset.full=videoURL(tasks[i].file))
const more=$('.showMore')
if(more)more.onclick=()=>{
 const expand=more.getAttribute('aria-expanded')==='false'
 more.setAttribute('aria-expanded',String(expand))
 document.querySelectorAll('#benchGrid figure').forEach((f,i)=>f.hidden=!expand&&i>=infra.visibleCount)
 more.textContent=expand?'Show fewer tasks ↑':`Show all ${tasks.length} tasks ↓`
 if(!expand)more.scrollIntoView({block:'center'})
}
const dialog=$('dialog'), big=$('dialog video')
let current
function sync(v){
 if(v.dataset.visible && !dialog.open && !v.dataset.paused && !document.hidden) v.play().catch(()=>{})
 else v.pause()
}
const observer=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting})=>{
 v.dataset.visible=isIntersecting?'yes':''
 if(isIntersecting&&!v.src)v.src=v.dataset.src
 sync(v)
}))
const videos=document.querySelectorAll('.player video')
const refresh=()=>videos.forEach(sync)
function renderBenchmark({title,setup,solvers,metrics,memory}){
 // Keep the same zero-based scale across panels with the same unit.
 const maxima=new Map()
 for(const {unit,values} of metrics){
  maxima.set(unit,Math.max(maxima.get(unit)||0,...values.flat()))
 }
 const panels=metrics.map(({label,envs,unit,values,approximate})=>{
  const bars=values.map((value,i)=>{
   const bounds=[value].flat()
   const text=bounds.map(n=>n.toLocaleString('en-US')).join('–')
   const width=100*Math.max(...bounds)/maxima.get(unit)
   return `<tr><th scope="row">${solvers[i]}</th>
    <td>${approximate && i===0?'≈':''}${text} ${unit}</td>
    <td aria-hidden="true"><span style="width:${width}%"></span></td></tr>`
  }).join('')
  return `<table><caption>${label} · ${envs} environment${envs===1?'':'s'}</caption><tbody>${bars}</tbody></table>`
 }).join('')
 const {envs,baselineMB,oursMB}=memory
 const saved=(100*(1-oursMB/baselineMB)).toFixed(1)
 return `<figure id="solver-chart">
  <figcaption>${title}<small>${setup}</small></figcaption>
  <div>${panels}</div>
  <div class="memory-usage">
   <b>GPU memory usage · ${envs} environments</b>
   <span>${solvers[0]} <b>${baselineMB.toLocaleString('en-US')} MB</b></span>
   <span>${solvers[1]} <b>${oursMB.toLocaleString('en-US')} MB</b> (${saved}% less)</span>
  </div>
 </figure>`
}
const projectClips=projects.flatMap(x=>x.clips || [x])
document.querySelectorAll('.demo').forEach(button=>{
 const project=projectClips.find(x=>x.id===button.dataset.clip)
 button.onclick=()=>openClip(project)
})
function openClip({demo:id,demoTitle:title,demoDescription:description}){
 const note=$('#demo-description')
 note.textContent=description || ''
 note.hidden=!description
 current=null
 $('#caption').textContent=title
 dialog.showModal();refresh()
 big.muted=true;big.src=videoURL(id);big.play().catch(()=>{})
}
big.onerror=()=>{if(dialog.open)$('#caption').textContent='Video preview unavailable'}
videos.forEach(v=>{
 const box=v.closest('.player'), toggle=box.querySelector('.pause'), zoom=box.querySelector('.zoom')
 v.muted=true
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)v.dataset.paused='yes'
 function state(){
  toggle.innerHTML=icon(v.paused?'play':'pause')
  toggle.setAttribute('aria-label',v.paused?'Play video':'Pause video')
 }
 v.onplay=v.onpause=state
 state()
 v.onerror=()=>{
  box.classList.add('missing');zoom.disabled=true;zoom.textContent='Video preview unavailable'}
 toggle.onclick=()=>{v.dataset.paused=v.paused?'':'yes';sync(v)}
 zoom.onclick=()=>{
  current=v
  $('#demo-description').hidden=true
  $('#caption').textContent=zoom.dataset.title
  dialog.showModal();refresh()
  big.muted=true;big.src=v.dataset.full||v.src;big.currentTime=v.currentTime;big.play().catch(()=>{})
 }
 observer.observe(v)
})
$('dialog button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{big.pause();if(current)current.currentTime=big.currentTime;big.removeAttribute('src');big.load();refresh()}
document.addEventListener('visibilitychange',refresh)
const nav=[...document.querySelectorAll('nav a')]
function active(){
 let selected=nav.filter(a=>$(a.hash).getBoundingClientRect().top<130).pop()
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)selected=nav.at(-1)
 nav.forEach(a=>a.classList.toggle('active',a===selected))
}
addEventListener('scroll',active,{passive:true});active()
setupReplay($('#ring-buffer'),window.offlineDiagram)
