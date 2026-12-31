const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),status=document.querySelector('#status'),start=document.querySelector('#start'),hint=document.querySelector('#hint');
let raf=0,game,mode=0,playing=false,last=0,elapsed=0,keys=new Set(),tap=new Set(),touch=new Map(),textures=[],colors=new Map();
function paint(view){
 const a=view.slice();ctx.fillStyle='#132323';ctx.fillRect(0,0,960,572);ctx.imageSmoothingEnabled=false;
 for(let i=0;i<a.length;i+=10){
 const id=a[i],x=a[i+1],y=a[i+2],w=a[i+3],h=a[i+4],c=a[i+5],alpha=c>>>24;
 if(!alpha)continue;
 if(!id){
 let col=colors.get(c);
 if(!col){const factor=255/alpha;col='rgba('+[(c&255)*factor,((c>>>8)&255)*factor,((c>>>16)&255)*factor,alpha/255].join(',')+')';colors.set(c,col)}
 ctx.fillStyle=col;ctx.fillRect(x,y,w,h);continue}
 let tex=textures[id];if(alpha!==255)ctx.globalAlpha=alpha/255;
 if(a[i+8])ctx.drawImage(tex,a[i+6],a[i+7],a[i+8],a[i+9],x,y,w,h);else ctx.drawImage(tex,x,y,w,h);
 if(alpha!==255)ctx.globalAlpha=1
 }
}
async function unpack(){
 const r=await fetch('./runtime.bin?v=2');if(!r.ok)throw Error('Runtime unavailable');
 let size=0;
 const progress=new TransformStream({transform(chunk,controller){size+=chunk.length;status.textContent='Game data · '+Math.min(100,Math.round(100*size/2023004))+'%';controller.enqueue(chunk)}});
 const raw=await new Response(r.body.pipeThrough(progress).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const a=new DataView(raw),map=new Map(),decoder=new TextDecoder();
 for(let i=0;i<raw.byteLength;){
 const n=a.getUint32(i,true),len=a.getUint32(i+4,true);i+=8;
 const name=decoder.decode(new Uint8Array(raw,i,n));i+=n;map.set(name,new Uint8Array(raw,i,len));i+=len}
 return map
}
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
async function assets(){
 const [hero,title,...boss]=await Promise.all(['scout','poster',1,2,3,4].map(async f=>{let im=new Image();im.src='./'+(typeof f==='number'?'magma_golem_frame'+f:f)+'.png';await im.decode();return im}));
 const outline=surface(160,640),o=outline.getContext('2d');o.drawImage(hero,0,0);o.globalCompositeOperation='source-in';o.fillStyle='white';o.fillRect(0,0,160,640);
 const atlas=surface(192,96),g=atlas.getContext('2d');boss.forEach((im,i)=>{g.drawImage(im,i*48,0);g.drawImage(im,i*48,48)});g.globalCompositeOperation='source-in';g.fillStyle='#ff572b';g.fillRect(0,48,192,48);g.globalCompositeOperation='source-over';boss.forEach((im,i)=>g.drawImage(im,i*48,0));
 textures=[null,hero,outline,atlas,title]
}
function fail(e){playing=false;console.error(e);status.textContent='Launch failed';hint.textContent=String(e).slice(0,210);start.hidden=false;start.disabled=false;start.textContent='Reload';start.onclick=()=>location.reload()}
async function boot(){
 const [{dotnet},files]=await Promise.all([import('./dotnet.js'),unpack(),assets()]);
 status.textContent='Starting engine…';
 const runtime=await dotnet.withConfigSrc('./blazor.boot.json?v=2').withResourceLoader((type,name,url)=>{
 if(files.has(name))return Promise.resolve(new Response(files.get(name),{headers:{'Content-Type':'application/wasm'}}));
 return url
 }).create();
 runtime.setModuleImports('game',{paint});
 game=(await runtime.getAssemblyExports('Ruins.dll')).GameProject.WebGame;
 game.Init();game.Frame([],0);files.clear();status.textContent='Ready';start.disabled=false;start.textContent='Start game';
 start.onclick=begin;
}
const modes=['Title','Playing','Paused','Game over','Level complete','Dungeon map','Inventory','Boss chamber'];
function clearKeys(){keys.clear();tap.clear();touch.clear();document.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
function begin(){
 if(!game||playing)return;
 clearKeys();if(mode===0||mode===3||mode===4)tap.add(13);
 playing=true;document.querySelector('#pause').textContent='Hold';start.hidden=true;last=performance.now();elapsed=17;canvas.focus({preventScroll:true});raf=requestAnimationFrame(tick)
}
function hold(){if(!playing)return;playing=false;cancelAnimationFrame(raf);clearKeys();document.querySelector('#pause').textContent='Resume game';start.textContent='Resume';start.hidden=false;status.textContent='On hold'}
function tick(t){
 if(!playing)return;
 elapsed+=Math.max(0,Math.min(90,t-last));last=t;
 if(elapsed>=1000/60){
 const steps=Math.floor(elapsed*0.06);elapsed-=steps*1000/60;
 try{mode=game.Frame([...new Set([...keys,...tap,...touch.values()])],steps);tap.clear();
 if(mode<0){location.href='../#work';return}
 if(status.textContent!==modes[mode])status.textContent=modes[mode];if(mode===3||mode===4){hold();status.textContent=modes[mode];start.textContent='Play again';return}
 }catch(e){fail(e);return}
 }
 raf=requestAnimationFrame(tick)
}
const codes={ArrowUp:38,ArrowDown:40,ArrowLeft:37,ArrowRight:39,Enter:13,Tab:9,Space:32,Escape:27,ShiftLeft:160,ShiftRight:160};
function key(e){return codes[e.code]||(/^(Key[WASDZNGPXRQF]|Digit[123])$/.test(e.code)?e.code.slice(-1).charCodeAt(0):0)}
window.addEventListener('keydown',e=>{let k=key(e);if(!k||e.ctrlKey||e.metaKey||e.altKey)return;if(!playing){if(k===13&&game&&e.target===document.body)begin();return}e.preventDefault();if(!e.repeat){keys.add(k);tap.add(k)}});
window.addEventListener('keyup',e=>keys.delete(key(e)));
window.addEventListener('blur',hold);document.addEventListener('visibilitychange',()=>{if(document.hidden)hold()});
document.querySelectorAll('[data-key]').forEach(b=>{
 const k=Number(b.dataset.key);
 b.onpointerdown=e=>{e.preventDefault();if(!playing){if(k===13)begin();return}b.setPointerCapture(e.pointerId);touch.set(e.pointerId,k);b.classList.add('held');tap.add(k)};
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{touch.delete(e.pointerId);b.classList.remove('held')}
});
document.querySelector('#pause').onclick=()=>playing?hold():begin();
document.querySelector('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.querySelector('main').requestFullscreen()}catch{document.querySelector('main').classList.toggle('wide')}};
boot().catch(fail);
