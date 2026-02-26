/*
 * Title: Palm Reading (Project 1)
 * Author: Jae Curtis
 * Date:  February 2026
 * Simple Description: Different hands on a background that may change color
 * Instructions: Click the mouse to generate a hand, the background color changing depending on the X position of the mouse. Click the H key to generate a hand with a random number of fingers missing.
 */

function setup() {
  angleMode(DEGREES);
  colorMode(HSB);
  createCanvas(600, 600);
}

function bg() {
  let bgHue = map(mouseX, 0, 600, 0, 359, true);
  background(bgHue, 20, 20);
  rectMode(CORNER);
  fill(bgHue, 20, 40);
  rect(100, 100, 400, 400);
  push();
  for (let i = 0; i < 4; i++) {
    let circleX = random(100, 501);
    let circleY = random(100, 501);
    let circleD = random(50, 101);
    fill(bgHue, 20, 50);
    noStroke();
    circle(circleX, circleY, circleD);
  }
  pop();
}
function mouseClicked() {
  bg();
  handNormal();
}

function keyPressed() {
  if (key === "h") {
    bg();
    handA();
  }
}

function handNormal() {
  let skinHue = random(30, 51);
  let skinSat = random(30, 51);
  let skinBright = random(30, 99);
  let handColor = color(skinHue, skinSat, skinBright);
  fill(handColor);

  let xScale = random(22, 29); //fingers x position
  let yScale = xScale * 3; //fingers y position
  let handX = xScale * 12; //hand x position
  let handY = xScale * 12; //hand y position
  let handW = xScale * 8; //hand width
  let handH = xScale * 12; //hand height
  let palmX = xScale * 8; //palm x position
  let palmY = xScale * 12; //palm y position
  let palmW = xScale * 8; //palm width
  let palmH = xScale * 6; //palm height

  rectMode(CORNER);
  rect(palmX, palmY, palmW, palmH); //palm
  rectMode(CENTER);
  rect(handX - xScale * 5, handY + yScale * 0.8666, handW / 4, handH / 1.775); //thumb
  rect(handX - xScale * 3, handY - yScale, handW / 4, handH / 2); //pointer
  rect(handX - xScale, handY - yScale, handW / 4, handH / 2); //middle
  rect(handX + xScale, handY - yScale, handW / 4, handH / 2); //ring
  rect(handX + xScale * 3, handY - yScale, handW / 4, handH / 2); //pinky
}

function handA() {
  let skinHue = random(30, 51);
  let skinSat = random(30, 51);
  let skinBright = random(30, 99);
  let handColor = color(skinHue, skinSat, skinBright);
  fill(handColor);

  let xScale = random(22, 29); //fingers x position
  let yScale = xScale * 3; //fingers y position
  let handX = xScale * 12; //hand x position
  let handY = xScale * 12; //hand y position
  let handW = xScale * 8; //hand width
  let handH = xScale * 12; //hand height
  let palmX = xScale * 8; //palm x position
  let palmY = xScale * 12; //palm y position
  let palmW = xScale * 8; //palm width
  let palmH = xScale * 6; //palm height

  rectMode(CORNER);
  rect(palmX, palmY, palmW, palmH); //palm

  rectMode(CENTER);
  let handNum = int(random(0, 5));
  if (handNum >= 1) {
    rect(handX - xScale * 5, handY + yScale * 0.8666, handW / 4, handH / 1.775); //thumb
  }
  if (handNum >= 2) {
    rect(handX - xScale * 3, handY - yScale, handW / 4, handH / 2); //pointer
  }
  if (handNum >= 3) {
    rect(handX - xScale, handY - yScale, handW / 4, handH / 2); //middle
  }
  if (handNum >= 4) {
    rect(handX + xScale, handY - yScale, handW / 4, handH / 2); //ring
  }
  if (handNum >= 5) {
    rect(handX + xScale * 3, handY - yScale, handW / 4, handH / 2); //pinky
  }
}
