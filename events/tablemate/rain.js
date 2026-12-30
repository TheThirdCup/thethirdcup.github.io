const glyphs='0123456789ABCDEF<>:+=*ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ';
const fraction=(i,salt)=>((Math.imul(i+17,0x9e3779b1)^Math.imul(i+salt,0x85ebca6b))>>>0)/4294967296;
const glyph=(i,salt)=>glyphs[Math.floor(fraction(i,salt)*glyphs.length)];

export function rainStreams(count){
  return Array.from({length:count},(_,i)=>({
    x:(i+.25+.5*fraction(i,11))/count,
    speed:9+14*fraction(i,24),
    phase:fraction(i,39),
    opacity:.35+.61*fraction(i,54),
    text:Array.from({length:8+Math.floor(10*fraction(i,72))},(_,j)=>glyph(j+i*29,90)),
  }));
}

export function paintCardRain(ctx,width,height){
  const step=24;
  ctx.font='18px ui-monospace, monospace';
  rainStreams(63).forEach((stream,i)=>{
    const x=Math.round(stream.x*width);
    const head=Math.round((i%2===0?stream.phase:1-stream.phase)*(height+60));
    const edge=x<74||x>width-74;
    stream.text.forEach((char,j)=>{
      const y=head-(stream.text.length-1-j)*step;
      if(y<20||y>height-12)return;
      const tip=j===stream.text.length-1;
      const alpha=(edge ? .34 : .12)*stream.opacity*(.15+.85*j/(stream.text.length-1));
      ctx.fillStyle=`rgba(${tip?'154,255,194':'72,231,133'},${alpha.toFixed(3)})`;
      ctx.fillText(char,x,y);
    });
  });
}
