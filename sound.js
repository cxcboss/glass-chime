/* All sounds are synthesized in the local AudioContext; no samples, analytics or network. */
class ChimeSound{
 constructor(){this.ctx=null;this.breath=null;this.muted=false;try{this.muted=localStorage.getItem('bellMute')==='1'}catch{}this.events=[];this.voices=new Set();this.previewVoices=new Set()}
 start(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A({latencyHint:'interactive'});this.master=this.ctx.createGain();this.master.gain.value=.55;this.lim=this.ctx.createDynamicsCompressor();this.lim.threshold.value=-14;this.lim.ratio.value=5;this.master.connect(this.lim);this.out=this.ctx.createGain();this.out.gain.value=this.muted?0:1;this.lim.connect(this.out);this.out.connect(this.ctx.destination);this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate);let seed=76251,prev=0;const ch=this.noise.getChannelData(0);for(let i=0;i<ch.length;i++){seed=(1664525*seed+1013904223)>>>0;prev=.18*prev+.82*(seed/2147483648-1);ch[i]=prev}}
 if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})}
 trace(name,d={}){this.events.push({kind:name,at:performance.now(),...d});if(this.events.length>100)this.events.shift()}
 mute(){this.start();this.muted=!this.muted;if(this.out){const t=this.ctx.currentTime,g=this.out.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(this.muted?0:1,t+.011);if(this.muted){this.stopPuff();for(const v of this.voices){try{v.stop(t+.012)}catch{}}}}
 this.trace('mute',{muted:this.muted})}
 tone(f,t,d,amp,type='sine',bend=0,group=null){if(!this.ctx||this.muted)return;let c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(bend)o.frequency.exponentialRampToValueAtTime(Math.max(25,f+bend),t+d*.55);g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,amp),t+.004);g.gain.exponentialRampToValueAtTime(.00001,t+d);o.connect(g);g.connect(this.master);this.voices.add(o);if(group)group.add(o);o.start(t);o.stop(t+d+.02);o.onended=()=>{this.voices.delete(o);if(group)group.delete(o);o.disconnect();g.disconnect()}}
 puff(trim=false){if(!this.ctx||this.breath||this.muted)return;const c=this.ctx,s=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain();filter.type='bandpass';filter.frequency.value=trim?330:480;filter.Q.value=.78;s.buffer=this.noise;s.loop=true;s.connect(filter);filter.connect(g);g.connect(this.master);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.linearRampToValueAtTime(trim?.035:.065,c.currentTime+.09);s.start();this.breath={s,filter,g,trim};this.trace('bellows')}
 breathAt(a){if(!this.breath)return;let t=this.ctx.currentTime;this.breath.filter.frequency.setTargetAtTime((this.breath.trim?250:380)+330*a,t,.08);this.breath.g.gain.setTargetAtTime((this.breath.trim?.04:.062)+.026*a,t,.08)}
 stopPuff(){if(!this.breath)return;const {s,g,filter}=this.breath;this.breath=null;const t=this.ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(.00001,t,.025);s.stop(t+.16);s.onended=()=>{s.disconnect();g.disconnect();filter.disconnect()}}
 tap(){if(!this.ctx)return;let t=this.ctx.currentTime;this.tone(210,t,.07,.12,'triangle',-90);this.tone(550,t,.035,.028)}
 fail(big){if(!this.ctx)return;this.trace(big?'soft-pop':'soft-fold');let t=this.ctx.currentTime;this.tone(big?270:195,t,.22,.16,'sine',big?-170:-84);this.tone(big?840:455,t,.10,.039,'triangle',-200);this.tone(100,t+.04,.19,.05)}
 ready(f){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(f*.50,t,.20,.045,'sine');this.tone(f,t+.022,.21,.036,'sine')}
 finish(){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(262,t,.65,.06);this.tone(392,t+.10,.9,.04)}
 stopPreview(){for(const v of this.previewVoices){try{v.stop((this.ctx?.currentTime||0)+.008)}catch{}}}
 schedulePreview(notes,times){this.start();this.stopPreview();for(let i=0;i<notes.length;i++){const a=notes[i];if(a)this.bell(a.fr,a.color,.65,times[i],a,this.previewVoices)}}
 suspendWind(){this.stopPuff();this.stopPreview()}
 bell(f,tint=0,power=1,time=0,s=null,group=null){if(!this.ctx)return;const t=this.ctx.currentTime+time,neck=s?.neck??.13,r=s?.r??64,h=s?.h??96,ratio=h/(r*2),neckFactor=(neck-.13),body=Math.max(.86,Math.min(1.18,ratio/.75));this.trace('glass-note',{hz:+f.toFixed(2),time,power,r,h,neck,muted:this.muted});
 // Timbre and fundamental both respond to shape: shallow bells speak brighter,
 // narrowed neck adds slightly slower decay; frequencies avoid harsh clicks.
 const modes=[[1,2.85*body,.27],[2.45+.125*ratio+.18*neckFactor,1.64*body,.074],[3.88+.16*ratio,1.05,.035],[5.43+.18*neckFactor,.5,.014],[1.0035,1.9,.028]];
 for(const [m,d,a] of modes){let hz=m*f;if(hz<7600)this.tone(hz,t,d,a*power,'sine',0,group)}
 this.tone(96,t,.095,.027*power,'triangle',-23,group);this.tone(Math.min(2700,f*3.15),t,.054,.012*power,'sine',0,group);
 }
}
