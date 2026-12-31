function paint(el,kind){
 let seed=367,r=()=>((seed=seed*16807%2147483647)/2147483647),tau=2*Math.PI;
 let {width:w,height:h}=el.getBoundingClientRect();if(!w)return;
 let k=Math.min(2,devicePixelRatio||1.5);el.width=w*k;el.height=h*k;let c=el.getContext('2d');c.scale(k,k);
 function dot(x,y,z,f){c.fillStyle=f;c.beginPath();c.arc(x,y,z,0,tau);c.fill()}
 function line(pts,col,l=1){c.beginPath();pts.forEach(p=>c.lineTo(...p));c.lineWidth=l;c.strokeStyle=col;c.stroke()}
 function rect(x,y,a,b,f){c.fillStyle=f;c.fillRect(x,y,a,b)}
 if(kind==='land'){
 let small=innerWidth<=700,W=small?w:w*.69,H=small?Math.min(290,h*.49):h*.91;c.translate(w-W,h-H);
 let sunx=W*(small?.68:.588);dot(sunx,.31*H,Math.min(.135*H,.09*W),'#fa7644');
 for(let j=0;j<6;j++){let x=W*(.32+r()*.24),y=H*(.16+r()*.19),s=3+r()*5;line([[x-s,y-2],[x-2,y],[x,y+2],[x+2,y-1],[x+s,y-3]],'#244469',1.4)}
 let rows=[[1,.87,.72,.65,.52,.59,.49,.36,.51,.37,.31],[1,.95,.87,.74,.66,.56,.64,.52,.41,.5,.38],[1,1,.94,.85,.74,.7,.59,.65,.57,.47,.52],[1,1,1,.93,.87,.78,.82,.72,.63,.69,.54],[1,1,1,1,.98,.94,.85,.86,.78,.67,.62],[1,1,1,1,1,1,.98,.94,.87,.79,.74]];
 let colors=['#cfdfed','#a4c5e5','#78a8d9','#497dc0','#225599','#112f62'];
 rows.forEach((arr,j)=>{let phase=r()*9,noise=0;
 for(let x=0;x<W+1;x++){let a=x/W*10,i=Math.min(9,Math.floor(a)),t=a-i;noise=.85*noise+(r()-.5)*2.7;
 let base=arr[i]*(1-t)+arr[i+1]*t;let y=H*(base+.016*Math.sin(a*5+phase)+.009*Math.cos(a*13+phase)+.005*Math.sin(a*33))+noise;
 rect(x,y,1.6,H,colors[j]);if(j>=2&&r()<.4){let z=(.003+r()**2*.013)*H*(j-1)**1.7;for(let l=0;l<z;l+=1.2){let b=l*.17*(r()*.8+.3);rect(x-b,y-z+l,2*b+1,1.8,colors[j])}}
 }});
 let grad=c.createLinearGradient(0,0,small?0:W*.45,small?H*.48:0);grad.addColorStop(0,'#fafbf9');grad.addColorStop(1,'#fafbf900');rect(0,0,W,H,grad);
 if(!small){let m=c.createLinearGradient(0,H*.5,0,H);m.addColorStop(0,'#fafbf900');m.addColorStop(1,'#fafbf9');c.save();c.beginPath();c.rect(0,0,W*.01,H);c.clip();rect(0,0,W,H,m);c.restore()}
 }else{
 c.scale(w/400,h/238);rect(0,0,400,238,['#e2ecff','#0d214a','#fae7d9','#e3eeec','#f6dcaa','#d8ebff','#fae2d8','#142e59'][kind]);
 if(kind===0){for(let i=0;i<2900;i++){let t=r()*11+1.4,a=r()*2-1,x=t*Math.cos(t),y=t*Math.sin(t);dot(211+x*12+a*58,118+y*6-a*41,1+r()*1.4,t>9?'#2053b3':t>6?'#5788d6':'#ee6734')}}
 if(kind===1||kind===2){let night=kind===1;for(let i=0;i<98;i++)rect(r()*400,r()*180,2,2,night?'#c6def7':'#fff');dot(285,72,34,night?'#ffe4af':'#ff7842');for(let j=0;j<3;j++)for(let x=0;x<400;x+=6)rect(x,135+30*j+Math.round((18*Math.sin(x/30+j*2)+r()*8)/6)*6,6,160,night?['#314f88','#1e3765','#071632'][j]:['#f4ae78','#c97347','#713e41'][j]);
 let hero=['  rrrrr  ',' rrrrrrr ',' rwwwwkb ',' rwwwwkb ','  rrrrr  ','brbbrrrbb','bbrbbbbbb','  bbbbb  ','  bb bb  ',' bbb bbb '];hero.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=' ')rect(150+x*7,117+y*7,7,7,{r:'#f46a36',w:'#fff8e3',k:'#061535',b:night?'#91bafa':'#27466b'}[v])}));rect(110,187,152,9,night?'#7696c7':'#ffefd5');rect(110,196,152,42,night?'#071632':'#713e41')}
 if(kind===3||kind===7){for(let i=0;i<68;i++){let t=i/67,a=kind===3?(i<33?r():t):Math.pow(Math.sin(t*10),2)*(.3+r()*.7);rect(30+i*5,kind===3?190-a*145:119-a*94,3,kind===3?a*145:2+a*188,i%13<3?'#ed7544':kind===3?'#187069':'#8bc8ff')}}
 if(kind===4)for(let j=0;j<3;j++)for(let i=0;i<5;i++){let x=63+i*57,y=37+j*57,f=['#2459a4','#f17a40','#fff6de','#267a70'][(i+j)%4];rect(x,y,51,51,f);dot(x+25,y,10,f);dot(x+51,y+25,10,f)}
 if(kind===5||kind===6){for(let j=0;j<5;j++){c.save();c.translate(198,120);c.rotate(j*.49);c.strokeStyle=['#2456a6','#ef6836','#194174','#4383c9','#f19c51'][j];c.lineWidth=9;c.beginPath();c.ellipse(0,0,104,37,0,0,tau);c.stroke();c.restore()}}
 }
 let pixels=c.getImageData(0,0,el.width,el.height),p=pixels.data;for(let i=0;i<p.length;i+=4){if(p[i+3]===0||p[i]===250&&p[i+1]===251)continue;let v=(r()-.5)*24;for(let j=0;j<3;j++)p[i+j]+=v}c.putImageData(pixels,0,0)
}
function drawAll(){document.querySelectorAll('canvas').forEach(el=>paint(el,el.id==='land'?'land':+el.dataset.art))}
let refresh;window.addEventListener('resize',()=>{clearTimeout(refresh);refresh=setTimeout(drawAll,120)})
