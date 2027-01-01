const studies=[
['CSE 3521 · Python','AI Pathfinding & Heuristic Search','Replay four search algorithms on Pacman maze data and trace the choices behind a 68-step path.'],
['CSE 3241 · SQLite','Fit-4-Life','I implemented the schema and three views for a fitness club database. See how a single SQL change can hide a class or add a booking.'],
['CSE 2431 · C · POSIX threads','When the queue fills up','Follow two threads through a three-slot queue, then check how both implementations handled a million items.']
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
 if(j===6)return '<div class="art shortcut24"><img src="shortcut/cover.svg" alt="A* expansion trace and route on mediumMaze"></div>';
 if(j===7)return fitCover();
 return '<div class="art ring">'+Array.from({length:10},(_,i)=>'<i style="transform:rotate('+i*36+'deg)"></i>').join('')+'</div>'
}
