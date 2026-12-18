'use strict';
// Protótipo local. A lógica de colisão e pontuação vem do jogo do Studio.
const $ = s => document.querySelector(s);
const engine = window.CoralEngine;
engine.setMaze(MAPA);
const board = $('#board'), button = $('#action');
const choices = [...document.querySelectorAll('input[name=mode]')];
const label = {open:'Campo aberto', maze:'Labirinto'};
const arrows = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
let mode = 'open', phase = 'menu', state, timer, touch = null;
const iconSize = { Gamepad2:22,CircleHelp:23,Trophy:16,ArrowLeftRight:14,Check:14,Pointer:19,Play:18,Pause:18,RotateCcw:20,ArrowLeft:18,X:22 };
function icon(el,name) {
  const n = iconSize[name] || 20;
  el.dataset.icon = name;
  el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(['Play','Pause'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(name==='Check'?3.2:2)+'" stroke-linecap="round" stroke-linejoin="round">'+ICONES[name]+'</svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));

// Agrupar blocos de mesma cor mantém a malha e os personagens editáveis como vetores.
function pixels(w,h) {
  const groups = new Map();
  function block(c,x,y,dx,dy) {
    if (!groups.has(c)) groups.set(c,[]);
    groups.get(c).push('M'+x+' '+y+'h'+dx+'v'+dy+'h-'+dx+'Z');
  }
  function svg(){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+
      [...groups].map(([c,p])=>'<path fill="'+c+'" fill-rule="nonzero" d="'+p.join('')+'"/>').join('')+'</svg>';
  }
  return {block,svg};
}
$('#panorama').innerHTML=Arte.hero();
$('.vista').innerHTML=Arte.hero(true);
$('#open').innerHTML=Arte.sample(false);
$('#maze').innerHTML=Arte.sample(true);
const W=24,H=14,C=14, ink=Arte.ink;
function sprite(rows,colors,size) {
  const v=pixels(rows[0].length*size,rows.length*size);
  rows.forEach((line,y)=>{for(let i=0;i<line.length;){
    let j=i+1;while(j<line.length && line[j]===line[i])j++;
    if(colors[line[i]])v.block(colors[line[i]],i*size,y*size,(j-i)*size,size);
    i=j;
  }});
  return v.svg().split('aria-hidden="true">')[1].split('</svg>')[0];
}
const lion=sprite(LEAO,Arte.lionColors,2);
const face=sprite(CABECA,{k:ink,r:Arte.red,w:'#ffffff'},2);
const xPos=p=>p.x*C+C/2, yPos=p=>p.y*C+C/2;
function makeGrid(walls){
  const v=pixels(336,196);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(walls.has(y*W+x)) v.block('#50435d',x*C,y*C,C,C);
    else v.block('#d9cec1',x*C+6,y*C+6,2,2);
  }
  return v.svg().split('aria-hidden="true">')[1].split('</svg>')[0];
}
let grid;
const pad=n=>String(n).padStart(3,'0');
const memory = {};
function best() {
  try{return Math.max(Number(localStorage.getItem('partida.coral.'+mode))||0,memory[mode]||0)}
  catch{return memory[mode]||0}
}
function draw(){
  const parts=[grid];
  const {food,direction}=state, head=state.body[0];
  const body=state.body;
  // Desenha anéis escuros e claros. A cabeça aponta na direção de movimento.
  body.slice(1).reverse().forEach((p,i)=>{
    const n=body.length-1-i, x=xPos(p), y=yPos(p);
    const fill=[ink,'#fafafa',Arte.red,Arte.red,'#fafafa',ink][(n-1)%6];
    function offset(q){
      let dx=q.x-p.x,dy=q.y-p.y;
      if(Math.abs(dx)>1)dx=-Math.sign(dx);
      if(Math.abs(dy)>1)dy=-Math.sign(dy);
      return [dx,dy];
    }
    const [dx,dy]=offset(body[n-1]);
    if(i===0){
      const angle=dx===1?0:dx===-1?180:dy===1?90:-90;
      parts.push('<path transform="translate('+x+' '+y+') rotate('+angle+')" fill="'+ink+'" d="M7 -7H1v2h-3v2h-3v2h-4v2h4v2h3v2h3v2h6Z"/>');
      return;
    }
    const [bx,by]=offset(body[n+1]);
    const l=dx===-1||bx===-1,r=dx===1||bx===1,u=dy===-1||by===-1,d=dy===1||by===1;
    const box=(a,b,w,h,c)=>'<rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
    parts.push(box(x-7,y-7,14,14,ink),box(x-(l?7:5),y-(u?7:5),10+2*l+2*r,10+2*u+2*d,fill));
  });
  let angle={right:0,up:-90,left:180,down:90}[direction];
  parts.push('<g transform="translate('+xPos(head)+' '+yPos(head)+') rotate('+angle+')"><path fill="'+ink+'" d="M11 0h6v2h-6zM17 -2h3v2h-3zM17 2h3v2h-3z"/><g transform="translate(-13 -8)">'+face+'</g></g>');
  if(food){
    const scale=0.56;
    const fx=Math.min(325,Math.max(11,xPos(food)));
    const fy=Math.min(185,Math.max(11,yPos(food)));
    parts.push('<g transform="translate('+fx+' '+fy+') scale('+scale+') translate(-18 -18)">'+lion+'</g>');
  }
  board.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 196" aria-hidden="true">'+parts.join('')+'</svg>';
  $('#score').textContent=pad(state.score); $('#best').textContent=pad(best());
}
function configure(){
  state=engine.createGame(mode);
  // Mesma partida inicial em cada teste, com o corredor central livre nos dois mapas.
  state.body=[[11,6],[10,6],[9,6],[9,7],[9,8],[8,8],[7,8]].map(([x,y])=>({x,y}));
  state.food={x:17,y:6};
  grid=makeGrid(state.walls);
}
function controls(){
  const active=phase==='playing';
  $('#menu').hidden=true;
  $('#match').hidden=false;
  $('#match-mode').textContent=label[mode];
  $('#rule').textContent=mode==='maze'?'Evite as paredes e o próprio corpo. Cruze pelas aberturas nas bordas.':'Atravesse uma borda para sair na outra. Evite o próprio corpo.';
  const [glyph,word]=({playing:['Pause','Pausar'],paused:['Play','Continuar'],over:['RotateCcw','Jogar de novo']})[phase];
  icon($('#symbol'),glyph);$('#control').textContent=word;
  board.classList.toggle('live',active);
  board.setAttribute('aria-label','Tabuleiro de '+label[mode]+'. Use as setas ou deslize para mudar de direção.');
  const msg=$('#message');
  msg.hidden=active;msg.replaceChildren();
  if(!active){
    msg.textContent=phase==='paused'?'Partida pausada':state.status==='won'?'Você venceu!':'Fim de jogo';
    const resume=document.createElement('small');
    resume.textContent=phase==='paused'?'Use Continuar para voltar.':state.score+(state.score===1?' ponto':' pontos');
    msg.append(resume);
  }
  draw();
}
function select(value,announce=true){
  clearInterval(timer);touch=null;phase='menu';mode=value;
  $('#menu').hidden=false;$('#match').hidden=true;
  choices.forEach(el=>el.checked=el.value===mode);
  $('#verb').textContent='Jogar no '+label[mode].toLowerCase();
  $('#announcement').textContent=announce?label[mode]+' selecionado. '+$('#verb').textContent+'.':'';
}
function tick(){
  if(phase!=='playing')return;
  let before=state.score;
  engine.tick(state);
  if(state.score!==before){
    if(state.score>best()){
      memory[mode]=state.score;
      try{localStorage.setItem('partida.coral.'+mode,String(state.score))}catch{}
    }
    $('#announcement').textContent=state.score+(state.score===1?' ponto':' pontos');
  }
  if(state.status!=='playing'){
    clearInterval(timer);phase='over';controls();
  }else draw();
}
function pause(){
  if(phase!=='playing')return;
  clearInterval(timer);touch=null;phase='paused';controls();
}
function act(){

  if(phase==='playing'){pause();return}
  if(phase==='over'||phase==='menu')configure();
  phase='playing';controls();
  button.focus({preventScroll:true});
  clearInterval(timer);timer=setInterval(tick,275);
}
choices.forEach(el=>el.addEventListener('change',()=>select(el.value)));
$('#start').addEventListener('click',act);
button.addEventListener('click',act);
$('.back').addEventListener('click',()=>{select(mode);$('input:checked').focus({preventScroll:true})});

document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('blur',pause);
document.addEventListener('keydown',ev=>{
  if(ev.ctrlKey || ev.metaKey || ev.altKey)return;
  if(ev.key==='Escape'&&phase==='playing'){pause();return}
  if(phase==='playing'&&Object.hasOwn(arrows,ev.key)){
    ev.preventDefault();engine.turn(state,arrows[ev.key]);return;
  }
  if(ev.key==='Enter'||ev.key===' '){
    if(ev.target.closest('button')){if(ev.repeat)ev.preventDefault();return}
    if(ev.key===' '&&ev.target.matches('input'))return;
    ev.preventDefault();if(!ev.repeat)act();
  }
});
// Impede que a inércia de um gesto no tabuleiro consuma o próximo toque num botão.
board.addEventListener('touchstart',e=>{
  if(phase==='playing' && e.touches.length===1 && e.cancelable)e.preventDefault();
},{passive:false});
board.addEventListener('pointerdown',e=>{
  if(phase!=='playing'||!e.isPrimary||e.button!==0)return;
  touch={id:e.pointerId,x:e.clientX,y:e.clientY};
  board.setPointerCapture(e.pointerId);
});
function handleSwipe(e){
  if(!touch||e.pointerId!==touch.id||phase!=='playing')return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))<12)return;
  engine.turn(state,Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
  touch=null;
}
board.addEventListener('pointermove',handleSwipe);
board.addEventListener('pointerup',e=>{if(touch&&touch.id===e.pointerId){handleSwipe(e);touch=null}});
board.addEventListener('pointercancel',e=>{if(touch&&touch.id===e.pointerId)touch=null});
select('open',false);


