const caseRoot=document.querySelector('#caseStudy');
function caseView(hash){
 if(hash==='#queue'){queueCase26();return true}
 if(hash==='#models'){modelsCase25();return true}
 if(hash==='#shortcut'||hash==='#pathfinding'){searchCase24();return true}
 if(hash==='#fit-4-life'){fitCase();return true}
 if(hash==='#starlight-ruins'){caseRoot.replaceChildren();gameCase21();return true}
 const active=['#ticnote','#atmoslab'].includes(hash),tic=hash==='#ticnote';
 document.body.classList.toggle('reading',active);
 document.title=(active?(tic?'TicNote':'AtmosLab')+' · ':'')+'Xuanzhe Li — AI & Product';
 caseRoot.replaceChildren();
 if(!active)return false;
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#${tic?'atmoslab':'ticnote'}">${tic?'AtmosLab':'TicNote'} →</a></div>
 <div class="meta">${tic?'TicNote Shadow AI &nbsp; / &nbsp; Independent prototype':'AtmosLab 4.0 &nbsp; / &nbsp; Research software'}</div>
 <h1 tabindex="-1">${tic?'From AI summaries to active learning':'Checking wildfire simulations, hour by hour'}</h1>
 <p class="lede">${tic?'At Mobvoi’s booth I showed visitors how TicNote’s Shadow assistant helped me summarize lectures, review concepts and work through homework. Later, I designed a prototype that asks students to predict what happens before they read the explanation.':'I built a Python workflow to compare three existing wildfire simulations with measured carbon monoxide. Across 716 matched hours in September, the simulation with triple the fire emissions came closer to the monthly average but made larger errors hour by hour.'}</p>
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
const airStudy=`
<section class="air20" aria-labelledby="missTitle">
 <div class="meta">Missoula, Montana · September 2020 · MDT</div>
 <h2 id="missTitle">A closer average can hide larger errors</h2>
 <p>For carbon monoxide, tripling wildfire emissions shifted September’s normalized mean bias from −43.4% to +8.8%. Yet the mean absolute error (MAE) grew from 123.90 to 142.57 ppb. Overestimates and underestimates can cancel in a monthly average. Try switching to the smoke episode or moving the time alignment by one hour.</p>
 <div class="filters20">
 <label>Pollutant<select id="species20"></select></label>
 <label>Window<select id="window20"><option value="month">Sep 1–30</option><option value="event">Sep 13–19</option></select></label>
 <label>Model time<select id="align20"><option value="start">10:30 → 10:00</option><option value="end">10:30 → 11:00</option></select></label>
 <label>Compare with observations<select id="scenario20"><option value="3xGFAS">3× GFAS</option><option>GFAS</option><option>NoBB</option></select></label>
 </div>
 <div id="chart20" role="status">Loading hourly measurements…</div>
 <div id="scrub20" hidden><label for="hour20">Inspect an hour</label><input id="hour20" type="range" min="0" step="1"><output id="read20" for="hour20"></output></div>
 <div id="scores20" aria-live="polite"></div>
 <small>GFAS uses baseline fire emissions. 3× GFAS triples them. NoBB excludes biomass burning. The scores use only hours with an observation and all three simulations. The chart leaves gaps where a series has no value.</small>
 <div class="links20"><a href="atmos-scores.csv" download>All 84 results · CSV ↓</a><a href="AtmosLab-replay.zip" download>Python + input data · ZIP ↓</a><button id="reset20">Reset view</button></div>
</section>
<section class="notes"><div><div class="meta">01 / Data quality</div><h2>Which hour is 10:30?</h2></div><div>
<p>The archive’s rounded hour field had repeated keys within each scenario. I used the original half-hour timestamps and aligned them to the start of the hour. I also reran the match at the end of the hour to measure the effect of that choice.</p>
<h3>One discrepancy I kept open</h3>
<p>The archived observation at 10:00 MDT on September 14 is 921.027 ppb CO. <a href="https://doi.org/10.5194/acp-26-11047-2026">Jin et al.</a> report a peak of 800 ppb. I flagged the Figure 8 comparison for review. The difference alone does not tell me whether filtering or a data version explains it.</p>
<p class="sourceNote">Data · <a href="https://doi.org/10.5281/zenodo.18209325">Lixu Jin, Missoula wildfire archive (2026)</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. I aligned and scored existing model outputs. The windows above are my own comparisons.</p>
</div></section>
<section class="notes"><div><div class="meta">02 / Python</div><h2>Replay the calculation</h2></div><div>
<p>My pandas pipeline joins each scenario to the observation grid. A second implementation in <code>review.py</code> reads the CSVs with Python’s standard library and checks the timestamps, missing values and error metrics independently.</p>
<details class="code20" open><summary>engine.py · pairing and scoring</summary><pre><code>m.Time_MDT+=pd.Timedelta(minutes=-30 if c[&#x27;align&#x27;]==&#x27;start&#x27; else 30)
m[k]=numeric(m)
x=x.join(m.pivot(index=&#x27;Time_MDT&#x27;,columns=&#x27;Scenario&#x27;,values=k))
z=x.dropna()
if z.empty:raise ValueError(&#x27;No complete observation–model pairs.&#x27;)
if len(z)&lt;stats[&#x27;n&#x27;]:notes[&#x27;PAIR_LOSS&#x27;]=f&#x27;{len(z)} hours complete across all scenarios. Scores use only those hours.&#x27;
denom=z.Observed.sum()
if not denom:notes[&#x27;ZERO_SUM&#x27;]=&#x27;Observed sum is zero. NMB undefined.&#x27;
for s in z.columns[1:]:
    e=z[s]-z.Observed
    scores[s]=dict(n=len(e),observed=float(z.Observed.mean()),mean=float(z[s].mean()),MAE=float(e.abs().mean()),
        RMSE=float((e**2).mean()**.5),NMB=float(100*e.sum()/denom) if denom else None)</code></pre></details>
<p>Extract the <a href="AtmosLab-replay.zip" download>replay package</a> and run <code>python replay.py</code> with pandas installed. The package includes the two source CSVs, the original calculation functions, the verifier and a small script for this page. Compare the regenerated scores with the <a href="atmos-scores.csv" download>reference CSV</a>.</p>
</div></section>
<section class="notes"><div><div class="meta">03 / Workspace</div><h2>Inside AtmosLab 4.0</h2></div><div>
<p>I built a local workspace to inspect measurements, edit figures, save runs and track unresolved questions. A local Qwen2.5 1.5B model suggests a diagnostic. Python checks the selected data and computes the result. These are saved runs from the desktop app.</p>
<div class="screenTabs20"><button aria-pressed="true">Toolik · AI check</button><button aria-pressed="false">KCMP · Regression</button></div><div id="capture20"></div>
<h3>Cross-checking the statistics</h3><p>For the <a href="https://doi.org/10.5281/zenodo.15610199">ALPACA supplement</a>, I compared six regression fits in WebR and NumPy. The 18 values for intercepts, slopes and adjusted R² agreed within 10⁻¹⁰. Each fit used only five or six components. Agreement checks the calculation, not the strength of the evidence.</p>
<p>My local validation log records 32 tests passing and eight analysis packages replayed in temporary folders on the same machine. The research figures remain drafts.</p>
</div></section>`;
const airColumns20=['Observed','NoBB','GFAS','3xGFAS'];
function airScore20(rows,idx){
 const n=rows.length,avg=f=>rows.reduce((a,r)=>a+f(r),0)/n,d=r=>r[idx]-r[0],obs=avg(r=>r[0]);
 return {n,obs,mean:avg(r=>r[idx]),bias:100*avg(d)/obs,mae:avg(r=>Math.abs(d(r))),rmse:Math.sqrt(avg(r=>d(r)**2))};
}
function trace20(rows,col,x,y){
 let pen=false,path='';
 rows.forEach((r,i)=>{if(r[col]===null){pen=false;return}path+=(pen?'L':'M')+x(i).toFixed(2)+' '+y(r[col]).toFixed(2);pen=true});return path
}
async function compareAir(){
 const get=id=>caseRoot.querySelector('#'+id+'20'),panel=get('chart'),cap=get('capture');
 const saved=[
 ['atmos-toolik.png','Toolik run 9 · Missing variable','I asked for the mean CO concentration. The selected snapshot included four other compounds. The model initially suggested an unrelated routine, but the data check caught the missing column and returned no estimate.','https://doi.org/10.5194/acp-22-14037-2022'],
 ['atmos-kcmp.png','KCMP run 8 · Seasonal fits','For summer 2010, the major-axis fit of acetone against methanol gave a slope of 0.1121 across 1,800 pairs. The exploratory 95% interval was 0.0920–0.1319 from 1,000 day-level resamples. Changing to standardized major axis gave 0.1978. I kept the methods separate.','https://doi.org/10.5194/acp-13-3379-2013']
 ];
 const tabs=[...caseRoot.querySelectorAll('.screenTabs20 button')];
 function capture(i){const [file,title,desc,ref]=saved[i];tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));cap.innerHTML='<a target="_blank" rel="noopener" href="'+file+'"><img loading="lazy" src="'+file+'" alt="'+title+' — open full screenshot"></a><h3>'+title+'</h3><p>'+desc+'</p><a href="'+ref+'">Related study ↗</a>'}
 tabs.forEach((b,i)=>b.onclick=()=>capture(i));capture(0);
 let data;
 try{const resp=await fetch('atmos-hours.json');if(!resp.ok)throw Error();data=await resp.json()}catch{panel.textContent='Hourly data could not load. The results CSV and replay package are available below.';return}
 if(!panel.isConnected)return;
 const sp=get('species'),win=get('window'),align=get('align'),scenario=get('scenario'),slider=get('hour'),fmt=x=>x===null?'missing':x.toFixed(2);
 Object.keys(data.hourly).forEach(k=>sp.add(new Option(k,k)));
 const date=i=>'Sep '+(1+Math.floor(i/24))+' · '+String(i%24).padStart(2,'0')+':00 MDT';
 function render(reset){
 const start=win.value==='month'?0:288, length=start?168:720,rows=data.hourly[sp.value][align.value].slice(start,start+length),model=data.columns.indexOf(scenario.value),unit=sp.value.split('(')[1].slice(0,-1);
 const valid=rows.filter(r=>r.every(v=>v!==null)),scores=data.columns.map((k,i)=>airScore20(valid,i)),best=key=>data.columns.slice(1).sort((a,b)=>Math.abs(scores[data.columns.indexOf(a)][key])-Math.abs(scores[data.columns.indexOf(b)][key]))[0];
 const narrow=panel.clientWidth<550,w=narrow?340:900,h=narrow?222:285,left=narrow?43:58,top=14,base=h-32;
 const vals=rows.flatMap(r=>[r[0],r[model]]).filter(x=>x!==null),hi=Math.max(...vals)*1.04,lo=Math.min(0,...vals),x=i=>left+(w-left-9)*i/(length-1),y=v=>base-(v-lo)*(base-top)/(hi-lo);
 let svg='<svg role="img" aria-label="Hourly '+sp.value+' observations and '+scenario.value+'" viewBox="0 0 '+w+' '+h+'">';
 for(let i=0;i<=4;i++){let v=lo+(hi-lo)*i/4;svg+='<path stroke="#dce6ed" d="M'+left+' '+y(v)+'H'+(w-9)+'"/><text x="'+(left-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+Number(v.toPrecision(3))+'</text>'}
 for(const day of (start?[0,2,4,6]:[0,7,14,21,28]))svg+='<text x="'+x(day*24)+'" y="'+(h-8)+'" text-anchor="'+(day>=28?'end':'middle')+'">Sep '+(1+start/24+day)+'</text>';
 for(const col of [model,0])svg+='<path fill="none" stroke="'+(col?'#c44f22':'#0d6372')+'" stroke-width="'+(narrow?1.15:1.8)+'" stroke-linejoin="round" d="'+trace20(rows,col,x,y)+'"/>';
 panel.innerHTML='<div class="legend20"><b>Observed</b><b>'+scenario.value+'</b><span>'+sp.value+' · '+valid.length+' / '+length+' matched hours</span></div>'+svg+'<path id="mark20" stroke="#122e50" stroke-dasharray="4 3"/></svg>';
 get('scrub').hidden=false;slider.max=length-1;
 if(reset)slider.value=rows.reduce((p,r,i)=>(r[0]??-Infinity)>(rows[p][0]??-Infinity)?i:p,0);
 function inspect(){let i=+slider.value,r=rows[i];get('mark').setAttribute('d','M'+x(i)+' '+top+'V'+base);get('read').textContent=date(i+start)+' · Observed '+fmt(r[0])+' · '+scenario.value+' '+fmt(r[model])+' '+unit;slider.setAttribute('aria-valuetext',get('read').textContent)}
 slider.oninput=inspect;inspect();
 panel.querySelector('svg').onpointerdown=e=>{const bounds=e.currentTarget.getBoundingClientRect();slider.value=Math.round(((e.clientX-bounds.left)*w/bounds.width-left)*(length-1)/(w-left-9));inspect()};
 get('scores').innerHTML='<p><b>'+best('bias')+'</b> has the smallest absolute mean bias. <b>'+best('mae')+'</b> has the lowest hourly MAE.</p><div class="tab20"><table><caption>Paired observations average '+fmt(scores[0].obs)+' '+unit+'.</caption><thead><tr><th>Scenario</th><th>Mean</th><th>Bias</th><th>MAE</th><th>RMSE</th></tr></thead><tbody>'+airColumns20.slice(1).map(k=>{const v=scores[data.columns.indexOf(k)];return '<tr class="'+(k===scenario.value?'picked20':'')+'"><th scope="row">'+k+'</th><td>'+fmt(v.mean)+'</td><td>'+(v.bias>0?'+':'')+v.bias.toFixed(1)+'%</td><td>'+fmt(v.mae)+'</td><td>'+fmt(v.rmse)+'</td></tr>'}).join('')+'</tbody></table></div><small>Bias = 100 × sum of hourly errors ÷ sum of observations. MAE averages absolute errors. RMSE gives more weight to large misses. Mean, MAE and RMSE are in '+unit+'.</small>';
 }
 sp.onchange=win.onchange=()=>render(true);scenario.onchange=align.onchange=()=>render(false);
 const screenWidth=window.matchMedia('(max-width:620px)');
 const resizeAir=()=>{if(panel.isConnected)render(false);else screenWidth.removeEventListener('change',resizeAir)};
 screenWidth.addEventListener('change',resizeAir);
 get('reset').onclick=()=>{[sp,win,align,scenario].forEach(s=>s.selectedIndex=0);render(true)};render(true)
}
