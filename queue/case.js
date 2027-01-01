function queueCase26(){
 document.body.classList.add('reading');
 document.title='When the queue fills up · Xuanzhe Li';
 const data=queueData26;
 const toggles=(id,label,choices)=>'<div class="switch22" role="group" aria-label="'+label+'" id="'+id+'26">'+choices.map(s=>'<button>'+s+'</button>').join('')+'</div>';
 const methods=['Mutex + conditions','Semaphores'];
 const fmt=v=>v.toLocaleString('en-US');
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#models">Projection and model fitting →</a></div>
 <article class="fit22 queue26">
 <div class="meta">Ohio State · CSE 2431 · C and POSIX threads</div>
 <h1 tabindex="-1">When the queue fills up</h1>
 <p class="lede">A producer has a new item, but every slot is occupied. If it waits while holding the lock, how can a consumer get in to make room?</p>
 <p>I built a circular buffer two ways and wrote the multithreaded tests for both. The course supplied the interface and a driver that generates one million random digits. I used a smaller, three-slot buffer to record what happens at the boundary.</p>
 <section class="lab22">
 <div class="meta">01 / Recorded C execution</div><h2>Follow the handoff</h2>
 <div class="choices26">${toggles('method','Synchronization method',methods)}${toggles('scenario','Starting state',['Starts full','Starts empty'])}</div>
 <div class="compare22"><div>
 <div class="board26">
 <div class="top26"><strong id="occupancy26"></strong><span id="step26"></span></div>
 <div id="slots26"></div>
 <div class="order26" id="order26"></div>
 <div id="actors26"></div>
 <div id="sync26"></div>
 </div>
 <div class="actions26"><button id="play26">Play</button><button id="back26">Back</button><button id="next26">Next</button><button id="reset26">Reset</button></div>
 <input type="range" id="range26" min="0" aria-label="Recorded event">
 <p class="small26">IN marks the next write. OUT marks the next read. Cleared slots are shown as empty even if the old value remains in memory.</p>
 </div><div class="result22">
 <div class="meta" id="actor26"></div><h3 id="title26"></h3><p id="why26"></p>
 <div class="file26" id="file26"></div><pre><code id="line26"></code></pre>
 <label class="jump26">Jump to an event<select id="pick26"></select></label>
 </div></div>
 <details><summary>How I recorded these four runs</summary><p>I added logging to a copy of my C implementation. A separate test harness starts one operation at the full or empty boundary, then lets the other thread run after the first reaches its wait call. Wait, unlock and post events mark entry to the call. The display shows the effect of each operation.</p>
 <p>The recorded indices and transferred values determine the slot display. Semaphore counts are reconstructed from successful waits and posts. These are controlled event sequences, not timing measurements or a live thread scheduler.</p>
 <a href="queue/events.txt" download>Download the four event logs ↓</a></details></section>
 <section class="notes"><div><div class="meta">02 / Design</div><h2>Where can the thread wait?</h2></div>
 <div><h3>Check the condition again</h3><p>With a mutex, I check the count in a while loop. A waiting thread releases the mutex as it goes to sleep and reacquires it before returning. Another producer may have taken the free slot by then.</p>
 <h3>Reserve a slot first</h3><p>With semaphores, I reserve an empty slot before taking the binary semaphore that protects the buffer. A consumer reserves a filled slot in the same order. That leaves the other thread free to make progress.</p>
 <p>A permit can be reserved before the array changes. Step through the semaphore run to see why the number of empty permits can differ from the number of unused slots.</p></div></section>
 <section class="notes"><div><div class="meta">03 / Original lab test</div><h2>One million digits, eight workers</h2>
 <p>I split the input among four producers and gave four consumers fixed item counts. Each worker handled 250,000 digits through a 100-slot buffer. I joined all eight threads before comparing their sums.</p></div>
 <div>${toggles('trial','Test implementation',methods)}
 <div id="sums26"></div><p>Both implementations received the same input in this run. The consumer totals differ by thread because scheduling changes which digits each one reads. The driver seeds its input from the clock, so totals can vary between runs.</p>
 <a href="queue/lab-run.txt" download>Original driver output · Ubuntu and GCC ↓</a></div></section>
 <section class="notes"><div><div class="meta">04 / Additional verification</div><h2>What could a matching sum hide?</h2><p>Replacing 2 and 5 with 3 and 4 leaves the total unchanged. To catch losses and duplicates, I added a separate test using distinct IDs.</p></div>
 <div><h3>100,003 IDs per run</h3>
 <p>Four producers and four consumers exchanged the IDs at three capacities. The odd count also tested an uneven division of work. I checked every ID after joining the threads.</p>
 <table><thead><tr><th>Capacity</th><th>Mutex + CV</th><th>Semaphores</th></tr></thead><tbody>${[1,3,100].map(n=>'<tr><td>'+n+'</td><td>0 errors</td><td>0 errors</td></tr>').join('')}</tbody></table>
 <p>All six runs had zero missing, duplicate or out-of-range IDs. I separately checked FIFO order with 10,000 sequential read and write pairs per configuration. The concurrent test checks membership, not ordering or freedom from all races.</p>
 <details><summary>Inspect the ID check · additional C test</summary><pre><code id="extra26"></code></pre></details>
 <div class="links22"><a href="queue/extra-run.txt" download>Verification output ↓</a><a href="queue/id-check.c" download>Test harness · C ↓</a></div>
 <p class="small26">The harness links against the lab’s bounded buffer interface and both implementations. It is separate from my course submission.</p></div></section></article>`;
 const root=caseRoot.querySelector('.queue26'),q=id=>root.querySelector('#'+id+'26'),range=q('range'),pick=q('pick');
 q('extra').textContent="unsigned char seen[N]={0};\nint duplicates=0, invalid=0, missing=0;\nfor(int i=0;i<N;i++){\n    int x=output[i];\n    if(x<0 || x>=N) invalid++;\n    else if(seen[x]) duplicates++;\n    else seen[x]=1;\n}\nfor(int i=0;i<N;i++) if(!seen[i]) missing++;";
 let sem=false,full=true,steps,job=null;
 const who=a=>a==='P'?'Producer':'Consumer';
 function info(e){
 const p=e.actor==='P',token=p?'empty':'full',other=p?'full':'empty',condition=p?'not_full':'not_empty';
 const [title,why,at,n]=({
 lock:['Enter the critical section',sem?'The permit is already reserved. The binary semaphore now protects the array and its indices.':'The mutex protects the count and both indices. Only its owner can change the queue.',sem?1:0,1],
 wait:sem?['Request a '+(p?'free slot':'filled slot'),(p===full?'No permit is available. This thread must wait without holding the queue lock.':'A permit is available. This thread can reserve it before locking the queue.'),0,1]:[p?'Wait for space':'Wait for an item','The count is '+(p?'at capacity':'zero')+'. Waiting on '+condition+' releases the mutex so the other thread can enter.',1,2],
 permit:['Reserve a '+(p?'free slot':'filled slot'),'The wait on '+token+' returned. Its permit has been taken, but the buffer contents have not changed yet.',0,1],
 resume:['Recheck the condition','The wait returned with the mutex held again. The loop checks that '+(p?'space is still available':'an item is still available')+' before continuing.',1,2],
 commit:[(p?'Write ':'Read ')+e.value,(p?'The producer writes at IN and advances it.':'The consumer reads at OUT and advances it.')+' Modulo capacity wraps the index back to slot 0 after slot 2.',sem?2:3,sem?2:3],
 signal:['Signal '+(p?'not_empty':'not_full'),'A waiting '+(p?'consumer':'producer')+' can now compete for the mutex. Signaling does not release it.',6,1],
 unlock:['Release the lock',sem?'The array update is complete. The next call publishes a permit to the other side.':'Another thread can now acquire the mutex and check the count.',sem?4:7,1],
 post:['Post to '+other,'This makes '+(p?'one item available to consumers':'one free slot available to producers')+'. A waiting thread can now obtain a permit.',5,1]
 })[e.kind];
 const snippet=data.code[(sem?'sem':'cv')+e.actor].slice(at,at+n);
 if(!sem&&(e.kind==='wait'||e.kind==='resume'))snippet[1]='    '+snippet[1];
 return {title,why,snippet:snippet.join('\n')}
 }
 function stop(){clearInterval(job);job=null;q('play').textContent='Play'}
 function draw(i){
 const e=steps[i],last=i===steps.length-1,state={P:'Ready',C:'Ready'};
 for(const x of steps.slice(0,i+1)){
 state[x.actor]=({lock:'Has lock',wait:x.actor===(full?'P':'C')?'Waiting':'Requesting',permit:'Reserved',resume:'Has lock',commit:'Has lock',signal:'Has lock',unlock:sem?'Unlocked':'Done',post:'Done'})[x.kind];
 if(x.kind==='signal'||x.kind==='post'){let a=x.actor==='P'?'C':'P';if(state[a]==='Waiting')state[a]='Notified'}
 }
 const count=e.slots.filter(v=>v!==null).length,order=Array.from({length:count},(_,j)=>e.slots[(e.read+j)%3]);
 q('occupancy').textContent=count+' / 3 occupied';q('step').textContent='Event '+(i+1)+' / '+steps.length;
 q('slots').innerHTML=e.slots.map((v,j)=>'<div><small>Slot '+j+'</small><b class="'+(v===null?'empty26':v===9?'new26':'')+'">'+(v??'–')+'</b><strong>'+[j===e.write?'IN':'',j===e.read?'OUT':''].filter(Boolean).join(' · ')+'</strong></div>').join('');
 q('order').textContent='FIFO order   '+(order.join(' → ')||'Empty');
 q('actors').innerHTML=['P','C'].map(a=>'<div class="'+(a===e.actor?'active26':'')+'">'+who(a)+'<b>'+state[a]+'</b></div>').join('');
 q('sync').textContent=sem?'Permits · empty '+e.permits[0]+' · full '+e.permits[1]:'Count '+count+' · '+(count===3?'Full':!count?'Empty':'Space available');
 const meta=info(e);q('actor').textContent=who(e.actor)+' · '+(sem?'Semaphore':'Mutex + CV');q('title').textContent=meta.title;q('why').textContent=meta.why;
 q('file').textContent='bounded_buffer_'+(sem?'sem':'mutexcv')+'.c';q('line').textContent=meta.snippet;
 range.value=i;pick.selectedIndex=i;q('back').disabled=i===0;q('next').disabled=last;
 if(last){stop();q('play').textContent='Replay'}
 }
 function loadRun(){
 stop();steps=data.events[(sem?'sem':'cv')+Number(full)];range.max=steps.length-1;
 pick.innerHTML=steps.map((e,i)=>'<option>'+(i+1)+' · '+who(e.actor)+' · '+info(e).title+'</option>').join('');
 draw(sem?0:1)
 }
 function group(id,fn){
 const bs=[...q(id).children];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(i)});bs[0].onclick()
 }
 group('method',i=>{sem=!!i;loadRun()});group('scenario',i=>{full=!i;loadRun()});
 q('play').onclick=()=>{
 if(job){stop();return}
 if(range.value===range.max)draw(0);
 q('play').textContent='Pause';job=setInterval(()=>root.isConnected?draw(+range.value+1):stop(),1250)
 };
 function seek(i){stop();draw(i)}
 q('next').onclick=()=>seek(+range.value+1);q('back').onclick=()=>seek(+range.value-1);q('reset').onclick=()=>seek(0);
 range.oninput=()=>seek(+range.value);pick.onchange=()=>seek(pick.selectedIndex);
 group('trial',i=>{
 const [p,c]=data.sums[i],total=a=>fmt(a.reduce((s,v)=>s+v,0));
 q('sums').innerHTML='<table><thead><tr><th>Worker ID</th><th>Produced sum</th><th>Consumed sum</th></tr></thead><tbody>'+p.map((n,k)=>'<tr><td>'+k+'</td><td>'+fmt(n)+'</td><td>'+fmt(c[k])+'</td></tr>').join('')+'<tr><th>Total</th><th>'+total(p)+'</th><th>'+total(c)+'</th></tr></tbody></table>';
 });
 root.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
