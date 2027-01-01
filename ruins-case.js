// Source excerpts are taken from the team's 592a8ad revision.
const gameEvidence={"switch": ["PuzzleRoomValidator.cs · 14fb786", "int dx = marker.Position.X - block.Position.X;\nint dy = marker.Position.Y - block.Position.Y;\nif ((dx == 0 && dy == 0) || (dx != 0 && dy != 0) || dx % 32 != 0 || dy % 32 != 0)\n{\n    throw new InvalidDataException($\"{room.Id}: switch must be a straight 32-pixel push from its block.\");\n}"], "bomb": ["PuzzleRoomValidator.cs · 14fb786", "if (!area.ToRectangle().Intersects(link.Trigger.ToRectangle()) ||\n    !area.ToRectangle().Contains(marker.Position.ToVector2()))\n{\n    throw new InvalidDataException($\"{room.Id}: bomb blast area must touch its door and contain its marker.\");\n}"], "map": ["DungeonMapScreen.cs · PR #59", "bool current = room.Id == navigation.CurrentRoom.Id;\nRectangle border = box;\nborder.Inflate(3, 3);\nPanel(batch, border, offset, current ? Color.Gold : new Color(87, 106, 127));"], "shop": ["ShopPurchaseBoundaryChecks.cs · PR #67", "scene.Tick(Keys.G);\nscene.Tick(Keys.Space);\nscene.Tick(Keys.Space, close);\nscene.Tick(Keys.Space);\nCheck(scene.Session.Mode == GameMode.Playing && scene.Game.Inventory.Coins == 10 &&\n    !scene.Item(\"dash\").PickupEnabled && !scene.Player.HasActiveArrow,\n    $\"closing map with {close} cannot turn held Space into a purchase or arrow\");\nscene.Tick();\nscene.Tick(Keys.Space);\nCheck(scene.Game.Inventory.Coins == 8 && scene.Item(\"dash\").PickupEnabled,\n    \"a fresh Space press after closing the map buys normally\");"], "accept": ["PuzzleAcceptanceChecks.cs · 592a8ad", "for (int frame = 0; frame < 120 && block.Position.X < 440; frame++) Tick(1.0 / 120, Keys.D);\nTick(0);\nCheck(block.Position == new Vector2(440, 232), \"Keyboard movement pushes the block onto the rune\");\nCheck(!game.Doors.IsLocked(gate) && events == 1, \"Gameplay detects the switch exactly once\");\nTick(0.5);\nCheck(events == 1, \"Resting on switch does not repeat completion\");"], "sprite": ["PlayerAnimationClip.cs · 592a8ad", "double duration = DurationSeconds;\nif (!Loops && elapsedSeconds >= duration)\n{\n    return FrameCount - 1;\n}\n\ndouble timeInClip = elapsedSeconds;\nif (Loops)\n{\n    timeInClip %= duration;\n}\n\nint frameIndex = (int)(timeInClip / FrameSeconds);\nreturn Math.Min(frameIndex, FrameCount - 1);"]};
const rooms21=['entrance-hall','quiet-water','shop','echo-workshop','switch-gallery','bomb-vault','starlamp-court','reward-room','prism-sanctuary','map'];
const views21=[
 [4,'Switch Gallery','A block, a rune and one event','I placed the block at (344, 232) and the rune at (440, 232). My layout check rejects diagonal offsets and distances that do not line up with the 32-pixel grid. A separate input test pushes the block into place and checks that the gate opens only once.','switch'],
 [5,'Bomb Vault','A one-way route back','I connected the Gallery’s west exit to the Vault and routed the broken south wall back to Echo Workshop. My validator checks that the blast area intersects the door trigger and contains the marker. A teammate implemented explosion detection.','bomb'],
 [9,'Dungeon map','Where am I, and which doors are open?','I added the G-key map and paused play while it is open. I used a gold border for the current room and drew connections from room links and door state. In this capture the player is in Quiet-Water Corridor. The team later refined the labels and routes.','map'],
 [2,'Shop input','One press should buy one item','I fixed a bug where holding Space while closing the map could buy Dash or fire an arrow. I normalized Space and X before checking for a fresh press. In my test, the balance stays at 10 coins until release and a new press. It then drops to 8.','shop']
];
function codeBlock21(key){
 const [label,source]=gameEvidence[key];
 return '<details class="src21"><summary>'+label+'</summary><pre><code>'+source.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</code></pre></details>';
}
function gameCase21(){
 document.body.classList.add('reading');
 document.title='Starlight Ruins · Xuanzhe Li';
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#atmoslab">AtmosLab →</a></div>
 <article class="ruins21">
 <div class="meta">Ohio State · CSE 3902 · Team 6 · C# and MonoGame</div>
 <h1 tabindex="-1">Starlight Ruins</h1>
 <p class="lede">Five of us built a dungeon game. I created the player animation system, designed two connected puzzle rooms and built the map. I also wrote tests for what happens when a player keeps a key held across a screen change.</p>
 <div class="actions21"><a class="btn" href="play/">Play in browser →</a><a href="Starlight-Ruins-Windows.zip" download>Windows build ↓</a><a href="ruins/verification.txt" target="_blank" rel="noopener">Test log ↗</a></div>
 <details class="keys21"><summary>Controls and editions</summary><p>The browser edition runs without sound. The Windows build requires the <a href="https://dotnet.microsoft.com/en-us/download/dotnet/8.0" target="_blank" rel="noopener">.NET 8 runtime</a>. Move with WASD or the arrows. Press Z to attack, Space to use or buy, G for the map, Tab for inventory and Left Shift to dash after purchase. F resets the block, P pauses, R restarts and Q quits.</p></details>
 <section class="inspect21">
 <div class="choose21" role="group" aria-label="Inspect a game feature">${views21.map(v=>'<button>'+v[1]+'</button>').join('')}</div>
 <div class="duet21">
 <div><a id="zoom21" target="_blank" rel="noopener"><img id="still21" width="960" height="572"></a>
 <div class="nav21"><button id="back21" aria-label="Previous scene">←</button><strong aria-live="polite" id="name21"></strong><button id="next21" aria-label="Next scene">→</button></div>
 <label class="location21">Game captures<select id="pick21">${rooms21.map((_,i)=>'<option value="'+i+'">'+(route[i]?.[0]||'Dungeon map')+'</option>').join('')}</select></label></div>
 <div id="detail21" aria-live="polite"></div></div></section>
 <section class="notes"><div><div class="meta">Player animation · Sprint 2</div><h2>When should a frame repeat?</h2>
 <p>I separated the player’s action and direction from the sprite coordinates. Walking loops every 400 ms. An attack lasts 270 ms and holds its final pose until the player changes state.</p>
 <p>Choose an action and direction, then scrub through the original sprites. The browser preview follows the C# timing rules for all 16 clips and 44 frames.</p></div>
 <div><div class="stage"><span class="sprite" role="img" aria-label="Moss Scout animation"></span></div>
 <div class="controls"><label>Action<select id="action"><option>Idle</option><option selected>Walk</option><option>Attack</option><option>Damage</option></select></label>
 <label>Facing<select id="dir"><option>Down</option><option>Left</option><option selected>Right</option><option>Up</option></select></label><button id="play21">Play</button></div>
 <label class="frameLabel21">Frame inspector<input type="range" id="frame21" min="0" step="1"></label><output id="timing21"></output>
 ${codeBlock21('sprite')}</div></section>
 <section class="notes"><div><div class="meta">Integration · Sprint 5</div><h2>What I tested with the team</h2></div>
 <div><h3>From room files to keyboard input</h3>
 <p>I defined room layouts and checked their exits against the team’s puzzle rules. Teammates built the shared condition system and the switch and bomb interactions. My acceptance tests positioned the player near an interaction, then passed keyboard states through the game update loop.</p>
 ${codeBlock21('accept')}
 <h3>Two builds, two sets of checks</h3>
 <p>The web edition uses an earlier set of game systems. I’ve separated its reference revision from the later Sprint 5 release. These counts cover team test suites, including my contributions.</p>
 <table><thead><tr><th>Checks passed</th><th>592a8ad</th><th>fc44a8c</th></tr></thead><tbody><tr><th>Puzzle acceptance</th><td>44</td><td>50</td></tr><tr><th>Map input and layout</th><td>114</td><td>119</td></tr><tr><th>Shop boundaries</th><td>40</td><td>41</td></tr></tbody></table>
 <p><a href="ruins/verification.txt" target="_blank" rel="noopener">Read the test output ↗</a></p></div></section></article>`;
 const q=s=>caseRoot.querySelector(s),pick=q('#pick21'),features=[...caseRoot.querySelectorAll('.choose21 button')];
 function display(i){
  const v=views21.find(x=>x[0]===i),title=route[i]?.[0]||'Dungeon map';
  pick.value=i;q('#name21').textContent=title;
  q('#zoom21').href=q('#still21').src='ruins/'+rooms21[i]+'.png';q('#still21').alt=title+' · MonoGame capture, open full size';
  features.forEach((b,j)=>b.setAttribute('aria-pressed',String(views21[j]===v)));
  q('#detail21').innerHTML=v?'<div class="meta">My contribution</div><h3>'+v[2]+'</h3><p>'+v[3]+'</p>'+codeBlock21(v[4]):'<div class="meta">Team gameplay</div><h3>'+title+'</h3><p>'+route[i][1]+'</p><a href="play/">Play this dungeon →</a>';
  if(i===4){
   q('#detail21').insertAdjacentHTML('beforeend','<div class="gridCheck21"><label>Test a rune position<select id="rune21"><option>Original · (440, 232)</option><option>Diagonal · (440, 264)</option><option>Off grid · (439, 232)</option><option>On block · (344, 232)</option></select></label><output id="rule21"></output></div>');
   const sel=q('#rune21');sel.onchange=()=>{
    const [x,y]=[[440,232],[440,264],[439,232],[344,232]][sel.selectedIndex],dx=x-344,dy=y-232;
    q('#rule21').textContent=(!dx&&!dy)?'Rejected · The rune overlaps the block.':dx&&dy?'Rejected · A diagonal move is required.':dx%32||dy%32?'Rejected · The offset is not a multiple of 32.':'Valid · 96 pixels, three grid steps to the right.';
   };sel.onchange();
  }
 }
 features.forEach((b,j)=>b.onclick=()=>display(views21[j][0]));pick.onchange=()=>display(+pick.value);
 q('#back21').onclick=()=>display((+pick.value+9)%10);q('#next21').onclick=()=>display((+pick.value+1)%10);display(4);
 const action=q('#action'),dir=q('#dir'),play=q('#play21'),sprite=q('.sprite'),range=q('#frame21'),timing=q('#timing21');
 let start=0,job=0;
 function stop(){cancelAnimationFrame(job);job=0;play.textContent='Replay'}
 function render(ms,run){
  const a=action.selectedIndex,[n,dt,loop]=[[2,450,true],[4,100,true],[3,90,false],[2,75,true]][a];
  const f=sampleFrame(Math.max(0,ms),n,dt,loop);
  range.max=n-1;range.value=f;
  sprite.style.backgroundPosition=(-160*f)+'px '+(-160*(4*a+dir.selectedIndex))+'px';
  timing.textContent='Frame '+(f+1)+' of '+n+' · '+dt+' ms each · '+(loop?'Loop':'Hold last frame');
  if(!run||!sprite.isConnected||(!loop&&ms>=n*dt)){stop();return}
  job=requestAnimationFrame(t=>render(t-start,true))
 }
 function begin(){stop();start=performance.now();play.textContent='Pause';render(0,true)}
 play.onclick=()=>job?stop():begin();action.onchange=dir.onchange=begin;
 range.oninput=()=>render(+range.value*[450,100,90,75][action.selectedIndex],false);
 render(0,false);play.textContent="Play";q('h1').focus({preventScroll:true});window.scrollTo(0,0);
}
