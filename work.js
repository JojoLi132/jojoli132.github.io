const projects=[
['CSE 3521 · Python · NumPy','Projection and model fitting','I compared two curve fits. Gauss–Newton fit the training data better, but gradient descent had a slight edge on nine held-out points.'],
['CSE 3902 · C# · MonoGame','Starlight Ruins','I built the map, two puzzle rooms and player animations for our five-person game. I also fixed a bug that could spend coins when a player closed the map.',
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
projects.push(['Data analysis · Python · pandas','AtmosLab','I compared three wildfire smoke simulations with 716 hours of observations. Tripling fire emissions brought monthly bias closer to zero but raised mean absolute error from 124 to 143 ppb.']);
projects.push(...studies);
const experience=[
 {
  place:'Suzhou',year:2026,role:'Marketing Operations Intern',
  title:'Finding product complaints on Xiaohongshu',
  paragraphs:[
   'I built a monitoring tool in CodeBanana that extracted Xiaohongshu posts and comments, flagged negative reviews and other criticism of our products, and used AI to draft replies.',
   'I also revised prompts and drafting steps for Xiaohongshu and Douyin campaigns based on market feedback. I reviewed conversion rates and worked with product managers and engineers to propose changes to the drafting tools.'
  ]
 },
 {
  place:'Shanghai',year:2025,role:'Marketing Operations Intern',
  title:'Matching creators with audiences',
  paragraphs:[
   'I helped match consumer AI campaigns with creators on Xiaohongshu and Douyin. I contacted influencers and everyday product users, planned collaborations with them and helped coordinate launches.',
   'I reviewed engagement on both platforms to help the team decide which audiences to reach in later campaigns.'
  ]
 },
 {
  place:'Beijing',year:2024,role:'Data Processing Intern',
  title:'Preparing audio for speech recognition',
  paragraphs:[
   'I prepared multilingual recordings for speech recognition, including audio from the Kazakh Speech Corpus and ASR-CCHSHDIACSC.',
   'I wrote Python and shell scripts to preprocess the audio and generate JSON metadata. I stored the processed recordings with their metadata in OSS so the team could use them for analysis and model training.'
  ]
 }
];
function renderExperience(){
 content.innerHTML=`<section class="history"><h3>Three summers at Mobvoi</h3>
 ${experience.map(({place,year,role,title,paragraphs})=>`<article><div class="jobDate"><div class="meta">${place} · May–Aug ${year}</div><strong>${role}</strong></div><div><h4>${title}</h4>${paragraphs.map(t=>'<p>'+t+'</p>').join('')}</div></article>`).join('')}</section>
 <section class="eventStory"><img width="1448" height="1086" src="ces-ticnote.png" alt="Demonstrating TicNote at CES 2026 in Las Vegas"><div><div class="meta">Product demonstrations</div><h3>Talking with visitors at WAIC and CES</h3>
 <p>I represented Mobvoi at the World Artificial Intelligence Conference in Shanghai in 2024, 2025 and 2026. I showed prospective customers and technology partners how they could use generative AI in their work.</p>
 <p>At CES in Las Vegas in January 2026, I demonstrated TicNote and answered visitors’ questions.</p>
 <p>For the student use case, I showed how Shadow could summarize course material, guide a review session and help with homework.</p><a class="link" href="#ticnote">Explore the TicNote study walkthrough →</a></div></section>`;
}
const content=document.querySelector('#content'),panel=document.querySelector('#panel');
function show(i){
 document.querySelector('#title').textContent=['Selected projects','Experience','About me'][i];
 document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.view===i));
 content.replaceChildren();
 if(i===1){renderExperience();return}
 if(i===2)content.innerHTML='<article class="about"><img class="portrait" src="xuanzhe.png" width="1254" height="1254" alt="Xuanzhe Li"><h3>From speech data to AI products</h3><p>I’m Xuanzhe, a computer science and engineering student at The Ohio State University in Columbus. I’m on the artificial intelligence track and expect to graduate in May 2027. My cumulative GPA is 3.7/4.0. My coursework includes artificial intelligence, database systems and operating systems.</p><p>At Mobvoi, I worked with speech data, helped coordinate marketing campaigns and demonstrated AI products to visitors at trade shows.</p><h3 class="focus">What interests me</h3><p>I’m interested in AI product design and how people decide which tools to use. I enjoy talking with users, finding out where they get stuck and thinking about how a product could fit more naturally into their work.</p><h3>Tools I use</h3><p>Python, NumPy, pandas, SQL, SQLite, Java, C, POSIX threads, C#, MonoGame, Git and Linux.</p><a class="link" href="mailto:li.13569@osu.edu">li.13569@osu.edu</a></article>';
 else projects.forEach(([meta,name,desc,...more],j)=>{
 let b=document.createElement('button');b.className='card';b.setAttribute('aria-label','Read about '+name);b.innerHTML='<div class="art"><canvas aria-hidden="true" data-art="'+(j+i*5)+'"></canvas></div><span class="plus" aria-hidden="true">+</span><div class="meta">'+meta+'</div><h3>'+name+'</h3><p>'+desc+'</p>';if(!i&&j===1){b.classList.add('feature');b.querySelector('.art').outerHTML='<div class="art cover"><img src="ruins/title.png" alt=""><span>Nine locations · Browser edition</span></div>'}
if(!i&&j===5){b.classList.add('atmos');b.querySelector('.art').outerHTML=atmosCover()}if(!i&&[6,7].includes(j))b.querySelector('.art').outerHTML=studyArt(j);
const proof=evidenceCover(j,i);if(proof)b.querySelector('.art').outerHTML=proof;content.append(b);
 b.onclick=()=>{panel.querySelector('.body').innerHTML='<div class="meta">'+meta+'</div><h2 id="itemTitle">'+name+'</h2>'+[desc,...more].map(t=>'<p>'+t+'</p>').join('');if(!i)showEvidence(j,panel.querySelector(".body"));panel.showModal();panel.scrollTop=0}
 });

 if(i===0){const cards=[...content.children];const divider=document.createElement('h3');divider.className='moreWork';divider.textContent='More coursework';for(const [k,label] of [[5,'Compare measurements'],[1,'Explore the game →'],[7,'Explore the database →']])cards[k].insertAdjacentHTML('beforeend','<span class="spot">'+label+'</span>');const duo=document.createElement('div');duo.className='duo';
 const tic=document.createElement('a');tic.href='#ticnote';tic.className='card';
 tic.innerHTML=`<div class="art"><svg viewBox="0 0 480 230" aria-hidden="true" style="background:#102e50"><g font-family="Segoe UI,Arial" fill="#fff"><text x="36" y="43" font-size="14" fill="#9de3da" letter-spacing="2">SHADOW AI  /  STUDY SESSION</text><text x="36" y="86" font-size="28">The queue is full. Who can move?</text><g font-size="17" text-anchor="middle"><text x="72" y="161" fill="#ffc48d">Take A</text><text x="413" y="161">Add D</text><path d="M132 155h-28m7 -6 -7 6 7 6M372 155h-28m7 -6 -7 6 7 6" stroke="white" stroke-width="2" fill="none"/>${['A','B','C'].map((x,i)=>'<rect x="'+(145+65*i)+'" y="125" width="57" height="59" rx="9" fill="'+(i===0?'#92e3d2':'#e3eefc')+'"/><text x="'+(174+65*i)+'" y="163" font-size="23" fill="#102e50">'+x+'</text>').join('')}</g></g></svg></div><div class="meta">AI product · Independent prototype</div><h3>TicNote Shadow AI</h3><p>After demonstrating Shadow at Mobvoi’s booth, I built a prototype that asks students to predict an outcome before revealing the explanation.</p><span class="spot">Try the study walkthrough →</span>`;
 const air=document.createElement('a');air.href='#atmoslab';air.className='card atmos';air.innerHTML=cards[5].innerHTML.replace('Compare measurements','Compare measurements →').replace(/<span class="plus".*?<\/span>/,'');
 const gameLink=document.createElement('a');gameLink.className='card feature';gameLink.href='#starlight-ruins';
 cards[1].querySelector('.plus')?.remove();gameLink.append(...cards[1].childNodes);
 const fitLink=document.createElement('a');fitLink.className='card';fitLink.href='#fit-4-life';
 cards[7].querySelector('.plus')?.remove();fitLink.append(...cards[7].childNodes);
 const link=document.createElement('a');link.className='card';link.href='#pathfinding';cards[6].querySelector('.plus')?.remove();link.append(...cards[6].childNodes);
 link.insertAdjacentHTML('beforeend','<span class="spot">Replay the search →</span>');
 const modelsLink=document.createElement('a');modelsLink.className='card';modelsLink.href='#models';cards[0].querySelector('.plus')?.remove();modelsLink.append(...cards[0].childNodes);modelsLink.querySelector('img').loading='eager';
 modelsLink.insertAdjacentHTML('beforeend','<span class="spot">Compare the models →</span>');
 const queueLink=document.createElement('a');queueLink.className='card';queueLink.href='#queue';cards[8].querySelector('.plus')?.remove();queueLink.append(...cards[8].childNodes);
 queueLink.insertAdjacentHTML('beforeend','<span class="spot">Trace the threads →</span>');
 duo.append(tic,air,fitLink,gameLink);
 const brief=document.createElement('section');
 brief.className='historyBrief';
 const highlights=[
 ['Product feedback','I built a CodeBanana tool to flag product complaints on Xiaohongshu and draft replies.'],
 ['Creator partnerships','I helped plan campaigns with creators and reviewed how audiences responded.'],
 ['Speech data','I automated audio preprocessing and generated JSON metadata for multilingual recordings.']
 ];
 brief.innerHTML=`<div class="row"><h3>Three summers at Mobvoi</h3><a class="link" href="#experience">Full experience →</a></div>
 <ol>${experience.map(({year,place},i)=>`<li><div class="meta">${year} · ${place}</div><strong>${highlights[i][0]}</strong><p>${highlights[i][1]}</p></li>`).join('')}</ol>`;
 content.replaceChildren(duo,brief,divider,link,modelsLink,queueLink)}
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
