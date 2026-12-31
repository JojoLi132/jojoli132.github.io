const projects=[
['Python · NumPy · Oct 2026','Projection and model fitting','Rotate a projection axis to see how much variation survives in one dimension.',
'In Ohio State’s introductory AI course, I implemented three steps of principal component analysis in a supplied framework. I computed the mean, built the covariance matrix and projected centered data onto the selected principal components.',
'The framework handled eigendecomposition and visualization. I compared the projections of MNIST, Swiss roll and toy datasets. The rolled surface illustrates a limit of PCA. A linear projection can preserve directions of high variance without unfolding the surface.'],
['CSE 3902 · C# · MonoGame','Starlight Ruins','On a five-person team, I built the map, two puzzle rooms and player animations. Play all nine locations in your browser.',
'I designed the animation interface so teammates could request an action and a direction without tracking sprite coordinates. The player’s body stays anchored even when the sword extends beyond it.',
'I verified 44 frames across 16 clips and ran 79 logic checks. Walking loops continuously. An attack stops on its final frame.'],
['C# · MonoGame · Sep 2026','Star Courier','I redesigned the character animations in my solo game so players could see which way they were moving.',
'I built a keyboard and mouse prototype using command classes and interfaces. My first version moved in four directions but only showed a side view. The instructor pointed out that the character needed to face up and down as well.',
'I added front and back animations and flipped the side sprite for left and right movement. I kept the original build, tested the revised version separately and updated the controls and build notes.'],
['C · GCC · Clang · Mar 2026','Quicksort under test','I benchmarked two versions of quicksort on ten million integers. The original ran faster in all six trials.',
'I compared a baseline quicksort, a modified implementation and the C library’s qsort across repeated runs with GCC and Clang. The modifications included median-of-three pivot selection, an insertion sort cutoff and branch-free partitioning.',
'The modified version took longer in all six trials. With Clang, mean runtime rose from 16.02 to 31.64 seconds. To find out why, my next experiment would isolate one change at a time and repeat the comparison across input distributions.'],
['Design · User research · Spring 2024','A puzzle for young hands','Our four-person team designed a tactile puzzle and tested it with elementary school students.',
'Our team combined user research with a review of existing products to design and prototype a tactile puzzle for children. We tested the prototype at a local elementary school.',
'I co-authored our 46-page design report, which documented the prototype and the team’s approach to testing it with children.']
];
projects.push(['Python · pandas · WebR','AtmosLab','I compared three wildfire emissions scenarios with air quality measurements in Missoula. Which model comes closest depends on the dates you choose.',
'I built a local workspace for comparing atmospheric measurements with published model outputs. I checked for duplicates and kept hours with an observation and all three simulations.',
'The model labels an hourly average at 10:30. I matched it to the hour beginning at 10:00, then checked how the results changed when I shifted the match forward one hour.',
'I added a local Qwen model to select analysis routines. Python checks units, species and time windows. Saved inputs and settings let me repeat a calculation.']);
projects.push(...studies);
const experience=[
 {
  place:'Suzhou',year:2026,role:'Marketing Operations Intern',
  title:'Improving the drafting process in CodeBanana',
  paragraphs:[
   'I built workflows on Mobvoi’s generative AI platform to automate parts of content creation for Xiaohongshu and Douyin. Based on market feedback, I rewrote prompts and reordered the steps users followed to create a draft.',
   'I worked with product managers and engineers to turn recurring user difficulties into proposals for changes to the drafting tools. I also reviewed conversion rates to inform the team’s campaign planning.'
  ]
 },
 {
  place:'Shanghai',year:2025,role:'Marketing Operations Intern',
  title:'Matching creators with audiences',
  paragraphs:[
   'For campaigns on Xiaohongshu and Douyin, I reached out to influencers and everyday users of Mobvoi’s consumer AI products. I helped plan the collaborations and coordinate the launches.',
   'I reviewed audience engagement on both platforms to help the team choose which audiences to reach in later campaigns.'
  ]
 },
 {
  place:'Beijing',year:2024,role:'Data Processing Intern',
  title:'Preparing audio for speech recognition',
  paragraphs:[
   'I wrote Python and shell scripts to automate preprocessing for multilingual recordings, including audio from the Kazakh Speech Corpus and ASR-CCHSHDIACSC.',
   'The scripts generated structured JSON metadata. I stored the metadata alongside the processed audio in OSS cloud storage for analysis and model training.'
  ]
 }
];
function renderExperience(){
 content.innerHTML=`<section class="history"><h3>Three summers at Mobvoi</h3>
 ${experience.map(({place,year,role,title,paragraphs})=>`<article><div class="jobDate"><div class="meta">${place} · May–Aug ${year}</div><strong>${role}</strong></div><div><h4>${title}</h4>${paragraphs.map(t=>'<p>'+t+'</p>').join('')}</div></article>`).join('')}</section>
 <section class="eventStory"><img width="1448" height="1086" src="ces-ticnote.png" alt="Demonstrating TicNote at CES 2026 in Las Vegas"><div><div class="meta">Product demonstrations</div><h3>Talking with visitors at WAIC and CES</h3>
 <p>I represented Mobvoi at the World Artificial Intelligence Conference in Shanghai in 2024, 2025 and 2026. I showed prospective customers and technology partners how they could use generative AI in their work.</p>
 <p>At CES in Las Vegas in January 2026, I demonstrated TicNote and answered questions about how it takes meeting notes.</p>
 <p>In a separate design exercise, I explored a question about those notes. How can a team tell whether someone actually agreed to a deadline?</p><a class="link" href="#ticnote">Try my TicNote review prototype →</a></div></section>`;
}
const content=document.querySelector('#content'),panel=document.querySelector('#panel');
function show(i){
 document.querySelector('#title').textContent=['Selected projects','Experience','About me'][i];
 document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.view===i));
 content.replaceChildren();
 if(i===1){renderExperience();return}
 if(i===2)content.innerHTML='<article class="about"><img class="portrait" src="xuanzhe.png" width="1254" height="1254" alt="Xuanzhe Li"><h3>From speech data to AI products</h3><p>I’m Xuanzhe, a computer science and engineering student at The Ohio State University in Columbus. I’m on the artificial intelligence track and expect to graduate in May 2027. My cumulative GPA is 3.7/4.0. My coursework includes artificial intelligence, database systems and operating systems.</p><p>My work at Mobvoi gave me two perspectives on AI. Preparing speech data meant thinking about what goes into a model. Demonstrating TicNote meant explaining what comes out of it to someone who might use it at work.</p><h3 class="focus">What I want to study</h3><p>I want to design AI products that make it easy to check a result. In my <a class="inlineWork" href="#ticnote">TicNote prototype</a>, readers can compare a task with the speaker’s own words. In <a class="inlineWork" href="#atmoslab">AtmosLab</a>, they can compare the same model over two time windows. In graduate school, I want to learn how to test whether those design choices help people catch mistakes.</p><h3>Tools I use</h3><p>Python, NumPy, pandas, SQL, SQLite, Java, C, POSIX threads, C#, MonoGame, Git and Linux.</p><a class="link" href="mailto:li.13569@osu.edu">li.13569@osu.edu</a></article>';
 else projects.forEach(([meta,name,desc,...more],j)=>{
 let b=document.createElement('button');b.className='card';b.setAttribute('aria-label','Read about '+name);b.innerHTML='<div class="art"><canvas aria-hidden="true" data-art="'+(j+i*5)+'"></canvas></div><span class="plus" aria-hidden="true">+</span><div class="meta">'+meta+'</div><h3>'+name+'</h3><p>'+desc+'</p>';if(!i&&j===1){b.classList.add('feature');b.querySelector('.art').outerHTML='<div class="art cover"><img src="ruins/title.png" alt=""><span>Play in browser · Explore the game</span></div>'}
if(!i&&j===5){b.classList.add('atmos');b.querySelector('.art').outerHTML=atmosCover()}if(!i&&[6,7].includes(j))b.querySelector('.art').outerHTML=studyArt(j);
const proof=evidenceCover(j,i);if(proof)b.querySelector('.art').outerHTML=proof;content.append(b);
 b.onclick=()=>{panel.querySelector('.body').innerHTML='<div class="meta">'+meta+'</div><h2 id="itemTitle">'+name+'</h2>'+[desc,...more].map(t=>'<p>'+t+'</p>').join('');if(!i&&j===1)gameDemo();if(!i&&j===0)pcaDemo();if(!i&&j===5){atmosDemo();panel.querySelector('.body p').insertAdjacentHTML('afterend','<p class="takeaway">For September 13–19, the baseline model underestimated carbon monoxide by 40.2% across 168 matched hours. Across all 716 matched hours in September, the gap was 43.4%. The choice of hours belongs alongside the result.</p>')}if(!i&&j>=6)studyDemo(j,panel.querySelector(".body"));if(!i)showEvidence(j,panel.querySelector(".body"));panel.showModal();panel.scrollTop=0}
 });

 if(i===0){const cards=[...content.children];const divider=document.createElement('h3');divider.className='moreWork';divider.textContent='More coursework';for(const [k,label] of [[5,'Compare measurements'],[1,'Explore the game'],[7,'Test the SQL join']])cards[k].insertAdjacentHTML('beforeend','<span class="spot">'+label+'</span>');const duo=document.createElement('div');duo.className='duo';
 const tic=document.createElement('a');tic.href='#ticnote';tic.className='card';
 tic.innerHTML=`<div class="art"><svg viewBox="0 0 480 230" aria-hidden="true" style="background:#102e50"><g fill="#8edfd8">${Array.from({length:53},(_,i)=>{const h=5+Math.abs(Math.sin(i*.67)*Math.cos(i*.15))*60;return '<rect x="'+(32+i*8)+'" y="'+(66-h/2)+'" width="4" height="'+h+'" rx="2"/>'}).join('')}</g><rect x="37" y="114" width="406" height="84" rx="10" fill="#fff"/><g font-family="Segoe UI,Arial" fill="#163554"><text x="57" y="145" font-size="14" letter-spacing="2">ACTION ITEM   /   01:22</text><text x="57" y="176" font-size="21">Send the quote</text><rect x="305" y="148" width="118" height="36" rx="18" fill="#ffeadc"/><text x="323" y="172" font-size="17" fill="#8d3a16">By Friday?</text></g></svg></div><div class="meta">Product analysis · Prototype</div><h3>TicNote</h3><p>When does a suggested deadline become a promise? Try my design for checking a meeting summary against what people actually said.</p><span class="spot">Review an action item →</span>`;
 const air=document.createElement('a');air.href='#atmoslab';air.className='card atmos';air.innerHTML=cards[5].innerHTML.replace('Compare measurements','Compare measurements →').replace(/<span class="plus".*?<\/span>/,'');
 duo.append(tic,air,cards[1],cards[7]);content.replaceChildren(duo,divider,...[6,8,0,2,3,4].map(k=>cards[k]))}
 drawAll()
}
const pages=['#work','#experience','#about'];
function routeView(scroll){if(caseView(location.hash))return;if(location.hash==='#top')window.scrollTo(0,0);const i=pages.indexOf(location.hash);show(Math.max(0,i));if(scroll&&i>=0)document.querySelector('#work').scrollIntoView({block:'start'})}
document.querySelectorAll('[data-view]').forEach(el=>el.onclick=e=>{e.preventDefault();const h=pages[+el.dataset.view];if(location.hash!==h)history.pushState(null,'',h);routeView(true)});
window.addEventListener('hashchange',()=>routeView(true));
panel.querySelector('button').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel)panel.close()};routeView(true);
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
 box.insertAdjacentHTML('beforeend',`<h3>Which direction preserves the most variance?</h3><p>Rotate the blue axis. Each line connects a sample to its projection. Try to capture as much of the spread as possible.</p>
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
