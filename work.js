const projects=[
['Python · NumPy · Oct 2026','Projection and model fitting','Rotate a projection axis to see how much variation survives in one dimension.',
'In Ohio State’s introductory AI course, I implemented three steps of principal component analysis in a supplied framework. I computed the mean, built the covariance matrix and projected centered data onto the selected principal components.',
'The framework handled eigendecomposition and visualization. I compared the projections of MNIST, Swiss roll and toy datasets. The rolled surface illustrates a limit of PCA. A linear projection can preserve directions of high variance without unfolding the surface.'],
['CSE 3902 · C# · MonoGame','Starlight Ruins','Our five-person team built a dungeon game with combat, a shop, two linked puzzles, three achievements and a final boss.',
'I designed the animation interface so teammates could request an action and a direction without tracking sprite coordinates. The player’s body stays anchored even when the sword extends beyond it.',
'I verified 44 frames across 16 clips and ran 79 logic checks. Walking loops continuously. An attack stops on its final frame.'],
['C# · MonoGame · Sep 2026','Star Courier','A solo project that turned a piece of instructor feedback into a redesign of directional movement.',
'I built a keyboard and mouse prototype using command classes and interfaces. My first version moved in four directions but only showed a side view. The instructor pointed out that the character needed to face up and down as well.',
'I added front and back animations and flipped the side sprite for left and right movement. I kept the original build, tested the revised version separately and updated the controls and build notes.'],
['C · GCC · Clang · Mar 2026','Quicksort under test','A sorting benchmark on ten million integers where the proposed optimizations lost to the baseline.',
'I compared a baseline quicksort, a modified implementation and the C library’s qsort across repeated runs with GCC and Clang. The modifications included median-of-three pivot selection, an insertion sort cutoff and branch-free partitioning.',
'The modified version took longer in all six trials. With Clang, mean runtime rose from 16.02 to 31.64 seconds. To find out why, my next experiment would isolate one change at a time and repeat the comparison across input distributions.'],
['Design · User research · Spring 2024','A puzzle for young hands','A four-person engineering design project that brought a tactile puzzle into an elementary school.',
'Our team combined user research with a review of existing products to design and prototype a tactile puzzle for children. We tested the prototype at a local elementary school.',
'I co-authored our 46-page design report, which documented the prototype and the team’s approach to testing it with children.']
];
projects.push(['Python · pandas · WebR','AtmosLab','How closely did three wildfire smoke simulations match the air in Missoula? Explore seven pollutants and two time windows.',
'I built a local workspace for comparing atmospheric measurements with published model outputs. I checked for duplicates and kept hours with an observation and all three simulations.',
'The model labels an hourly average at 10:30. I matched it to the hour beginning at 10:00, then checked how the results changed when I shifted the match forward one hour.',
'I added a local Qwen model to select analysis routines. Python checks units, species and time windows. Saved inputs and settings let me repeat a calculation.']);
projects.push(...studies);
const experience=[
['Mobvoi · Suzhou · May–Aug 2026','AI content workflows','Marketing Operations Intern working with CodeBanana, a generative AI platform.',
'I used CodeBanana to automate parts of campaign content creation for Xiaohongshu and Douyin. Market feedback informed edits to both the prompts and the steps that people followed to use them.',
'I worked with product and engineering colleagues to propose changes to the platform and reviewed campaign performance and conversion metrics.'],
['Mobvoi · Shanghai · May–Aug 2025','Creator partnerships','Marketing Operations Intern connecting consumer AI products with audiences on Xiaohongshu and Douyin.',
'I coordinated outreach to influencers and consumer creators, planned collaborations and supported campaign execution across both platforms. I reviewed engagement data to inform audience targeting for subsequent promotions.'],
['Mobvoi · Beijing · May–Aug 2024','Multilingual speech data','Data Processing Intern preparing audio and metadata for speech recognition work.',
'I wrote Python and shell scripts to preprocess recordings from multilingual speech collections, including the Kazakh Speech Corpus. I generated structured JSON metadata and organized the processed files in OSS cloud storage for downstream analysis and model training.']
];
const content=document.querySelector('#content'),panel=document.querySelector('#panel');
function show(i){
 document.querySelector('#title').textContent=['Selected projects','Internships','About me'][i];
 document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.view===i));
 content.replaceChildren();
 if(i===2)content.innerHTML='<article class="about"><img class="portrait" src="xuanzhe.png" width="1254" height="1254" alt="Xuanzhe Li"><h3>From speech data to AI products</h3><p>I’m Xuanzhe, a computer science and engineering student at The Ohio State University in Columbus. I’m on the artificial intelligence track and expect to graduate in May 2027. My cumulative GPA is 3.7/4.0. I earned A grades in Artificial Intelligence, Database Systems and Operating Systems.</p><p>Across three summers at Mobvoi, I moved from preparing speech recordings to working with creators and testing how generative AI fits into their work. I want to build tools that make sense to the people who use them, and learn how to evaluate those tools in practice.</p><h3>Explaining AI in person</h3><p>At the World Artificial Intelligence Conference in Shanghai in 2024, 2025 and 2026, I demonstrated Mobvoi’s generative AI tools to visitors and prospective partners. At CES 2026 in Las Vegas, I supported product launches and explained features to international attendees.</p><figure class="cesPhoto"><img src="ces-ticnote.png" alt="Discussing TicNote with visitors at the Mobvoi booth at CES" width="1448" height="1086"><figcaption>Mobvoi · CES 2026 · Las Vegas</figcaption></figure><h3>Tools I use</h3><p>Python, NumPy, pandas, SQL, SQLite, Java, C, POSIX threads, C#, MonoGame, Git and Linux.</p><a class="link" href="mailto:li.13569@osu.edu">li.13569@osu.edu</a></article>';
 else (i?experience:projects).forEach(([meta,name,desc,...more],j)=>{
 let b=document.createElement('button');b.className='card';b.setAttribute('aria-label','Read about '+name);b.innerHTML='<div class="art"><canvas aria-hidden="true" data-art="'+(j+i*5)+'"></canvas></div><span class="plus" aria-hidden="true">+</span><div class="meta">'+meta+'</div><h3>'+name+'</h3><p>'+desc+'</p>';if(!i&&j===1){b.classList.add('feature');b.querySelector('.art').outerHTML='<div class="art cover"><img src="ruins/title.png" alt=""><span>Play in browser · Explore the game</span></div>'}
if(!i&&j===5){b.classList.add('atmos');b.querySelector('.art').outerHTML=atmosCover()}if(!i&&[6,7].includes(j))b.querySelector('.art').outerHTML=studyArt(j);
const proof=evidenceCover(j,i);if(proof)b.querySelector('.art').outerHTML=proof;content.append(b);
 b.onclick=()=>{panel.querySelector('.body').innerHTML='<div class="meta">'+meta+'</div><h2 id="itemTitle">'+name+'</h2>'+[desc,...more].map(t=>'<p>'+t+'</p>').join('');if(!i&&j===1)gameDemo();if(!i&&j===0)pcaDemo();if(!i&&j===5)atmosDemo();if(!i&&j>=6)studyDemo(j,panel.querySelector(".body"));if(!i)showEvidence(j,panel.querySelector(".body"));panel.showModal();panel.scrollTop=0}
 });
 if(i===1)content.insertAdjacentHTML('beforeend','<section class="eventStory"><img width="1448" height="1086" src="ces-ticnote.png" alt="TicNote demonstration at CES 2026"><div><div class="meta">CES 2026 · Las Vegas</div><h3>Demonstrating TicNote</h3><p>I joined the Mobvoi team on the show floor to demonstrate TicNote and answer visitors’ questions about using an AI note-taker.</p></div></section>');
 if(i===0){const cards=[...content.children];content.replaceChildren(...[1,5,6,7,8,0,2,3,4].map(k=>cards[k]))}
 drawAll()
}
document.querySelectorAll('[data-view]').forEach(el=>el.onclick=()=>show(+el.dataset.view));panel.querySelector('button').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel)panel.close()};show(0);
function sampleFrame(ms,count,interval,loop){
  const frame = Math.floor(ms / interval);
  return loop ? frame % count : Math.min(frame,count-1);
}
function gameDemo(){
 const box=panel.querySelector('.body');
 tour(box);box.querySelector('#playerDemo').insertAdjacentHTML('afterend',`
 <div class="stage"><span class="sprite" aria-hidden="true"></span></div>
 <div class="controls"><label>Action<select id="action"><option>Idle</option><option selected>Walk</option><option>Attack</option><option>Damage</option></select></label>
 <label>Facing<select id="dir"><option>Down</option><option>Left</option><option selected>Right</option><option>Up</option></select></label><button id="play">Play</button></div>
 <small>Moss Scout · 44 frames. Select Attack and press Replay to repeat a swing.</small>
 <details><summary>Read my C# frame selector</summary><small>PlayerAnimationClip.cs · 41180ca</small><pre>public int FrameAt(double elapsedSeconds)
{
    ArgumentOutOfRangeException.ThrowIfNegativeOrZero(FrameCount);
    if (!double.IsFinite(FrameSeconds) || FrameSeconds &lt;= 0)
    {
        throw new ArgumentOutOfRangeException(nameof(FrameSeconds));
    }

    if (!double.IsFinite(elapsedSeconds) || elapsedSeconds &lt; 0)
    {
        throw new ArgumentOutOfRangeException(nameof(elapsedSeconds));
    }

    double duration = DurationSeconds;
    if (!Loops &amp;&amp; elapsedSeconds &gt;= duration)
    {
        return FrameCount - 1;
    }

    double timeInClip = elapsedSeconds;
    if (Loops)
    {
        timeInClip %= duration;
    }

    int frameIndex = (int)(timeInClip / FrameSeconds);
    return Math.Min(frameIndex, FrameCount - 1);
}</pre></details><details><summary>Compare the browser implementation</summary><pre id="browserCode"></pre></details>`);
 box.querySelector('#browserCode').textContent=sampleFrame.toString();
 const action=box.querySelector('#action'),dir=box.querySelector('#dir'),play=box.querySelector('#play'),sprite=box.querySelector('.sprite');
 let start,id,running=false;
 function render(t){
   const a=action.selectedIndex, [n,dt,loop]=[[2,450,true],[4,100,true],[3,90,false],[2,75,true]][a];
   const f=sampleFrame(Math.max(0,t-start),n,dt,loop);
   sprite.style.backgroundPosition=(-160*f)+'px '+(-160*(4*a+dir.selectedIndex))+'px';
   if(!loop&&t-start>=n*dt){running=false;play.textContent='Replay'}
   if(running)id=requestAnimationFrame(render);
 }
 function reset(active){cancelAnimationFrame(id);start=performance.now();running=active;play.textContent=active?'Pause':'Play';render(start)}
 action.onchange=dir.onchange=()=>reset(true);
 play.onclick=()=>{if(!running)reset(true);else{running=false;cancelAnimationFrame(id);play.textContent='Replay'}};
 reset(!matchMedia('(prefers-reduced-motion: reduce)').matches);
 panel.onclose=()=>{cancelAnimationFrame(id);panel.onclose=null};
 box.insertAdjacentHTML('beforeend',`<h3>One switch, one event</h3><p>In my keyboard test, the player pushes a block onto a rune at (440, 232). The vault must unlock once. Half a second later, with the block still on the rune, the event count must still be one.</p><small>CSE 3902 · Team 6 · PuzzleAcceptanceChecks.cs · Commit 96b10fb</small>`);
}
function pcaDemo(){
 const box=panel.querySelector('.body');
 box.insertAdjacentHTML('beforeend',`<h3>Which direction keeps the most information?</h3><p>Rotate the blue axis. Each line connects a sample to its projection. Try to capture as much of the spread as possible.</p>
 <svg viewBox="0 0 360 250" width="100%" role="img" aria-label="Projection of centered sample points onto a rotating axis" style="background:#edf3fa;border-radius:12px"></svg>
 <div class="controls"><label>Angle<input type="range" min="-90" max="90" value="0"></label><button>Find first component</button></div>
 <output style="display:block;margin:12px 0"></output><small>Synthetic sample · Python and NumPy coursework</small>`);
 const pts=[[90,41],[80,65],[62,24],[45,45],[22,-6],[7,20],[106,57],[42,12]],slider=box.querySelector('input');
 let xx=0,yy=0,xy=0; for(const [x,y] of pts){xx+=x*x;yy+=y*y;xy+=x*y}
 function plot(){
 const theta=slider.value*Math.PI/180,u=Math.cos(theta),v=Math.sin(theta);
 let marks='<line x1="'+(-118*u)+'" y1="'+(-118*v)+'" x2="'+118*u+'" y2="'+118*v+'" stroke="#1753ad" stroke-width="2"/>';
 for(const [x,y] of pts)for(const s of [-1,1]){
 const d=s*(x*u+y*v);
 marks+='<line x1="'+s*x+'" y1="'+s*y+'" x2="'+d*u+'" y2="'+d*v+'" stroke="#8298ae"/><circle cx="'+s*x+'" cy="'+s*y+'" r="4" fill="#d95321"/><circle cx="'+d*u+'" cy="'+d*v+'" r="2.6" fill="#1654aa"/>';
 }
 box.querySelector('svg').innerHTML='<g transform="translate(180 125) scale(1 -1)">'+marks+'</g>';
 box.querySelector('output').textContent=slider.value+'° · '+(100*(xx*u*u+2*xy*u*v+yy*v*v)/(xx+yy)).toFixed(1)+'% of variance retained';
 }
 box.insertAdjacentHTML('beforeend','<h3>Checking the math</h3><p>In a second assignment, I fitted nonlinear models with Gauss–Newton and gradient descent. Both methods use the Jacobian, so a bug in the derivatives could affect both fits. I compared the analytic derivatives with central differences. The largest absolute difference in the check was 1.54 × 10⁻¹⁰.</p><p>For Bayesian networks, I computed conditional probabilities by enumerating possible assignments and by recursively traversing the probability tree.</p>');slider.oninput=plot;box.querySelector('button').onclick=()=>{slider.value=Math.round(90/Math.PI*Math.atan2(2*xy,xx-yy));plot()};plot();
}
