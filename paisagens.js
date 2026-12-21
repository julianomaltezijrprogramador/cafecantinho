// Cenários em coordenadas do mundo, ancorados atrás do café.
function luzCafe(x,y,r,c){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');E(x,y,r,r,g,0)
}
function paisagemCafe(){
 const k=S.env||'campo',t=movCafe()?0:T,b=B(),p=iso(b,b),pi=Math.PI;
 ctx.save();ctx.translate(p[0],p[1]-184);ctx.lineJoin='round';ctx.lineCap='round';
 const ink='#503045',cream='#fff1cd',red='#c64c45',teal='#256568',gold='#ffc454';
 function windowPane(x,y){rr(x-5,y-8,10,15,4,'#ffdb80',1.5);line([[x,y-7],[x,y+6]],ink,1);line([[x-5,y-2],[x+5,y-2]],ink,1);luzCafe(x,y,17,'#ffcb5c77')}
 function roof(x,y,w,h,c){P([[x-w,y],[x,y-h],[x+w,y],[x+w-5,y+5],[x,y-h+8],[x-w+5,y+5]],c,1.8)}
 function drift(x,y){for(let i=0;i<4;i++){let a=(t*.42+i*.25)%1;E(x+12*a+Math.sin(a*5)*3,y-a*37,3+a*6,4+a*4,'rgba(255,255,255,'+(.65*(1-a))+')',0)}}
 function flower(x,y,c){line([[x,y],[x+2,y-9]],teal,1.5);for(let i=0;i<5;i++)E(x+2+Math.cos(i*1.257)*3,y-9+Math.sin(i*1.257)*3,2,2,c,0);E(x+2,y-9,2,2,gold,0)}
 E(0,0,98,23,'#233c3933',0);
 if(k==='campo'){
  for(let i=-5;i<=5;i++){let x=i*16;rr(x-3,-16,6,18,2,cream,1)}rr(-84,-11,168,5,2,cream,1);
  P([[-28,7],[-17,-61],[17,-61],[28,7]],hgrad(-28,28,[cream,'#ffcb85','#bd713e']));
  P([[-27,-57],[0,-85],[27,-57]],red);rr(-8,-14,16,23,7,teal);E(2,-1,2,2,gold,0);
  ctx.save();ctx.translate(0,-54);ctx.rotate(t*.55+.45);
  for(let i=0;i<4;i++){ctx.rotate(pi/2);line([[0,0],[0,-55]],ink,3);P([[0,-15],[13,-25],[13,-56],[0,-56]],cream,1.3);for(let j=0;j<4;j++)line([[0,-27-j*7],[13,-27-j*7]],'#c88252',1)}
  E(0,0,6,6,gold);ctx.restore();
  for(let i=0;i<26;i++)flower((i%2?-1:1)*(20+hash(i,7)*74),6+hash(6,i)*14,i%3?'#fff5c2':'#ff8b80');
 }else if(k==='floresta'){
  for(let i=0;i<9;i++)E(i*18-72,Math.sin(i)*4,22,10,i%2?'#2b6a52':'#40855c',1);
  for(const [x,y,s] of [[-48,0,.6],[39,4,.74],[0,9,1.12]]){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-19,-42,38,44,13,cream);
   rr(-8,-19,16,21,8,teal);windowPane(0,-27);
   E(0,-39,34,9,'#ffbd8c');ctx.beginPath();ctx.moveTo(-36,-39);ctx.bezierCurveTo(-29,-84,26,-87,36,-39);ctx.quadraticCurveTo(2,-30,-36,-39);ctx.fillStyle=vgrad(-77,-36,['#ffb75c','#e54849','#973453']);ctx.fill();ctx.strokeStyle=ink;ctx.stroke();
   for(const [u,v,r] of [[-18,-51,5],[1,-64,4],[14,-47,6],[-6,-44,3]])E(u,v,r,r*.8,cream,0);ctx.restore()
  }
  for(let i=0;i<21;i++){let x=hash(3,i)*240-120+Math.cos(t+i)*8,y=-hash(i,15)*88+Math.sin(t*1.7+i)*10;luzCafe(x,y,9+5*Math.sin(i+t*3),'#ecff77cc');E(x,y,1.6,1.6,cream,0)}
 }else if(k==='praia'){
  for(let i=0;i<4;i++)E(0,-3+i*2,117-i*9,37-i*5,['#379ebd','#68ded4','#fffce6','#ffdf92'][i],0);
  for(let i=0;i<16;i++){let x=hash(i,8)*190-95,y=-25+hash(i,6)*30;line([[x,y],[x+7+4*Math.sin(i+t*2),y]],'#fffadd',1.7)}
  P([[-23,6],[-13,-64],[13,-64],[23,6]],cream);
  for(let j=0;j<2;j++){let y=-12-j*31,w=20-j*4;P([[-w,y],[w,y],[w-2,y-14],[-w+2,y-14]],red,0)}
  rr(-17,-82,34,21,3,teal);windowPane(0,-71);P([[-22,-82],[0,-97],[22,-82]],red);rr(-21,-65,42,6,2,teal);
  let dx=Math.sin(t*.9)*127;P([[0,-72],[dx,-91],[dx,-51]],'#fff6bb68',0);luzCafe(0,-72,23,'#fffbb5');
  ctx.save();ctx.translate(-62,Math.sin(t*2)*3);ctx.rotate(Math.sin(t*2)*.09);P([[-19,0],[18,0],[10,9],[-10,9]],teal);P([[0,-32],[0,-3],[-16,-3]],cream);P([[4,-23],[4,-3],[16,-3]],red);ctx.restore()
 }else if(k==='neve'){
  for(const [x,h] of [[-57,76],[4,105],[58,65]]){P([[x-61,-5],[x,-h],[x+61,-5]],'#82abc9');P([[x,-h],[x+61,-5],[x-7,-5]],'#59789f',0);P([[x-25,-h*.59],[x,-h],[x+25,-h*.59],[x+7,-h*.72],[x,-h*.6],[x-9,-h*.71]],'#fffaff',0)}
  E(0,0,122,19,'#fffaff',1);rr(-37,-30,74,38,4,'#ab5840');rr(17,-57,9,27,2,red);drift(21,-56);P([[-39,-26],[0,-62],[39,-26]],'#904236');roof(0,-26,44,41,'#fffaff');windowPane(-21,-12);windowPane(21,-12);rr(-7,-16,14,24,5,teal);
  line([[-154,-97],[154,-56]],ink,2);
  for(let i=0;i<2;i++){let x=(t*21+i*154+44)%308-154,y=-76.5+x*41/308;line([[x,y],[x,y+10]],ink,2);rr(x-13,y+9,26,21,6,red);rr(x-10,y+12,20,9,3,'#b6edff',1);line([[x,y+12],[x,y+21]],ink,1)}
 }else{
  for(let i=-3;i<=3;i++){let x=i*30,h=[48,74,53,95,56,72,45][i+3];rr(x-16,-h,32,h+4,3,['#4b527d','#bd655a','#397b84'][Math.abs(i)%3]);rr(x-18,-h,36,6,2,cream);
   for(let j=0;j<Math.floor((h-8)/16);j++)for(let d of [-7,7])rr(x+d-4,-10-j*16,8,10,1,Math.sin(i*55+j*3+d+Math.floor(t*.5))>.1?'#ffdb78':'#273959',1)
  }P([[-21,-95],[0,-122],[21,-95]],teal);E(0,-74,18,18,gold);E(0,-74,15,15,cream);for(let j=0;j<12;j++)E(Math.cos(j*pi/6)*12,-74+Math.sin(j*pi/6)*12,1,1,ink,0);
  line([[-7,-79],[0,-74],[Math.sin(t*.45)*10,-74-Math.cos(t*.45)*10]],ink,2);
  for(let i=0;i<2;i++){let x=i?105:-105;line([[x,9],[x,-31]],ink,4);E(x,-33,6,9,cream);luzCafe(x,-33,23,'#ffce61cc')}
 }
 ctx.restore()
}
function arredoresCafe(){
 const t=movCafe()?0:T,k=S.env||'campo',h=iso(B(),B())[1]-184;
 ctx.save();ctx.translate(0,h);
 if(k==='praia'){
  ctx.save();ctx.scale(1,.36);
  for(let i=0;i<4;i++)E(0,-600,1300,725-i*11+Math.sin(t*1.8)*6,['#fff8d5','#8fe6dc','#41bfd1','#238caf'][i],0);
  for(let i=0;i<60;i++){let x=hash(4,i)*860-430,y=-hash(9,i)*520;E(x+9*Math.sin(t+i),y,6+5*Math.cos(t*2+i),2.2,'#faffff9a',0)}
  ctx.restore()
 }
 if(k==='campo'||k==='floresta'){
  for(let j=0;j<12;j++){
   let x=(j%2?1:-1)*(89+10*j),y=11+j*5;E(x,y,14,5,'#16353122',0);
   if(k==='campo'){E(x,y-5,9,8,'#3b9060',1);for(let i=-1;i<2;i++)E(x+i*5,y-7+Math.abs(i)*3,2.5,2.5,i?'#fff3c9':'#ff927c',0)}
   else{rr(x-2,y-9,5,10,2,'#fff1c7',1);E(x,y-9,7,5,'#d94946',1);E(x-2,y-11,1.6,1.5,'#fff',0);luzCafe(x,y-17,11+Math.sin(t*2+j)*4,'#eeff70aa')}
  }
 }
 if(k==='neve'){
  for(let j=0;j<48;j++){let x=hash(16,j)*700-350+9*Math.cos(t+j),y=(hash(1,j)*460+24*t)%460-310;E(x,y,1+j%3,1+j%3,'#ffffffcc',0)}
 }
 if(k==='cidade'){
  for(let d of [-1,1])for(let i=0;i<4;i++){let x=d*(125+i*36),y=16+i*18;line([[x,y],[x,y-37]],'#39465c',3);rr(x-6,y-48,12,15,4,'#ffeda4');luzCafe(x,y-40,20,'#ffeb86bb')}
 }
 ctx.restore()
}
