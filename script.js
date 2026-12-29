const c=document.getElementById('game'),x=c.getContext('2d');
const FLOOR=308,CEIL=52,PX=96;let state='idle',py=FLOOR,grav=1,vy=0,score=0,stars=0,speed=4.2,frame=0,spikes=[],gems=[],best=+localStorage.getItem('eraGravityBest')||0;
document.getElementById('best').textContent=best;
function reset(){py=FLOOR;grav=1;vy=0;score=0;stars=0;speed=4.2;frame=0;spikes=[];gems=[]}
function flip(){if(state!=='running')return;grav*=-1}
function spawn(){const onFloor=Math.random()<.5;spikes.push({x:660,floor:onFloor,w:34});
 if(Math.random()<.6)gems.push({x:700+Math.random()*120,y:Math.random()<.5?FLOOR-16:CEIL+16,r:11,taken:false})}
function draw(){x.fillStyle='#070b12';x.fillRect(0,0,640,360);
 x.fillStyle='#131e2c';x.fillRect(0,0,640,CEIL-18);x.fillRect(0,FLOOR+18,640,360-FLOOR-18);
 x.fillStyle='#37e0c8';x.fillRect(0,CEIL-20,640,3);x.fillRect(0,FLOOR+17,640,3);
 x.fillStyle='rgba(223,233,242,.5)';for(let i=0;i<9;i++){const dx=((i*90-(frame*speed*.6)%90)+640)%640;x.fillRect(dx,CEIL-12,34,3);x.fillRect(dx,FLOOR+26,34,3)}
 spikes.forEach(s=>{x.fillStyle='#ff5c7a';x.beginPath();
  if(s.floor){x.moveTo(s.x,FLOOR+17);x.lineTo(s.x+s.w/2,FLOOR-26);x.lineTo(s.x+s.w,FLOOR+17)}
  else{x.moveTo(s.x,CEIL-17);x.lineTo(s.x+s.w/2,CEIL+26);x.lineTo(s.x+s.w,CEIL-17)}
  x.closePath();x.fill()});
 gems.forEach(g=>{if(g.taken)return;x.fillStyle='#ffd34d';x.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?g.r*.45:g.r;
   const sx=g.x+Math.cos(a)*r,sy=g.y+Math.sin(a)*r;i?x.lineTo(sx,sy):x.moveTo(sx,sy)}
  x.closePath();x.fill()});
 x.save();x.translate(PX,py);if(grav<0)x.scale(1,-1);
 x.fillStyle='#e8eef5';x.beginPath();x.roundRect(-15,-17,30,34,9);x.fill();
 x.fillStyle='#37e0c8';x.fillRect(2,-11,11,7);x.fillStyle='#0a0e13';x.fillRect(-13,10,26,5);x.restore();
 if(state!=='running'){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,640,360);x.fillStyle='#fff';
  x.font='bold 32px Arial';x.textAlign='center';
  x.fillText(state==='over'?'CRASHED':state==='paused'?'PAUSED':'GRAVITY FLIP',320,168);
  x.font='16px Arial';x.fillText(state==='paused'?'Press Resume':'Press Start Run, then flip with Space or tap',320,198)}}
function hud(){document.getElementById('score').textContent=score;
 document.getElementById('stars').textContent=stars;document.getElementById('best').textContent=best}
function step(){if(state!=='running')return;frame++;score++;speed=4.2+score/700;
 vy+=grav*1.15;vy=Math.max(-13,Math.min(13,vy));py+=vy;
 if(py>=FLOOR){py=FLOOR;vy=0}if(py<=CEIL){py=CEIL;vy=0}
 if(frame%78===0)spawn();
 spikes.forEach(s=>s.x-=speed);gems.forEach(g=>g.x-=speed);
 spikes=spikes.filter(s=>s.x>-60);gems=gems.filter(g=>g.x>-40&&!g.taken);
 gems.forEach(g=>{if(Math.abs(g.x-PX)<30&&Math.abs(g.y-py)<34){g.taken=true;stars++;score+=40}});
 for(const s of spikes){const nearX=PX+13>s.x+7&&PX-13<s.x+s.w-7;
  const hit=s.floor?py>FLOOR-24:py<CEIL+24;
  if(nearX&&hit){state='over';best=Math.max(best,score);localStorage.setItem('eraGravityBest',best);
   document.getElementById('msg').textContent='Run over. Score '+score+', stars '+stars+'. Press Start Run to try again.'}}
 hud();draw();if(state==='running')requestAnimationFrame(step)}
document.getElementById('start').onclick=()=>{reset();state='running';
 document.getElementById('pause').textContent='Pause';document.getElementById('msg').textContent='';hud();step()};
document.getElementById('pause').onclick=e=>{if(state==='running'){state='paused';e.target.textContent='Resume';draw()}
 else if(state==='paused'){state='running';e.target.textContent='Pause';step()}};
c.addEventListener('pointerdown',e=>{e.preventDefault();flip()});
addEventListener('keydown',e=>{if(e.code==='Space'||e.key===' '){e.preventDefault();flip()}});
hud();draw();
