const caseRoot=document.querySelector('#caseStudy');
function caseView(hash){
 const active=['#ticnote','#atmoslab'].includes(hash),tic=hash==='#ticnote';
 document.body.classList.toggle('reading',active);
 document.title=(active?(tic?'TicNote':'AtmosLab')+' · ':'')+'Xuanzhe Li — AI & Product';
 caseRoot.replaceChildren();
 if(!active)return false;
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#${tic?'atmoslab':'ticnote'}">${tic?'AtmosLab':'TicNote'} →</a></div>
 <div class="meta">${tic?'TicNote &nbsp; / &nbsp; Independent product analysis':'AtmosLab &nbsp; / &nbsp; Environmental data analysis'}</div>
 <h1 tabindex="-1">${tic?'A request or a deadline?':'When does the wildfire model fit best?'}</h1>
 <p class="lede">${tic?'I demonstrated TicNote at CES and WAIC. This independent design exercise explores a risk in meeting summaries. A suggested deadline can look like a commitment.':'I compared three wildfire emissions scenarios with observations in Missoula, Montana. Tripling emissions cut the absolute percentage error in mean carbon monoxide from 43.4% to 8.8% for September 2020. For September 13–19 alone, it rose from 40.2% to 51.2%.'}</p>
 ${tic?ticStudy:airStudy}`;
 if(tic)reviewTask();else compareAir();
 caseRoot.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);return true
}
const ticStudy=`<div class="spread"><section><h2>From transcript to task</h2><p><a href="https://ticnote.com/en/features/recording-transcription" target="_blank" rel="noopener">TicNote Cloud</a> turns recordings into transcripts, summaries and action items. Before sharing a task list, a project lead needs to check who agreed to each task and when it is due.</p><p>My proposal pairs a draft task with its source. A tentative date stays open until someone confirms it. Try resolving the conflict below.</p></section>
<section class="lab"><div class="meta">Review prototype · fictional meeting</div>
<blockquote><b>01:14 &nbsp; Alex</b>“Could you send the supplier quote by Friday?”<b>01:22 &nbsp; Sam</b>“I can send it, but I need to check the figures before I promise a date.”</blockquote>
<div class="draft"><small>Draft action item</small><strong>Sam · Send the supplier quote by Friday</strong></div>
<div class="choices"><button>Keep Friday</button><button>Leave date open</button></div><div role="status" id="decision">Which deadline does the transcript support?</div></section></div>
<div class="notes"><h2>What I would test</h2><div><h3>Review only the uncertain parts</h3><p>Opening a full transcript for every task slows a team down. I would show a short excerpt when a proposed date is followed by a qualification. The reviewer could keep, edit or remove the date before sharing. A missed qualification remains a risk, so the original recording should always be one tap away.</p>
<h3>Compare two review flows</h3><p>Give project leads equivalent fictional meetings in randomized order. In one flow they review a draft with a link to the transcript. In the other they also see the relevant lines inline. Include firm commitments, tentative requests and corrections. Have two reviewers independently label the supported owners and dates first.</p>
<h3>Decide whether to ship</h3><p>Count unsupported owners or dates per 100 shared tasks. Also track median review time and how often people delete correct dates. I would advance the design only if errors fall without a meaningful slowdown or loss of valid details. These are proposed measures. The example is fictional and the experiment has yet to run.</p></div></div>`;
function reviewTask(){
 const out=document.querySelector('#decision'),btns=caseRoot.querySelectorAll('.choices button');
 btns.forEach((b,i)=>b.onclick=()=>{
 btns.forEach(x=>x.setAttribute('aria-pressed',x===b));
 caseRoot.querySelector('.draft strong').textContent=i?'Sam · Send the supplier quote · Date pending':'Sam · Send the supplier quote by Friday';
 out.textContent=i?'Sam agreed to the task. Ask Sam to confirm timing before assigning a deadline.':'Friday was Alex’s request. Sam did not commit to that date. Try leaving the deadline open.';
 })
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