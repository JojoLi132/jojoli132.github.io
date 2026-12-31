const evidence={
 0:[['gauss_newton.png','Gauss–Newton'],['gradient_descent.png','Gradient descent'],['Swiss_Roll_2.png','Swiss roll'],['MNIST_2.png','Digit samples']],
 2:[['courier0.png','Right'],['courier1.png','Left'],['courier2.png','Up'],['courier3.png','Down']],
 4:[['puzzle24-1.png','Prototype'],['puzzle24-0.png','CAD model'],['puzzle20-0.png','First sketch'],['puzzle43-0.png','Final sketch']]
};
const timings={GCC:[[223.47,19.41,26.37],[222.89,19.42,26.99],[226.10,19.92,26.82]],Clang:[[220.88,15.93,31.30],[219.63,16.16,31.98],[218.18,15.98,31.65]]};
const phases=[['Creator feedback','Prompt revision','Campaign review'],['Creator outreach','Campaign launch','Engagement review'],['Speech recordings','JSON metadata','OSS storage']];
function benchRows(compiler,run){
 const trials=timings[compiler],t=run?trials[run-1]:[0,1,2].map(j=>trials.reduce((s,row)=>s+row[j],0)/3);
 return '<div class="times">'+[1,2,0].map(i=>'<div>'+['libc qsort','Baseline','Modified'][i]+'<strong>'+t[i].toFixed(2)+' s</strong></div><i style="width:'+t[i]/2.3+'%"></i>').join('')+'</div>'
}
function evidenceCover(j,i){
 if(i===1)return '<div class="art workflow">'+phases[j].map(t=>'<span>'+t+'</span>').join('')+'</div>';
 if(j===3)return '<div class="art bench"><strong>GCC · mean of three runs</strong>'+benchRows('GCC',0)+'</div>';
 if(j===8)return '<div class="art buffer"><strong>Bounded buffer</strong><div class="fifo"><span>1</span><span>2</span><span></span><span></span></div><span>2 full · 2 free</span></div>';
 if(evidence[j])return '<div class="art proofPic item'+j+'"><img loading="lazy" alt="" src="evidence/'+evidence[j][0][0]+'"></div>';
 return ''
}
function showEvidence(j,box){
 if(evidence[j]){
 const stage=document.createElement('section');stage.className='evidence';box.querySelector('p').after(stage);
 const files=evidence[j];
 stage.innerHTML='<div class="picker">'+files.map(row=>'<button>'+row[1]+'</button>').join('')+'</div><a target="_blank" rel="noopener"><img></a><small></small>';
 const btn=stage.querySelectorAll('button');
 btn.forEach((b,k)=>b.onclick=()=>{
 btn.forEach(c=>c.setAttribute('aria-pressed',b===c));
 const a=stage.querySelector('a');a.href='evidence/'+files[k][0];a.firstChild.src=a.href;a.firstChild.alt=files[k][1];
 stage.querySelector('small').textContent=({0:['CSE 3521 · Nonlinear regression output','CSE 3521 · Nonlinear regression output','Course framework · Original and projected samples','Course framework · Input digit examples'],2:Array(4).fill('Captured in the revised MonoGame build. Select a direction to compare poses.'),4:['Team report · Physical prototype, page 24','Team report · CAD model, page 24','Team report · Early design, page 20','Team report · Final concept, page 43']})[j][k]});
 btn[0].click()
 }
 if(j===3){
 const stage=document.createElement('section');box.querySelector('p').after(stage);
 stage.innerHTML='<div class="controls"><label>Compiler<select><option>GCC</option><option>Clang</option></select></label><label>Trial<select><option>Mean</option><option>Run 1</option><option>Run 2</option><option>Run 3</option></select></label></div><div class="bench"></div><small>CSE 2421 · Lab 5 report · Elapsed time in seconds. Shorter bars mean faster runs.</small>';
 const menus=stage.querySelectorAll('select');stage.onchange=()=>stage.querySelector('.bench').innerHTML=benchRows(menus[0].value,menus[1].selectedIndex);stage.onchange()
 }
 if(j===8)box.insertAdjacentHTML('beforeend','<details><summary>Read the producer’s wait condition</summary><pre>while (bb-&gt;count == bb-&gt;capacity)\n    check(pthread_cond_wait(&amp;bb-&gt;not_full, &amp;bb-&gt;mutex));\n\nbb-&gt;buffer[bb-&gt;in] = item;\nbb-&gt;in = (bb-&gt;in + 1) % bb-&gt;capacity;\nbb-&gt;count++;</pre><small>CSE 2431 · bounded_buffer_mutexcv.c · Excerpt</small></details>');
 if(j===7)box.insertAdjacentHTML('beforeend','<details><summary>Inspect the schedule join</summary><pre>LEFT JOIN CLASS_REGISTRATION AS r\n    ON r.class_session_id = s.class_session_id\n   AND r.registration_status IN (\'Registered\', \'Attended\')</pre><small>Fit-4-Life · SCHEDULE_VIEW · 304 attended, 87 registered, 59 canceled.</small></details>')
}
