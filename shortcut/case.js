function map24(run,step,toll,cover=false){
 const end=step>run.expanded.length, seen=new Set(run.expanded.slice(0,step).map(String));
 const point=([x,y])=>[x*40+20,y*40+20].join(',');
 let svg='<svg viewBox="0 0 440 280" width="100%" role="img" aria-label="Search from S to G. Orange cells cost '+toll+' each."><rect width="440" height="280" rx="10" fill="#122d47"/>';
 routeData23.grid.forEach((row,y)=>[...row].forEach((ch,x)=>{
 const key=[x,y].toString(),fill=ch==='#'?'#122d47':ch==='+'?'#ffc379':seen.has(key)?'#9bd3d6':'#eaf2f6';
 svg+='<rect x="'+(x*40+2)+'" y="'+(y*40+2)+'" width="36" height="36" rx="5" fill="'+fill+'"/>';
 if(seen.has(key))svg+='<circle cx="'+(x*40+20)+'" cy="'+(y*40+20)+'" r="4" fill="#1e6c79"/>';
 }));
 if(end)svg+='<polyline points="'+run.route.map(point).join(' ')+'" fill="none" stroke="#174ba1" stroke-width="7" stroke-linejoin="round"/>';
 for(let [x,label] of [[0,'S'],[10,'G']])svg+='<circle cx="'+(x*40+20)+'" cy="140" r="16" fill="#173c66"/><text x="'+(x*40+20)+'" y="147" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="white">'+label+'</text>';
 if(!end&&step){let [x,y]=run.expanded[step-1];svg+='<rect x="'+(40*x+3)+'" y="'+(40*y+3)+'" width="34" height="34" fill="none" rx="6" stroke="#ce3445" stroke-width="4"/>'}
 return svg+'</svg>'
}
function searchCase24(){
 document.body.classList.add('reading');document.title='The cost of a shortcut · Xuanzhe Li';
 const names=['DFS','BFS','UCS','A*'],d=routeData23;
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#fit-4-life">Fit-4-Life →</a></div>
 <article class="fit22 search24"><div class="meta">Ohio State · CSE 3521 · Python</div>
 <h1 tabindex="-1">The cost of a shortcut</h1>
 <p class="lede">A ten-step shortcut costs 22. A fourteen-step detour costs 14. Which route would a search algorithm take?</p>
 <p>I implemented four graph searches for a course maze agent. To see when their choices diverge, I ran the same Python functions on a new grid with three expensive squares. Change the price of a square or step through a recorded run.</p>
 <section class="lab22">
 <div class="switch22" role="group" aria-label="Search algorithm">${names.map(n=>'<button>'+n+'</button>').join('')}</div>
 <div class="compare22"><div><div id="map24"></div>
 <div class="legend24">S start · G goal · Orange toll · Dots expanded · Blue route</div>
 <label class="range24">Cost per orange square <output id="cost24"></output><input id="toll24" type="range" min="1" max="9" value="5"></label>
 <div class="controls24"><button id="play24">Replay</button><button id="prev24">Back</button><button id="next24">Next</button><button id="end24">End</button></div>
 <input type="range" id="step24" min="0" aria-label="Expansion step"><output id="event24"></output></div>
 <div><h3 id="name24"></h3><p id="why24"></p><div class="result22" id="result24"></div><p id="insight24"></p></div></div>
 <details><summary>Inspect the Python trace recorder</summary><p>I logged each call for successors and each removal from the queue. The red outline marks the current expansion. Repeated states are skipped. Removing the goal ends the search without expanding it.</p><pre><code id="source24"></code></pre></details>
 <div class="links22"><a href="shortcut/runs.json" download>Run data · JSON ↓</a><a href="shortcut/recorder.py" download>Measurement adapter · Python ↓</a></div>
 </section>
 <section class="notes"><div><div class="meta">Course benchmarks · Unit cost</div><h2>What did the heuristic save?</h2><p>On mediumMaze, A* and uniform-cost search both found a path of cost 68. Using Manhattan distance saved 48 expansions, about 18%. That measures search work, not wall-clock speed.</p></div>
 <div><label>Course layout <select id="maze24">${Object.keys(d.bench).map(n=>'<option>'+n+'</option>').join('')}</select></label><div id="bench24"></div><p>Depth-first search reached the goal after fewer expansions on mediumMaze, but its path cost 130. On bigMaze, all four returned the same cost.</p></div></section>
 <section class="notes"><div><div class="meta">Implementation and tests</div><h2>When is a state finished?</h2></div>
 <div><p>I stored a parent and an incoming action with each search node. After removing a goal from the frontier, I followed those links backward and reversed the moves. I marked states closed at expansion so a cheaper queued path could still win.</p>
 <p>The course checker passed all four sections. I also ran 11 separate checks, including a zero-cost cycle, two paths to a queued state and a start position that was already the goal.</p>
 <p class="fine22">The Ohio State assignment used UC Berkeley’s Pacman AI framework by John DeNero and Dan Klein. The course supplied the maze environment, queue classes and Manhattan heuristic. The download contains my separate measurement code and results. It requires compatible search functions to run.</p></div></section></article>`;
 const q=id=>caseRoot.querySelector('#'+id+'24'),buttons=[...caseRoot.querySelectorAll('.switch22 button')];
 let algo=3,timer,run;
 const table=(rows,keys,active=-1)=>'<table><thead><tr><th>Search</th>'+keys.map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr class="'+(i===active?'chosen24':'')+'"><th>'+names[i]+'</th>'+r.map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 function stop(){clearInterval(timer);timer=null;q('play').textContent='Replay'}
 function draw(n){
 const size=run.expanded.length,done=n>size;
 q('step').value=n;q('map').innerHTML=map24(run,n,q('toll').value);
 q('prev').disabled=!n;q('next').disabled=q('end').disabled=done;
 const [pop,g]=run.removals[n-1]||[],pos=done?[10,3]:run.expanded[n-1],h=pos?10-pos[0]+Math.abs(3-pos[1]):0;
 q('event').textContent=!n?'Start · No states expanded':(done?'Goal · '+size+' expanded':'Expansion '+n+' of '+size+' · ('+pos.join(', ')+')')+' · Pop '+pop+(algo===3?' · f = '+g+' + '+h+' = '+(g+h):algo===2?' · g = '+g:'');
 if(done)stop()
 }
 function change(i){
 stop();algo=i;const t=+q('toll').value,rows=d.runs[t-1];run=rows[i];q('cost').textContent=t;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 q('name').textContent=['Depth-first search','Breadth-first search','Uniform-cost search','A* search'][i];
 q('why').textContent=['A stack takes the newest entry first. With neighbors added north, south, east, west, the first branch here leads straight across.','A queue explores by move count. Crossing the orange strip always takes ten moves, whatever the price.','The lowest accumulated cost g goes first. A longer route can be cheaper when tolls rise.','I ranked paths by g + h. Here g is the cost so far and h is the remaining Manhattan distance. Each move costs at least one, so h never overestimates.'][i];
 q('result').innerHTML=table(rows.map(r=>[r.route.length-1,r.cost,r.expanded.length]),['Moves','Cost','Expanded'],i);
 q('insight').textContent='The direct path costs 7 + 3 × '+t+' = '+(7+3*t)+'. The detour costs 14. '+(t<3?'The shortcut still wins.':'Taking four extra steps saves '+(3*t-7)+' cost units.');
 q('step').max=run.expanded.length+1;draw(+q('step').max)
 }
 buttons.forEach((b,i)=>b.onclick=()=>change(i));q('toll').oninput=()=>change(algo);
 q('step').oninput=()=>{stop();draw(+q('step').value)};
 for(const [id,delta] of [['prev',-1],['next',1],['end',0]])q(id).onclick=()=>{stop();draw(delta?+q('step').value+delta:+q('step').max)};
 const slider=q('step');q('play').onclick=()=>{
 if(timer){stop();q('play').textContent='Resume';return}
 if(slider.value===slider.max)draw(0);
 q('play').textContent='Pause';timer=setInterval(()=>slider.isConnected?draw(+slider.value+1):stop(),260)
 };
 q('source').textContent="def observe(queue_type, solver, toll):\n    # Record removals without changing queue order or the solver.\n    original = queue_type.pop\n    popped = []\n    def recorded(queue):\n        node = original(queue)\n        popped.append((node[0], node[3] if len(node) == 4 else None))\n        return node\n    queue_type.pop = recorded\n    try:\n        run = measure(solver, toll)\n    finally:\n        queue_type.pop = original\n    seen = set()\n    steps = []\n    for index, (pos, g) in enumerate(popped, 1):\n        if pos not in seen:\n            seen.add(pos)\n            steps.append([index, g])\n    assert list(dict.fromkeys(pos for pos, _ in popped)) == run['expanded'] + [run['route'][-1]]\n    run['removals'] = steps\n    return run\n";
 q('maze').value='mediumMaze';q('maze').onchange=()=>q('bench').innerHTML=table(d.bench[q('maze').value],['Cost','Expanded']);
 q('maze').onchange();change(3);caseRoot.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
