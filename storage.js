'use strict';
/* A snapshot is complete and versioned. The synchronous primary is fast;
 * IndexedDB is a distinct, atomic recovery channel when Web Storage rejects a write.
 * Only confirmed transaction completion marks a snapshot durable. */
class AtelierStore {
 constructor(key,validate,onStatus){this.key=key;this.validate=validate;this.onStatus=onStatus;this.rev=0;this.op=0;this.status='loading';this.backend=null;this.dbPromise=null;this.queue=Promise.resolve();this.latest=null;this.durableRevision=0;this.openError=null;}
 notify(status,backend=this.backend){if(this.status===status&&this.backend===backend)return;this.status=status;this.backend=backend;this.onStatus?.(status,backend)}
 parse(text){try{const value=JSON.parse(text);if(!this.validate(value))return null;const revision=Number.isSafeInteger(value.revision)&&value.revision>=0?value.revision:0;return {text,value,revision}}catch{return null}}
 primary(){try{return this.parse(localStorage.getItem(this.key))}catch{return null}}
 open(){if(this.dbPromise)return this.dbPromise;this.dbPromise=new Promise((resolve,reject)=>{let req,done=false,timer;const fail=e=>{if(done)return;done=true;clearTimeout(timer);reject(e)};try{req=indexedDB.open('chime-atelier-recovery',1)}catch(e){fail(e);return}timer=setTimeout(()=>fail(new Error('storage open timeout')),1800);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('snapshots'))req.result.createObjectStore('snapshots')};req.onblocked=()=>fail(new Error('storage blocked'));req.onerror=()=>fail(req.error||new Error('storage open failed'));req.onsuccess=()=>{const db=req.result;if(done){db.close();return}done=true;clearTimeout(timer);db.onversionchange=()=>{db.close();this.dbPromise=null};db.onclose=()=>{this.dbPromise=null};resolve(db)}
 }).catch(e=>{this.dbPromise=null;throw e});return this.dbPromise}
 async transaction(mode,body){const db=await this.open();return new Promise((resolve,reject)=>{let tx,timer,finished=false,out;const fail=e=>{if(finished)return;finished=true;clearTimeout(timer);reject(e||new Error('storage failed'))};try{try{tx=db.transaction('snapshots',mode,mode==='readwrite'?{durability:'strict'}:undefined)}catch(e){if(!(e instanceof TypeError))throw e;tx=db.transaction('snapshots',mode)}tx.oncomplete=()=>{if(finished)return;finished=true;clearTimeout(timer);resolve(out)};tx.onabort=()=>fail(tx.error||new Error('transaction aborted'));tx.onerror=()=>{/* request errors abort the transaction; completion is decisive */};timer=setTimeout(()=>{try{tx.abort()}catch{}fail(new Error('storage transaction timeout'))},1800);body(tx.objectStore('snapshots'),v=>{out=v})}catch(e){try{tx?.abort()}catch{}fail(e)}})}
 readBackup(){return this.transaction('readonly',(os,set)=>{const r=os.get(this.key);r.onsuccess=()=>set(this.parse(r.result))})}
 writeBackup(record){return this.transaction('readwrite',os=>{os.put(record.text,this.key)})}
 async load(){const primary=this.primary();let backup=null;this.openError=null;try{if(typeof indexedDB!=='undefined')backup=await this.readBackup()}catch(e){this.openError=String(e);this.notify('read-error',null);throw e}
  const best=backup&&(!primary||backup.revision>primary.revision)?backup:primary;this.rev=Math.max(primary?.revision||0,backup?.revision||0);this.durableRevision=this.rev;this.notify('saved',best===backup&&backup?'backup':best?'primary':null);return best?.value||null
 }
 save(value){let record;const op=++this.op;try{const revision=this.rev=Math.max(this.rev+1,Date.now()),text=JSON.stringify({...value,revision});record={text,revision};this.latest=record}catch{this.notify('error');return Promise.resolve(false)}
  try{localStorage.setItem(this.key,record.text);this.durableRevision=Math.max(this.durableRevision,record.revision);this.notify('saved','primary');return Promise.resolve(true)}catch{}
  this.notify('saving');
  // Serialize fallback commits. An older commit cannot clear a newer error.
  const task=this.queue.then(()=>this.writeBackup(record)).then(()=>{this.durableRevision=Math.max(this.durableRevision,record.revision);if(this.op===op&&this.status==='saving')this.notify('saved','backup');return true},()=>{const ok=this.durableRevision>=record.revision;if(this.op===op&&!ok)this.notify('error');return ok});
  this.queue=task.then(()=>{});return task
 }
 // A last synchronous attempt on pagehide. Never replace newer durable state
 // with an older snapshot; the normal save method sets latest in order.
 flushPrimary(){if(!this.latest||!['saving','error'].includes(this.status))return false;try{localStorage.setItem(this.key,this.latest.text);this.durableRevision=Math.max(this.durableRevision,this.latest.revision);this.notify('saved','primary');return true}catch{return false}}
}
