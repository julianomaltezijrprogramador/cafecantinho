function pilotoNatal(){
 const t=movCafe()?0:T,fur='#fff9e9',gold='#ffcb51',coat='#bb1c3e',pine='#125253';
 ctx.save();ctx.translate(-4,-28);ctx.rotate(Math.sin(t*3)*.04);
 const silk=vgrad(-10,25,['#ff6744',coat,'#780e36']);
 // Casaco, cinto e luva que segura as rédeas
 E(0,14,21,21,silk);rr(-4,7,8,17,3,fur,0);rr(-19,18,38,6,3,'#392434');rr(-5,17,10,8,2,gold);rr(-2,19,4,4,1,'#392434',0);
 E(18,11,9,7,silk);E(23,12,5,6,fur);E(28,12,6,5,pine);
 ctx.save();ctx.translate(-15,10);ctx.rotate(-.85+.36*Math.sin(t*7));rr(-6,-23,12,26,6,silk);E(0,-26,7,8,pine);E(6,-24,3,4,pine,1);rr(-8,-21,16,6,3,fur,1);star(-1,-27,3,gold);ctx.restore();
 // Barba recortada, bochechas, sorriso e óculos de aro fino
 E(0,-8,20,19,fur);
 E(1,-9,16,15,vgrad(-22,5,['#ffdbab','#fa996d']));
 for(const d of [-1,1]){E(1+d*11,-5,4,3,'#f77868',0);line([[1+d*4,-16],[1+d*10,-17]],fur,3)}
 ctx.beginPath();ctx.moveTo(-16,-6);ctx.bezierCurveTo(-27,4,-16,11,-11,10);ctx.bezierCurveTo(-11,16,-3,15,-2,19);ctx.bezierCurveTo(5,16,11,18,12,10);ctx.bezierCurveTo(21,10,24,1,17,-7);ctx.quadraticCurveTo(1,0,-16,-6);ctx.fillStyle=vgrad(-7,19,[fur,'#fff','#cbdcec']);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.25;ctx.stroke();
 E(2,3,5,4,'#602135',0);E(2,5,3,1.7,'#ff8585',0);
 for(let d of [-1,1]){
  const x=1+d*7;E(x,-10,2.1,t%3.8>3.65?.35:2.8,'#3e2532',0);if(t%3.8<=3.65)E(x+.6,-11,.85,.85,'white',0);
  E(x,-8,5.7,5,'#ffffff18',1);ctx.strokeStyle=gold;ctx.lineWidth=.75;ctx.stroke();
  ctx.save();ctx.translate(2,-3);ctx.scale(d,1);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(6,-3,13,2);ctx.quadraticCurveTo(4,7,0,2);ctx.fillStyle=fur;ctx.fill();ctx.strokeStyle='#bb9482';ctx.stroke();ctx.restore()
 }
 E(2,-4,4.4,3.2,'#fc8264',1);E(1,-5,1.8,1,'#ffd6ad',0);
 const w=Math.sin(t*4)*3;
 ctx.beginPath();ctx.moveTo(-17,-21);ctx.bezierCurveTo(-16,-35,-29,-27,-35,-29+w);ctx.bezierCurveTo(-21,-54,11,-44,17,-22);ctx.closePath();ctx.fillStyle=vgrad(-44,-18,['#ff6854',coat,'#731837']);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.6;ctx.stroke();
 rr(-20,-26,40,8,4,fur);E(-35,-28+w,6,6,fur);E(12,-25,5,2.8,pine,1);E(16,-29,2.8,5,pine,1);E(16,-24,3,3,'#fc3049',1);star(-6,-32,4,gold);
 ctx.restore()
}
function rastroNatal(){
 if(movCafe())return;
 ctx.save();
 for(let j=0;j<3;j++){
  const g=ctx.createLinearGradient(-230,0,-38,0);g.addColorStop(0,'transparent');g.addColorStop(1,['#ffd358bb','#fff7cbbb','#78ffda99'][j]);
  ctx.beginPath();ctx.moveTo(-47,17+j*3);ctx.bezierCurveTo(-106,-10+j*9,-154,70*Math.sin(T*2+j*.45),-230,12+j*6);ctx.lineWidth=2+j;ctx.strokeStyle=g;ctx.stroke()
 }
 for(let i=0;i<20;i++){let f=(i/20+T*.6)%1;ctx.globalAlpha=1-f;star(-53-170*f,16+Math.sin(i*31+T*2)*22*f,2+3*f,'#fffaca')}
 ctx.restore()
}
