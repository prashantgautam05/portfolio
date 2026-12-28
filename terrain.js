const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
function paint(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;ctx.scale(w*d/900,h*d/600);
 const grad=ctx.createLinearGradient(130,0,850,0);
 ['#7684ff','#508fff','#51e6ff','#a698ff','#8566ff'].forEach((c,i)=>grad.addColorStop(i/4,c));
 ctx.fillStyle=grad;ctx.strokeStyle=grad;
 let seed=9;for(let i=0;i<520;i++){seed=seed*16807%2147483647;ctx.globalAlpha=.15+i%5*.11;ctx.fillRect(seed%900,Math.floor(seed/900)%600,1.4,1.4)}
 for(let j=0;j<102;j++){
 const z=j/102;
 ctx.beginPath();
 for(let i=0;i<201;i++){
 const x=i*4.55,y=365+z*196-235*Math.exp(-(((x-518+135*z)/173)**2))*Math.exp(-3*z*z)+43*Math.sin(x*.012+5*z)+28*Math.cos(x*.019-6*z)+18*Math.sin(x*.007+11*z);
 ctx.globalAlpha=.42+.55*Math.sin(z*3.14);
 ctx.fillRect(x,y,1.45+z,1.45+z);ctx.lineTo(x,y)
 }
 ctx.globalAlpha=.25;ctx.lineWidth=.65;ctx.stroke()
 }
}
new ResizeObserver(paint).observe(canvas)
