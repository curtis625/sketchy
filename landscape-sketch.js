
/*
 * Title: Homework 1 - Changing Landscape
 * Author: Jae Curtis
 * Date:  SP26 - 01/19/25
 * Simple Description: A landscape with changing sky design and tree placements every 5 frames, as if the land is passing by quickly. Runs for 20 frames
 * Instructions: Hold down the left mouse button to toggle clouds on for the next frame if desired
 */

function setup() {
  createCanvas(400, 400);
  frameRate(1);
  describe(
    "A landscape with 4 different colors of the sky and 4 different positions of celestial objects. The placement of trees changes every frame while the phase of the sky changes every 5 frames, as if the land is passing by quickly"
  );
}

function draw() {
  //call changing sky & grass
  bg();
  //call trees & clouds (if mouse is held)
  if (mouseIsPressed) {
    for (let t = 0; t < 6; t += 1) {
      //repeat tree calling
      pine(random(10, 391), random(200, 301), random(10, 31), random(50, 101));
      deciduous(random(10, 391), random(200, 301), random(10, 31), random(50, 101));
    }
    //repeat cloud calling
    for (let t = 0; t < 8; t += 1) {
      cloud(random(30, 371), random(20, 101));
    }
  }
  //call trees only
  else {
    for (let t = 0; t < 6; t += 1) {
      //repeat tree calling
      pine(random(10, 391), random(200, 301), random(10, 31), random(50, 101));
      deciduous(random(10, 391), random(200, 301), random(10, 31), random(50, 101));
    }
  }
}

//sky & grass function
function bg() {
  //sky timing
  if (frameCount == 19) {
    //ending the cycle
    noLoop();
  }
  if ((frameCount > 15, frameCount < 20)) {
    background(43, 22, 67); //purple
    //moon night position
    noStroke();
    fill(255, 253, 200);
    circle(200, 75, 100);
    fill(158, 158, 141); //grey
    circle(225, 100, 20);
    circle(230, 80, 10);
    //night grass
    rectMode(CORNER);
    fill(50, 70, 59); //dark blue-green
    rect(0, 300, 400, 100);
  }
  if ((frameCount > 10, frameCount < 15)) {
    background(211, 116, 41); //orange
    //sun evening position
    noStroke();
    fill(255, 160, 45);
    circle(200, 300, 100);
    //evening grass
    rectMode(CORNER);
    fill(194, 198, 144); //light yellow-green
    rect(0, 300, 400, 100);
  }
  if ((frameCount > 5, frameCount < 10)) {
    background(157, 236, 234); //lighter blue
    //sun afternoon position
    noStroke();
    fill(255, 206, 72);
    circle(200, 150, 100);
    //afternoon grass
    rectMode(CORNER);
    fill(99, 205, 127); //light green
    rect(0, 300, 400, 100);
  }
  if (frameCount < 5) {
    background(211, 237, 236); //lightest blue
    //sun morning position
    noStroke();
    fill(255, 195, 104);
    circle(200, 240, 100);
    //morning grass
    rectMode(CORNER);
    fill(144, 198, 159); //light green
    rect(0, 300, 400, 100);
  }
}

//pine tree function
function pine(x, y, w, h) {
  let pLeavesx = random(25,41)
  let pLeavesy = random(100,121)
  //trunk
  rectMode(CENTER);
  fill(61, 30, 22); //dark brown
  rect(x, y + 125, w, h);
  //leaves
  fill(22, 61, 28); //dark green
  triangle(x, y, x - pLeavesx, y + pLeavesy, x + pLeavesx, y + pLeavesy);
}

// //deciduous tree function
function deciduous(x, y, w, h) {
  let dLeavesd = random(95,101)
  rectMode(CENTER);
  fill(94, 66, 59); //light brown
  rect(x, y + 125, w, h);
  //leaves
  fill(54, 87, 59); //grey green
  circle(x, y + 55, dLeavesd);
}

//cloud function
function cloud(x, y) {
  //night cloud color
  if ((frameCount > 15, frameCount < 20)) {
    fill(118, 106, 123, 178); //greyish
  }
  //evening cloud color
  if ((frameCount > 10, frameCount < 15)) {
    fill(253, 219, 188, 178); //orangeish
  }
  //afternoon cloud color
  if ((frameCount > 5, frameCount < 10)) {
    fill(238, 255, 255, 178); //whiteish
  }
  //morning cloud color
  if (frameCount < 5) {
    fill(247, 255, 255, 178); //whiteish
  }
  for (let t = 0; t < 4; t += 1) {
    //repeat cloud structure
    ellipse(
      x + random(0, 41),
      y + random(0, 41),
      (w = random(50, 71)),
      (h = random(50, 71))
    );
  }
}
