// Add a portrait path or verified profile URLs here when available.
// Each clip uses assets/<id>.mp4. Paired clips have real footage on the left.
const profile = {
  name: 'Chun Yuan', portrait: '', graduation: 'December 2027',
  illustration: 'assets/robot-knit.webp?v=2', illustrationAlt: 'A curious robot tugs at an orange sweater sleeve that turns into a blue simulation mesh.',
  bio: {
    introduction: 'I am a Ph.D. student in Computer Science at the University of Utah, advised by Prof. Yin Yang.',
    background: 'My research began in computer graphics, studying what makes physics-based simulation realistic to humans. Today, I ask a different question:',
    question: 'What makes a simulation realistic to a robot?',
    approach: 'To answer this, I build GPU physics simulators, train manipulation policies, and deploy them on real robots.'
  },
  links: {CV:'assets/Chun-Yuan-CV.pdf?v=7','Google Scholar':'https://scholar.google.com/scholar?q=author%3A%22Chun+Yuan%22+%22Yin+Yang%22+knitwear',Email:'mailto:yuanchunisme@gmail.com',LinkedIn:''}
}
const actuator = 'https://arxiv.org/abs/2612.10060'
const projects = [
 {id:'rack-aligned', title:'Reproducing the Franka FR3’s repeated failed attempts to insert a plate',
  text:'A digital twin of the FR3’s actuators reproduced the real robot’s failure in simulation. The gripper repeatedly probed the rack without releasing the plate.',
  demoDescription:'Replaying real-robot data in simulation traced the failure to the vision model. Once fixed, the FR3 reliably inserts the plate into the rack.',
  paper:actuator, demo:'rack-success.mp4?v=clean-02', demoTitle:'Franka FR3 · Plate insertion after the rack moves'},
 {title:'Reproducing stick-slip motion on the SO101',
  clips:[
   {id:'peg',title:'SO101 · Peg insertion',demo:'so101-peg-success-real.mp4',
    demoLabel:'Watch successful peg insertions',demoTitle:'SO101 · Square and round peg insertions',
    demoDescription:'This demo uses RoboDojo’s default peg insertion setup. Joint stick-slip limits the SO101’s trajectory repeatability. The insertion policy uses the chamfer around each hole to guide the peg into place, making insertion robust to small alignment errors.'},
   {id:'cube',title:'SO101 · Cube stacking',demo:'so101-stack-success-real-v6.mp4',
    demoLabel:'Watch successful cube stacking',demoTitle:'SO101 · Inverted cube stacking',
    demoDescription:'Joint stick-slip limits placement precision. Rotating the upper cubes by 45° widens the stability margin compared to face-aligned stacking, preventing the stack from tipping.'}
  ],
  text:'The SO101 jitters as its joints alternate between sticking under static friction and sliding under kinetic friction. The actuator model reproduced this stick-slip motion in simulation.'}
]
const infra = {
 simulatorTitle:'GPU Physics Simulation for Robotics',
 diffTitle:'Differentiable Simulation for Robot Locomotion',
 diffClips: [
  ['locomotion/go2_gallop.mp4','Unitree Go2 · Trotting and galloping','Training time: ~8 min on one RTX 5090'],
  ['locomotion/t1_walk.mp4','Booster T1 · Walking and turning','Training time: ~7 min on one RTX 5090']
 ],
 diffText:'Both policies were trained with <a href="https://arxiv.org/abs/2611.39503">NablaPO</a> using gradients from my simulator.',
 clothTitle:'Two-Way Coupling with Cloth & Elastic Bodies',
 couplingNote:'performance optimization ongoing',
 clothNote:'NVIDIA RTX 5090 · Single-environment averages over the full trajectory · Aggregate SPS across parallel environments',
 // benchmark/README.md §1: full rollouts. §2a–c: aggregate throughput at the listed environment counts.
 clothClips: [
  ['cloth/fold_robodojo.mp4?v=2','Fold a RoboDojo shirt',['4.57× real time · 2.19 ms/step · dt_frame = 10 ms','3,075.6 SPS · 128 environments'],10410],
  ['cloth/fold_stack_towels.mp4?v=2','Fold and stack three towels',['4.52× real time · 2.21 ms/step · dt_frame = 10 ms','35,333.0 SPS · 128 environments'],2856],
  ['cloth/dex_bag_screw.mp4?v=3','Drop a bolt into a cloth bag',['2.00× real time · 2.00 ms/step · dt_frame = 4 ms','15,752.0 SPS · 128 environments'],2073]
 ],
 clothComparison: {
  demo:'cloth/newton_vs_ours_compare.mp4',
  demoTitle:'Newton 1.10 (dev) VBD (left) vs. Ours (right)',
  // benchmark/README.md §3b. Newton's throughput is approximate.
  benchmark: {
   title:'Cloth Simulation Performance',
   setup:'6,436 vertices per shirt · NVIDIA RTX 6000 Ada · 60 Hz · Newton VBD (default settings)',
   solvers:['Newton VBD','Ours'],
   metrics:[
    {label:'Throughput',envs:1,unit:'SPS',values:[68,712],approximate:true},
    {label:'Throughput',envs:32,unit:'SPS',values:[109,2811.3],approximate:true},
    {label:'Throughput',envs:128,unit:'SPS',values:[109,2723.3],approximate:true}
   ],
   memory:{envs:128,baselineMB:8280,oursMB:2520}
  }
 },
 fingertipCredit:'Task reference: <a href="https://projectsuperdex.com/">Meta’s Project SuperDex</a>',
 fingertipClips: [
  ['elastic/fingertips.mp4','Soft fingertips on a rail',['11.64× real time · 1 environment','381,674 SPS · 2,048 environments'],912],
  ['elastic/fingertip-stress.mp4','Fingertips with stiff cores',['9.31× real time · 1 environment','290,439 SPS · 680 environments'],912]
 ],
 elasticClips: [
  ['elastic/donut-clean.mp4','Stretch a ring over a cone','122,299 SPS · 2,048 environments',800],
  ['elastic/duck-clean.mp4','Squeeze a rubber duck','89,325 SPS · 680 environments',888],
  ['elastic/sponge-clean.mp4','Wipe a table with a sponge','149,404 SPS · 512 environments',810]
 ],
 elasticNote:'Average SPS over the full trajectory on a single NVIDIA RTX 5090 (dt_frame = 10 ms).',
 benchmarkTitle:'My Simulator Benchmark',
 benchmarkNote:'Benchmarked using RoboDojo’s default task settings across 16,384 parallel environments on a single NVIDIA RTX 5090. SPS denotes total physics steps per second.',
 text:'I develop a massively parallel simulator with signed distance field (SDF) contact modeling for stable, jitter-free robotic manipulation.',
 // Approved static clips use {file, title, sps, preview} in display order.
 clips: [],
 featuredTasks: ['Place pens', 'Stack bowls', 'Fasten screws', 'Hang mugs', 'Insert tubes', 'Fill egg tray'],
 visibleCount: 6
}
const yarnTitle = 'Work on Large-Scale Yarn-Level Simulation'
const yarnClips = [
 ['waltz','Yarn-level dance simulation'], ['dress','Knitted garment dynamics'],
 ['runway','Runway walk'], ['rib-knit','Rib-knit dress']
]
const papers = [
 ['actuator','ActuatorTwin: Physics-Guided Actuator Modeling for Sim-to-Real Transfer and Diagnosis','Chun Yuan, Zhiyong He, Zixuan Lu, Yanjia Huang, Dewen Guo, Yumeng He, Fanlian Zeng, Chenfanfu Jiang, Yin Yang','arXiv preprint · 2026',actuator],
 ['fast_abd','Fast and Intersection-free Simulation by Minimal-Coordinate Preconditioning for Articulated Manipulation','Chun Yuan, Yunuo Chen, Fanlian Zeng, Yumeng He, Yuqi Meng, Chenfanfu Jiang, Yin Yang','arXiv preprint · 2026','https://arxiv.org/abs/2612.12431'],
 ['plane_col','Plane-based Potential Contact Model for Robot Control on GPU','Chun Yuan, Dewen Guo, Xiaohan Ye, Xifeng Gao, Taku Komura, Zherong Pan, Yin Yang, Kui Wu','SIGGRAPH Asia 2026','https://doi.org/10.1145/3829340.3842161'],
 ['gpu_yarn','Interactive Yarn-level Knitwear with Nested Douglas-Rachford Splitting','Chun Yuan, Zixuan Lu, Haoyang Shi, Dewen Guo, Huamin Wang, Chenfanfu Jiang, Zherong Pan, Kui Wu, Yin Yang','ACM Transactions on Graphics · SIGGRAPH 2026','https://doi.org/10.1145/3811277'],
 ['fit_yarn','Volumetric Homogenization for Knitwear Simulation','Chun Yuan, Haoyang Shi, Lei Lan, Yuxing Qiu, Cem Yuksel, Huamin Wang, Chenfanfu Jiang, Kui Wu, Yin Yang','SIGGRAPH Asia 2024','https://arxiv.org/abs/2405.12484']
]

const deployment = {
 title:'Asynchronous Network Architecture for FR3 and SO101',
 claim:'Perception and control run asynchronously. We completed the target task on a real robot without any teleoperation data.',
 diagrams:[
  ['ring-buffer-replay','SAM 2 replays the ring buffer','SAM 2 buffers recent frames per camera. SAM 3 returns a delayed mask for frame t₀. SAM 2 corrects t₀ and replays buffered frames t₁ and t₂ before tracking the current frame. The robotic action policy network combines the latest completed mask with proprioception at 50 Hz and sends commands to the robot action shaper.']
 ]
}

const positions = [
  {company:'Tencent North America', role:'Research Intern', dates:'Jul 2025 – Dec 2025', work:'Robot simulator development. Mentored by Dr. Zherong Pan.'},
  {company:'Tencent (Shenzhen)', role:'Senior Researcher', dates:'Apr 2022 – Jul 2023', work:'Real-time GPU simulation for hair, sand, and snow.'},
  {company:'Style3D', role:'Research Intern', dates:'Apr 2021 – Jan 2022', work:'Cloth simulation. Mentored by Dr. Zhendong Wang.'}
]
