function seek(T){const idx=Math.min(4,Math.floor(T/SD+1e-6));scenes.forEach((s,i)=>{const lt=T-i*SD;if(i!==idx){s.G.setAttribute('display','none');return;}s.G.removeAttribute('display');let op=1;if(i>0)op=eo(P(lt,0,.2));if(i<4)op*=1-P(lt,SD-.18,.18);s.G.setAttribute('opacity',op);s.update(Math.max(0,lt));});}
window.seek=seek;
