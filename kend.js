let g;
const cl=(v)=>Math.max(0,Math.min(1,v)), ez=v=>{v=cl(v);return v*v*(3-2*v)};
function poly(p,f){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=f;g.fill()}
function line(w,col){g.lineWidth=w;g.strokeStyle=col||'#111';g.lineCap='round';g.lineJoin='round';g.stroke()}
function path(d,f,w,col){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(w){g.lineWidth=w;g.strokeStyle=col||'#111';g.lineCap='round';g.lineJoin='round';g.stroke(p)}}
function circ(x,y,r,f,w){g.beginPath();g.arc(x,y,r,0,7);if(f){g.fillStyle=f;g.fill()}if(w)line(w)}

function thick(d,col,w){path(d,0,w+12,'#111');path(d,0,w,col)}
function face(t,e,talk){
 const blink=(t%2.3)>2.14;
 const mouth=()=>{const o=7+Math.abs(Math.sin(t*15))*17;path(`M-26 30 Q0 ${30+o*2} 26 30 Z`,'#111',6)};
 if(e=='h'){path('M-48 -8 q18 -26 36 0 M12 -8 q18 -26 36 0',0,8);talk?mouth():path('M-30 26 q30 30 60 0',0,8)}
 if(e=='s'){if(blink)path('M-40 -2 h22 M26 -2 h22',0,8);else{const dx=Math.sin(t*2.2)*7;circ(-28+dx,-2,11,'#111');circ(34+dx,-2,11,'#111')}
  const br=ez((t-4.3)/.3)*12;path(`M-50 -24 H-12 M14 ${-36-br} q18 -18 38 -4`,0,7);talk?mouth():path('M-22 40 q28 4 50 -10',0,8)}}
function tuft(t,sc){g.save();g.translate(4,-79);g.rotate(Math.sin(t*2.4)*.08);g.scale(sc,sc);g.translate(-4,79);const q='M-18 -103 C-20 -140 34 -142 32 -112 C30 -95 6 -98 4 -79';path(q,0,16);path(q,0,6,'#ffc83d');g.restore()}
function kend(t,e,talk,wave,back){
 const RED='#c92a32',BLK='#1c1c22';
 // baggy blue pants and white shoes
 path('M-38 160 H38 L58 222 H10 L0 184 L-10 222 H-58 Z','#2f68b8',8);
 path('M-30 182 q-6 20 -10 36 M30 182 q6 20 10 36',0,3,'#1d4a88');
 [-36,36].forEach(x=>{g.beginPath();g.ellipse(x+(x<0?-6:6),230,31,14,0,0,7);g.fillStyle='#fff';g.fill();line(7)});
 // sleeves
 const w=wave?Math.sin(t*9)*14:0, L='M-32 90 Q-70 108 -68 150', R=wave?`M32 90 Q86 108 ${92+w} 52`:'M32 90 Q70 108 68 150';
 thick(L,BLK,24);thick(R,BLK,24);
 circ(-68,160,13,'#fff',6);circ(wave?94+w:68,wave?40:160,13,'#fff',6);
 // hoodie
 g.beginPath();g.ellipse(0,76,60,24,0,0,7);g.fillStyle=BLK;g.fill();line(7);
 path('M-34 72 Q-50 120 -46 170 H46 Q50 120 34 72 Q0 92 -34 72 Z',RED,8);
 path('M-46 156 H46 V170 H-46 Z',BLK,5);
 if(!back){path('M-28 124 H28 L38 150 H-38 Z',BLK,4);path('M-12 86 V112 M12 86 V112',0,4,'#fff')}
 else path('M-38 78 Q0 150 38 78 Q0 96 -38 78 Z',BLK,6);
 g.beginPath();g.ellipse(0,0,92,80,0,0,7);let h=g.createRadialGradient(-30,-30,20,0,0,110);h.addColorStop(0,'#fff');h.addColorStop(1,back?'#b9bfcc':'#e3e6ee');g.fillStyle=h;g.fill();line(8);
 tuft(t,back?1+.35*ez((t-7.8)/.25):1);
 if(!back)face(t,e,talk)}
function eye(t){const o=ez((t-7.6)/.5);if(o<=0)return;g.save();g.translate(512,320);
 g.fillStyle='#2e5a43';g.fillRect(-340,-260,680,520);
 g.beginPath();g.moveTo(-250,0);g.quadraticCurveTo(0,-210*o,250,0);g.quadraticCurveTo(0,210*o,-250,0);g.fillStyle='#ffd83a';g.fill();line(14);g.clip();
 const dx=-70*ez((t-8.5)/.3);g.beginPath();g.ellipse(dx,0,34,120,0,0,7);g.fillStyle='#0a0a0a';g.fill();circ(dx+30,-45,16,'#fff');g.restore()}

export function paintKend(ctx,t,e,talk,wave,back){g=ctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,512,640);g.translate(256,240);g.scale(1.5,1.5);kend(t,e,talk,wave,back)}
export function paintEye(ctx,t){g=ctx;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b1033';g.fillRect(0,0,1024,640);
 for(let i=0;i<120;i++){circ((i*137)%1024,(i*89)%640,1+i%3*.6,'#fff')}eye(t)}
