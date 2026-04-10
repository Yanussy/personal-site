const c = document.getElementById("canvas1");
const ctx = c.getContext("2d");
let x = 180;
let y = 300;
let camX = 0, camY = 0;
let circle1y = 200;
let circle2y = 360;
let r = 80;
let v ={x:0,y:0};
let loop = function(now){
    requestAnimationFrame(loop);
  window.addEventListener('keyup', function (event) {
    if (event.key === 'a') {
        v.x-=0.001;
          }
    if (event.key === 'd') {
        v.x+=0.001;
    }  
    if(event.key === 'w') {
        v.y-=0.001;
        }
    if (event.key === 's') {
        v.y+= 0.001;
     }  
     });
    camX = x - 180;
    camY = y - 350;

    if(circle1y - camY + r <= 50){
          y = 50;
          console.log(circle1y); 
    }
    if(circle1y - camY - r >= 550){
          y = 550;
          console.log(circle1y); 
    }
    if(x >= 300){
    v.x=v.x*(-0.7);
    x= 300;
    }
    
    if(x <= 50){
      v.x=v.x*(-0.7);
      x = 50;
    }
    if(v.y != 0 && v.y > 0){
    v.y-=0.00999; 
    }
    if(v.y !=0 && v.y< 0) {
    v.y+= 0.00999;
    }
    if(v.x != 0 && v.x > 0){
    v.y-=0.0099; 
    }
    if(v.x !=0 && v.x< 0) {
    v.y+= 0.00099;
    }

    y+=v.y/2;
    x+=v.x/2;
    console.log(v);  
    camX = x - 180;
    camY = y - 300;

    // draw to the canvas 
    ctx.clearRect(0, 0, c.width, c.height);

    ctx.fillStyle = "#B56899";
    ctx.fillRect(0,0,c.width,c.height);

   
    ctx.fillStyle = "#F3D8AD";
    ctx.fillRect(x,y-camY,50,50);

    ctx.fillStyle = "#EDB5D6";
    ctx.beginPath();
    ctx.arc(50, circle1y-camY, r, Math.PI*3/2, Math.PI/2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(350, 360-camY, 80, Math.PI/2, Math.PI*3/2);
    ctx.fill();
    ctx.closePath();
    ctx.strokeStyle = "#EAD6D6";
    ctx.lineWidth = 10;
    ctx.strokeRect(50,50,300,500); 
    ctx.linewidth = 10;
    ctx.beginPath();
    ctx.arc(600, 200, 150, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = "#B56899";
    ctx.lineWidth = 90;
    ctx.strokeRect(-3,0,405,600);
    ctx.font = "100px Arial";
    ctx.fillText(`${Math.floor(Math.sqrt(v.x*v.x+v.y*v.y))}`,405,80);
    };
    
loop();



