 // VARIABLES
   let circles = [];
   let currentColor = 0;
   let moveSpeed = 2;
        
   function setup() {
    createCanvas(windowWidth, windowHeight);
    colorMode(HSB);
    background(10);
     }
        
  function draw() {
   background(10);
            
// CONDITIONAL - Show text if no circles
    if (circles.length === 0) {
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(24);
      text("Click to add circles!", width/2, height/2);
     }
            
// Draw all circles
   for (let i = 0; i < circles.length; i++) {
        let c = circles[i];
                
// Move circle
    c.x += c.speedX;
    c.y += c.speedY;
                
// CONDITIONAL - Bounce off edges
    if (c.x > width || c.x < 0) {
     c.speedX *= -1;
       }
    if (c.y > height || c.y < 0) {
        c.speedY *= -1;
       }
                
// FUNCTION CALL
      drawCircle(c.x, c.y, c.size, c.color);
     }
     }
        
// CUSTOM FUNCTION - Draws a circle
    function drawCircle(x, y, size, col) {
     noStroke();
     fill(col, 80, 100);
     circle(x, y, size);
   }
        
    function mousePressed() {
    let newSize = random(30, 100);
            
// Add new circle at mouse position with random direction
      circles.push({
      x: mouseX,
      y: mouseY,
      size: newSize,
      color: currentColor,
      speedX: random(-moveSpeed, moveSpeed),
      speedY: random(-moveSpeed, moveSpeed)
       });
            
// Change color
       currentColor += 40;
  
// CONDITIONAL - Reset color
      if (currentColor > 360) {
         currentColor = 0;
            }
        }
        
     function keyPressed() {
// CONDITIONAL - Clear on spacebar
    if (key === " ") {
       circles = [];
            }
        }
        
     function windowResized() {
     resizeCanvas(windowWidth, windowHeight);
        }