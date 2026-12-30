
'use strict';
const $ = id => document.getElementById(id);
const num = id => Number($(id).value);
const stats = entries => '<div class="stats">' + entries.map(([k,v]) =>
  '<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>';
const table = (heads, rows) => '<div class="scroll"><table><thead><tr>'+
  heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function refresh() {
  $('error').textContent='';
  try { render(); }
  catch(e) { $('result').replaceChildren(); $('error').textContent=e.message; }
}

function simulate(input,mode,q){
  const jobs=input.map(([a,b],i)=>({id:i+1,a,b,left:b}));
  const pending=[...jobs].sort((x,y)=>x.a-y.a), ready=[], trace=[];
  let t=0;
  function admit(){while(pending.length&&pending[0].a<=t)ready.push(pending.shift())}
  while(pending.length||ready.length){
    if(!ready.length&&pending[0].a>t){
      trace.push([0,t,pending[0].a]);t=pending[0].a;
    }
    admit();
    if(mode==='SJF')ready.sort((x,y)=>x.b-y.b);
    const job=ready.shift();
    const duration=mode==='Round Robin'?Math.min(job.left,q):job.left;
    trace.push([job.id,t,t+duration]);
    t+=duration; job.left-=duration; admit();
    if(job.left)ready.push(job);
    else {job.finish=t;job.turn=t-job.a;job.wait=job.turn-job.b}
  }
  const mean=k=>(jobs.reduce((s,j)=>s+j[k],0)/jobs.length).toFixed(2);
  return {jobs,trace,t,wait:mean('wait'),turn:mean('turn')};
}
function render(){
  const mode=$('mode').value, q=num('q');
  $('q').disabled=mode!=='Round Robin';
  const input=$('jobs').value.trim().split('\n').map(s=>s.split(',').map(v=>/^\s*\d+\s*$/.test(v)?Number(v):NaN));
  if(input.length>12||input.some(r=>r.length!==2||r.some(x=>!Number.isInteger(x)||x>100)||r[1]<1))
    throw Error('Use 1–12 rows. Arrival 0–100 and burst 1–100, separated by a comma.');
  if(!$('q').disabled&&(!Number.isInteger(q)||q<1))throw Error('Use a positive integer quantum.');
  const {jobs,trace,t,wait,turn}=simulate(input,mode,q);
  const colors=['#607275','#693ab4','#087663','#ad4b22','#225faf','#943663','#45552e'];
  const bars=trace.map(([id,a,b])=>'<div style="flex:'+ (b-a)+';min-width:58px;background:'+colors[id?1+(id-1)%6:0]+';color:white;text-align:center;padding:12px 0;border-radius:8px">'+(id?'P'+id:'Idle')+'<br><span style="font-size:12px">'+a+'–'+b+'</span></div>');
  $('result').innerHTML='<h2>'+mode+'</h2><div class="scroll" style="display:flex;gap:3px">'+bars.join('')+'</div>'+
    stats([['Mean wait',wait],['Mean turnaround',turn],['Finish time',t]])+
    table(['Job','Arrival','Burst','Finish','Wait','Turnaround'],jobs.map(j=>['P'+j.id,j.a,j.b,j.finish,j.wait,j.turn]))+
    '<small>Time in ticks · Blocks have a minimum width for readability.</small>';
}
$('run').onclick=refresh;
$('mode').onchange=$('q').oninput=$('jobs').oninput=refresh;

refresh();
