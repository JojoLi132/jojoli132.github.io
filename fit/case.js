function fitCover(){
 const counts=Array.from({length:6},(_,i)=>fitResults.results[0].filter(r=>r[5]===i).length);
 return '<div class="art"><svg aria-hidden="true" viewBox="0 0 480 230" style="background:#103b40" font-family="Segoe UI,Arial" fill="#eafff8"><text x="30" y="34" font-size="15" font-weight="600">149 sessions by registration count</text>'+counts.map((v,i)=>'<g transform="translate('+(55+74*i)+',177)"><rect x="-22" width="44" rx="3" height="'+(v*1.8)+'" y="'+(-v*1.8)+'" fill="'+(i?'#8dd9be':'#ffba70')+'"/><text text-anchor="middle" y="'+(-v*1.8-9)+'" font-size="16">'+v+'</text><text text-anchor="middle" y="24" font-size="14">'+i+'</text></g>').join('')+'</svg></div>'
}
function fitCase(){
 document.body.classList.add('reading');
 document.title='Fit-4-Life · Xuanzhe Li';
 const d=fitResults;
 const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const code=s=>'<pre><code>'+safe(s)+'</code></pre>';
 const source=(label,key)=>'<details><summary>'+label+'</summary>'+code(d[key])+'</details>';
 const table=(head,rows)=>'<table><thead><tr>'+head.map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(s=>'<td>'+safe(s)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#starlight-ruins">Starlight Ruins →</a></div>
 <article class="fit22">
 <div class="meta">Ohio State · CSE 3241 · SQLite</div>
 <h1 tabindex="-1">Fit-4-Life</h1>
 <p class="lede">Aqua Fit was on the schedule for 9 a.m. on December 20. Nobody had signed up. How could I show the class with zero registrations without making it disappear?</p>
 <p>For our team’s fitness club database, I documented relationships, implemented the SQLite schema from our shared design and wrote three reporting views. I tested them against a small set of edge cases. The results below come from our final course dataset of 4,332 rows across 36 tables.</p>
 <section class="lab22">
 <div class="meta">01 / Class schedule</div><h2>One class, three query results</h2>
 <div class="switch22" role="group" aria-label="Schedule query"><button>Submitted view</button><button>INNER JOIN</button><button>COUNT(*)</button></div>
 <div class="compare22"><div><div class="meta" style="margin-bottom:8px">Simplified SQL</div><div id="snippet22"></div><p id="explain22"></p></div>
 <div class="result22" aria-live="polite"><div id="metrics22"></div><div id="sample22"></div></div></div>
 <details><summary>Read the full SQL for this selection</summary><div id="sql22"></div></details>
 <details><summary>Browse sessions in this result</summary><label>Class <select id="filter22"><option value="">All classes</option>${[...new Set(d.results[0].map(r=>r[4]))].sort().map(n=>'<option>'+safe(n)+'</option>').join('')}</select></label><div id="rows22"></div></details>
 <p class="fine22">These are saved SQLite results. The first query is the SELECT from my submitted view. I ran the other two for comparison. The replay uses a reduced schema and replaces member IDs with stand-ins.</p>
 <div class="links22"><a href="fit/replay.sql" download>Download SQLite replay ↓</a><a href="fit/schedule.csv" download>All 149 sessions · CSV ↓</a></div>
 </section>
 <section class="notes"><div><div class="meta">02 / Relationships</div><h2>What counts as one booking?</h2><p>A member can book several sessions, and a session can have many members. I used the pair of IDs as the primary key so the same member can’t appear twice in one session.</p></div>
 <div><div class="relation22"><b>MEMBER</b><span>1 → many</span><b>CLASS_REGISTRATION</b><small>member_id + class_session_id</small><span>many ← 1</span><b>CLASS_SESSION</b></div>
 <p>The 450 registrations include 304 marked Attended, 87 Registered and 59 Canceled. Filtering inside the join keeps all sessions and counts 391 qualifying bookings.</p>${source('See the composite key and status constraint','CLASS_REGISTRATION')}</div></section>
 <section class="notes"><div><div class="meta">03 / Billing</div><h2>Where did the charge come from?</h2>
 <p>Our team revised the billing model between phases. I implemented seven link tables for invoices, charge sources and payments. That took the schema from 29 to 36 tables while keeping the same 28 conceptual entities.</p></div>
 <div><h3>420 ledger entries</h3>
 ${[['Dues',284],['Locker rentals',66],['Training',35],['Retail sales',35]].map(([label,n])=>'<div class="bar22"><span>'+label+'</span><div><i style="width:'+100*n/420+'%"></i></div><strong>'+n+'</strong></div>').join('')}
 <p>A foreign key checks that a rental exists. It can’t tell me if the same charge also appears in the sales table. I combined all four source tables and counted matches per entry. <strong>All 420 entries had exactly one source.</strong></p>
 ${source('Rental link table · submitted schema','LEDGER_RENTAL_SOURCE')}${source('Check for missing or duplicate sources · follow-up query','audit')}</div></section>
 <section class="notes"><div><div class="meta">04 / Locker availability</div><h2>Same total, different lockers</h2>
 <p>The final rental day still counts. To test the boundary, I replaced date('now') with two fixed dates in the view and checked which lockers changed overnight.</p></div>
 <div><div class="switch22" role="group" aria-label="Rental date"><button>Oct 31, 2026</button><button>Nov 1, 2026</button></div><div id="rental22" aria-live="polite"></div>
 <p>Club 5’s rental ends October 31. Club 1’s begins November 1. A check of the total alone would miss both changes.</p>${source('LOCKER_VIEW · original date logic','LOCKER_VIEW')}</div></section>
 <section class="notes"><div><div class="meta">05 / Home club membership</div><h2>Every tier gets a row</h2><p>I paired 12 clubs with four tiers before joining members by home club and tier. That preserves all 48 combinations, including 13 with zero members.</p></div>
 <div><h3>Cincinnati Oakley</h3>${table(['Tier','Members'],d.clubs)}${source('CLUB_VIEW · all club and tier pairs','CLUB_VIEW')}</div></section>
 <p class="fine22">Verification · My schema check script passed 97 checks on separate test fixtures, including key and constraint checks. SQLite reported no integrity or foreign key errors in the final team database.</p></article>`;
 const el=id=>caseRoot.querySelector('#'+id+'22'),filter=el('filter');
 let current=0;
 function browse(){
 const rows=d.results[current].filter(r=>!filter.value||filter.value===r[4]);
 el('rows').innerHTML='<p>'+rows.length+' sessions</p><div class="scroll22" tabindex="0" aria-label="Session results">'+table(['ID','Class and club','Date and time','Count'],rows.map(r=>[r[0],r[4]+' · '+r[1],r[2]+' '+r[3],r[5]]))+'</div>';
 }
 filter.onchange=browse;
 function render(i){
 current=i;
 const rows=d.results[i],query=d.queries[i],one=rows.find(r=>r[0]===149);
 el('snippet').innerHTML=code('SELECT s.class_session_id,\n       '+query.match(/COUNT\([^)]+\)/)[0]+'\nFROM CLASS_SESSION AS s\n'+query.slice(query.indexOf(i===1?'INNER JOIN':'LEFT JOIN'),query.indexOf('GROUP BY'))+'GROUP BY s.class_session_id;');
 el('explain').textContent=['A left join keeps the session. Counting member IDs skips the empty match, so Aqua Fit shows zero.','The inner join requires a matching registration. Session 149 disappears even though the booking total still looks right.','The left join keeps the session, but COUNT(*) counts its empty match as one booking. The total rises to 392.'][i];
 el('metrics').innerHTML='<strong>'+rows.length+' sessions</strong> · '+rows.reduce((n,r)=>n+r[5],0)+' bookings';
 el('sample').innerHTML=table(['ID','Class','Count'],rows.filter(r=>r[0]>=147).sort((a,b)=>a[0]-b[0]).map(r=>[r[0],r[4],r[5]]))+'<p>149 · Aqua Fit · '+(one?one[5]+' counted':'Missing from results')+'</p>';
 el('sql').innerHTML=code(query);browse()
 }
 function toggle(group,fn){
 const buttons=[...group.querySelectorAll('button')];
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(i)});
 buttons[0].onclick()
 }
 const groups=caseRoot.querySelectorAll('.switch22');
 toggle(groups[0],render);toggle(groups[1],i=>{
 const [day,n,r,a,b]=d.locks[i];
 el('rental').innerHTML='<p>'+r+' of '+n+' lockers rented</p>'+table(['Club','Locker','Status'],[[5,'L-06',a],[1,'L-11',b]])
 });
 caseRoot.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);
}
