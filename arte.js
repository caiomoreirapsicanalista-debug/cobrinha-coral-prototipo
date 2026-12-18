'use strict';
// Os elementos são construídos em unidades da grade. A mesma arte serve ao jogo e à maquete.
const Arte = (() => {
  const ink='#211e2c', red='#ee3936', white='#fff9ed', sand='#fffaf0';
  function pixel(w,h){
    const parts=[];
    const block=(c,x,y,a=1,b=1)=>parts.push('<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+c+'"/>');
    const add=svg=>parts.push(svg);
    const sprite=(rows,pal,x,y,s=1)=>rows.forEach((row,j)=>{
      for(let i=0;i<row.length;){
        let n=i+1; while(n<row.length&&row[n]===row[i])n++;
        if(pal[row[i]])block(pal[row[i]],x+i*s,y+j*s,(n-i)*s,s);
        i=n;
      }
    });
    const svg=()=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true" shape-rendering="crispEdges">'+parts.join('')+'</svg>';
    return {block,sprite,add,svg};
  }
  const lionColors={k:ink,r:'#cd4b24',o:'#ff922c',g:'#ffc450',l:'#fff7cf'};
  function hero(empty=false){
    const a=pixel(195,100), b=a.block;
    const strips=['#fffaf0','#fff6e9','#fff0dd','#ffe8cf','#ffe2c0','#ffdbb2','#ffce9d','#ffbd8d','#f5a782'];
    strips.forEach((v,i)=>b(v,0,i*8,195,9));
    for(let i=-19;i<=19;i++){let x=Math.round(Math.sqrt(380-i*i));b('#fff7ce',128-x,38+i,x*2)}
    function cloud(x,y,c){for(const [dx,dy,w,h] of [[0,0,36,2],[3,-2,26,2],[9,-5,14,3],[12,-7,8,2],[38,0,4,1]])b(c,x+dx,y+dy,w,h)}
    cloud(-9,20,'#fffdf7');cloud(51,30,'#fffbeb');cloud(153,26,'#fff9ea');cloud(82,13,'#fffded');
    const star=(x,y,c)=>{b(c,x-2,y,5);b(c,x,y-2,1,5)};
    star(141,16,'#ec6a36');star(44,18,'#f86933');star(110,33,'#fff');star(173,9,'#fff');b('#e88b68',33,28,2,2);
    for(const x of [60,71,34,150]){
      const y=x===60?17:x===71?12:x===34?32:33;
      b('#a66464',x,y,2);b('#a66464',x+2,y+1);b('#a66464',x+3,y,2);
    }
    // Recife ao entardecer, entre o casario, as torres e o rio.
    for(let x=0;x<200;){
      const w=3+(x*17%5),h=4+(x*71%14);b('#ee9c82',x,63-h,w,h);x+=w+1;
    }
    for(const [x,y,w] of [[1,42,8],[13,49,9],[29,38,7],[39,44,8],[53,52,10],[71,43,8],[83,51,11],[135,53,12],[162,43,7],[171,40,5],[181,35,8],[191,44,5]]){
      b('#d97e73',x,y,w,62-y); b('#e78f79',x+1,y+1,w-2,61-y);
      for(let i=y+2;i<61;i+=3)b('#cd776c',x+2,i,w-4);
    }
    for (const x of [99,112]){
      b('#ae6265',x,45,5,16);b('#ae6265',x+1,42,3,4);b('#ae6265',x+2,39,1,4);
      b('#ffe4a3',x+2,46,1,3);b('#ae6265',x+1,40,3);
    }
    for(let j=0;j<6;j++)b('#ae6265',105-j,49+j,6+j*2,11-j);
    b('#ae6265',0,59,195,4);b('#f9b48a',0,63,195,17);
    for(let k=0;k<66;k++){let x=(k*71)%195; b(x>111&&x<140?'#fff6b7':(k%2?'#ef9275':'#ffce9b'),x,63+k*7%16,k%8+2)}
    b('#874e60',0,63,195,2);
    for(let j=0;j<195;j+=17){b('#874e60',j,64,2,7);b('#874e60',j-2,65,6);b('#874e60',j-1,66,4)}
    function palm(x,y,d){
      const c='#573951';for(let k=0;k<43;k++) b(c,x+d*Math.floor(k*k/260),y+k,3);
      for(const s of [-1,1])for(let i=0;i<16;i++){
        b(c,x+s*i,y-6+Math.round((i-8)**2/12),2,2+i%3);
        if(i<12)b(c,x+s*i,y+Math.round((i-3)**2/6),2,2+i%2);
        if(i<10)b(c,x+s*i,y-i-1,2,3);
      }
    }
    palm(14,37,-1);palm(185,44,1);
    for(let x=0;x<=195;x+=2) {
      let h=Math.floor(2+Math.sin(x*0.4)*2+Math.abs(x-94)**4/7600000+(x*17%7)*0.7);
      b('#744254',x,80-h,2,h+1);
    }
    b('#332638',0,80,195,21);b('#995552',0,81,195,3);b('#ffab6a',0,82,195,1);
    for(let i=0;i<63;i++)b(i%3===0?'#a35751':'#523346',(i*51)%195,85+(i*19)%15,i%5+1);
    if(!empty){
      b(ink,24,82,74,3);b(ink,134,82,25,2);
      // Cobrinha de anéis pretos, vermelhos e creme. A cauda faz a curva até a cabeça.
      const seq=[];
      for(let x=24;x<51;x++)seq.push([x,66]);
      for(let i=0;i<=12;i++){let t=i/12*Math.PI/2;seq.push([51+Math.round(Math.sin(t)*10),76-Math.round(Math.cos(t)*10)])}
      for(let x=61;x<79;x++)seq.push([x,76]);
      for(let i=0;i<=12;i++){let t=i/12*Math.PI/2;seq.push([79+Math.round(Math.sin(t)*10),66+Math.round(Math.cos(t)*10)])}
      for(let y=66;y>50;y--)seq.push([89,y]);
      for(let j=0;j<2;j++)seq.forEach(([x,y],i)=>{
        let r=Math.min(6,Math.floor(i/2))+ (1-j)*2;
        let p=i%32,c=p<11?'#f44b3d':p<15?white:p<27?ink:white;
        if(i<12)c=ink;
        b(j?c:ink,x-r,y-r+2,r*2+1,Math.max(1,r*2-3));b(j?c:ink,x-r+2,y-r,Math.max(1,r*2-3),r*2+1);
      });
      const head=[
        '.....kkkkkkkkkk.......','...kkrrrrrrrrrrkk.....','..krrhhhhrrrwwrrrk....',
        '.krhhrrrrrrwkkwrrrkk..','.krrrrrrrrrwkwkrrrrrk.','krrrrrrrrrrwkkkrrrrrrk',
        'krrrrrrrrrrrwwrrrrkrkk','krrrrrrrrrrrrrrrrrrrrk','krrrrrrrrrrrrrrrrrrrrk',
        '.kddrrrrrkkrrrrrrrrrk.','.kddrrrrrrrkkkkkkkkk..','..kddrrrrwwwyyyyyyyyk.',
        '...kkdrrwwwwwwwwwwwk..','.....kkkkkkkkkkkkkk...'];
      a.sprite(head,{k:ink,r:red,h:'#ff9268',w:'#fffcef',y:'#ffddaa',d:'#b72537'},76,29,2);
      b('#b61d33',116,49,10,2);b('#b61d33',126,47,4,2);b('#b61d33',126,51,4,2);
      a.sprite(LEAO,lionColors,132,47,2);star(166,49,'#fffddc');star(57,44,'#fffce0');star(124,71,'#fff9d9');
    }
    return a.svg();
  }
  function sample(maze){
    const v=pixel(96,56),b=v.block;
    for(let y=0;y<14;y++)for(let x=0;x<24;x++){
      if(maze&&MAPA[y][x]==='#')b('#3c3646',x*4,y*4,4,4);
      else if(x%2&&y%2)b('#b8b0a8',x*4+1,y*4+1);
    }
    const colors=[ink,'#ed3836',ink,ink,'#ed3836',ink];
    [[5,6],[6,6],[6,7],[7,7],[8,7],[9,7]].forEach(([x,y],i)=>b(colors[i],x*4,y*4,4,4));
    b(ink,39,27,6,6);b('#fff',43,28);b(red,45,30,2);
    v.sprite(LEAO,lionColors,62,19,1);
    return v.svg();
  }
  return {ink,white,red,lionColors,hero,sample};
})();

