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
 document.body.classList.add('reading');document.title='AI Pathfinding & Heuristic Search · Xuanzhe Li';
 const names=['DFS','BFS','UCS','A*'],d=routeData23;
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#fit-4-life">Fit-4-Life →</a></div>
 <article class="fit22 search24"><div class="meta">Ohio State · CSE 3521 · Python</div>
 <h1 tabindex="-1">AI Pathfinding &amp; Heuristic Search</h1>
 <p class="lede">On mediumMaze, A* and uniform-cost search both found a 68-step path. A* expanded 48 fewer states. How did it decide where to look?</p>
 <p>I implemented four graph searches in Python for Ohio State’s Pacman assignment. I then instrumented the same functions to record the order in which they explored each maze and the links they followed to recover a route.</p>
 <section class="lab22 maze27"><div class="meta">01 / Course experiment · Unit cost per move</div>
 <h2>Replay a search</h2>
 <div id="trace27">Loading the recorded runs…</div></section>
 <section class="notes"><div><div class="meta">02 / Algorithm design</div><h2>When should a state be closed?</h2>
 <p>I saved a parent node and an incoming action with each path. I checked for a goal when taking a node off the frontier, then skipped states I had already expanded.</p></div>
 <div><h3>One move or two?</h3><p>In a separate test, a direct edge to the goal cost 10. Going through an intermediate state cost 1 + 1. BFS chose one move. UCS and A* returned a cost of 2. Stopping as soon as the goal appeared would have missed the cheaper route.</p>
 <p>My A* implementation does not reopen closed states. Manhattan distance is consistent here because one move costs one and can reduce the distance by at most one.</p>
 <details><summary>How I recorded the Python runs</summary><p>I wrapped the queue removal and successor calls to observe the submitted search functions. The recorder needs the course framework and a compatible solver.</p><pre><code id="python27"></code></pre></details>
 <div class="links22"><a href="shortcut/observe.py" download>Python recorder ↓</a><a href="shortcut/mazes.json" download>16 traces · JSON ↓</a></div></div></section>
 <section class="notes"><div><div class="meta">03 / Validation</div><h2>Testing beyond the maze</h2></div>
 <div><h3>26 course cases and 11 additional tests passed</h3>
 <p>The local checker gave the four sections 9/9, 8/8, 8/8 and 10/10. My additional checks included a zero-cost cycle, a cheaper path to an already queued state and a 1,200-step path that I reconstructed without recursion.</p>
 <a href="shortcut/checks.txt" download>Read the test results ↓</a>
 <p class="fine22">The assignment used UC Berkeley’s Pacman AI framework by John DeNero and Dan Klein. The framework supplied the maze environment, data structures and Manhattan heuristic. The plots show recorded state coordinates. The recorder and weighted grid are extensions for this portfolio.</p></div></section>
 <section class="lab22 extension27">
 <div class="meta">04 / Additional experiment · Weighted grid</div>
 <h2>When is a detour cheaper?</h2>
 <p>I ran the same four functions on a separate grid with three toll squares. Change the price to see when a fourteen-step detour beats the ten-step shortcut.</p>
 <div class="switch22" role="group" aria-label="Weighted-grid algorithm">${names.map(n=>'<button>'+n+'</button>').join('')}</div>
 <div class="compare22"><div><div id="map24"></div>
 <div class="legend24">S start · G goal · Orange toll · Dots expanded · Blue route</div>
 <label class="range24">Cost per orange square <output id="cost24"></output><input id="toll24" type="range" min="1" max="9" value="5"></label>
 <div class="controls24"><button id="play24">Replay</button><button id="prev24">Back</button><button id="next24">Next</button><button id="end24">End</button></div>
 <input type="range" id="step24" min="0" aria-label="Expansion step"><output id="event24"></output></div>
 <div><h3 id="name24"></h3><p id="why24"></p><div class="result22" id="result24"></div><p id="insight24"></p></div></div>
 <details><summary>Inspect the Python trace recorder</summary><p>I logged each call for successors and each removal from the queue. The red outline marks the current expansion. Repeated states are skipped. Removing the goal ends the search without expanding it.</p><pre><code id="source24"></code></pre></details>
 <div class="links22"><a href="shortcut/runs.json" download>Run data · JSON ↓</a><a href="shortcut/recorder.py" download>Measurement adapter · Python ↓</a></div>
 </section>
 </article>`;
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
 change(3);caseRoot.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);
 caseRoot.querySelector('#python27').textContent="def observe(problem, solver, queue_type):\n    \"\"\"Record queue removals and successor calls without changing search order.\"\"\"\n    pop = queue_type.pop\n    expand = problem.getSuccessors\n    removed, expanded = [], []\n    def record_pop(queue):\n        priority = queue.heap[0][0] if hasattr(queue, 'heap') else None\n        node = pop(queue)\n        removed.append((node, priority))\n        return node\n    def record_expand(state):\n        expanded.append((state, len(removed)))\n        return expand(state)\n    queue_type.pop = record_pop\n    problem.getSuccessors = record_expand\n    try:\n        actions = solver(problem)\n    finally:\n        queue_type.pop = pop\n        problem.getSuccessors = expand\n    return actions, removed, expanded\n";
 courseTrace27(caseRoot.querySelector('.search24'))
}
async function courseTrace27(root){
 const host=root.querySelector('#trace27');
 let d;
 try { d=await (await fetch('shortcut/mazes.json')).json() }
 catch {if(root.isConnected)host.innerHTML='Unable to load the traces. <a href="shortcut/mazes.json">Open the data file</a>';return}
 if(!root.isConnected)return;
 const names=d.algorithms,layouts=d.runs,methods=['Depth-first search','Breadth-first search','Uniform-cost search','A* search'];
 host.innerHTML=`<div class="options27"><div class="switch22" role="group" aria-label="Course algorithm">${names.map(n=>'<button>'+n+'</button>').join('')}</div>
 <label>Maze <select id="layout27">${Object.keys(layouts).map(n=>'<option>'+n+'</option>').join('')}</select></label></div>
 <div class="plotgrid27"><div><div id="map27"></div>
 <div class="key27"><span>● Expanded</span><span>━ Route</span><span>◆ Current</span><span>S Start · G Goal</span></div>
 <div class="bar27"><button id="play27">Replay</button><button id="prev27">Back</button><button id="next27">Next</button><button id="finish27">End</button></div>
 <input id="scrub27" type="range" min="0" aria-label="Recorded step"><div id="status27"></div>
 <label class="phase27">Phase <select id="phase27"><option>Expand states</option><option>Trace parents</option></select></label>
 </div><div><h3 id="method27"></h3><p id="logic27"></p><div class="result22" id="table27"></div><p id="saving27"></p></div></div>
 <details><summary>How to read the trace</summary><p>The scatter plot marks expanded coordinates. The gold line follows the current node’s parents and shows the final route at the goal. Blank space may be a wall or an unexplored position. A pop removes an entry from the frontier. Several entries can refer to the same state, so pops can outnumber expansions. The last pop finds the goal without expanding it.</p><p>In Trace parents, start at G and step backward along the saved links to S. Reversing those actions gives the forward route. Counts in the table describe completed runs.</p></details>`;
 const q=id=>host.querySelector('#'+id+'27'),maze=q('layout'),phase=q('phase'),slider=q('scrub'),buttons=[...host.querySelectorAll('.switch22 button')];
 let selected=3,run,timer,X,Y,base;
 const coord=n=>'('+n[0]+', '+n[1]+')',point=n=>X(n)+','+Y(n);
 function stop(){clearInterval(timer);timer=null;q('play').textContent='Replay'}
 function draw(k){
 const {nodes,route}=run,end=nodes.length-1,back=phase.selectedIndex===1,last=k===+slider.max;
 slider.value=k;q('prev').disabled=!k;q('next').disabled=q('finish').disabled=last;
 let active=back?route[route.length-1-k]:k,n=nodes[active],count=back?end:Math.min(k+1,end),line=[];
 if(back)line=route.slice(-k-1);else if(last)line=route;
 else {for(let i=k;i>=0;i=nodes[i][2])line.push(i)}
 const svg=q('map').querySelector('svg');
 svg.querySelector('.marks27').setAttribute('d',base.slice(0,count).join(''));
 svg.querySelector('polyline').setAttribute('points',line.map(i=>point(nodes[i])).join(' '));
 svg.querySelector('.now27').setAttribute('transform','translate('+point(n)+') rotate(45)');
 const [x,y,parent,pop,g,h]=n;
 q('status').textContent=back?'Parent links '+k+' / '+(route.length-1)+' · '+coord(n)+(parent<0?' · Start reached':' → '+coord(nodes[parent])):(last?'Goal · '+end+' expanded':'Expanded '+count+' / '+end)+' · '+coord(n)+' · Pop '+pop+(selected===3?' · f = '+g+' + '+h+' = '+(g+h):selected===2?' · g = '+g:'');
 if(last)stop()
 }
 function reset(end){
 stop();slider.max=(phase.selectedIndex?run.route:run.nodes).length-1;
 draw(end?+slider.max:0)
 }
 function choose(i){
 selected=i;const all=layouts[maze.value];run=all[i];buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 const arr=all.flatMap(r=>r.nodes),xs=arr.map(n=>n[0]),ys=arr.map(n=>n[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.min(490/(x1-x0),262/(y1-y0));
 X=n=>+(275+(n[0]-(x0+x1)/2)*s).toFixed(2);Y=n=>+(160-(n[1]-(y0+y1)/2)*s).toFixed(2);
 base=run.nodes.map(n=>'M'+point(n)+'h.01');
 const label=(n,t)=>'<text x="'+X(n)+'" y="'+(Y(n)+(Y(n)>160?23:-12))+'" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">'+t+'</text>';
 q('map').innerHTML='<svg viewBox="0 0 550 320" role="img" aria-label="'+names[i]+' state coordinates on '+maze.value+'"><path class="marks27" stroke="#79b5c6" stroke-width="'+Math.min(9,s*.61)+'" stroke-linecap="round"/><polyline fill="none" stroke="#ffce72" stroke-width="4.5" stroke-linejoin="round"/>'+[run.nodes[0],run.nodes.at(-1)].map(n=>'<circle cx="'+X(n)+'" cy="'+Y(n)+'" r="7" fill="none" stroke="white" stroke-width="2"/>').join('')+label(run.nodes[0],'S')+label(run.nodes.at(-1),'G')+'<rect class="now27" x="-5" y="-5" width="10" height="10" fill="#ff765d" stroke="#112539"/></svg>';
 q('method').textContent=methods[i];
 q('logic').textContent=['I used a stack. The last successor added is explored first, which can lead deep into a long branch.','A queue explores one depth at a time. With unit costs, the fewest moves also give the lowest cost.','I used the cost so far, g, as the priority. With every move priced equally, this run matches BFS.','I used f = g + h. The cost so far is g. The horizontal and vertical distances left to the goal add up to h.'][i];
 q('table').innerHTML='<table><thead><tr><th>Search</th><th>Cost</th><th>Expanded</th></tr></thead><tbody>'+all.map((r,j)=>'<tr class="'+(i===j?'chosen24':'')+'"><th>'+names[j]+'</th><td>'+(r.route.length-1)+'</td><td>'+(r.nodes.length-1)+'</td></tr>').join('')+'</tbody></table>';
 const u=all[2].nodes.length-1,saved=u-all[3].nodes.length+1;
 q('saving').textContent='On '+maze.value+', A* expanded '+saved+' fewer states than UCS ('+(100*saved/u).toFixed(1)+'% fewer) at cost '+(all[3].route.length-1)+'. This measures search work, not elapsed time.';
 reset(!phase.selectedIndex)
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i));maze.value='mediumMaze';maze.onchange=()=>choose(selected);
 phase.onchange=()=>reset(false);slider.oninput=()=>{stop();draw(+slider.value)};
 for(const [id,step] of [['prev',-1],['next',1],['finish',0]])q(id).onclick=()=>{stop();draw(step?+slider.value+step:+slider.max)};
 q('play').onclick=()=>{
 if(timer){stop();q('play').textContent='Resume';return}
 if(slider.value===slider.max)draw(0);
 q('play').textContent='Pause';
 timer=setInterval(()=>root.isConnected?draw(+slider.value+1):stop(),Math.max(20,Math.min(180,10000/+slider.max)))
 };
 choose(3)
}
