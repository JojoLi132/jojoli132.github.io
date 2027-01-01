async function modelsCase25(){
 document.body.classList.add('reading');
 document.title='Projection and model fitting · Xuanzhe Li';
 caseRoot.innerHTML=`<div class="caseNav"><a href="#work">← Selected projects</a><a href="#pathfinding">AI Pathfinding &amp; Heuristic Search →</a></div>
 <article class="fit22 ml25"><div class="meta">Ohio State · CSE 3521 · Python and NumPy</div>
 <h1 tabindex="-1">Projection and model fitting</h1>
 <p class="lede">I fitted the same curve two ways. Gauss–Newton came closer on the training points. On the nine points I held out, gradient descent had a slight edge.</p>
 <p>I wrote the parameter updates and derivatives for a nonlinear regression assignment. In a separate project, I used principal component analysis (PCA) to compress data into two dimensions.</p>
 <div class="links22"><a href="#fit25">Compare fits ↓</a><a href="#pca25">Explore PCA ↓</a><a href="models/results.json" download>Results · JSON ↓</a></div>
 <div id="data25">Loading the recorded results…</div></article>`;
 const root=caseRoot.querySelector('.ml25'),q=id=>root.querySelector('#'+id+'25');
 root.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);
 root.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();root.querySelector(a.hash)?.scrollIntoView()});
 let data;
 try{const response=await fetch('models/results.json');data=await response.json()}
 catch{if(root.isConnected)q('data').textContent='Unable to load the results. Refresh this page to try again.';return}
 if(!root.isConnected)return;
 const {sets,models,samples}=data;
 const code=(title,key)=>'<details><summary>'+title+'</summary><pre><code>'+modelCode25[key]+'</code></pre></details>';
 const tabs=(id,label,options)=>'<div class="switch22" id="'+id+'25" role="group" aria-label="'+label+'">'+options.map(o=>'<button>'+o+'</button>').join('')+'</div>';
 const table=(headers,rows)=>'<table><thead><tr>'+headers.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const mse=n=>n.toFixed(6),pct=n=>(100*n).toFixed(2)+'%';
 q('data').innerHTML=`<section class="lab22" id="fit25"><div class="meta">01 / Nonlinear regression</div><h2>Where do the fits disagree?</h2>
 <div class="compare22"><div>
 ${tabs('split','Data split',['Test · 9','Training · 21'])}
 <div id="plot25"></div><div class="legend25"><span>● Gauss–Newton (GN)</span><span>◆ Gradient descent (GD)</span></div>
 <div class="small25" id="caption25"></div>
 </div><div>${tabs('mode','Chart type',['Fitted curves','Residuals'])}
 <div class="result22" id="score25" aria-live="polite"></div>
 <label class="slider25">Inspect observation <output id="number25"></output><input id="index25" type="range" min="1" value="1"></label>
 <div id="point25"></div></div></div>
 <p>The model is <b>y = ax<sup>b</sup> + cx + d</b>. Both methods started from the same four values (1, 1.5, 0, 0). I compared their mean squared error (MSE) on identical splits. With only nine test observations, I would check other splits before choosing a method.</p>
 <details><summary>Final parameters and both error scores</summary>
 ${table(['Parameter','Gauss–Newton','Gradient descent'],['a','b','c','d','Train MSE','Test MSE'].map((key,i)=>[key,...models.map(m=>mse([...m.p,...m.mse][i]))]))}
 <div class="links22"><a target="_blank" rel="noopener" href="evidence/gauss_newton.png">Original Gauss–Newton plot ↗</a><a target="_blank" rel="noopener" href="evidence/gradient_descent.png">Original gradient descent plot ↗</a></div></details></section>
 <section class="notes"><div><div class="meta">02 / Optimization</div><h2>What happened before the final fit?</h2>
 <p>Gauss–Newton’s training error spiked at iteration 10. By iteration 20 it was below 0.002. The final curve alone hides that jump.</p><p>The final fits use my submitted parameters. I reran my Python updates at selected checkpoints, using 50 iterations for Gauss–Newton and 1,000 for gradient descent with a learning rate of 0.01.</p></div>
 <div>${tabs('method','Optimization method',models.map(m=>m.name))}<div id="history25"></div>
 <label class="slider25">Iteration <output id="iteration25"></output><input type="range" id="frame25" min="0"></label><div id="progress25"></div>
 <p class="small25">Training MSE on a log scale. Each dot is a recorded checkpoint, spaced evenly for inspection.</p>
 ${code('NLR.py · Gauss–Newton update','gn')}${code('NLR.py · Gradient descent update','gd')}${code('NLR.py · Jacobian entries','jac')}</div></section>
 <section class="lab22" id="pca25"><div class="meta">03 / Principal component analysis</div><h2>How much survives in two dimensions?</h2>
 ${tabs('set','PCA dataset',['Swiss roll','MNIST · 3','Toy data'])}
 <div class="compare22"><div><div id="cloud25"></div><div id="hint25" class="small25"></div></div><div>
 <div id="variance25" class="result22"></div>
 <label class="slider25">Rotate the line <output id="degrees25"></output><input type="range" id="angle25" min="0" max="90" value="0"></label>
 <div id="line25"></div><p id="meaning25"></p></div></div>
 <p>I centered the observations, computed the covariance matrix and projected the data onto the first two components. The course framework handled eigendecomposition and the original plots. The rotation here explores a single direction in that fitted plane.</p>
 ${code('DR.py · Three excerpts from my PCA implementation','pca')}
 <div class="links22"><a href="evidence/Swiss_Roll_2.png" target="_blank" rel="noopener">Original Swiss roll plot ↗</a><a href="evidence/MNIST_2.png" target="_blank" rel="noopener">Original digit examples ↗</a></div></section>
 <section class="notes"><div><div class="meta">04 / Verification</div><h2>Check the results</h2><p>I checked the analytic Jacobian against central differences. The largest absolute difference was 1.54 × 10⁻¹⁰.</p></div>
 <div><h3>Two additional fits</h3><p>I also fitted a line and a quadratic to separate datasets. Their errors describe different samples.</p>
 ${table(['Dataset','Train MSE','Test MSE'],data.polynomial.map((m,i)=>[i?'Quadratic':'Linear',...m.mse.map(mse)]))}
 <p>Save both files in the same folder and run <code>python verify.py</code> to check the nonlinear errors and PCA variance ratios. The data file contains fitted parameters, samples, checkpoints and projected points.</p>
 <div class="links22"><a href="models/results.json" download>Results · JSON ↓</a><a href="models/verify.py" download>Verify · Python ↓</a></div></div></section>`;
 function bind(id,update){
 const buttons=[...q(id).children];buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update(i)});buttons[0].onclick()
 }
 const blue='#154ca3',rust='#b84216',ink='#143454';
 const svg=(label,body,h=320)=>'<svg viewBox="0 0 500 '+h+'" role="img" aria-label="'+label+'" font-family="Segoe UI,Arial" font-size="16" fill="'+ink+'">'+body+'</svg>';
 const dot=(x,y,c,r=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const line=(x,y,u,v,c,w=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const path=(pts,c,dash='')=>'<polyline fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="'+dash+'" points="'+pts.join(' ')+'"/>';
 const txt=(x,y,t,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+t+'</text>';
 const predict=([a,b,c,d],x)=>a*x**b+c*x+d;
 let split=1,residual=false;
 function chart(){
 const rows=samples[split],i=+q('index').value-1,[x,y]=rows[i],X=t=>58+406*(t-.5),Y=v=>residual?151-1020*v:275-107*(v-1);
 let g='',ticks=residual?[-.1,-.05,0,.05,.1]:[1,1.5,2,2.5,3];
 for(const t of ticks)g+=line(58,Y(t),465,Y(t),t===0?ink:'#dbe5ee')+txt(49,Y(t)+5,t,'end');
 for(const t of [.5,.75,1,1.25,1.5])g+=txt(X(t),301,t);
 g+=txt(484,301,'x')+txt(58,22,residual?'Prediction − observation':'Observed y and fitted y','start')+line(X(x),32,X(x),276,'#858f9b',1.6);
 if(!residual){
 models.forEach((m,j)=>g+=path(Array.from({length:151},(_,k)=>{const t=.5+k/150;return [X(t),Y(predict(m.p,t))]}),j?rust:blue,j?'7 6':''));
 rows.forEach(([a,b],k)=>g+=dot(X(a),Y(b),ink,i===k?8:4.5)+dot(X(a),Y(b),'white',i===k?4:2));
 }else rows.forEach(([a,b],k)=>{
 let u=X(a),v=Y(predict(models[0].p,a)-b),w=Y(predict(models[1].p,a)-b);
 g+=line(u-4,v,u+4,w,'#9fb2bb')+dot(u-4,v,blue,k===i?7:4)+'<rect x="'+(u-1)+'" y="'+(w-5)+'" width="10" height="10" fill="'+rust+'" transform="rotate(45 '+(u+4)+' '+w+')"/>'
 });
 q('plot').innerHTML=svg('Two nonlinear fits on '+rows.length+' observations',g);
 q('caption').textContent=residual?'Pairs are offset slightly for visibility. Zero means an exact prediction.':'Hollow circles are observations. Try Residuals to separate the nearly identical curves.';
 q('number').textContent=(i+1)+' / '+rows.length;
 q('score').innerHTML='<strong>'+(split?'Test':'Training')+' MSE · lower is better</strong>'+table(['Method','MSE'],models.map(m=>[m.name,mse(m.mse[split])]));
 q('point').innerHTML='<b>x = '+x.toFixed(4)+' · y = '+y.toFixed(4)+'</b>'+table(['Method','Fit','Error'],models.map((m,j)=>{let v=predict(m.p,x);return [j?'GD':'GN',v.toFixed(4),(v-y).toFixed(4)]}));
 }
 q('index').oninput=chart;
 bind('split',i=>{split=1-i;q('index').max=samples[split].length;q('index').value=1;chart()});bind('mode',i=>{residual=!!i;chart()});
 bind('method',i=>{
 const h=models[i].history,slider=q('frame');slider.max=h.length-1;slider.value=i?6:5;
 slider.oninput=()=>{
 const k=+slider.value,r=h[k],X=j=>72+j*396/(h.length-1),Y=v=>24+21*(6-Math.log10(v));
 let g='';for(const t of [.001,1,1000,1000000])g+=txt(62,Y(t)+5,t===1e6?'1M':t,'end')+line(72,Y(t),470,Y(t),'#dbe5ee');
 g+=path(h.map((v,j)=>[X(j),Y(v[1])]),blue);
 h.forEach((v,j)=>g+=dot(X(j),Y(v[1]),j===k?rust:blue,j===k?8:4));
 g+=txt(72,240,0)+txt(468,240,h.at(-1)[0])+txt(263,240,'Iteration');
 q('history').innerHTML=svg('Training error by checkpoint',g,258);q('iteration').textContent=r[0];
 q('progress').textContent='Training MSE '+mse(r[1])+' · Test MSE '+mse(r[2])
 };slider.oninput()
 });
 bind('set',i=>{
 const s=sets[[0,2,1][i]],v=s.variance,scale=133/Math.max(...s.points.map(([a,b])=>Math.max(Math.abs(a),Math.abs(b))));
 const dots=s.points.map(([a,b],k)=>dot(250+a*scale,158-b*scale,i?blue:'hsl('+(185+155*s.color[k]/15)+' 69% 42%)',i===2?3.5:2.7)).join('');
 q('variance').innerHTML='<strong>'+pct(v[0]+v[1])+' of variance retained</strong><p>'+s.n.toLocaleString('en-US')+' samples · '+s.dim+' dimensions → 2</p>'+table(['PC 1','PC 2','Discarded'],[[pct(v[0]),pct(v[1]),pct(Math.max(0,1-v[0]-v[1]))]]);
 q('hint').textContent='Horizontal PC 1 · Vertical PC 2 · Centered at zero.'+(i?'':' Color follows the original roll angle.');
 q('meaning').textContent=['The two components capture much of the variation, but the colored bands overlap. A linear projection cannot unroll the surface.','These are all handwritten threes. Two axes capture less than a quarter of the pixel variance. That percentage says nothing about classification accuracy.','The toy points lie in a plane. The first direction alone captures nearly all the variance.'][i];
 const angle=q('angle');angle.value=0;angle.oninput=()=>{
 let a=angle.value*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 q('cloud').innerHTML=svg('Principal component scores and selected direction',line(12,158,488,158,'#ccdce1')+line(250,8,250,309,'#ccdce1')+'<g opacity=".72">'+dots+'</g>'+line(250-147*c,158+147*s,250+147*c,158-147*s,ink,3)+dot(250,158,ink,5));
 q('degrees').textContent=angle.value+'°';q('line').textContent='Variance along this line · '+pct(c*c*v[0]+s*s*v[1])
 };angle.oninput()
 })
}
