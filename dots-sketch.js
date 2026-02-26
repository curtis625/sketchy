/*
 * Title: HW 5
 * Author: Jae Curtis
 * Date: February 18, 2026
 * Simple Description: Display of a random assortment of dots that change every frame
 * Instructions: Move the mouse left and right to change the hue of the scene, up and down to change the brightness of the background. Click to freeze on that frame.
 */

let run;

function setup() {
  createCanvas(600, 600);
  colorMode(HSB);
  frameRate(5);
  run = true;
}

function draw() {
  if (run === true) {
    let bgHue = map(mouseX, 0, 600, 0, 359, true);
    let bgBright = map(mouseY, 0, 600, 0, 99, true);
    background(bgHue, 10, bgBright);

    let fillColor = color(bgHue, 20, 50);

    let n = int(random(1, 101));
    for (let i = 0; i < n; i++) {
      let circleX = random(0, 601);
      let circleY = random(0, 601);
      let circleD = random(1, 101);
      fill(fillColor);
      noStroke();
      circle(circleX, circleY, circleD);
    }
  }
}

function mouseClicked() {
  if (run) {
    run = false;
  } else {
    run = true;
  }
}
