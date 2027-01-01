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
 <div class="meta">Interactive walkthrough · Database systems</div>
 <h2 id="walkTitle">Why did a class disappear?</h2>
 <p>Try a SQL problem from my Fit-4-Life coursework. This example uses scripted notes and responses, with no live connection to Shadow.</p>
 <div class="studyPair">
  <section class="notebook"><div class="noteLabel">Sample notes / SQL joins</div>
   <p>Our gym schedule lists <strong>149 sessions</strong>. Only 148 have at least one registration that hasn’t been canceled.</p>
   <div class="sessionTable"><span>Class</span><span>Members</span><b>Yoga</b><b>3</b><b>Boxing</b><b>0</b><b>Cycling</b><b>2</b></div>
   <small>Three illustrative rows</small>
   <p>An inner join keeps matching rows. A left join also keeps every row from the left table, filling missing values on the right with NULL.</p>
   <p>COUNT(*) counts rows. COUNT(member_id) skips missing member IDs.</p>
  </section>
  <section class="studyAction"><div class="studySteps" role="group" aria-label="Study activity"><button>1. Summary</button><button>2. Review</button><button>3. Practice</button></div><div id="studyOutput" aria-live="polite"></div></section>
 </div>
</section>
<section class="notes"><div><div class="meta">My role at Mobvoi</div><h2>At the booth</h2></div><div>
 <p>At the World Artificial Intelligence Conference in Shanghai and CES in Las Vegas, I demonstrated TicNote and answered visitors’ questions. As a computer science student, I could explain Shadow through a routine I know well, from reviewing a lecture to getting unstuck on homework.</p>
 <p>My role was to show visitors how they could use the product. I created this interactive example separately for my portfolio.</p>
 <a href="#experience">See my work at Mobvoi →</a></div></section>
<section class="notes"><div><div class="meta">Product analysis</div><h2>What makes a study tool useful?</h2></div><div>
 <h3>Give students a reason to return</h3><p>A summary is easy to show in a short demo. The harder question is why a student would reopen the notes that evening. My hypothesis is that a question based on the same material gives them a reason to come back and check what they remember.</p>
 <h3>Let the student choose how much help to get</h3><p>In this walkthrough, students can ask for a hint before reading the explanation. That leaves room for the student to try the problem. Someone who already understands the concept can skip the hint.</p>
 <h3>How I’d test the idea</h3><p>I’d randomly assign students to a summary alone or the same summary with guided practice. The next day, I’d ask both groups to solve a new join problem without hints. I’d compare correct answers and time spent reviewing to see whether the extra step was worth it.</p>
 <p class="sourceNote">Product references · <a href="https://userguide.ticnote.com/app/projects-shadow" target="_blank" rel="noopener">Shadow AI guide ↗</a> · <a href="https://ticnote.com/en/blog/transcription-in-your-study" target="_blank" rel="noopener">TicNote’s study workflow ↗</a></p>
</div></section>`;
function reviewTask(){
 const steps=[...caseRoot.querySelectorAll('.studySteps button')],out=caseRoot.querySelector('#studyOutput');
 let answer=-1,hint=false,solution=false;
 function showStep(i){
  steps.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  if(i===0)out.innerHTML=`<small>Student prompt</small><h3>Summarize the issue in two sentences.</h3><p>An inner join hides Boxing because it has no matching registrations. Start with the session list and use a left join to keep all 149 sessions, including the empty one.</p><button class="studyNext">Check my understanding →</button>`;
  if(i===1)out.innerHTML=`<small>Quick check</small><h3>Which table goes on the left if we need every class?</h3><div class="studyQuiz">${['Registrations','Sessions'].map((s,j)=>'<button aria-pressed="'+(answer===j)+'">'+s+'</button>').join('')}</div><p>${answer===0?'That would preserve the registrations. Boxing has none. Which table still lists it?':answer===1?'Exactly. Sessions contains Boxing even when nobody has registered. Now check how you count members.':'Think about which table contains all 149 rows.'}</p><button class="studyNext">Try a practice problem →</button>`;
  if(i===2)out.innerHTML=`<small>Homework help</small><h3>Boxing is back, but why does its count say 1?</h3><p>The query uses a left join and COUNT(*). Try to explain what it counted.</p>
  <div class="studyQuiz"><button aria-expanded="${hint}">${hint?'Hide hint':'Get a hint'}</button><button aria-expanded="${solution}">${solution?'Hide explanation':'Explain why'}</button></div>
  ${hint?'<p><b>Hint</b> · Look at the row for Boxing. Does it have a member ID?</p>':''}
  ${solution?'<p>COUNT(*) counts the row that the left join kept for Boxing. COUNT(r.member_id) skips its NULL value, so the count is zero. Here r stands for registrations.</p>':''}
  <button class="studyNext">Start over ↺</button>`;
  out.querySelectorAll('.studyQuiz button').forEach((b,j)=>b.onclick=()=>{
   if(i===1)answer=j;else if(j===0)hint=!hint;else solution=!solution;
   showStep(i);out.querySelectorAll('.studyQuiz button')[j].focus({preventScroll:true});
  });
  out.querySelector('.studyNext').onclick=()=>{
   if(i===2){answer=-1;hint=false;solution=false}
   const next=(i+1)%3;showStep(next);steps[next].focus()
  }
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