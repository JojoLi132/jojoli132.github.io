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
 if(j===8)return '<div class="art"><svg viewBox="0 0 420 250" width="100%" height="100%" style="background:#102f43" font-family="Segoe UI,Arial" fill="#ecfaff" aria-hidden="true"><text x="38" y="51" font-size="19" font-weight="600">Producer waiting</text><text x="382" y="51" text-anchor="end" font-size="16">3 / 3 full</text>'+queueData26.events.cv1[1].slots.map((n,i)=>'<rect x="'+(38+118*i)+'" y="78" width="106" height="86" fill="#9de6d2" rx="10"/><text text-anchor="middle" font-weight="600" font-size="36" x="'+(91+118*i)+'" y="134" fill="#133e43">'+n+'</text>').join('')+'<text x="91" y="195" text-anchor="middle" font-size="16" fill="#ffdc9f">IN · OUT</text><text x="380" y="212" text-anchor="end" font-size="16">Next read · 3</text></svg></div>';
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
}
