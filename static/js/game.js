const characters = [
 {name:"Xininho",power:"Camisa: AMO ISABEL ❤️",outfit:"AMO ISABEL ❤️",color:"#287bd7",speed:1.08,slug:"xininho"},
 {name:"Isabela",power:"Camisa do Cristiano Ronaldo ⚽",outfit:"CR7 • 7",color:"#ec3d9d",speed:1.00,slug:"isabela"},
 {name:"Yude",power:"Visual de vaqueiro",outfit:"VAQUEIRO 🤠",color:"#58b92d",speed:1.02,slug:"yude"},
 {name:"Fabrícia",power:"Camisa: amor para Lucas",outfit:"AMO LUCAS ❤️",color:"#8b54d9",speed:1.00,slug:"fabricia"},
 {name:"Ariel",power:"Camisa do Corinthians ⚫⚪",outfit:"CORINTHIANS",color:"#f28c24",speed:1.04,slug:"ariel"},
 {name:"Henrique",power:"Camisa 10 do Neymar 🇧🇷",outfit:"NEYMAR 10",color:"#18a9c4",speed:1.01,slug:"henrique"},
 {name:"Lucas",power:"Camisa: amor para Fabrícia",outfit:"AMO FABRÍCIA ❤️",color:"#65b82d",speed:1.06,slug:"lucas"},
 {name:"Rodrigo",power:"Seu visual original",outfit:"ESTILO CLÁSSICO",color:"#d93476",speed:1.02,slug:"rodrigo"}
];
const $=id=>document.getElementById(id);let chosen=null,game=null,raf=null,lastTime=0;
const screens=["menuScreen","selectScreen","gameScreen"];
function showScreen(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));}
const sprites={};[...characters.map(c=>c.slug),"barbeiro"].forEach(n=>{const im=new Image();im.src=`/static/img/characters/${n}.png`;sprites[n]=im;});
function renderCharacters(){
 $('characterGrid').innerHTML=characters.map((c,i)=>`<button class="character-card" data-index="${i}" aria-label="Escolher ${c.name}"><img class="avatar avatar-img" src="/static/img/characters/${c.slug}.png" alt="Caricatura pixel art de ${c.name}"><strong>${c.name}</strong><small>${c.power}</small></button>`).join('');
 document.querySelectorAll('.character-card').forEach(card=>card.onclick=()=>{chosen=characters[+card.dataset.index];document.querySelectorAll('.character-card').forEach(x=>x.classList.toggle('selected',x===card));$('startGameBtn').disabled=false;});
}
document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.panel').forEach(p=>p.classList.add('hidden'));$(b.dataset.panel).classList.remove('hidden');if(b.dataset.panel==='rankingPanel')loadRanking();});
document.querySelectorAll('.close-panel').forEach(b=>b.onclick=()=>b.parentElement.classList.add('hidden'));
$('playBtn').onclick=()=>{renderCharacters();showScreen('selectScreen')};$('backMenu').onclick=()=>showScreen('menuScreen');$('startGameBtn').onclick=()=>{if(chosen)startGame()};
$('pauseBtn').onclick=pauseGame;$('resumeBtn').onclick=()=>{if(game){game.paused=false;$('pauseOverlay').classList.add('hidden');lastTime=performance.now();raf=requestAnimationFrame(loop)}};
$('quitBtn').onclick=()=>{stopGame();showScreen('menuScreen')};$('playAgainBtn').onclick=startGame;$('homeBtn').onclick=()=>{stopGame();showScreen('menuScreen');$('gameOverOverlay').classList.add('hidden')};$('saveScoreBtn').onclick=saveScore;
async function loadRanking(){try{const r=await fetch('/api/ranking');const d=await r.json();$('rankingList').innerHTML=d.length?d.map(x=>`<li><b>${escapeHtml(x.name)}</b> — ${escapeHtml(x.character)} <strong>${x.score} pts</strong></li>`).join(''):'<li>Seja o primeiro a entrar no ranking!</li>'}catch{$('rankingList').innerHTML='<li>Ranking indisponível.</li>'}}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function saveScore(){const name=$('playerName').value.trim()||'Anônimo';try{await fetch('/api/ranking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,character:chosen.name,score:game?.score||0})});$('saveScoreBtn').textContent='SALVO! ✓';$('saveScoreBtn').disabled=true}catch{$('saveScoreBtn').textContent='ERRO AO SALVAR'}}
const canvas=$('gameCanvas'),ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,GROUND=440;
const keys={};let touch={left:false,right:false};
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if((k===' '||k==='arrowup'||k==='w')&&game&&!game.paused)jump()});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-dir]').forEach(b=>{const d=b.dataset.dir;b.addEventListener('pointerdown',e=>{e.preventDefault();touch[d]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>touch[d]=false))});
function bindJump(id){$(id).addEventListener('pointerdown',e=>{e.preventDefault();jump()})}bindJump('jumpBtn');
function startGame(){showScreen('gameScreen');$('gameOverOverlay').classList.add('hidden');$('pauseOverlay').classList.add('hidden');$('saveScoreBtn').disabled=false;$('saveScoreBtn').textContent='SALVAR NO RANKING';game={x:190,y:GROUND-72,vy:0,onGround:true,barberX:38,world:0,score:0,coins:0,time:0,obstacles:[],coinsList:[],spawn:0,coinSpawn:0,paused:false,over:false,speed:300,hit:0};$('hudCharacter').textContent=chosen.name;for(let i=0;i<5;i++)spawnAhead(500+i*260);lastTime=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function stopGame(){if(game)game.over=true;cancelAnimationFrame(raf);game=null}function pauseGame(){if(!game||game.over)return;game.paused=true;$('pauseOverlay').classList.remove('hidden');cancelAnimationFrame(raf)}
function jump(){if(game&&!game.over&&!game.paused&&game.onGround){game.vy=-720;game.onGround=false}}
function spawnAhead(x){const type=Math.random()<.55?'desk':'box';game.obstacles.push({x,w:type==='desk'?72:48,h:type==='desk'?58:42,type});}
function loop(now){if(!game||game.over||game.paused)return;const dt=Math.min((now-lastTime)/1000,.035);lastTime=now;update(dt);draw();raf=requestAnimationFrame(loop)}
function update(dt){const g=game;g.time+=dt;g.speed=Math.min(470,300+g.time*3.2);const move=(keys.arrowright||keys.d||touch.right?1:0)-(keys.arrowleft||keys.a||touch.left?1:0);g.world+=g.speed*dt*chosen.speed;g.x=Math.max(110,Math.min(310,g.x+move*260*dt));g.vy+=1750*dt;g.y+=g.vy*dt;if(g.y>=GROUND-72){g.y=GROUND-72;g.vy=0;g.onGround=true}
 g.spawn+=dt;if(g.spawn>1.05){spawnAhead(W+80);g.spawn=0}g.coinSpawn+=dt;if(g.coinSpawn>1.35){g.coinsList.push({x:W+40,y:GROUND-105-Math.random()*95,taken:false});g.coinSpawn=0}
 const dx=g.speed*dt;g.obstacles.forEach(o=>o.x-=dx);g.coinsList.forEach(c=>c.x-=dx);g.obstacles=g.obstacles.filter(o=>o.x>-100);g.coinsList=g.coinsList.filter(c=>c.x>-50&&!c.taken);
 const px=g.x+18,py=g.y+38;for(const o of g.obstacles){if(px+22>o.x&&px-18<o.x+o.w&&py+24>GROUND-o.h&&py-25<GROUND){if(g.hit<=0){g.hit=1.0;g.score=Math.max(0,g.score-30);showToast('OPA! BATEU NA CARTEIRA! -30');}}}
 for(const c of g.coinsList){if(Math.hypot(c.x-px,c.y-py)<38){c.taken=true;g.coins++;g.score+=50;showToast('+50 • MOEDA!')}}
 g.hit=Math.max(0,g.hit-dt);g.barberX+=Math.min(48,25+g.time*.22)*dt;if(g.barberX>g.x-65){endGame(false);return}
 g.score+=Math.floor(dt*8);$('score').textContent=String(g.score).padStart(4,'0');$('distance').textContent=`${Math.floor(g.world/12)} m`;$('timer').textContent=`${String(Math.floor(g.time/60)).padStart(2,'0')}:${String(Math.floor(g.time%60)).padStart(2,'0')}`;
 if(g.time>=90)endGame(true);
}
let toastTimer;function showToast(t){$('toast').textContent=t;$('toast').classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.add('hidden'),850)}
function draw(){const g=game;ctx.clearRect(0,0,W,H);
 // sala em movimento
 ctx.fillStyle='#f4d4a1';ctx.fillRect(0,0,W,GROUND);ctx.fillStyle='#dfb77e';ctx.fillRect(0,0,W,120);
 ctx.fillStyle='#344d75';ctx.fillRect(365,25,230,68);ctx.fillStyle='#fff2c4';ctx.font='bold 30px monospace';ctx.textAlign='center';ctx.fillText('3º ANO',480,69);
 for(let x=25-(g.world*.25%230);x<W;x+=230){ctx.fillStyle='#78c5e8';ctx.fillRect(x,140,125,110);ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.strokeRect(x,140,125,110);ctx.strokeStyle='#5a7694';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+62,140);ctx.lineTo(x+62,250);ctx.moveTo(x,195);ctx.lineTo(x+125,195);ctx.stroke();}
 // armários e decoração
 for(let x=0-(g.world*.45%190);x<W;x+=190){ctx.fillStyle='#596c91';ctx.fillRect(x,285,100,110);ctx.fillStyle='#8798b9';ctx.fillRect(x+8,294,84,92);}
 ctx.fillStyle='#b77c4a';ctx.fillRect(0,GROUND,W,H-GROUND);ctx.fillStyle='#815236';for(let x=-(g.world%70);x<W;x+=70)ctx.fillRect(x,GROUND+18,3,H-GROUND);
 // moedas e obstáculos
 for(const c of g.coinsList){ctx.fillStyle='#ffcf28';ctx.beginPath();ctx.ellipse(c.x,c.y,13,19,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#a96812';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#fff3a0';ctx.fillRect(c.x-3,c.y-10,5,19)}
 for(const o of g.obstacles){if(o.type==='desk'){ctx.fillStyle='#81502f';ctx.fillRect(o.x,GROUND-o.h,o.w,o.h);ctx.fillStyle='#d99754';ctx.fillRect(o.x-5,GROUND-o.h,o.w+10,14);ctx.fillStyle='#4a3540';ctx.fillRect(o.x+8,GROUND-12,8,12);ctx.fillRect(o.x+o.w-16,GROUND-12,8,12)}else{ctx.fillStyle='#bd713e';ctx.fillRect(o.x,GROUND-o.h,o.w,o.h);ctx.strokeStyle='#70422e';ctx.lineWidth=5;ctx.strokeRect(o.x,GROUND-o.h,o.w,o.h)}}
 drawSprite('barbeiro',g.barberX,g.y+5,84,94);if(g.hit<=0||Math.floor(g.time*12)%2===0)drawSprite(chosen.slug,g.x,g.y,72,82);
 ctx.textAlign='left';ctx.fillStyle='#2a2034';ctx.font='bold 16px monospace';ctx.fillText('BARBEIRO',Math.max(4,g.barberX-15),g.y-10);ctx.fillText(chosen.name.toUpperCase(),g.x-12,g.y-10);
 ctx.fillStyle='#30243b';ctx.fillRect(0,0,W,9);ctx.fillStyle='#ffcb28';ctx.fillRect(0,0,W*Math.min(1,g.time/90),9);
}
function drawSprite(name,x,y,w,h){const im=sprites[name];if(im&&im.complete&&im.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(im,x-w/2,y-h/2,w,h)}else{ctx.fillStyle='#633';ctx.fillRect(x-w/2,y-h,w,h)}}
function endGame(win){game.over=true;cancelAnimationFrame(raf);$('gameOverOverlay').classList.remove('hidden');$('endTitle').textContent=win?'VOCÊ ESCAPOU!':'O BARBEIRO TE ALCANÇOU!';$('endMessage').textContent=win?'90 segundos de pura correria. Mandou bem!':'A tesoura chegou perto demais! Tente novamente.';$('finalScore').textContent=game.score}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&game&&!game.paused&&!game.over)pauseGame()});
