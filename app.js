/* Iron Track — local-only workout tracker */
const STORAGE_KEY = "ironTrackData_v1";
const today = () => new Date().toISOString().slice(0,10);
const uid = () => Math.random().toString(36).slice(2,10);
const round5 = n => Math.max(5, Math.round(n/5)*5);

const library = {
 "Incline dumbbell press":{muscles:["Chest","Triceps","Front delts"],group:"Upper",kind:"upper",alts:["Machine chest press","Incline Smith machine press","Weighted push-up"],sets:3,min:6,max:10,weight:40},
 "Chest-supported row":{muscles:["Back","Biceps"],group:"Upper",kind:"upper",alts:["Seated cable row","Machine high row","One-arm cable row"],sets:3,min:8,max:12,weight:90},
 "Neutral-grip lat pulldown":{muscles:["Back","Biceps"],group:"Upper",kind:"upper",alts:["Assisted pull-up","Close-grip cable pulldown","Single-arm kneeling pulldown"],sets:3,min:8,max:12,weight:100},
 "Seated dumbbell shoulder press":{muscles:["Shoulders","Triceps"],group:"Upper",kind:"upper",alts:["Machine shoulder press","Arnold press","Landmine press"],sets:2,min:8,max:12,weight:30},
 "Cable lateral raise":{muscles:["Shoulders"],group:"Upper",kind:"upper",alts:["Dumbbell lateral raise","Lateral raise machine","Lean-away cable lateral raise"],sets:3,min:12,max:20,weight:10},
 "Rope triceps pressdown":{muscles:["Triceps"],group:"Upper",kind:"upper",alts:["Overhead cable extension","Single-arm cable pressdown","Assisted dip machine"],sets:2,min:10,max:15,weight:35},
 "Incline dumbbell curl":{muscles:["Biceps"],group:"Upper",kind:"upper",alts:["Cable curl","Preacher curl machine","EZ-bar curl"],sets:2,min:10,max:15,weight:20},
 "Machine chest press":{muscles:["Chest","Triceps"],group:"Upper",kind:"upper",alts:["Incline dumbbell press","Incline Smith machine press","Weighted push-up"],sets:3,min:8,max:12,weight:90},
 "Seated cable row":{muscles:["Back","Biceps"],group:"Upper",kind:"upper",alts:["Chest-supported row","Machine high row","One-arm cable row"],sets:3,min:8,max:12,weight:90},
 "Assisted pull-up":{muscles:["Back","Biceps"],group:"Upper",kind:"upper",alts:["Neutral-grip lat pulldown","Close-grip cable pulldown","Single-arm kneeling pulldown"],sets:3,min:6,max:10,weight:70},
 "Reverse pec deck":{muscles:["Rear delts","Upper back"],group:"Upper",kind:"upper",alts:["Cable rear-delt fly","Face pull","Chest-supported rear-delt raise"],sets:3,min:12,max:20,weight:50},
 "Dumbbell lateral raise":{muscles:["Shoulders"],group:"Upper",kind:"upper",alts:["Cable lateral raise","Lateral raise machine","Lean-away cable lateral raise"],sets:3,min:12,max:20,weight:12},
 "Cable overhead triceps extension":{muscles:["Triceps"],group:"Upper",kind:"upper",alts:["Rope triceps pressdown","Single-arm cable pressdown","Assisted dip machine"],sets:2,min:10,max:15,weight:25},
 "Preacher curl machine":{muscles:["Biceps"],group:"Upper",kind:"upper",alts:["Incline dumbbell curl","Cable curl","EZ-bar curl"],sets:2,min:10,max:15,weight:35},
 "Hack squat":{muscles:["Quads","Glutes"],group:"Lower",kind:"lower",alts:["Smith machine squat","Goblet squat","Belt squat"],sets:3,min:6,max:10,weight:90},
 "Dumbbell Romanian deadlift":{muscles:["Hamstrings","Glutes"],group:"Lower",kind:"lower",alts:["Seated leg curl","Lying leg curl","Cable pull-through"],sets:3,min:8,max:12,weight:45},
 "Seated leg curl":{muscles:["Hamstrings"],group:"Lower",kind:"lower",alts:["Lying leg curl","Dumbbell Romanian deadlift","Cable leg curl"],sets:3,min:10,max:15,weight:65},
 "Leg extension":{muscles:["Quads"],group:"Lower",kind:"lower",alts:["Single-leg extension","Spanish squat","Sissy squat machine"],sets:2,min:10,max:15,weight:60},
 "Standing calf raise":{muscles:["Calves"],group:"Lower",kind:"lower",alts:["Seated calf raise","Leg-press calf raise","Single-leg dumbbell calf raise"],sets:3,min:8,max:12,weight:90},
 "Cable crunch":{muscles:["Abs"],group:"Lower",kind:"lower",alts:["Machine crunch","Decline crunch","Weighted reverse crunch"],sets:2,min:10,max:15,weight:40},
 "Smith machine squat":{muscles:["Quads","Glutes"],group:"Lower",kind:"lower",alts:["Hack squat","Goblet squat","Belt squat"],sets:3,min:8,max:12,weight:70},
 "Lying leg curl":{muscles:["Hamstrings"],group:"Lower",kind:"lower",alts:["Seated leg curl","Dumbbell Romanian deadlift","Cable leg curl"],sets:3,min:10,max:15,weight:60},
 "Belt squat":{muscles:["Quads","Glutes"],group:"Lower",kind:"lower",alts:["Hack squat","Smith machine squat","Goblet squat"],sets:3,min:8,max:12,weight:90},
 "Hip abduction machine":{muscles:["Glutes"],group:"Lower",kind:"lower",alts:["Cable hip abduction","Banded lateral walk","Standing cable abduction"],sets:2,min:12,max:20,weight:70},
 "Seated calf raise":{muscles:["Calves"],group:"Lower",kind:"lower",alts:["Standing calf raise","Leg-press calf raise","Single-leg dumbbell calf raise"],sets:3,min:10,max:15,weight:50},
 "Hanging knee raise":{muscles:["Abs"],group:"Lower",kind:"lower",alts:["Captain's chair knee raise","Machine crunch","Reverse crunch"],sets:2,min:10,max:15,weight:0}
};
const plans = [
 {name:"Upper A",focus:"Chest · Back · Delts · Arms",items:[
  ["Incline dumbbell press","A",3,6,10],["Chest-supported row","A",3,8,12],["Neutral-grip lat pulldown","B",3,8,12],
  ["Seated dumbbell shoulder press","B",2,8,12],["Cable lateral raise","C",3,12,20],["Rope triceps pressdown","C",2,10,15],["Incline dumbbell curl","C",2,10,15]]},
 {name:"Lower A",focus:"Quads · Hamstrings · Calves",items:[
  ["Hack squat","A",3,6,10],["Dumbbell Romanian deadlift","B",3,8,12],["Seated leg curl","B",3,10,15],["Leg extension","C",2,10,15],["Standing calf raise","C",3,8,12],["Cable crunch","C",2,10,15]]},
 {name:"Upper B",focus:"Back · Chest · Rear delts · Arms",items:[
  ["Machine chest press","A",3,8,12],["Seated cable row","A",3,8,12],["Assisted pull-up","B",3,6,10],["Reverse pec deck","B",3,12,20],["Dumbbell lateral raise","C",3,12,20],["Cable overhead triceps extension","C",2,10,15],["Preacher curl machine","C",2,10,15]]},
 {name:"Lower B",focus:"Posterior chain · Quads · Glutes",items:[
  ["Smith machine squat","A",3,8,12],["Lying leg curl","A",3,10,15],["Belt squat","B",3,8,12],["Hip abduction machine","B",2,12,20],["Seated calf raise","C",3,10,15],["Hanging knee raise","C",2,10,15]]}
];
function freshState(){return {version:1,nextPlan:0,history:[],current:null,custom:{}}}
let state = loadState(), swapTarget = null;
function loadState(){try{return {...freshState(),...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch(e){return freshState()}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function exerciseInfo(name){return library[name]||state.custom[name]||{muscles:["Other"],group:"Other",kind:"upper",alts:[],sets:3,min:8,max:12,weight:20}}
function makeExercise(name,sets,min,max,superset=""){let info=exerciseInfo(name);return {id:uid(),name,sets:Array.from({length:sets},(_,i)=>({weight:startingWeight(name),reps:"",done:false})),min,max,superset,missCount:0,history:[]}}
function startingWeight(name){let inf=exerciseInfo(name);let prior=allExerciseLogs(name);return prior.length?prior[prior.length-1].nextWeight??prior[prior.length-1].weight:inf.weight}
function createWorkout(index){let p=plans[index];return {id:uid(),planIndex:index,name:p.name,focus:p.focus,date:today(),exercises:p.items.map(([n,ss,s,min,max])=>makeExercise(n,s,min,max,ss)),startedAt:Date.now()}}
function allExerciseLogs(name){return state.history.flatMap(w=>w.exercises.filter(e=>e.name===name).map(e=>({date:w.date,weight:e.sets.length?Math.max(...e.sets.map(s=>+s.weight||0)):0,nextWeight:e.nextWeight,sets:e.sets,min:e.min,max:e.max,missCount:e.missCount||0}))).sort((a,b)=>a.date.localeCompare(b.date))}
function lastLog(name){let a=allExerciseLogs(name);return a[a.length-1]}
function priorWeekLog(name){let a=allExerciseLogs(name);return a[a.length-1]}
function ensureWorkout(){if(!state.current){state.current=createWorkout(state.nextPlan%plans.length);save()}return state.current}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(msg){let el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(showToast.t);showToast.t=setTimeout(()=>el.classList.remove("show"),2300)}
function renderToday(){
 let w=ensureWorkout(),done=w.exercises.filter(e=>e.sets.length&&e.sets.every(s=>s.done)).length;
 document.getElementById("todayDate").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}).toUpperCase();
 document.getElementById("workoutName").textContent=w.name;document.getElementById("sessionMeta").textContent=w.focus;
 document.getElementById("sessionStatus").textContent=done===w.exercises.length?"READY TO FINISH":"IN PROGRESS";
 document.getElementById("progressText").textContent=`${done} of ${w.exercises.length} exercises complete`;
 document.getElementById("progressPct").textContent=Math.round(done/Math.max(1,w.exercises.length)*100)+"%";
 document.getElementById("sessionProgress").style.width=(done/Math.max(1,w.exercises.length)*100)+"%";
 document.getElementById("workoutSubtitle").textContent="Log each set. Your next weight updates automatically.";
 document.getElementById("exerciseList").innerHTML=w.exercises.map((e,i)=>exerciseHTML(e,i)).join("");
}
function exerciseHTML(e,i){
 let info=exerciseInfo(e.name),last=priorWeekLog(e.name),history=last?`Previous session: ${last.sets.map(s=>s.reps||"–").join(" / ")} reps @ ${last.weight} lb`:"No previous session — start conservatively.";
 let hint=progressHint(e);
 let rows=e.sets.map((s,j)=>`<tr><td class="set-number">${j+1}</td><td><input aria-label="${esc(e.name)} set ${j+1} weight in pounds" class="cell-input" type="number" min="0" step="2.5" data-ex="${e.id}" data-set="${j}" data-field="weight" value="${esc(s.weight)}"></td><td><input aria-label="${esc(e.name)} set ${j+1} reps" class="cell-input" type="number" min="0" max="100" inputmode="numeric" data-ex="${e.id}" data-set="${j}" data-field="reps" placeholder="${e.min}–${e.max}" value="${esc(s.reps)}"></td><td><input aria-label="Set ${j+1} complete" class="set-check" type="checkbox" data-ex="${e.id}" data-set="${j}" data-field="done" ${s.done?"checked":""}></td></tr>`).join("");
 return `<article class="exercise-card" data-card="${e.id}"><div class="exercise-head"><div><div class="exercise-title">${esc(e.name)}</div><div class="exercise-tags"><span class="tag">${e.min}–${e.max} REPS</span><span class="tag">${e.sets.length} SETS</span>${e.superset?`<span class="tag superset">SUPERSET ${e.superset}</span>`:""}</div></div><div class="exercise-actions"><button class="mini-btn" data-action="swap" data-id="${e.id}">SWAP</button><button class="mini-btn" data-action="remove" data-id="${e.id}">✕</button></div></div><div class="weight-hint"><span>Suggested working weight</span><strong>${hint.weight} lb · ${hint.label}</strong></div><div class="history-line">${esc(history)}</div><table class="set-table"><thead><tr><th>SET</th><th>WEIGHT (LB)</th><th>REPS</th><th>✓</th></tr></thead><tbody>${rows}</tbody></table><div class="exercise-foot"><button class="add-set" data-action="addset" data-id="${e.id}">＋ ADD SET</button><span class="exercise-complete">${e.sets.every(s=>s.done)?"✓ COMPLETE":`${e.sets.filter(s=>s.done).length}/${e.sets.length} DONE`}</span></div></article>`;
}
function progressHint(e){
 let log=lastLog(e.name),base=log?.nextWeight??log?.weight??startingWeight(e.name);
 if(!log)return {weight:base,label:"STARTING LOAD"};
 let valid=log.sets.filter(s=>s.reps!==""&&+s.reps>0);
 let allTop=valid.length===log.sets.length&&valid.every(s=>+s.reps>=log.max);
 if(allTop)return {weight:round5(base+(exerciseInfo(e.name).kind==="lower"?10:5)),label:"INCREASE NEXT TIME"};
 let missed=valid.length===log.sets.length&&valid.some((s,i)=>+s.reps<(+(log.sets[i]?.reps||0)));
 if(log.missCount>=1&&missed)return {weight:round5(base*.9),label:"−10% RESET"};
 return {weight:base,label:"BUILD REPS"};
}
function findEx(id){return ensureWorkout().exercises.find(e=>e.id===id)}
function updateSet(input){let e=findEx(input.dataset.ex);if(!e)return;let s=e.sets[+input.dataset.set];let f=input.dataset.field;s[f]=f==="done"?input.checked:input.value;save();if(f==="done"){renderToday()}else{let card=input.closest(".exercise-card");let hint=card.querySelector(".weight-hint strong");hint.textContent=progressHint(e).weight+" lb · "+progressHint(e).label}}
function addExercise(name,sets,min,max){let w=ensureWorkout();w.exercises.push(makeExercise(name,sets,min,max,""));save();renderToday()}
function swapExercise(id,name){let w=ensureWorkout(),idx=w.exercises.findIndex(e=>e.id===id);if(idx<0)return;let old=w.exercises[idx],info=exerciseInfo(name);w.exercises[idx]={...makeExercise(name,old.sets.length,old.min,old.max,old.superset),id:old.id};save();closeDialog("swapDialog");renderToday();showToast(`Swapped to ${name}`)}
function closeDialog(id){document.getElementById(id).close()}
function openSwap(id){swapTarget=id;let e=findEx(id),alts=exerciseInfo(e.name).alts||[];document.getElementById("swapOptions").innerHTML=alts.map(n=>`<button class="option-btn" data-swap-name="${esc(n)}"><strong>${esc(n)}</strong><small>Alternative movement</small></button>`).join("")||'<p class="empty">No preset alternatives. Add a custom movement below.</p>';document.getElementById("customExerciseName").value="";document.getElementById("swapDialog").showModal()}
function finishWorkout(){let w=ensureWorkout();let count=w.exercises.reduce((a,e)=>a+e.sets.filter(s=>s.done).length,0);document.getElementById("finishSummary").textContent=`You logged ${count} completed sets across ${w.exercises.length} exercises. Review any unfinished sets before saving.`;document.getElementById("finishDialog").showModal()}
function completeWorkout(){
 let w=ensureWorkout();
 w.exercises.forEach(e=>{
  let prev=lastLog(e.name),oldWeight=prev?.nextWeight??prev?.weight??(+e.sets[0]?.weight||0);
  let valid=e.sets.filter(s=>s.reps!==""&&+s.reps>0);
  let allTop=valid.length===e.sets.length&&valid.every(s=>+s.reps>=e.max);
  let lowerThanPrev=!!prev&&valid.length===e.sets.length&&valid.some((s,i)=>+s.reps<(+(prev.sets[i]?.reps||0)));
  let missCount=lowerThanPrev?(prev.missCount||0)+1:0;
  let nextWeight=oldWeight;
  if(allTop)nextWeight=round5(oldWeight+(exerciseInfo(e.name).kind==="lower"?10:5));
  else if(missCount>=2)nextWeight=round5(oldWeight*.9);
  e.missCount=missCount;e.nextWeight=nextWeight;e.completedAt=new Date().toISOString();
 });
 state.history.push({...w,completedAt:new Date().toISOString()});
 state.nextPlan=(w.planIndex+1)%plans.length;state.current=null;save();closeDialog("finishDialog");renderToday();renderProgress();showToast("Workout saved. Great work.");
}
function renderProgress(){
 let all=state.history,sets=all.flatMap(w=>w.exercises.flatMap(e=>e.sets.filter(s=>s.done).map(s=>({weight:+s.weight||0,reps:+s.reps||0,name:e.name,date:w.date,muscles:exerciseInfo(e.name).muscles}))));
 let total=all.length,volume=sets.length,pr={};sets.forEach(s=>pr[s.name]=Math.max(pr[s.name]||0,s.weight));
 document.getElementById("statGrid").innerHTML=[["WORKOUTS",total,"sessions completed"],["WORKING SETS",volume,"sets logged"],["EXERCISES",Object.keys(pr).length,"movements tracked"],["PERSONAL RECORDS",Object.keys(pr).length,"weight records"]].map(x=>`<div class="stat-card"><div class="stat-label">${x[0]}</div><div class="stat-value">${x[1]}</div><div class="stat-note">${x[2]}</div></div>`).join("");
 let names=[...new Set([...Object.keys(library),...Object.keys(state.custom),...Object.keys(pr)])].filter(n=>all.some(w=>w.exercises.some(e=>e.name===n)));
 let sel=document.getElementById("progressExercise"),current=sel.value;sel.innerHTML=names.map(n=>`<option>${esc(n)}</option>`).join("");if(names.includes(current))sel.value=current;renderChart(sel.value);
 document.getElementById("recordsList").innerHTML=Object.keys(pr).length?Object.entries(pr).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div class="record-row"><div><div class="record-name">${esc(n)}</div><div class="record-sub">Heaviest logged set</div></div><div class="record-value">${v} lb</div></div>`).join(""):'<div class="empty">Your records will appear after your first completed workout.</div>';
 let weekStart=new Date();weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));weekStart.setHours(0,0,0,0);
 let muscles={};all.filter(w=>new Date(w.completedAt||w.date)>=weekStart).forEach(w=>w.exercises.forEach(e=>e.sets.filter(s=>s.done).forEach(()=>exerciseInfo(e.name).muscles.forEach(m=>muscles[m]=(muscles[m]||0)+1))));
 let max=Math.max(1,...Object.values(muscles));document.getElementById("muscleVolume").innerHTML=Object.keys(muscles).length?Object.entries(muscles).sort((a,b)=>b[1]-a[1]).map(([m,v])=>`<div class="volume-row"><div style="flex:1"><div class="record-name">${esc(m)}</div><div class="volume-bar"><span style="width:${v/max*100}%"></span></div></div><div class="record-value">${v}</div></div>`).join(""):'<div class="empty">No completed sets this week yet.</div>';
 document.getElementById("recentSessions").innerHTML=all.length?all.slice().reverse().slice(0,5).map(w=>`<div class="session-row"><div><div class="record-name">${esc(w.name)}</div><div class="record-sub">${new Date(w.date+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}</div></div><div class="record-value">${w.exercises.reduce((a,e)=>a+e.sets.filter(s=>s.done).length,0)} sets</div></div>`).join(""):'<div class="empty">No completed sessions yet.</div>';
}
function renderChart(name){
 let logs=allExerciseLogs(name),el=document.getElementById("progressChart");if(!logs.length){el.innerHTML='<div class="empty">Log this exercise to see your progress line.</div>';return}
 let vals=logs.map(l=>l.weight),min=Math.min(...vals),max=Math.max(...vals);if(min===max){min=Math.max(0,min-10);max+=10}
 let pts=vals.map((v,i)=>`${20+i*(260/Math.max(1,vals.length-1))},${110-(v-min)/(max-min)*85}`).join(" ");
 el.innerHTML=`<svg viewBox="0 0 300 135" role="img" aria-label="Top weight progression chart"><line x1="15" y1="112" x2="285" y2="112" stroke="#354238"/><polyline points="${pts}" fill="none" stroke="#c5f36a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${vals.map((v,i)=>`<circle cx="${20+i*(260/Math.max(1,vals.length-1))}" cy="${110-(v-min)/(max-min)*85}" r="3.5" fill="#c5f36a"/>`).join("")}<text x="15" y="129" fill="#829087" font-size="8">${logs[0].date}</text><text x="285" y="129" text-anchor="end" fill="#829087" font-size="8">${logs[logs.length-1].date}</text><text x="285" y="13" text-anchor="end" fill="#c5f36a" font-size="10">${max} lb</text></svg>`;
}
function backup(){let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`iron-track-backup-${today()}.json`;a.click();URL.revokeObjectURL(url);showToast("Backup exported")}
function restore(file){let r=new FileReader();r.onload=()=>{try{let data=JSON.parse(r.result);if(!data||!Array.isArray(data.history)||typeof data.nextPlan!=="number")throw Error();state={...freshState(),...data};save();renderToday();renderProgress();showToast("Backup restored")}catch(e){showToast("That backup file isn't valid")}};r.readAsText(file)}
function switchView(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.view===id));if(id==="progressView")renderProgress()}
document.addEventListener("click",e=>{
 let tab=e.target.closest("[data-view]");if(tab)switchView(tab.dataset.view);
 let close=e.target.closest("[data-close]");if(close)closeDialog(close.dataset.close);
 let act=e.target.closest("[data-action]");if(act){let id=act.dataset.id,ex=findEx(id),w=ensureWorkout();if(act.dataset.action==="swap")openSwap(id);if(act.dataset.action==="remove"){w.exercises=w.exercises.filter(x=>x.id!==id);save();renderToday()}if(act.dataset.action==="addset"){ex.sets.push({weight:ex.sets.at(-1)?.weight||startingWeight(ex.name),reps:"",done:false});save();renderToday()}}
 let opt=e.target.closest("[data-swap-name]");if(opt)swapExercise(swapTarget,opt.dataset.swapName);
});
document.addEventListener("change",e=>{
 if(e.target.matches("[data-field]"))updateSet(e.target);
 if(e.target.id==="progressExercise")renderChart(e.target.value);
 if(e.target.id==="restoreInput"&&e.target.files[0])restore(e.target.files[0]);
});
document.getElementById("addExerciseBtn").onclick=()=>{let s=document.getElementById("addExerciseSelect");let names=[...new Set([...Object.keys(library),...Object.keys(state.custom)])].sort();s.innerHTML=names.map(n=>`<option>${esc(n)}</option>`).join("");document.getElementById("addDialog").showModal()};
document.getElementById("confirmAddBtn").onclick=()=>{let name=document.getElementById("addExerciseSelect").value,sets=Math.max(1,Math.min(8,+document.getElementById("addSets").value||3)),min=Math.max(1,+document.getElementById("addRepMin").value||8),max=Math.max(min,+document.getElementById("addRepMax").value||12);addExercise(name,sets,min,max);closeDialog("addDialog");showToast("Exercise added")};
document.getElementById("addCustomExerciseBtn").onclick=()=>{let name=document.getElementById("customExerciseName").value.trim();if(!name)return showToast("Enter an exercise name");let old=exerciseInfo(name);state.custom[name]={...old,alts:[]};save();swapExercise(swapTarget,name)};
document.getElementById("finishBtn").onclick=finishWorkout;
document.getElementById("confirmFinishBtn").onclick=completeWorkout;
["backupBtn","backupBtn2"].forEach(id=>document.getElementById(id).onclick=backup);
["restoreBtn","restoreBtn2"].forEach(id=>document.getElementById(id).onclick=()=>document.getElementById("restoreInput").click());
document.getElementById("resetCycleBtn").onclick=()=>{state.current=null;state.nextPlan=0;save();renderToday();showToast("Rotation reset")};
if("serviceWorker" in navigator && location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
renderToday();renderProgress();
