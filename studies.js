const studies=[
['CSE 3521 · Python','The cost of a shortcut','Compare four search algorithms on a grid where the shortest route crosses expensive terrain.',
'I implemented depth-first, breadth-first, uniform-cost and A* search in a course framework. Each node stores its parent and incoming action. Once the goal is reached, I follow those links back to reconstruct the path.',
'In this example, moving one square costs 1 except on the orange strip. Breadth-first search minimizes moves. Uniform-cost search considers the accumulated cost. A* also uses Manhattan distance as a lower bound on the remaining cost.'],
['CSE 3241 · SQLite','Fit-4-Life','An inner join hid a class with no active registrations. See why a left join keeps all 149 sessions in our gym schedule.',
'Our database maps 28 entities to 36 tables and three reporting views for club memberships, lockers and class schedules. I traced a booking from the registration table to the schedule a member would see.',
'The schedule joins registrations by session and filters out cancellations inside the join. Counting member IDs keeps the empty session at zero. Counting rows would give it a phantom attendee.'],
['CSE 2431 · C · POSIX threads','When the queue fills up','Step through a bounded buffer and see why a waiting producer must release the lock.',
'I implemented the same producer–consumer queue with a mutex and condition variables, then with semaphores. I wrote tests for both versions. The course-provided driver passes one million items to each test.',
'With a condition variable, the waiting thread releases its mutex and checks the condition again after waking. In the semaphore version, a producer waits for a free slot before locking the buffer. Otherwise a full queue could leave the consumer unable to take the lock.']
];
const route=[
 ['Entrance Hall','Head east to collect a key and earn coins. Come back to buy Dash at the shop.'],
 ['Quiet-Water Corridor','Take the key and defeat enemies for coins. Dash costs two coins.'],
 ['Shop','Pay for Dash, then touch it to claim it. Holding the key should only buy Dash once.'],
 ['Echo Workshop','The north door leads to the Puzzle Wing. The east gate checks for the key and both solved puzzles.'],
 ['Switch Gallery','Push the block right onto the rune. The west gate opens once, even when the block stays on the switch.'],
 ['Bomb Vault','The entrance seals. Break the south wall with a bomb to return to the workshop.'],
 ['Starlamp Court','Clear the enemies. The eastern reward room is optional. Step on the rune and dash north within 1.2 seconds.'],
 ['Court reward room','Pick up supplies and return to the Court. Collected items stay collected.'],
 ['Prism Sanctuary','Defeat the Prism Guardian to reveal the Star Shard. Pick it up to finish the run.']
];
function tour(box){
 const photos=['entrance-hall','quiet-water','shop','echo-workshop','switch-gallery','bomb-vault','starlamp-court','reward-room','prism-sanctuary'];
 panel.classList.add('game-view');
 panel.addEventListener('close',()=>panel.classList.remove('game-view'),{once:true});
 box.querySelector('p').insertAdjacentHTML('afterend',`<div class="gameLinks"><a class="btn" href="play/">Play in browser</a><a class="link" href="Starlight-Ruins-Windows.zip" download>Download game · 3.5 MB</a><a class="link" target="_blank" rel="noopener" href="ruins/checks.txt">View test results</a></div>
<small>Play all nine locations in the silent browser edition. No installation needed. The optional Windows build requires .NET 8.</small>
<details><summary>Controls and setup</summary><p>Move with WASD or the arrow keys. Attack with Z, open inventory with Tab and use items with Space. Press G for the map and Left Shift to dash after you buy the ability. F resets the puzzle block. P pauses, R restarts and Q quits.</p><a class="link" href="https://dotnet.microsoft.com/en-us/download/dotnet/8.0" target="_blank" rel="noopener">Get the .NET 8 Runtime</a></details>
<h3>Inside the final build</h3>
<a class="still" target="_blank" rel="noopener" href="ruins/map.png"><img src="ruins/map.png" alt="In-game map"></a>
<div class="paging"><button type="button">Previous</button><strong aria-live="polite">Dungeon map</strong><button type="button">Next</button></div>
<small>Captured in MonoGame · Select a room below or open the image at full size.</small><div class="route">${route.map(([n],i)=>'<button data-room="'+i+'">'+n+'</button>').join('')}</div><output class="hint" aria-live="polite"></output>
 <h3>My part in the final build</h3><p>I built the two puzzle rooms, checked room links and added the G-key map. It highlights the current room and shows which doors are open. I also fixed a bug where holding Space through a map or boss prompt could trigger a purchase or fire an item on return.</p>
 <h3>Player animation</h3><p>Try four directions and four actions using the original sprite sheet.</p><div id="playerDemo"></div>`);
 const btn=box.querySelectorAll('[data-room]');
 const still=box.querySelector('.still'),label=box.querySelector('.paging strong');
 let current=0;
 function display(k){
  current=(k+10)%10;
  const name=current===9?'Dungeon map':route[current][0];
  still.href='ruins/'+(current===9?'map':photos[current])+'.png';
  still.firstElementChild.src=still.href;still.firstElementChild.alt='Starlight Ruins · '+name;
  label.textContent=name;
  btn.forEach((c,n)=>c.setAttribute('aria-pressed',n===current));
  box.querySelector('.hint').textContent=current===9?'The map marks the current room and shows which doors are open.':route[current][1]
 }
 const pages=box.querySelectorAll('.paging button');
 pages[0].onclick=()=>display(current-1);pages[1].onclick=()=>display(current+1);
 btn.forEach((b,i)=>b.onclick=()=>display(i));display(9)
}
function solveGrid(method,weight){
 const q=[{x:0,y:1,g:0,path:[]}],seen=new Set();
 while(q.length){
 if(method>1){const score=n=>n.g+(method===3?6-n.x+Math.abs(n.y-1):0);q.sort((a,b)=>score(a)-score(b))}
 const n=method===0?q.pop():q.shift(),key=n.y*7+n.x;
 if(seen.has(key))continue;
 seen.add(key);const path=[...n.path,key];
 if(key===13)return {path,cost:n.g,visited:seen.size};
 for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){
 const x=n.x+dx,y=n.y+dy;
 if(x>=0&&x<7&&y>=0&&y<3&&!seen.has(y*7+x))q.push({x,y,g:n.g+(y===1&&x>=2&&x<=4?weight:1),path})
 }
 }
}
function board(r){
 return '<div class="board">'+Array.from({length:21},(_,k)=>'<span class="'+(k>=9&&k<=11?'sand ':'')+(r.path.includes(k)?'trail':'')+'">'+(k===7?'S':k===13?'G':r.path.includes(k)?'●':'')+'</span>').join('')+'</div>'
}
function studyArt(j){
 if(j===6)return '<div class="art graph">'+board(solveGrid(3,5))+'</div>';
 if(j===7)return '<div class="art histogram">'+[1,15,50,58,23,2].map((h,i)=>'<div style="height:'+(h+3)+'%"><span>'+i+'</span></div>').join('')+'</div>';
 return '<div class="art ring">'+Array.from({length:10},(_,i)=>'<i style="transform:rotate('+i*36+'deg)"></i>').join('')+'</div>'
}
function studyDemo(j,box){
 const stage=document.createElement('div');stage.className='experiment';box.querySelector('p').after(stage);
 if(j===6){
 stage.innerHTML='<div class="controls"><label>Search<select><option>Depth-first</option><option>Breadth-first</option><option>Uniform-cost</option><option selected>A*</option></select></label><label>Orange cost<input type="range" min="1" max="9" value="5"></label></div><div class="graph"></div><output aria-live="polite"></output><small>Illustrative grid · S is the start, G is the goal. Blue dots trace the route.</small>';
 const refresh=()=>{const w=+stage.querySelector('input').value,r=solveGrid(stage.querySelector('select').selectedIndex,w);stage.querySelector('.graph').innerHTML=board(r);stage.querySelector('output').textContent='Orange cost '+w+' · '+(r.path.length-1)+' moves · Cost '+r.cost+' · '+r.visited+' states visited'};
 stage.oninput=refresh;refresh();
 }else if(j===7){
 stage.innerHTML='<div class="controls"><label>Schedule query<select><option>Left join</option><option>Inner join</option></select></label></div><div class="art histogram"></div><output aria-live="polite"></output><small>Horizontal axis shows counted members per class. Bar labels show the number of sessions. Based on 4,332 rows of course test data. SQLite integrity and foreign-key checks passed.</small>';
 const refresh=()=>{let inner=stage.querySelector('select').selectedIndex;stage.querySelector('.histogram').innerHTML=[inner?0:1,15,50,58,23,2].map((n,i)=>'<div style="height:'+n+'%"><b>'+n+'</b><span>'+i+'</span></div>').join('');stage.querySelector('output').textContent=inner?'148 sessions · The empty class disappears.':'149 sessions · One has no qualifying registrations.'};
 stage.onchange=refresh;refresh();
 }else{
 stage.innerHTML='<div class="controls"><button>Produce</button><button>Consume</button><button>Reset</button></div><div class="fifo"></div><output aria-live="polite"></output><small>Four-slot illustration · Items leave in arrival order.</small>';
 let q=[1,2],next=3;
 function refresh(msg){stage.querySelector('.fifo').innerHTML=Array.from({length:4},(_,i)=>'<span>'+(q[i]??'')+'</span>').join('');stage.querySelector('output').textContent=msg+' · '+q.length+' full, '+(4-q.length)+' free'}
 const btn=stage.querySelectorAll('button');
 btn[0].onclick=()=>{if(q.length===4)return refresh('Full. A producer would wait');q.push(next++);refresh('Added item '+(next-1))};
 btn[1].onclick=()=>refresh(q.length?'Removed item '+q.shift():'Empty. A consumer would wait');
 btn[2].onclick=()=>{q=[1,2];next=3;refresh('Ready')};refresh('Ready')
 }
}

