const studies=[
['CSE 3521 · Python','The cost of a shortcut','Replay four Python searches and see when a longer route becomes cheaper.'],
['CSE 3241 · SQLite','Fit-4-Life','I implemented the schema and three views for a fitness club database. See how a single SQL change can hide a class or add a booking.'],
['CSE 2431 · C · POSIX threads','When the queue fills up','Step through a bounded buffer and see why a waiting producer must release the lock.',
'I implemented the same producer–consumer queue with a mutex and condition variables, then with semaphores. I wrote tests for both versions. I reran the course driver with four producers, four consumers and 100 slots. Each implementation processed one million random digits. Both produced and consumed sums of 4,499,508. Matching totals check the aggregate but cannot prove ordering or rule out every race.',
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
function studyArt(j){
 if(j===6)return '<div class="art shortcut24">'+map24(routeData23.runs[4][3],999,5)+'</div>';
 if(j===7)return fitCover();
 return '<div class="art ring">'+Array.from({length:10},(_,i)=>'<i style="transform:rotate('+i*36+'deg)"></i>').join('')+'</div>'
}
function studyDemo(j,box){
 const stage=document.createElement('div');stage.className='experiment';box.querySelector('p').after(stage);
 {
 stage.innerHTML='<div class="controls"><button>Produce</button><button>Consume</button><button>Reset</button></div><div class="fifo"></div><output aria-live="polite"></output><small>Four-slot illustration · Items leave in arrival order.</small>';
 let q=[1,2],next=3;
 function refresh(msg){stage.querySelector('.fifo').innerHTML=Array.from({length:4},(_,i)=>'<span>'+(q[i]??'')+'</span>').join('');stage.querySelector('output').textContent=msg+' · '+q.length+' full, '+(4-q.length)+' free'}
 const btn=stage.querySelectorAll('button');
 btn[0].onclick=()=>{if(q.length===4)return refresh('Full. A producer would wait');q.push(next++);refresh('Added item '+(next-1))};
 btn[1].onclick=()=>refresh(q.length?'Removed item '+q.shift():'Empty. A consumer would wait');
 btn[2].onclick=()=>{q=[1,2];next=3;refresh('Ready')};refresh('Ready')
 }
}

