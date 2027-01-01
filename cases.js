const caseRoot=document.querySelector('#caseStudy');
function caseView(hash){
 const active=['#ticnote','#atmoslab'].includes(hash),tic=hash==='#ticnote';
 document.body.classList.toggle('reading',active);
 document.title=(active?(tic?'TicNote':'AtmosLab')+' · ':'')+'Xuanzhe Li — AI & Product';
 caseRoot.replaceChildren();
 if(!active)return false;
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#${tic?'atmoslab':'ticnote'}">${tic?'AtmosLab':'TicNote'} →</a></div>
 <div class="meta">${tic?'TicNote Shadow AI &nbsp; / &nbsp; Product demonstration':'AtmosLab &nbsp; / &nbsp; Environmental data analysis'}</div>
 <h1 tabindex="-1">${tic?'From lecture notes to homework':'When does the wildfire model fit best?'}</h1>
 <p class="lede">${tic?'Shadow is TicNote’s AI assistant. At Mobvoi’s booth, I showed visitors how I used it to summarize course material, guide my review and help me work through homework questions.':'I compared three wildfire emissions scenarios with observations in Missoula, Montana. Tripling emissions cut the absolute percentage error in mean carbon monoxide from 43.4% to 8.8% for September 2020. For September 13–19 alone, it rose from 40.2% to 51.2%.'}</p>
 ${tic?ticStudy:airStudy}`;
 if(tic)reviewTask();else compareAir();
 caseRoot.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);return true
}
const ticStudy=`
<section class="studyWalk" aria-labelledby="walkTitle">
 <div class="meta">Ohio State · CSE 2431 · Autumn 2026</div>
 <h2 id="walkTitle">The queue is full. Who can move?</h2>
 <p>I built this scripted exercise for my portfolio using Lectures 23 and 24 and my Lab 4 submission. The responses run locally, without a live connection to Shadow.</p>
 <div class="studyPair">
  <section class="notebook">
   <div class="noteLabel">Lab 4 / Producer and consumer</div>
   <h3 id="queueTitle">A three-slot queue</h3>
   <div class="queueFlow"><span>Consumer</span><span aria-hidden="true">←</span><strong id="capacity19"></strong><span aria-hidden="true">←</span><span>Producer</span></div>
   <div class="queueSlots" id="slots19"></div>
   <div id="lock19"></div>
   <p id="queueText"></p>
   <small>Illustration with three slots. My lab tests used 100.</small>
  </section>
  <section class="studyAction"><div class="studySteps" role="group" aria-label="Study activity"><button>1. Summary</button><button>2. Review</button><button>3. Practice</button></div><div id="studyOutput" aria-live="polite"></div></section>
 </div>
</section>
<section class="notes"><div><div class="meta">Course material · Carmen</div><h2>From two lectures to one lab</h2></div><div>
<h3>Lecture 23 · Condition variables</h3><p>Waiting on a condition variable releases the mutex while the thread sleeps. When it wakes, it has to reacquire the mutex and check the condition again. Another thread may have taken the available slot.</p>
<h3>Lecture 24 · Semaphores</h3><p>A semaphore can track free slots. A producer reserves a slot before taking the lock that protects the queue. That order leaves the consumer free to make room.</p>
<h3>Lab 4 · My implementation</h3><p>I implemented both versions of the bounded buffer in C. My tests used four producers and four consumers with a capacity of 100. The supplied main program passed one million digits to each test. I compared the sum of the values produced with the sum consumed.</p>
<p>Equal sums are useful as a first check. They can miss errors such as losing one digit and duplicating an identical one. The walkthrough focuses on a different question. Can the threads still make progress?</p>
</div></section>
<section class="notes"><div><div class="meta">Product reflection</div><h2>What I’d want from a study assistant</h2></div><div>
<h3>Ask for a prediction before giving the answer</h3><p>At WAIC in Shanghai and CES in Las Vegas, my role was to demonstrate TicNote and answer questions. As a student, I find it easy to recognize a familiar explanation. Predicting which thread can move next is a better check of what I understand.</p>
<p>That’s why I paired each choice with a change in the queue. A student can follow the consequence of a mistake, ask for a hint and try again.</p>
<h3>How I’d test it</h3><p>I’d compare a summary alone with the same summary plus this exercise. The next day, I’d ask both groups to explain what happens when a consumer faces an empty queue. I’d compare their reasoning and the time they spent reviewing.</p>
<a href="#experience">My work at Mobvoi →</a>
<p class="sourceNote">Product references · <a href="https://userguide.ticnote.com/app/projects-shadow" target="_blank" rel="noopener">Shadow AI guide ↗</a> · <a href="https://ticnote.com/en/blog/transcription-in-your-study" target="_blank" rel="noopener">TicNote’s study workflow ↗</a></p>
</div></section>`;
function reviewTask(){
 const q=s=>caseRoot.querySelector(s),steps=[...caseRoot.querySelectorAll('.studySteps button')],out=q('#studyOutput');
 let review=-1,practice=-1,hint=false;
 function queue(items,lock,desc){
  q('#capacity19').textContent=items.length+' / 3 full';
  q('#slots19').innerHTML=[...items,...Array(3-items.length).fill(null)].map(x=>x===null?'<span class="vacant">Free</span>':'<span>'+x+'</span>').join('');
  q('#lock19').textContent='Queue lock · '+lock;
  q('#queueText').textContent=desc;
 }
 function showStep(i){
  steps.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const choice=(labels,sel)=>'<div class="studyQuiz">'+labels.map((l,j)=>'<button aria-pressed="'+(sel===j)+'">'+l+'</button>').join('')+'</div>';
  const full=['A','B','C'];
  queue(full,'available','The producer wants to add D. All three slots are occupied. A consumer is ready to take A.');
  let body='';
  if(i===0){
   body='<small>Student prompt · Lectures 23 and 24</small><h3>Why can’t the producer just wait?</h3><p>A producer adds items. A consumer removes them. They take turns holding a lock so only one thread can change the queue at a time.</p><p>If the producer waits for space while holding that lock, the consumer cannot remove anything. Both threads are stuck.</p>';
  }else if(i===1){
   const responses=['The producer wakes up, but another producer adds X before it reacquires the lock. All three slots are full again.','One slot opened, then another producer filled it. Checking again prevents D from overwriting an item.'];
   if(review===-1)queue(['B','C'],'available','A consumer took A and signaled the waiting producer. The producer has yet to reacquire the lock.');
   else queue(['B','C','X'],'first producer','A was removed. Another producer inserted X before the first one could resume. D is still waiting.');
   body='<small>Lecture 23 · Condition variables</small><h3>Does a wake-up guarantee space?</h3><p>A consumer removes A and signals a waiting producer. What should that producer do once it has the lock again?</p>'+choice(['Insert D immediately','Check for space again'],review)+'<p>'+(review===-1?'Choose an action to see the next state.':(review===0?'Unsafe. ':'Correct. ')+responses[review])+'</p>';
  }else{
   if(practice===0)queue(full,'producer · blocked','The producer holds the lock while waiting for space. The consumer needs that same lock to remove A. Neither can proceed.');
   if(practice===1)queue(['B','C','D'],'available','The consumer removes A and releases a slot. The producer reserves that slot, locks the queue, inserts D and releases the lock.');
   body='<small>Lecture 24 · Lab-inspired exercise</small><h3>Which step should come first?</h3><p>The queue starts full again. This time the producer uses a semaphore to reserve space.</p>'+choice(['Lock the queue','Wait for a free slot'],practice)+'<p>'+(practice===-1?'Choose the producer’s first action.':['Deadlock. Which thread can make space if the producer keeps the lock?','Progress. Waiting for a slot first lets the consumer take the lock and make room.'][practice])+'</p>';
   body+='<button class="hint19" aria-expanded="'+hint+'">'+(hint?'Hide hint':'Get a hint')+'</button>'+(hint?'<p>Only a consumer can free a slot. What does it need before it can take A?</p>':'');
  }
  out.innerHTML=body+'<button class="studyNext">'+['Check my understanding →','Try the semaphore version →','Start over ↺'][i]+'</button>';
  out.querySelectorAll('.studyQuiz button').forEach((b,j)=>b.onclick=()=>{
   if(i===1)review=j;else practice=j;
   showStep(i);out.querySelectorAll('.studyQuiz button')[j].focus({preventScroll:true});
  });
  if(i===2)out.querySelector('.hint19').onclick=()=>{hint=!hint;showStep(i);out.querySelector('.hint19').focus({preventScroll:true})};
  out.querySelector('.studyNext').onclick=()=>{
   if(i===2){review=-1;practice=-1;hint=false}
   const next=(i+1)%3;showStep(next);steps[next].focus();
  };
 }
 steps.forEach((b,j)=>b.onclick=()=>showStep(j));showStep(0)
}
const airStudy=`<div class="lab air"><div class="airTop"><label>Pollutant<select id="poll">${Object.keys(readings).map(k=>'<option>'+k+'</option>').join('')}</select></label>
<label>Emissions scenario<select id="model"><option value="3xGFAS">3× GFAS</option><option>GFAS</option><option>NoBB</option></select></label>
<a download="AtmosLab-Missoula-2020.csv" id="csv">Download means ↓</a></div>
<div id="result" aria-live="polite"></div><small>The bars show mean concentrations for September 2020. Both panels share a zero baseline and scale. NoBB excludes wildfire emissions, GFAS uses the baseline inventory and 3× GFAS triples wildfire emissions.</small></div>
<div class="notes"><h2>How I built it</h2><div><h3>Match hours before averaging</h3><p>I checked for duplicates and kept only hours with an observation and all three simulations. I aligned a model timestamp of 10:30 with the hour starting at 10:00 and tested a one-hour shift. Coverage varies by pollutant, so each plot reports its own sample size.</p>
<h3>Separate language from calculation</h3><p>In my local workspace, Qwen selects an analysis routine. Python validates the pollutant, units and time window. I save the inputs and settings to repeat the calculation. This page uses exported means so you can check the arithmetic in the CSV.</p>
<h3>Read the difference carefully</h3><p>Signed bias here equals 100 × (model mean − observed mean) ÷ observed mean. A smaller difference between means can hide large hourly errors. The September sample includes the smoke episode. Next, I would compare hourly absolute errors during the episode with those during the rest of the month.</p>
<p><a href="https://doi.org/10.5281/zenodo.18209325" target="_blank" rel="noopener">Published data · Lixu Jin, Zenodo ↗</a></p></div></div>`;
function compareAir(){
 const poll=document.querySelector('#poll'),model=document.querySelector('#model');
 let csv=['Pollutant,September 2020 window,Matched hours,Observed,NoBB,GFAS,3xGFAS'];
 for(const [k,v] of Object.entries(readings))for(const [w,d] of Object.entries(v))csv.push([k,w==='event'?'13-19':'All matched',d.n,...series.map(s=>d[s])].join(','));
 document.querySelector('#csv').href='data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+csv.join('\r\n'));
 function render(){
 const data=readings[poll.value],m=model.value,rows=[data.event,data.overlap],max=Math.max(...rows.flatMap(d=>series.map(s=>d[s])));
 const bias=(d,s)=>100*(d[s]/d.Observed-1);
 document.querySelector('#result').innerHTML='<div class="plots">'+rows.map((d,i)=>`<section><h3>${i?'September overall':'Sep 13–19'}</h3><small>${d.n} matched hours · ${poll.value}</small>
 ${series.map((s,j)=>`<div class="barrow ${s===m?'chosen':''}"><span>${s}</span><div><i style="width:${100*d[s]/max}%;background:${hues[j]}"></i></div><b>${d[s].toFixed(2)}</b></div>`).join('')}
 <strong>${m} · ${Math.abs(bias(d,m)).toFixed(1)}% ${bias(d,m)>0?'above':'below'} observed</strong></section>`).join('')+'</div><p class="finding">'+rows.map((d,i)=> (i?'Across September':'During the episode')+', '+series.slice(1).sort((a,b)=>Math.abs(bias(d,a))-Math.abs(bias(d,b)))[0]+' comes closest to the observed mean.').join(' ')+'</p>';
 }
 poll.onchange=model.onchange=render;render()
}