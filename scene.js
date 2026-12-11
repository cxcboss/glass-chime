const path=(d,c,s,w)=>{let p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}},circ=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},ellipse=(x,y,rx,ry,c,stroke,w=1)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);if(c){g.fillStyle=c;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}},line=(x,y,X,Y,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
function rect(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function grad(x,y,X,Y,st){let c=g.createLinearGradient(x,y,X,Y);for(const [p,v] of st)c.addColorStop(p,v);return c}
function radial(x,y,r,st){let c=g.createRadialGradient(x,y,0,x,y,r);for(const [p,v] of st)c.addColorStop(p,v);return c}
function label(str,x,y,size,clr='#f4e9c5',weight=500,face='sans-serif',align='center'){if(sz<.72)size=Math.max(size,10/sz);g.fillStyle=clr;g.font=weight+' '+size+'px '+face;g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y)}
function mountain(points,fill){g.fillStyle=fill;g.beginPath();g.moveTo(-6,415);for(const c of points)g.lineTo(c[0],c[1]);g.lineTo(396,415);g.closePath();g.fill()}
function drawScene(){
 rect(-5,-5,400,730,grad(0,0,0,720,[[0,'#122931'],[.59,'#243a3c'],[1,'#152c31']]));
 // The workbench opens directly onto a half-moon bay. Window stays crisp behind the glass.
 g.save();g.beginPath();g.moveTo(37,422);g.lineTo(37,192);g.bezierCurveTo(37,121,103,92,192,92);g.bezierCurveTo(288,92,353,126,353,195);g.lineTo(353,422);g.closePath();
 const sky=[[[0,'#193d50'],[.43,'#468493'],[.8,'#8fb3a3'],[1,'#d7bb8a']],[[0,'#264967'],[.43,'#4d809c'],[.8,'#92a9a7'],[1,'#dbc6a4']],[[0,'#675a80'],[.43,'#a79492'],[.8,'#debf9f'],[1,'#f2cb98']]][P.chapter];
 g.fillStyle=grad(0,90,0,428,sky);g.fill();g.clip();
 if(P.chapter===2){circ(280,207,40,'#edc992');for(let i=0;i<4;i++){let x=284+i*8,y=224+i*9;line(x-48,y,x+33,y,'rgba(252,222,176,.25)',1.4)}}else{g.save();g.translate(P.chapter===1?268:284,P.chapter===1?165:171);g.scale(P.chapter===1?.89:1,P.chapter===1?.89:1);if(P.chapter===1)g.scale(-1,1);g.rotate(-.15);path('M -12.3 -33.8 A 36 36 0 1 0 34.7 9.5 A 32 32 0 0 1 -12.3 -33.8 Z','#e8c691');g.restore();for(let i=0;i<48;i++){let x=36+(i*137.1%320),y=91+(i*51.77%117);circ(x,y,(i%4===0?1.15:.65),'rgba(247,239,206,.71)')}}
 if(P.chapter===0){
 mountain([[0,315],[60,259],[88,275],[123,217],[155,248],[182,230],[201,254],[239,227],[264,248],[291,213],[334,261],[383,226],[395,253]],'#668e91');
 mountain([[0,335],[55,300],[92,311],[125,285],[154,301],[202,276],[231,294],[275,259],[300,276],[350,264],[399,289]],'#477780');
 mountain([[0,350],[45,327],[71,334],[101,316],[139,331],[167,315],[211,338],[245,323],[266,318],[318,293],[351,306],[396,281]],'#31595e');
 rect(0,346,390,77,grad(0,346,0,424,[[0,'#769e98'],[1,'#395e62']]));for(let i=0;i<38;i++){let X=(i*91.3)%383,Y=350+(i*29.7)%61;line(X,Y,X+7+(i*13.2%32),Y,'rgba(225,217,169,.18)',.7)}
 // Little waterfront houses in silhouette.
 for(let i=0;i<6;i++){let X=285+i*12.3,Y=333+(i%3)*2;rect(X,Y,10,12,'#35585b');path('M '+(X-2)+' '+Y+' l 7 -5 7 5 Z','#294e52');rect(X+3,Y+4,2,3,'#e1bc82')}
 for(let i=0;i<11;i++){let X=31+i*5.5,Y=322+10*Math.sin(i*1.5);path('M '+X+' 353 l 1 -'+(353-Y)+' l 1 '+(353-Y)+' Z','#345d5c');ellipse(X,Y,4,2,'#466b64')}

 // Reflected crescent flecks in the still inlet.
 for(let i=0;i<12;i++){let X=283+Math.sin(i*2.2)*8,Y=350+i*5.5;line(X-(8+i*1.4),Y,X+(8+i*1.4),Y,'rgba(241,213,150,'+(.26-i*.012)+')',.8)}
 }else if(P.chapter===1){
 // Ocean headland and lighthouse: a distinctly different view from the lake.
 rect(34,274,320,149,grad(0,274,0,423,[[0,'#72959f'],[.36,'#457e87'],[1,'#345a68']]));
 path('M 35 263 L 48 253 L 62 263 L 77 241 L 96 255 L 110 278 L 119 320 L 85 353 L 35 361 Z','#3b5961');
 path('M 35 291 L 55 271 L 75 287 L 88 266 L 110 282 L 124 329 L 91 369 L 35 382 Z','#29494e');
 path('M 52 326 L 67 312 L 81 315 L 95 302 L 107 331 L 85 355 L 53 363 Z','#49666a');
 path('M 70 272 L 74 220 L 85 220 L 90 272 Z','#d7cdb0');rect(74,229,12,6,'#885d57');rect(72,251,16,6,'#885d57');rect(76,211,7,12,'#d9bd7e');path('M 72 211 L 81 202 L 88 211 Z','#8c735b');rect(76,214,8,6,'#f5d893',1);rect(77,259,6,12,'#6c6260',1);
 path('M 316 281 Q 330 269 343 284 L 350 325 L 305 325 Z','#426368');path('M 306 321 L 328 310 L 351 318 L 354 337 L 304 337 Z','#2c5156');
 for(let i=0;i<8;i++){let y=300+i*15;g.beginPath();g.moveTo(121,y);for(let x=121;x<=352;x+=7)g.lineTo(x,y+1.8*Math.sin(x*.055+i*.8));g.strokeStyle='rgba(219,236,216,'+(i%3===0?.40:.16)+')';g.lineWidth=.9;g.stroke()}
 g.save();g.translate(269,313);path('M -21 0 L 23 0 L 13 6 L -10 6 Z','#4e5c59');line(0,-32,0,0,'#dfc89e',1);path('M -2 -30 L -17 -3 L -2 -3 Z','#d9c7a2');path('M 3 -25 L 16 -3 L 3 -3 Z','#b4c1b2');g.restore();
 }else{
 // Warm stepped valley with distant pagoda and near reeds; no ocean or harbor.
 mountain([[0,310],[51,247],[93,274],[138,217],[169,252],[220,221],[270,268],[330,226],[396,268]],'#a18e86');
 mountain([[0,342],[42,294],[95,313],[146,260],[201,304],[249,264],[299,298],[348,277],[398,305]],'#718987');
 path('M 34 343 Q 106 297 181 323 Q 240 344 354 304 L 354 423 L 34 423 Z','#567e76');
 for(let i=0;i<5;i++){let y=340+i*17;g.beginPath();g.moveTo(34,y);g.bezierCurveTo(92,y-21,136,y-13,193,y+2);g.bezierCurveTo(241,y+15,295,y-10,354,y-19);g.lineTo(354,y-11);g.bezierCurveTo(296,y,241,y+25,193,y+9);g.bezierCurveTo(138,y-7,92,y-14,34,y+7);g.closePath();g.fillStyle=i%2?'#8a9e78':'#6b957e';g.fill();g.strokeStyle='rgba(238,220,178,.45)';g.lineWidth=.7;g.stroke()}
 g.save();g.translate(318,302);rect(-8,4,16,22,'#698078');path('M -16 7 Q -10 5 0 -5 Q 9 5 16 7 Z','#4b6562');path('M -11 -2 Q -6 -4 0 -14 Q 6 -4 11 -2 Z','#536b68');rect(-2,11,4,10,'#bac294');g.restore();
 for(let i=0;i<6;i++){let X=49+i*9,Y=386+(i%3)*5;line(X,Y,X+Math.sin(i)*5,Y-47-i%3*9,'#3c7265',1.4);ellipse(X+4,Y-27,9,2.1,'#6b9b79')}
 }
 g.restore();
 // Oak lintel and window jamb; pane silhouette uses individually drawn pieces.
 path('M 36 421 L 36 193 C 36 120 107 89 193 89 C 282 89 354 120 354 193 L 354 421',null,'#112d34',12);
 path('M 38 419 L 38 194 C 38 126 105 96 192 96 C 281 96 350 124 350 193 L 350 419',null,'#49716d',2);
 rect(30,416,330,10,'#1a3539',2);rect(29,415,332,3,'#789185',2);
 for(const x of [47,340]){rect(x,188,2.5,222,'rgba(237,222,177,.11)')}
 // Side fire glow and shelves. All illustrations drawn from native paths.
 g.fillStyle=radial(0,451,199,[[0,'rgba(240,128,59,.19)'],[1,'rgba(215,123,74,0)']]);g.fillRect(0,250,200,297);
 for(let i=0;i<3;i++){let x=358+i*13;rect(x,274+(i%2)*16,7,75,grad(x,0,x+7,0,[[0,'#162e34'],[.5,'#42726f'],[1,'#203c40']]),3)}
 rect(341,349,55,6,'#2c4747',2);rect(342,349,53,1,'#7e8a77');
 rect(1,392,24,13,'#25414a',4);rect(0,405,32,6,'#132e36',1);
 // Brass lantern and small volume of reflected workshop light.
 g.save();g.globalAlpha=.9;g.fillStyle=radial(24,361,87,[[0,'rgba(255,184,87,.23)'],[1,'rgba(255,153,60,0)']]);g.fillRect(0,280,118,170);g.restore();
 rect(9,370,26,6,'#654d32',2);path('M 13 331 L 9 367 L 35 367 L 31 331 Z','#a58352');rect(14,335,16,28,'#e0b36f',4);path('M 12 331 Q 22 320 32 331 Z','#daba7e');line(22,334,22,364,'#7b5737',1.3);line(17,337,17,360,'rgba(255,241,201,.8)',1);circ(22,328,2,'#f6d394');
 // Bench top / engraved lines / dark apron.
 path('M -5 446 L 396 446 L 418 541 L -22 541 Z',grad(0,446,0,541,[[0,'#927b5b'],[.17,'#91785a'],[.76,'#705640'],[1,'#624735']]));
 for(let i=0;i<15;i++){const y=451+(i*17%88);g.strokeStyle='rgba(45,39,32,.17)';g.lineWidth=.8;g.beginPath();g.moveTo(-5,y);g.bezierCurveTo(69,y+3,120,y-1,180,y+2);g.bezierCurveTo(266,y+5,328,y-3,397,y+1);g.stroke()}
 rect(0,539,390,10,'#533d30');rect(0,540,390,2,'#a6865a');rect(0,549,390,171,grad(0,549,0,720,[[0,'#332f2d'],[.6,'#233239'],[1,'#172d36']]));
 for(const x of [54,326]){rect(x,551,5,99,'#263034');rect(x,551,1,87,'#49423a')};
 // Workbench tools: folded chamois, brass shears, capped salt pot.
 g.save();g.globalAlpha=.45;path('M 18 483 l 41 -11 19 12 -42 13 Z','#405c5a');path('M 18 483 l 18 14 41 -13 -1 4 -42 13 -17 -13 Z','#273f42');line(23,485,38,493,'#759086',1);g.restore();
 g.save();g.globalAlpha=.47;g.translate(320,480);g.rotate(-.28);ellipse(-8,0,7,4,null,'#b09d70',2);ellipse(-9,8,6,4,null,'#b09d70',2);line(-2,2,30,8,'#d3c6a5',2);line(-3,6,30,-2,'#8fa09a',2);circ(5,4,2,'#d4a761');g.restore();
 ellipse(328,452,16,3,'rgba(47,43,34,.42)');rect(317,427,22,24,'#526b65',6);rect(320,425,16,6,'#b99a6b',2);line(323,435,323,445,'#94afa1',2)
}
function frameHardware(){
 rect(66,137,258,9,'#1d3739',3);rect(70,136,250,3,'#ae9364',2);rect(76,140,238,3,'#77684c',1);
 for(const x of [83,306]){circ(x,140,2.1,'#dac69b');circ(x,140,.9,'#6c614c')}
}
function bodyPath(r,h,k,n=.13){let p=new Path2D();p.moveTo(-r*n,0);p.bezierCurveTo(-r*(n+.06),h*.09,-r*(k===1?.72:.87),h*.15,-r*(k===2?.98:.90),h*(k===0?.55:.53));p.bezierCurveTo(-r*1.03,h*.72,-r*.93,h*.86,-r*.96,h*.92);p.bezierCurveTo(-r*.70,h*1.025,r*.71,h*1.025,r*.96,h*.92);p.bezierCurveTo(r*.92,h*.83,r*1.035,h*.74,r*(k===2?.98:.90),h*(k===0?.55:.53));p.bezierCurveTo(r*(k===1?.72:.87),h*.15,r*(n+.08),h*.09,r*n,0);p.closePath();return p}
function drawBell(x,y,r,h,q,hot,t,options={}){
 const k=q.pat;g.save();g.translate(x,y);if(options.rot)g.rotate(options.rot);const p=bodyPath(r,h,k,options.neck??q.neck);const s=clamp(hot,0,1);let light=q.colors[0],mid=q.colors[1],depth=q.colors[2];
 // Transmitted light and deep back edges. The highlight follows the shape, not a generic bubble stroke.
 let paint=grad(-r,0,r,h*.13,[[0,depth],[.10,mid],[.22,light],[.34,mid],[.60,depth],[.78,mid],[.91,light],[1,depth]]);if(!P.quality&&!options.noRefraction){g.save();g.clip(p);g.globalAlpha=.88;const px=(ox+sz*(x-r*.86))*DPR,py=(oy+sz*(y+5))*DPR,pw=sz*r*1.73*DPR,ph=sz*h*.83*DPR;if(px>=0&&py>=0&&px+pw<=back.width&&py+ph<=back.height)g.drawImage(back,px,py,pw,ph,-r,0,2*r,h);g.restore()}
 g.save();g.globalAlpha=P.quality?.87:.57;g.fillStyle=paint;g.fill(p);g.restore();
 g.save();g.clip(p);let fire=grad(0,0,0,h,[[0,'rgba(255,235,159,'+(.72*s)+')'],[.42,'rgba(255,150,91,'+(.55*s)+')'],[.81,'rgba(250,116,60,'+(.25*s)+')'],[1,'rgba(247,160,69,'+(.6*s)+')']]);g.fillStyle=fire;g.fillRect(-r-2,-1,2*r+4,h+4);
 // Broad reflected window sash, tinted by the material.
 g.fillStyle='rgba(237,255,237,.24)';g.beginPath();g.moveTo(-r*.65,h*.15);g.bezierCurveTo(-r*.92,h*.37,-r*.77,h*.6,-r*.81,h*.83);g.lineTo(-r*.58,h*.79);g.bezierCurveTo(-r*.62,h*.53,-r*.57,h*.32,-r*.37,h*.17);g.closePath();g.fill();
 g.lineWidth=Math.max(.6,r*.027);g.strokeStyle='rgba(245,255,244,.82)';g.beginPath();g.moveTo(-r*.26,h*.135);g.bezierCurveTo(-r*.62,h*.205,-r*.82,h*.36,-r*.85,h*.52);g.stroke();
 g.strokeStyle='rgba(253,255,235,.52)';g.lineWidth=Math.max(.55,r*.018);g.beginPath();g.moveTo(r*.66,h*.30);g.bezierCurveTo(r*.94,h*.46,r*.95,h*.65,r*.86,h*.76);g.stroke();
 // Each chime has a distinct artisan inlay.
 if(k===0){for(let j=0;j<2;j++){g.beginPath();g.strokeStyle=j?'rgba(232,248,210,.48)':'rgba(22,102,110,.53)';g.lineWidth=Math.max(.75,r*.024);for(let i=0;i<=24;i++){let xx=(-1+i/12)*r,yy=h*(.72+.055*Math.sin(i/3+.35))+j*2; i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}}
 if(k===1){for(let j=-3;j<=3;j++){g.beginPath();g.moveTo(j*r*.065,h*.09);g.quadraticCurveTo(j*r*.32,h*.56,j*r*.26,h*.91);g.lineWidth=Math.max(.55,r*.018);g.strokeStyle=j%2?'rgba(245,237,255,.36)':'rgba(62,58,103,.43)';g.stroke()}}
 if(k===2){for(let j=0;j<11;j++){let xx=(-.92+j*.185)*r,yy=h*(.68+.045*Math.cos(j*.78));g.save();g.translate(xx,yy);g.rotate(-.32);ellipse(0,0,Math.max(.8,r*.017),Math.max(2,h*.045),'rgba(255,235,168,.75)');g.restore()}}
 g.restore();
 g.strokeStyle='rgba(234,251,232,.90)';g.lineWidth=Math.max(.75,r*.015);g.stroke(p);
 const pr=options.physicalR??q.r??r,ph=options.physicalH??q.h??h;const glassThickness=clamp(3.45*64*96/(Math.max(12,pr)*Math.max(35,ph)),1.2,5);const wall=Math.min(r*.13,glassThickness*r/Math.max(12,pr)),mouthY=h*.922,mouthD=Math.max(2.4,h*.074);
 // Actual open mouth: a dark cavity, narrower inside contour, shaped glass annulus.
 ellipse(0,mouthY,r*.962,mouthD,'rgba(13,45,54,.72)',q.colors[0],Math.max(.72,r*.017));
 ellipse(0,mouthY+wall*.48,Math.max(.5,r*.962-wall*1.7),Math.max(.7,mouthD-wall*.62),'rgba(26,60,66,.45)');
 g.save();g.beginPath();g.ellipse(0,mouthY,r*.963,mouthD,0,0,TAU);g.ellipse(0,mouthY+wall*.34,Math.max(.5,r*.963-wall*1.65),Math.max(.8,mouthD-wall*.58),0,0,TAU);g.fillStyle=grad(-r,mouthY-3,r,mouthY+4,[[0,q.colors[2]],[.24,'rgba(249,253,235,.82)'],[.56,q.colors[1]],[1,q.colors[0]]]);g.fill('evenodd');g.restore();
 g.beginPath();g.ellipse(0,mouthY+wall*.22,r*.93,mouthD*.78,0,.05,Math.PI-.05);g.strokeStyle='rgba(241,252,236,.85)';g.lineWidth=Math.max(.68,r*.014);g.stroke();
 if(!P.quality&&r>36){g.beginPath();g.moveTo(r*.85,h*.53);g.bezierCurveTo(r*.91,h*.66,r*.85,h*.81,r*.88,h*.9);g.strokeStyle='rgba(89,125,127,.40)';g.lineWidth=Math.max(.65,wall*.45);g.stroke();g.beginPath();g.ellipse(-r*.12,mouthY,r*.74,mouthD*.49,0,Math.PI*1.05,Math.PI*1.75);g.strokeStyle='rgba(249,242,207,.44)';g.lineWidth=Math.max(.65,wall*.52);g.stroke()}
 // Subtle seed of genuine hand-blown glass.
 if(r>35){ellipse(r*.46,h*.47,r*.023,r*.033,'rgba(250,255,244,.27)');circ(r*.44,h*.46,.65,'#e2f3dd');circ(-r*.42,h*.63,1,'rgba(245,255,240,.4)')}
 if(options.hung){let swing=options.swing||0;line(0,h*.87,Math.sin(swing)*5,h*1.31,'#d0af7a',Math.max(.7,r*.022));circ(Math.sin(swing)*4,h*.985,Math.max(1.7,r*.085),'#d5ac72');g.save();g.translate(Math.sin(swing)*5,h*1.30);g.rotate(swing*.45);path('M -3 0 q 4 1 8 -2 l -1 15 q -2 3 -6 6 Z',q.colors[0]);g.restore()}
 g.restore()
}
function pump(){const active=P.phase==='blow',x=195,y=591,stroke=active?Math.min(1,P.held*13):0,open=43-stroke*13;
 g.save();g.translate(x,y);ellipse(-5,43,89,10,'rgba(0,0,0,.24)');
 // A hinged paddle: right-hand nozzle is fixed, the left handle squeezes a pleated leather chamber.
 path('M -86 22 L -59 11 L 64 7 L 80 19 L 66 28 L -60 39 Q -82 37 -86 30 Z','#513728');
 path('M -76 '+(-open+10)+' L 57 -9 Q 73 -7 72 2 L 72 14 L -75 28 Q -83 20 -77 8 Z',grad(-68,-26,-8,27,[[0,'#9e6c44'],[.58,'#684735'],[1,'#b37f56']]));
 for(let i=0;i<5;i++){const top=-open+10+(open+16)*i/5,right=-8+22*i/5;line(-77,top,70,right,'rgba(43,30,26,.65)',2);line(-76,top+3,70,right+1.4,'#d6a472',1.5);line(-77,top,-83,top+2,'#765036',1)}
 path('M -87 '+(-open+4)+' Q -88 '+(-open-6)+' -70 '+(-open-10)+' L 56 -16 Q 80 -12 80 -1 Q 77 10 59 9 L -72 '+(-open+11)+' Q -86 '+(-open+9)+' -87 '+(-open+4)+' Z','#815739');
 path('M -85 '+(-open+2)+' Q -86 '+(-open-6)+' -68 '+(-open-12)+' L 56 -17 Q 76 -13 80 -3 Q 69 4 55 1 L -71 '+(-open+4)+' Q -79 '+(-open+7)+' -85 '+(-open+2)+' Z',grad(-78,-open-7,60,1,[[0,'#ecc68a'],[.58,'#d1a36b'],[1,'#9d7047']]));
 line(-78,-open-2,48,-11,'rgba(255,234,186,.66)',1.25);
 for(let i=0;i<3;i++){const y0=-open+1+i*6;g.beginPath();g.moveTo(-66,y0);g.bezierCurveTo(-34,y0+4,5,-17+i*4,33,-10+i*3);g.strokeStyle='rgba(99,61,39,.22)';g.lineWidth=.8;g.stroke()}
 rect(62,-5,21,10,'#9b794b',3);rect(76,-4,13,8,'#c3a06c',2);circ(-65,-open+1,2.7,'#715336');circ(-65.4,-open+.6,1.2,'#f2db9f');circ(53,-7,3,'#6d5237');circ(52,-8,1.4,'#f5c88d');
 g.save();g.translate(-21,(-open-8)*.70);path('M -9 3 C -2 -3 -3 -8 1 -11 C 0 -4 9 -4 8 3 C 7 9 -6 10 -9 3 Z','#785938');path('M -2 4 Q 0 0 2 -2 Q 7 6 1 7 Z','#f5dcb0');g.restore();
 g.restore();
}
function shelfSlot(i){return {x:97+i*98,y:153}}
function stagePieces(){for(let i=0;i<P.items.length;i++){
 if(P.phase==='cool'&&i===P.level)continue;const b=P.items[i],s=shelfSlot(i),k=Math.min(.27,18/b.r),swing=reduce?0:.018*Math.sin(P.t*2.4+i);
 line(s.x,144,s.x,s.y,'#bcab7e',1);drawBell(s.x,s.y,b.r*k,b.h*k,b,0,P.t,{hung:true,rot:swing,neck:b.neck,swing});
}}
function arrow(x,y,dir,col='#e0c89b',weight=1.4){g.save();g.translate(x,y);g.rotate(dir);path('M -5 -1 L 0 -6 L 5 -1 M 0 -5 L 0 7',null,col,weight);g.restore()}
function trimTool(){let down=P.phase==='trim',z=down?1:0;g.save();g.translate(195,591);ellipse(2,40,70,9,'rgba(0,0,0,.24)');rect(-66,-23,132,51,'#684b36',18);rect(-65,-27,130,44,'#997348',18);rect(-60,-30,120,38,'#caa16a',16);line(-36,-24,36,-24,'rgba(255,235,189,.64)',1.4);
 g.save();g.translate(0,-8);
 const angle=down?.075:0.22;g.save();g.rotate(-angle);ellipse(-25,10,11,5,null,'#5f4b3c',3.8);path('M -16 9 L 15 -6 Q 19 -8 23 -14 L 29 -10 Q 25 -1 18 1 L -17 14 Z','#8e704e','#f1d092',1.1);g.restore();
 g.save();g.rotate(angle);ellipse(25,10,11,5,null,'#5f4b3c',3.8);path('M 16 9 L -15 -6 Q -19 -8 -23 -14 L -29 -10 Q -25 -1 -18 1 L 17 14 Z','#806747','#f1d092',1.1);g.restore();circ(0,2,3.4,'#c8a169');circ(-.7,1.3,1.3,'#f7dc9a');g.restore();
 if(down){arrow(-48,-42,0);arrow(-48,43,Math.PI);if(P.chapter===2){arrow(-83,-2,-Math.PI/2);arrow(83,-2,Math.PI/2)}}
 g.restore()
}
function gestureGuide(){
 // The first long bell introduces a relative vertical drag. Show it at the actual squeeze handle.
 if(P.chapter===0&&P.level===1&&P.items.length===1&&(P.phase==='ready'||(P.phase==='blow'&&Math.abs(P.drag)<3))){line(83,569,83,612,'#efd8a6',2);arrow(83,565,0,'#efd8a6',2);arrow(83,616,Math.PI,'#efd8a6',2)}
 if(reduce)return;if(P.phase!=='ready'&&P.phase!=='trim-ready')return;if(P.age<1.0||(!P.base&&(P.chapter>0||P.level>1||P.items.length>0||P.failures>0)))return;
 const wave=(P.age%1.35)/1.35;g.save();g.globalAlpha=(1-wave)*.52;ellipse(195,576,73+18*wave,28+10*wave,null,'#ffdc8a',1.65);g.restore();
 if(P.phase==='trim-ready'){arrow(103,589,0);arrow(103,612,Math.PI);if(P.chapter===2){arrow(82,610,-Math.PI/2);arrow(111,610,Math.PI/2)}}
}
function drawForm(){const a=q(),b=goal(),X=195,Y=208,scale=1.24,co=P.phase==='cool',e=co?clamp((P.age-.32)/.91,0,1):0,ec=e*e*(3-2*e);
 const trim=P.phase.startsWith('trim'),active=['blow','trim'].includes(P.phase);let r=P.r,h=P.h,fail=['fail','trim-fail'].includes(P.phase),matched=active&&matches(),precise=matched&&Math.hypot(errors(q()).dr,errors(q()).dh,errors(q()).dn*.8)<.041,outline=precise?'#fff0b7':matched?'#e3ffe0':'#f6d8a1',m=errors(b),moveX=co?ec*(shelfSlot(P.level).x-X):0;
 // A visible piped neck into the hot glass; brass shank slides upward during curing.
 rect(X-3,144,6,64-ec*48,grad(X-5,0,X+5,0,[[0,'#493f35'],[.33,'#d8cbb1'],[.7,'#af9b77'],[1,'#594e3a']]),2);
 rect(X-6,198-ec*48,12,10,'#ab8056',2);line(X-3,200-ec*48,X+3,200-ec*48,'#f5c38c',1);
 if(!co){g.save();g.translate(X,Y);g.scale(scale,scale);g.fillStyle='rgba(33,77,81,.18)';const p=bodyPath(b.r,b.h,a.pat,b.neck);g.fill(p);g.lineWidth=matched?2.15:1.25;g.strokeStyle=outline;g.setLineDash(matched?[]:[3,4]);g.stroke(p);g.setLineDash([]);g.restore();
 let cy=Y+b.h*scale*.65,L=X-b.r*scale-11,R=X+b.r*scale+11,yy=Y+b.h*scale;
 const rw=Math.abs(m.dr)<(P.chapter===0?.13:.08),hh=Math.abs(m.dh)<(P.chapter===0?.145:.09);let x=R+7;
 // Two tiny gold calipers stay clear of the object and tell width/length independently.
 line(L,cy,L-7,cy,rw?'#c9f4bd':'#e2b97d',rw?2:1.2);line(R,cy,R+7,cy,rw?'#c9f4bd':'#e2b97d',rw?2:1.2);
 line(x,Y+20,x,yy,hh?'#c9f4bd':'rgba(248,217,160,.35)',hh?1.7:.9);line(x-5,yy,x+4,yy,hh?'#c9f4bd':'#e3c58e',1.3);
 if(active||fail){const ax=clamp(P.r*scale,2,157),ac=rw?'#d2f6ce':'#eac68e';for(const side of [-1,1]){const px=X+side*ax;g.save();g.translate(px,cy+7);g.rotate(side*Math.PI/2);path('M -4 3 L 0 -1 L 4 3',null,ac,1.55);g.restore()}const ay=clamp(Y+P.h*scale,219,416);circ(x,ay,3.1,hh?'#c9f4bd':'#f2c48b');if(fail){if(!rw) {arrow(L-3,cy,m.dr<0?-Math.PI/2:Math.PI/2,'#f2c48b');arrow(R+3,cy,m.dr<0?Math.PI/2:-Math.PI/2,'#f2c48b')}const independentH=actionableHeightError(m,trim);if(Math.abs(independentH)>=(P.chapter===0?.145:.082)){arrow(x+10,ay,independentH<0?Math.PI:0,'#f2c48b')}}}
 if(P.chapter===2&&trim){g.save();g.translate(X,Y+9);let goalX=b.r*b.neck*scale,actual=P.r*P.neck*scale,ok=Math.abs(m.dn)<.035,targetColor=ok?'#d3f6cd':'#f8deb0';line(-goalX,-8,-goalX,3,targetColor,2);line(goalX,-8,goalX,3,targetColor,2);for(const side of [-1,1])circ(side*actual,5,2.5,ok?'#d9f9d5':'#b4dcf0');g.restore()}
 }
 let K=co?mix(scale,Math.min(.27,18/r),ec):scale,xx=X+moveX,yy=co?mix(Y,shelfSlot(P.level).y,ec)+Math.sin(ec*Math.PI)*9:Y,rot=reduce?0:Math.sin(P.age*19)*P.shock*.017;
 // Physically shaped contour is also the glass mask. Width and body taper follow actual live state.
 const breathe=reduce?1:1+(co?Math.sin(P.age*24)*.035*Math.exp(-P.age*7):0);drawBell(xx,yy,r*K*breathe,h*K/(breathe*breathe),a,co?Math.max(0,1-P.age*3):active?trim?.25+.35*P.heat:.72-.43*P.heat:fail?.14:.85,P.t,{neck:P.neck,physicalR:P.r,physicalH:P.h,hung:co&&P.age>.28,rot});
 if(!co&&matched){const yy=Y+scale*h*.94;if(precise){g.save();g.fillStyle=radial(X,yy,r*K,[[0,'rgba(255,208,114,.14)'],[1,'rgba(255,219,146,0)']]);g.fillRect(X-r*K,yy-r*K,2*r*K,2*r*K);g.restore()}ellipse(X,yy,r*scale*.78,4,null,'rgba(226,255,211,.92)',1.4);if(!reduce&&!P.quality){for(let j=0;j<7;j++){let a=P.t*3.8+j*TAU/7;circ(X+Math.cos(a)*(r*K+9),yy+Math.sin(a)*9,1.25,'#f9d98d')}}}
 if(!co&&P.phase==='blow'&&!P.quality&&!reduce){g.save();g.globalAlpha=.73;for(let j=0;j<4;j++){let z=(P.t*1.25+j*.25)%1;if(z<.75){let cy=585-(z/.75)*390;circ(365,cy,1.8,'#f3d094')}else{let xx=365-(z-.75)*4*166;circ(xx,139,1.6,'#f3d094')}}g.restore()}
 if(!co&&(P.phase==='blow'||P.phase==='trim')&&!P.quality&&!reduce){g.save();g.globalAlpha=.4;for(let j=0;j<5;j++){let z=(P.t*2+j*.27)%1;circ(195+Math.sin(z*9+j)*3.5,155+z*44,1+z,'#f4d8a0')}g.restore()}
 if(co&&ec>.8)line(shelfSlot(P.level).x,144,shelfSlot(P.level).x,shelfSlot(P.level).y,'#d4bc88',1.5);
 if(!co&&P.chapter===2&&trim)neckLens(b,matched);

}
function neckLens(target,matched){const X=195,y=434,r=115,limit=target.neck*210,actual=P.neck*210,ok=Math.abs(P.neck-target.neck)<.035,col=ok?'#d7f5ce':'#c6e8f4';
 // A compact magnifying caliper borrows the same brass materials. No extra touch zone.
 rect(X-r,y-15,r*2,34,'rgba(27,54,58,.94)',9);label('口颈',X-r+22,y+2,11,'#d2bc89',550);
 const c=X+19;line(c-87,y+1,c+87,y+1,'#597877',1);
 g.save();g.setLineDash([2,2]);line(c-limit,y-10,c-limit,y+11,'#f5d6a0',1.8);line(c+limit,y-10,c+limit,y+11,'#f5d6a0',1.8);g.setLineDash([]);g.restore();
 line(c-actual,y+1,c+actual,y+1,col,3.1);circ(c-actual,y+1,4.1,col);circ(c+actual,y+1,4.1,col);circ(c-actual,y+1,1.45,'#223c40');circ(c+actual,y+1,1.45,'#223c40');
 if(!ok){const opening=P.neck<target.neck;arrow(c-actual,y-10,opening?-Math.PI/2:Math.PI/2,'#f2dba9',1.25);arrow(c+actual,y-10,opening?Math.PI/2:-Math.PI/2,'#f2dba9',1.25)}else{g.save();g.translate(c,y+1);path('M -4 0 L -1 3 L 5 -4',null,'#1e5046',1.3);g.restore()}
}
function weatherReward(){if(!['cool','done'].includes(P.phase)||P.age>1.45)return;const a=clamp(1-P.age/1.45,0,1),t=reduce?.5:P.age,ci=P.chapter;g.save();g.globalAlpha=a*(reduce?.36:.75);
 if(ci===0){for(let i=0;i<(P.quality?2:4);i++){let rr=14+t*50+i*14;ellipse(195,392,rr,rr*.15,null,'#b5e0db',1.1)}}
 else if(ci===1){g.save();g.globalAlpha=a*.23;const beam=reduce?.3:t*.78;path('M 80 217 L '+(285+beam*40)+' '+(252+beam*43)+' L '+(312+beam*20)+' '+(274+beam*48)+' Z','#ffe3a2');g.restore();for(let i=0;i<(P.quality?2:4);i++){g.beginPath();let y=361+i*10+t*11;g.moveTo(51,y);for(let x=51;x<=339;x+=6)g.lineTo(x,y+3.4*Math.sin((x/33)+(i*.7)-t*4));g.strokeStyle=i===0?'#edf1cb':'#8ed3cf';g.lineWidth=1.1;g.stroke()}}
 else{g.globalAlpha*=.68;for(let i=0;i<(P.quality?3:7);i++){let a=-.95+i*.17,x=282+Math.sin(a)*30,y=220+Math.cos(a)*50;line(x,y,x+Math.sin(a)*55,y+Math.cos(a)*85,'#ffe2a0',1.35)}for(let i=0;i<(P.quality?4:11);i++){let x=56+(i*57.4)%280,y=270+Math.sin(i*1.4)*42+t*5;circ(x,y,1.5,'#ffeabc')}}g.restore()}
function finalPieces(){const slots=finalSlots();let e=clamp(P.age*2.4,0,1),ee=reduce?1:e*e*(3-2*e);
 for(let i=0;i<P.items.length;i++){const a=P.items[i],s=slots[i],sh=shelfSlot(i),x=P.phase==='done'?s.x:mix(sh.x,s.x,ee),y=P.phase==='done'?s.y:mix(sh.y,s.y,ee),targetK=Math.min(.85,47/a.r),k=P.phase==='done'?targetK:mix(.25,targetK,ee),ang=reduce?0:.017*Math.sin(P.t*1.9+i)+.12*(a.kick||0)*Math.sin(12*(P.t-(a.struckAt||0)));line(x,144,x,y,'#d7c39a',1.1);drawBell(x,y,a.r*k,a.h*k,a,0,P.t,{hung:true,rot:ang,neck:a.neck,swing:ang*1.7});
 let hit=P.phase==='play'&&(P.preview?P.preview.seq[P.preview.last]===i:chapter().scores[P.song]?.[P.step]===i);const hx=x,hy=y+Math.min(135,a.h*k*1.29)+11;
 if(hit){if(P.song===1&&!P.preview&&P.lastStrike!==null&&P.step>0){const dt=performance.now()/1000-P.lastStrike,beat=chapter().beats[P.step-1],window=dt-beat,ready=Math.abs(window)<.20,progress=clamp(dt/beat,0,1),color=ready?'#e2ffd7':window>.20?'#d6af76':'#f0d7a4';ellipse(hx,hy,13.2,13.2,ready?'rgba(220,255,215,.22)':null,color,ready?3.1:1.2);if(!reduce&&window<=.27){g.beginPath();g.arc(hx,hy,17.2,-Math.PI/2,-Math.PI/2+progress*TAU);g.strokeStyle=color;g.lineWidth=ready?2.65:1.8;g.stroke()}if(ready)ellipse(hx,hy,20.2,20.2,null,'rgba(217,245,205,.50)',1.2);circ(hx,hy,3.1,color)}else{ellipse(hx,hy,10,5,null,'#f2d59b',1.5);circ(hx,hy,2.8,'#ffe2a0')}line(x-4,152,x+4,152,'#f7d8a1',2)}
 if(P.flash?.i===i&&P.flash.ok&&P.flash.mark&&P.t-P.flash.at<.74){const mark=P.flash.mark,word={hit:'准',early:'早',late:'晚'}[mark];if(word){const fy=Math.min(391,hy+20),fx=hx+(i===2?-24:24),clr=mark==='hit'?'#d9f8d0':'#f3c88d';ellipse(fx,fy,13,11,'rgba(27,55,61,.91)',clr,1.2);label(word,fx,fy,14,clr,750);if(P.phase==='play'&&mark==='hit'&&P.flash.combo>=3)label(P.flash.combo+'连准',hx,Math.min(413,hy+37),13,'#fbe9af',650)}}
g.save();let m=Math.min(8/a.r,13/a.h);g.translate(x,390-a.h*m*.5);let glyph=bodyPath(a.r*m,a.h*m,a.pat,a.neck);g.fillStyle=a.colors[1];g.fill(glyph);g.strokeStyle=a.colors[0];g.lineWidth=.8;g.stroke(glyph);g.restore();if(P.phase==='done')label(a.grade+'/3',x,413,Math.max(13,11/sz),a.grade===3?'#e2f4cc':'#f1ca8d',650);else for(let j=0;j<a.grade;j++){circ(x+(j-(a.grade-1)/2)*8,412,1.35,'#e3bf7e')}
 }
}
function markBeat(mark,x,y,k=1){g.save();g.translate(x,y);g.scale(k,k);if(mark==='hit'){path('M -3 0 L -1 2.5 L 4 -3',null,'#d5f6ce',1.8)}else if(mark==='early'){path('M 1 -3 L -3 0 L 1 3',null,'#f2c78e',1.6)}else if(mark==='late'){path('M -1 -3 L 3 0 L -1 3',null,'#f2c78e',1.6)}else if(mark==='start'){circ(0,0,1.8,'#cdcfb3')}else if(mark==='free'){line(-2,0,2,0,'#b9c4b6',1.4)}g.restore()}
function pulseRail(seq,dx,start){if(P.song!==1||P.step<1||P.step>=seq.length||P.lastStrike===null||P.preview)return;const t=performance.now()/1000-P.lastStrike,beat=chapter().beats[P.step-1],x=start+P.step*dx,Y=541;
 const span=45,phase=clamp(t/beat,0,1.9),dot=x-span/2+phase*span/2;line(x-span/2,Y,x+span/2,Y,'#b4a58a',1);rect(x-4,Y-2,8,4,'#dfb775',2);if(t<=beat+.65){circ(dot,Y,2.8,Math.abs(t-beat)<.20?'#d6f0ca':'#f2d59d');if(Math.abs(t-beat)<.20){ellipse(x,Y,6.6,5,null,'#dfebc4',1)}}}
function melodyStrip(){let seq=chapter().scores[P.song],done=P.phase==='done',dx=Math.min(33,268/seq.length),start=195-(seq.length-1)*dx/2;
 label(chapter().name+' · '+(P.song+1)+'/2',195,465,12,'#edd3a6',600);
 if(done){const a=resultMetrics();label('铃声成曲',195,488,24,'#fff0ca',650,'"Noto Serif CJK SC",serif');label('造型 '+a.grade+'/9 · 节拍 '+P.beatHits+'/'+a.total,195,516,14,'#f7dda9',650);for(let j=0;j<P.beatMarks.length;j++){markBeat(P.beatMarks[j],195+(j-(P.beatMarks.length-1)/2)*13,536,.85)}return}
 for(let j=0;j<seq.length;j++){let i=seq[j],a=P.items[i],x=start+j*dx,isDone=j<P.step,live=j===P.step,preview=P.preview&&P.preview.last===j-P.step,rr=live?13.6:10.5;
 if(j>0){line(x-dx+12,502,x-12,502,isDone?'#b5b1a0':'#665949',1);if(P.song===1){const beats=chapter().beats[j-1]>.57?2:1;for(let k=0;k<beats;k++)circ(x-dx/2+(k-(beats-1)/2)*5,519,1.25,isDone?'#a4b0a2':'#d7ae76')}}
 g.save();g.globalAlpha=isDone?.59:1;g.save();const m=Math.min(rr/a.r,23/a.h);g.translate(x,504-a.h*m*.5);let p=bodyPath(a.r*m,a.h*m,a.pat,a.neck);g.fillStyle=a.colors[1];g.fill(p);g.strokeStyle=a.colors[0];g.lineWidth=1.2;g.stroke(p);g.restore();if(live||preview){rect(x-8,523,16,2,'#ffe6aa',1.2);if(P.flash&&!P.flash.ok&&P.t-P.flash.at<.55){circ(x,481,2.5,'#f0b283')}}g.restore();
 if(P.song===1&&isDone)markBeat(P.beatMarks[j],x,533,1.13);
 }
 pulseRail(seq,dx,start);
 if(P.song===1&&!P.preview&&P.flash?.mark&&P.t-P.flash.at<.56){const word={hit:'准',early:'早',late:'晚'}[P.flash.mark];if(word){const i=Math.max(0,P.step-1),x=start+i*dx;label(word,x,479,12,P.flash.mark==='hit'?'#e0f8d9':'#f0d1a5',650)}}
}
function gameRender(){const dim=P.phase==='play'||P.phase==='done';g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,vw,vh);g.translate(ox,oy);g.scale(sz,sz);g.lineJoin='round';g.lineCap='round';
 weatherReward();if(dim){finalPieces();melodyStrip();if(P.phase==='done'){const a=resultMetrics();for(let j=0;j<3;j++){g.save();g.translate(195+(j-1)*16,552);g.rotate(Math.PI/4);if(j<a.reward)rect(-3.5,-3.5,7,7,'#f4ce91',1);else{g.strokeStyle='#a68f72';g.lineWidth=1;g.strokeRect(-3.5,-3.5,7,7)}g.restore()}}}
 else{stagePieces();drawForm();const trim=P.phase.startsWith('trim');trim?trimTool():pump();gestureGuide();label(chapter().name+' · '+(P.level+1)+'/3',195,470,12,'#f0d3a2',600);label(P.phase.endsWith('fail')?P.miss:P.phase==='fail'?P.miss:P.phase==='cool'?'成形':q().name,195,505,P.phase.includes('fail')?20:28,'#fff2cf',600,'"Noto Serif CJK SC",serif')}
 if(!P.quality&&!reduce&&dim){for(let i=0;i<3;i++){let a=P.items[i];if(a?.kick>.3){g.strokeStyle='rgba(248,231,187,'+(a.kick*.14)+')';let s=finalSlots()[i];g.beginPath();g.ellipse(s.x,s.y+a.h*.76,13+(1-a.kick)*8,4+(1-a.kick)*5,0,0,TAU);g.stroke()}}}
 for(const s of P.sparks){g.globalAlpha=clamp(1-s.age/s.life,0,1);g.save();g.translate(s.x,s.y);g.rotate(s.age*2);path('M 0 -'+s.s+' L '+(s.s*.52)+' 0 L 0 '+s.s+' L -'+(s.s*.52)+' 0 Z',s.c);g.restore()}g.globalAlpha=1;
 for(let i=0;i<3;i++){g.save();g.translate(181+i*14,690);g.rotate(Math.PI/4);rect(-2.5,-2.5,5,5,i<P.items.length||i<P.level?'#edc987':i===P.level?'#aeccb7':'#53716b',.8);g.restore()}
}
