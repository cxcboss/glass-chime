'use strict';
/* Simulation: input actions/geometry, persistence, timing and rules. The renderer cannot decide a win. */
const W=390,H=720,TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,lerp=(a,b,rate,dt)=>mix(a,b,1-Math.exp(-rate*dt));
const COLORS=[['#caffee','#299f98','#144b56'],['#e9d7ff','#9d78bd','#493f73'],['#ffe5a6','#d39446','#8a4332'],['#ffb8a4','#c86d72','#7b394d'],['#d9e8ff','#6a9bc8','#2e487c'],['#cdeca0','#75ac56','#275f49']];
const raw=[
 {name:'月湾',note:'初作',mode:'direct',orders:[['圆月',64,96,.13,0,523.25],['长雨',52,120,.13,1,659.25],['晚霞',75,75,.13,2,783.99]],scores:[[0,1,2,1,0],[2,1,0,1,2,2,0]],beats:[.42,.42,.76,.42,.42,.76]},
 {name:'潮汐',note:'余温塑形',mode:'shape',orders:[['深海',56,119,.13,4,587.33],['苔痕',70,91,.13,5,698.46],['流萤',50,134,.13,2,880]],scores:[[0,2,1,0,1,2],[1,0,1,2,0,2,1,0]],beats:[.44,.66,.44,.44,.66,.44,.82]},
 {name:'天光',note:'口颈·合奏',mode:'neck',orders:[['晨露',57,112,.30,4,554.37],['樱云',75,79,.19,3,659.25],['金羽',53,133,.07,2,830.61]],scores:[[0,2,2,1,0,1,2],[2,1,0,2,0,1,1,2,0]],beats:[.43,.43,.76,.43,.65,.43,.43,.82]}
];
const BOOK=raw.map((v,ci)=>({...v,orders:v.orders.map((o,i)=>({name:o[0],r:o[1],h:o[2],neck:o[3],color:o[4],colors:COLORS[o[4]],fr:o[5],pat:i,note:['I','II','III'][i],ci,i}))}));
const SAVEKEY='chime-atelier-v3';
const P={phase:'ready',chapter:0,level:0,items:[],albums:[],r:22,h:58,neck:.13,v:0,drag:0,dx:0,held:0,age:0,t:0,heat:.9,base:null,miss:'',id:null,startY:0,startX:0,shock:0,sparks:[],failures:0,history:[],entered:false,ripple:0,quality:false,song:0,step:0,wrong:0,beatHits:0,beatTotal:0,beatMarks:[],lastStrike:null,flash:null,preview:null,strumLast:-1,rate:.0,lastSaveError:false,saveStatus:'loading',saveBackend:null,loading:true,transitioning:false,muted:false,returnDraft:null};
const chapter=()=>BOOK[P.chapter], q=()=>chapter().orders[P.level], shapeMode=()=>chapter().mode!=='direct';
function shapeVolume(r,h,n){return r*r*h*(1+.42*n)}
function targetRough(){const goal=q(),mass=shapeVolume(goal.r,goal.h,goal.neck);let a=30,b=100;for(let i=0;i<14;i++){const m=(a+b)/2;if(shapeVolume(m,58+(m-22)*.88,.13)<mass)a=m;else b=m}let r=(a+b)/2;return {r,h:58+(r-22)*.88,neck:.13}}
function goal(){if(shapeMode()&&['ready','blow','fail'].includes(P.phase)&&!P.base)return targetRough();return q()}
function errors(target=goal()){return {dr:P.r/target.r-1,dh:P.h/target.h-1,dn:P.neck-target.neck,dV:shapeVolume(P.r,P.h,P.neck)/shapeVolume(target.r,target.h,target.neck)-1}}
function matches(){const e=errors();if(P.phase==='blow'&&shapeMode())return Math.abs(e.dV)<.15&&Math.abs(e.dr)<.09;let rr=P.chapter===0?.13:.073,hh=P.chapter===0?.145:.082;return Math.abs(e.dr)<rr&&Math.abs(e.dh)<hh&&(P.chapter!==2||Math.abs(e.dn)<.035)}
function tell(t){window.updateA11y?.(t)}
function setPhase(s){P.phase=s;P.age=0;P.entered=false;P.history.push({phase:s,chapter:P.chapter,level:P.level,at:Math.round(performance.now()),r:+P.r.toFixed(2),h:+P.h.toFixed(2),neck:+P.neck.toFixed(3)});if(P.history.length>120)P.history.shift();window.updateHud?.(true)}
function feedback(pattern){try{if(navigator.vibrate&&!reduce)navigator.vibrate(pattern)}catch{}}
function spark(x,y,colors,num=10){if(reduce||P.quality)num=Math.ceil(num/4);for(let i=0;i<num;i++){let a=(i*.6180339+(P.t%1)*.21)*TAU,v=20+(i*73)%55;P.sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-19,life:.35+(i%5)*.09,age:0,c:colors[i%colors.length],s:i%4===0?2.3:1.2})}}
function resetGlass(){P.r=22;P.h=58;P.neck=.13;P.v=0;P.drag=0;P.dx=0;P.held=0;P.heat=.92;P.shock=0;P.id=null;P.base=null;P.miss='';setPhase('ready')}
function validItem(b,ci,i){let a=BOOK[ci]?.orders[i];if(!a||!b||![b.r,b.h,b.neck,b.fr,b.grade].every(Number.isFinite)||b.r<15||b.r>120||b.h<22||b.h>220||b.neck<.035||b.neck>.43||b.fr<150||b.fr>2000||b.grade<1||b.grade>3)return null;return {...a,r:b.r,h:b.h,neck:b.neck,fr:b.fr,grade:b.grade,kick:0}}
function compact(b){return {r:b.r,h:b.h,neck:b.neck,fr:b.fr,grade:b.grade}}
function safeMarks(v){return Array.isArray(v)?v.slice(0,12).map(x=>['hit','early','late','free','start'].includes(x)?x:'free'):[]}
function signature(ci,items){return JSON.stringify([ci,...items.map(b=>[b.r,b.h,b.neck,b.fr,b.grade])])}
function runStats(a){return {grade:clamp(Math.round(a?.grade)||1,1,9),wrong:clamp(Math.round(a?.wrong)||0,0,999),beatHits:clamp(Math.round(a?.beatHits)||0,0,99),beatTotal:clamp(Math.round(a?.beatTotal)||0,0,99),beatMarks:safeMarks(a?.beatMarks),reward:clamp(Math.round(a?.reward)||1,1,3),time:Number(a?.time)||0}}
function recordRank(a){return (a.reward||1)*100000+(a.grade||0)*1000+(a.beatHits||0)*10-Math.min(99,a.wrong||0)}
function albumRecord(a){if(!BOOK[a?.chapter]||!Array.isArray(a.items)||a.items.length!==3)return null;let items=a.items.map((b,i)=>validItem(b,a.chapter,i));if(items.some(x=>!x))return null;const run=runStats(a),runs=(Array.isArray(a.runs)&&a.runs.length?a.runs.map(runStats):[run]).sort((x,y)=>x.time-y.time),recent=runStats(a.recent||runs.at(-1)||run);
 return{chapter:a.chapter,items,...run,signature:signature(a.chapter,items),runs:runs.slice(-60),recent,attemptCount:Math.max(runs.length,Math.round(a.attemptCount)||1),firstAt:Number(a.firstAt)||Math.min(run.time,...runs.map(z=>z.time)),lastAt:Number(a.lastAt)||recent.time,best:false}
}
function addAlbum(rec){const i=P.albums.findIndex(a=>a.signature===rec.signature);if(i<0){P.albums.push(rec);return rec}const current=P.albums[i],best=recordRank(rec)>recordRank(current)?runStats(rec):runStats(current),recent=rec.lastAt>=current.lastAt?rec.recent:current.recent;
 Object.assign(current,best,{runs:[...current.runs,...rec.runs].sort((x,y)=>x.time-y.time).slice(-60),recent,attemptCount:current.attemptCount+rec.attemptCount,firstAt:Math.min(current.firstAt,rec.firstAt),lastAt:Math.max(current.lastAt,rec.lastAt)});return current
}
function rankAlbums(){P.albums.sort((a,b)=>b.lastAt-a.lastAt);const best={};for(const a of P.albums){a.best=false;if(!best[a.chapter]||recordRank(a)>recordRank(best[a.chapter]))best[a.chapter]=a}for(const a of Object.values(best))a.best=true}
function packAlbum(a){return{chapter:a.chapter,items:a.items.map(compact),...runStats(a),best:a.best,runs:a.runs,recent:a.recent,attemptCount:a.attemptCount,firstAt:a.firstAt,lastAt:a.lastAt}}
function captureRun(){const complete=P.items.length===3,phase=['play','done'].includes(P.phase)?P.phase:complete?'play':'ready',trim=P.base&&['trim','trim-ready','trim-fail'].includes(P.phase)?{base:{...P.base},r:P.r,h:P.h,neck:P.neck}:null;
 return{chapter:P.chapter,items:P.items.map(compact),phase:phase==='done'?'play':phase,done:phase==='done',trim,song:phase==='play'||phase==='done'?P.song:0,step:phase==='play'||phase==='done'?P.step:0,wrong:P.wrong,beatHits:P.beatHits,beatTotal:P.beatTotal,beatMarks:P.beatMarks.slice(),failures:P.failures}
}
function readRun(d){if(!d||!Number.isInteger(d.chapter)||!BOOK[d.chapter]||!Array.isArray(d.items)||d.items.length>3)return null;const by=d.items.map((b,i)=>validItem(b,d.chapter,i));if(by.some(x=>!x))return null;
 const a={chapter:d.chapter,items:by.map(compact),phase:by.length===3?'play':'ready',done:!!d.done&&by.length===3,trim:null,song:clamp(Math.round(d.song)||0,0,1),step:0,wrong:clamp(Math.round(d.wrong)||0,0,999),beatHits:clamp(Math.round(d.beatHits)||0,0,99),beatTotal:clamp(Math.round(d.beatTotal)||0,0,99),beatMarks:safeMarks(d.beatMarks),failures:clamp(Math.round(d.failures)||0,0,9999)};
 a.step=clamp(Math.round(d.step)||0,0,BOOK[a.chapter].scores[a.song].length);
 if(by.length<3&&d.trim&&BOOK[a.chapter].mode!=='direct'){const f=d.trim,b=f.base,ns=[f.r,f.h,f.neck,b?.r,b?.h,b?.neck,b?.vol];if(ns.every(Number.isFinite)&&f.r>20&&f.r<110&&f.h>30&&f.h<180&&f.neck>=.045&&f.neck<=.4&&b.vol>20000&&b.vol<1800000&&Math.abs(shapeVolume(f.r,f.h,f.neck)/b.vol-1)<.20)a.trim={base:{r:b.r,h:b.h,neck:b.neck,vol:b.vol,startH:f.h,startNeck:f.neck},r:f.r,h:f.h,neck:f.neck}}
 return a
}
function applyRun(raw){const a=readRun(raw);if(!a)return false;P.chapter=a.chapter;P.items=a.items.map((b,i)=>validItem(b,a.chapter,i));P.level=Math.min(2,P.items.length);P.phase=P.items.length===3?(a.done?'done':'play'):a.trim?'trim-ready':'ready';P.song=a.song;P.step=a.step;P.wrong=a.wrong;P.beatHits=a.beatHits;P.beatTotal=a.beatTotal;P.beatMarks=a.beatMarks;P.failures=a.failures;P.lastStrike=null;P.base=a.trim?.base||null;P.r=a.trim?.r??22;P.h=a.trim?.h??58;P.neck=a.trim?.neck??.13;P.v=0;P.drag=0;P.dx=0;P.held=0;P.heat=.9;P.id=null;P.age=0;P.miss='';P.preview=null;P.flash=null;P.sparks=[];P.shock=0;P.ripple=0;P.entered=false;P.strumLast=-1;
 if(P.phase==='play'&&P.step>=BOOK[P.chapter].scores[P.song].length){if(P.song===0){P.song=1;P.step=0}else P.phase='done'}return true}
function validSnapshot(d){return !!d&&d.v===3&&!!readRun(d)}
const persistence=new AtelierStore(SAVEKEY,validSnapshot,(status,backend)=>{P.saveStatus=status;P.saveBackend=backend;P.lastSaveError=status==='error';window.updateSaveNotice?.()});
function snapshot(run=captureRun(),draft=P.returnDraft){return {v:3,...run,albums:P.albums.map(packAlbum),quality:P.quality,muted:P.muted,returnDraft:draft}}
function checkpoint(){if(P.loading||P.transitioning)return Promise.resolve(false);return persistence.save(snapshot())}
function retrySave(){if(!P.loading&&!P.transitioning)return checkpoint();return Promise.resolve(false)}
async function restore(){let d;try{d=await persistence.load()}catch{return false}if(d&&applyRun(d)){P.quality=!!d.quality;P.muted=typeof d.muted==='boolean'?d.muted:null;P.returnDraft=readRun(d.returnDraft);if(P.returnDraft&&JSON.stringify(readRun(d))===JSON.stringify(P.returnDraft))P.returnDraft=null;P.albums=[];for(const a of (Array.isArray(d.albums)?d.albums:[])){const rec=albumRecord(a);if(rec)addAlbum(rec)}rankAlbums()}else P.muted=null;P.loading=false;return true}
async function commitTransition(run,draft,after){
 if(P.loading||P.transitioning||P.id!==null||!readRun(run))return false;
 P.transitioning=true;window.updateSaveNotice?.();const ok=await persistence.save(snapshot(run,draft));
 if(ok){P.returnDraft=draft;applyRun(run)}
 else{
  // A rejected candidate never overwrites the live draft on retry or pagehide.
  // It is not durable; replace the pending payload with the exact live state.
  persistence.latest=null;tell('进度未保存');
 }
 P.transitioning=false;window.updateSaveNotice?.();window.updateHud?.(true);
 if(ok){sound.stopPuff();sound.stopPreview?.();window.repaintScene?.();after?.()}
 return ok
}
function playNote(b,power=.82){if(!b)return;b.kick=Math.min(1.45,(b.kick||0)*.45+1);b.struckAt=P.t;sound.bell(b.fr,b.color,power,0,{neck:b.neck,r:b.r,h:b.h});feedback(8)}
function finalSlots(){return [{x:82,y:230},{x:195,y:207},{x:307,y:239}]}
function noteAt(x,y){if(y<179||y>407)return -1;return clamp(Math.floor((x-26)/113),0,2)}
function resultMetrics(){const grade=P.items.reduce((s,b)=>s+b.grade,0),total=chapter().beats.length,ratio=P.beatHits/Math.max(1,total),reward=grade>=6?(grade>=8||ratio>=.70?3:2):1;return{grade,total,ratio,reward}}
function recordAlbum(){let {grade,reward,total}=resultMetrics();const record=albumRecord({chapter:P.chapter,items:P.items.map(compact),grade,wrong:P.wrong,beatHits:P.beatHits,beatTotal:total,beatMarks:P.beatMarks.slice(),reward,time:Date.now()});if(record)addAlbum(record);rankAlbums();checkpoint()}
function strum(i){if(i<0)return;playNote(P.items[i],.87);const s=finalSlots()[i];spark(s.x,s.y+P.items[i].h*.7,[P.items[i].colors[0],'#fff4ba'],8);if(P.phase!=='play'||P.preview)return;const seq=chapter().scores[P.song];const ok=i===seq[P.step];P.flash={ok,i,at:P.t,beat:false};if(ok){if(P.song===1){let mark='start';if(P.step>0){P.beatTotal++;const beat=chapter().beats[P.step-1],delta=P.lastStrike===null?null:performance.now()/1000-P.lastStrike-beat;mark=delta===null?'free':Math.abs(delta)<.20?'hit':delta<0?'early':'late';if(mark==='hit'){P.beatHits++;P.flash.beat=true;spark(s.x,405,['#fde0a5','#fff3bc'],9)}P.flash.mark=mark;P.flash.delta=delta;tell(mark==='hit'?'拍准':mark==='early'?'偏早':mark==='late'?'偏晚':'自由演奏')}P.beatMarks[P.step]=mark;if(mark==='hit'){let combo=0;for(let k=P.step;k>=0&&P.beatMarks[k]==='hit';k--)combo++;P.flash.combo=combo;if(combo>=3){spark(s.x,402,['#f2d3a2','#eaf4c5'],12);feedback([6,18,6])}}}P.lastStrike=performance.now()/1000;P.step++;if(P.step===seq.length){if(P.song===0){P.song=1;P.step=0;P.lastStrike=null;P.beatMarks=[];P.ripple=1;checkpoint();tell('第二段旋律')}else{P.phase='done';P.age=0;recordAlbum();P.ripple=1;tell(chapter().name+'完成，收藏了亲手做的风铃');sound.finish?.();window.updateHud?.(true)}}else checkpoint()}else{P.wrong++;checkpoint();tell('再试当前音')}}
function begin(x,y,id){sound.start();if(P.id!==null||P.loading||P.transitioning)return false;
 if(P.phase==='play'||P.phase==='done'){if(noteAt(x,y)>=0){P.id=id;P.strumLast=noteAt(x,y);strum(P.strumLast);return true}return false}
 if(y<126||y>697)return false;
 if(P.phase==='fail')resetGlass();else if(P.phase==='trim-fail'){P.miss='';setPhase('trim-ready')}
 if(P.phase!=='ready'&&P.phase!=='trim-ready')return false;
 P.id=id;P.startY=y;P.startX=x;P.drag=0;P.dx=0;P.held=0;
 if(P.phase==='ready'){setPhase('blow');sound.tap();sound.puff();tell('正在吹制');feedback(7)}
 else{P.base.startH=P.h;P.base.startNeck=P.neck;setPhase('trim');sound.tap();sound.puff(true);P.heat=Math.max(.57,P.heat);tell(P.chapter===2?'上下拉形，左右调整口颈':'余温塑形');feedback(7)}
 return true;
}
function move(x,y,id){if(id!==P.id)return;
 if(P.phase==='blow'){if(!shapeMode())P.drag=clamp((y-P.startY)*.82,-62,83)}
 else if(P.phase==='trim'){P.drag=clamp((y-P.startY)*.84,-105,105);P.dx=clamp((x-P.startX)*.0028,-.40,.40)}
 else if(P.phase==='play'||P.phase==='done'){const j=noteAt(x,y);if(P.strumLast!==j){if(j>=0)strum(j);P.strumLast=j}}}
function actionableHeightError(e,trim=false){if(trim||shapeMode()||Math.abs(e.dr)<.13)return e.dh;const a=q();return Math.max(35,58+(a.r-22)*.88+P.drag)/a.h-1}
function mismatchCue(e,trim=false){const rt=P.chapter===0?.13:.073,ht=P.chapter===0?.145:.082;let out=[];
 if(trim&&P.chapter===2&&Math.abs(e.dn)>=.035)out.push(e.dn<0?'口颈向右开':'口颈向左收');
 const independentHeight=actionableHeightError(e,trim);if(Math.abs(independentHeight)>=ht)out.push(independentHeight<0?'向下拉长':'向上收短');
 if(!trim&&Math.abs(e.dr)>=rt)out.unshift(e.dr<0?'气不足':'气太多');
 return out.join(' · ')||'再微调轮廓'
}
function missAndReset(){const e=errors();P.failures++;P.miss=shapeMode()&&P.phase==='blow'?(e.dV<0?'还需一点空气':'空气太多'):mismatchCue(e);P.shock=1.0;setPhase('fail');sound.fail(e.dr>0);feedback([9,25,9]);spark(195,320,q().colors,10);checkpoint();tell(P.miss)}
function finishGlass(){let a=q(),e=errors(a),err=Math.hypot(e.dr,e.dh,e.dn*.8);let influence=.88*Math.log(a.r/P.r)+.37*Math.log(a.h/P.h)+.46*(a.neck-P.neck);let fr=a.fr*Math.exp(.24*influence);let b={...a,r:P.r,h:P.h,neck:P.neck,fr,kick:1,grade:err<.041?3:err<.102?2:1};P.items.push(b);setPhase('cool');P.shock=.8;playNote(b,1);spark(195,217+Math.min(172,P.h*1.28),[a.colors[0],'#ffe5a3','#f7f4db'],24);feedback([8,20,12]);checkpoint();tell(a.name+'成形')}
function stop(id,cancel=false){if(P.id!==id)return;P.id=null;if(P.phase==='play'||P.phase==='done'){P.strumLast=-1;return}if(!['blow','trim'].includes(P.phase))return;sound.stopPuff();
 if(cancel){if(P.base){P.h=P.base.startH||P.base.h;P.neck=P.base.startNeck??.13;P.r=Math.sqrt(P.base.vol/(P.h*(1+.42*P.neck)));setPhase('trim-ready');checkpoint()}else resetGlass();tell('制作已暂停');return}
 if(P.phase==='blow'){
 if(!matches()){missAndReset();return}
 if(shapeMode()){P.base={r:P.r,h:P.h,neck:P.neck,vol:shapeVolume(P.r,P.h,P.neck),startH:P.h,startNeck:P.neck};P.heat=1;P.shock=.7;setPhase('trim-ready');checkpoint();sound.tap();feedback(12);tell('软坯就绪');return}
 }else if(!matches()){
 const e=errors(q()),unreachable=Math.abs(P.base.vol/shapeVolume(q().r,q().h,q().neck)-1)>.12;
 P.failures++;P.miss=unreachable?'重吹更合适':mismatchCue(e,true);
 setPhase('trim-fail');checkpoint();sound.fail(false);feedback(9);tell(P.miss);return}
 finishGlass();
}
async function advanceChapter(next){
 const run={chapter:next,items:[],phase:'ready',done:false,trim:null,song:0,step:0,wrong:0,beatHits:0,beatTotal:0,beatMarks:[],failures:0};
 return commitTransition(run,P.returnDraft,()=>tell(chapter().name))
}
function canReplay(){return P.id===null&&!P.loading&&!P.transitioning}
async function replayAlbum(rec,preserve=true){if(!canReplay()||!rec||rec.items.length!==3)return false;const same=P.phase==='done'&&P.chapter===rec.chapter&&signature(P.chapter,P.items)===signature(rec.chapter,rec.items);
 const draft=preserve&&!P.returnDraft&&!same?captureRun():P.returnDraft;
 const run={chapter:rec.chapter,items:rec.items.map(compact),phase:'play',done:false,trim:null,song:0,step:0,wrong:0,beatHits:0,beatTotal:0,beatMarks:[],failures:0};
 return commitTransition(run,draft,()=>tell('重演'+chapter().name))
}
async function returnToDraft(){if(!P.returnDraft||!readRun(P.returnDraft))return false;return commitTransition(P.returnDraft,null,()=>tell('返回工坊'))}
function previewSong(){if(P.phase!=='play'||P.preview||P.transitioning||P.loading)return;sound.start();const seq=[...chapter().scores[P.song]].slice(P.step),times=[0];for(let i=1;i<seq.length;i++)times.push(times[i-1]+(P.song===1?chapter().beats[P.step+i-1]:.48));P.preview={start:performance.now()/1000,seq,times,last:-1};sound.schedulePreview?.(seq.map(i=>P.items[i]),times);P.lastStrike=null;P.ripple=1;window.updateHud?.(true)}
function update(dt){P.t+=dt;P.age+=dt;P.shock=lerp(P.shock,0,5.8,dt);P.ripple=Math.max(0,P.ripple-dt*1.1);for(const b of P.items)b.kick=lerp(b.kick||0,0,3,dt);
 if(P.phase==='blow'){
  P.held+=dt;P.v=lerp(P.v,(34+6*Math.min(1,P.held))*Math.sqrt(44/(P.r+15)),6,dt);P.r+=P.v*dt;let h=58+(P.r-22)*.88+P.drag;P.h=lerp(P.h,Math.max(35,h),14,dt);P.heat=clamp(.18+(P.r-22)/80,.18,1);sound.breathAt(P.heat);let ok=matches();if(ok&&!P.entered){P.entered=true;sound.ready?.(q().fr);feedback(6)}if(!ok)P.entered=false;if(P.r>goal().r*1.35){const id=P.id;stop(id)}
 }else if(P.phase==='trim'){
  P.held+=dt;P.heat=Math.max(.48,1-P.held*.09);const n=P.chapter===2?clamp(P.base.startNeck+P.dx,.045,.40):.13;P.neck=lerp(P.neck,n,12+11*P.heat,dt);
  P.h=lerp(P.h,clamp(P.base.startH+P.drag,48,156),11+9*P.heat,dt);P.r=lerp(P.r,Math.sqrt(P.base.vol/(P.h*(1+.42*P.neck))),22,dt);
  sound.breathAt(P.heat*.5);let ok=matches();if(ok&&!P.entered){P.entered=true;sound.ready?.(q().fr);feedback(6)}if(!ok)P.entered=false;
 }else if(P.phase==='cool'&&P.age>1.30){if(P.level<2){P.level++;resetGlass()}else{P.song=0;P.step=0;P.wrong=0;P.beatHits=0;P.beatTotal=0;P.beatMarks=[];P.lastStrike=null;setPhase('play');checkpoint();P.ripple=.5;tell('风铃齐了，依次拨响图示')}}
 if(P.preview){const elapsed=performance.now()/1000-P.preview.start;let j=0;while(j+1<P.preview.times.length&&P.preview.times[j+1]<=elapsed)j++;if(j!==P.preview.last&&j<P.preview.seq.length){P.preview.last=j;const a=P.items[P.preview.seq[j]];a.kick=Math.min(1.3,(a.kick||0)*.4+1);a.struckAt=P.t;feedback(6)}if(elapsed>P.preview.times.at(-1)+.76){P.preview=null;P.lastStrike=null;window.updateHud?.(true)}}
 for(const s of P.sparks){s.age+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=44*dt}P.sparks=P.sparks.filter(s=>s.age<s.life)
}
