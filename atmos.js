const readings={"CO (ppb)": {"event": {"n": 168, "Observed": 588.99655, "3xGFAS": 890.66046, "GFAS": 352.01193, "NoBB": 90.05732}, "overlap": {"n": 716, "Observed": 279.10427, "3xGFAS": 303.79893, "GFAS": 158.0227, "NoBB": 87.21435}}, "PM2.5 (µg/m³)": {"event": {"n": 168, "Observed": 70.76905, "3xGFAS": 140.93318, "GFAS": 51.76142, "NoBB": 4.99278}, "overlap": {"n": 706, "Observed": 23.7381, "3xGFAS": 40.95703, "GFAS": 16.37085, "NoBB": 3.50282}}, "Benzene (ppb)": {"event": {"n": 168, "Observed": 1.10089, "3xGFAS": 1.25153, "GFAS": 0.36574, "NoBB": 0.0185}, "overlap": {"n": 688, "Observed": 0.46578, "3xGFAS": 0.35626, "GFAS": 0.11364, "NoBB": 0.01811}}, "Formaldehyde (ppb)": {"event": {"n": 168, "Observed": 7.24777, "3xGFAS": 4.61484, "GFAS": 2.15444, "NoBB": 1.37982}, "overlap": {"n": 688, "Observed": 4.05139, "3xGFAS": 1.95027, "GFAS": 1.24979, "NoBB": 1.01202}}, "O₃ (ppb)": {"event": {"n": 168, "Observed": 19.375, "3xGFAS": 52.57321, "GFAS": 56.61682, "NoBB": 50.17735}, "overlap": {"n": 716, "Observed": 21.90642, "3xGFAS": 44.11143, "GFAS": 45.01409, "NoBB": 42.8173}}, "NOₓ (ppb)": {"event": {"n": 168, "Observed": 21.25183, "3xGFAS": 4.3261, "GFAS": 4.23469, "NoBB": 3.66085}, "overlap": {"n": 643, "Observed": 19.47405, "3xGFAS": 2.73175, "GFAS": 2.70042, "NoBB": 2.50489}}, "Methanol (ppb)": {"event": {"n": 168, "Observed": 21.76177, "3xGFAS": 11.72951, "GFAS": 5.78961, "NoBB": 3.1461}, "overlap": {"n": 688, "Observed": 12.22823, "3xGFAS": 4.66467, "GFAS": 2.98085, "NoBB": 2.23808}}};
const series=['Observed','NoBB','GFAS','3xGFAS'], hues=['#db5d2e','#88a9d3','#327cc5','#173e78'];
function atmosCover(){
 const d=readings['CO (ppb)'].event;
 return '<div class="art"><svg aria-hidden="true" viewBox="0 0 400 238" style="background:#e5edf6"><g fill="#153c68" font-family="Segoe UI, sans-serif"><text x="24" y="34" font-size="15" font-weight="600">MISSOULA  /  CO (ppb)</text>'+
 series.map((k,i)=>'<g transform="translate(24 '+(53+43*i)+')"><text y="17" font-size="15">'+k+'</text><rect x="83" width="'+d[k]*.235+'" height="22" rx="3" fill="'+hues[i]+'"/><text x="'+(91+d[k]*.235)+'" y="17" font-size="15">'+Math.round(d[k])+'</text></g>').join('')+'</g></svg></div>';
}
function atmosDemo(){
 const box=panel.querySelector('.body');
 box.querySelector('p').insertAdjacentHTML('afterend',`
 <div class="controls"><label>Pollutant<select id="species">${Object.keys(readings).map(k=>'<option>'+k+'</option>').join('')}</select></label>
 <label>September 2020<select id="period"><option value="event">Sep 13–19</option><option value="overlap">All matched hours</option></select></label></div>
 <div class="measure" aria-live="polite"></div>
 <small>Mean concentrations in Missoula, Montana. NoBB excludes wildfire emissions. GFAS uses the baseline inventory. 3xGFAS triples those emissions.</small>
 <a class="link" href="https://doi.org/10.5281/zenodo.18209325" target="_blank" rel="noopener">Source data · Lixu Jin, Zenodo</a>
 <h3>How I matched the data</h3>`);
 const sp=box.querySelector('#species'),period=box.querySelector('#period');
 function update(){
 const d=readings[sp.value][period.value],max=Math.max(...series.map(k=>d[k]));
 const diff=(d.GFAS/d.Observed-1)*100;
 box.querySelector('.measure').innerHTML=series.map((k,i)=>'<section><b>'+d[k].toFixed(2)+'</b>'+k+'<i style="width:'+100*d[k]/max+'%;background:'+hues[i]+'"></i></section>').join('')+
 '<output>'+d.n+' matched hours · The GFAS mean was '+Math.abs(diff).toFixed(1)+'% '+(diff>0?'above':'below')+' the observed mean.</output>';
 }
 sp.onchange=period.onchange=update;update();
}
