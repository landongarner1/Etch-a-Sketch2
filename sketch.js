let myBrush = "oval";
let brushR = 45;
let brushG = 47;
let brushB = 48;
let brushX = 0;
let brushY = 0;
let moveSpeed = 3;
let fileNumber = 0;
let resetbackground = false;
let drawingopacity = 0;
let MovementLock = false;

function setup() {
  createCanvas(1440, 1080);
  rectMode(CENTER);
  angleMode(DEGREES);

  background(74, 93, 35);

  noStroke();
  brushX = width / 2;
  brushY = height / 2;
}

function draw() {
  fill(74, 93, 35, drawingopacity);
  square(width / 2, height / 2, 1440);
  
  if (drawingopacity > 255) {
    resetbackground = false;
    drawingopacity = 0;
    MovementLock = false;
  }

  let moving = false;

  if (keyIsPressed) {
    if (MovementLock == false) {
      if (keyIsDown(87)) { // 'w'
        brushY = brushY - moveSpeed;
        moving = true;
      }
      if (keyIsDown(83)) { // 's'
        brushY = brushY + moveSpeed;
        moving = true;
      }
      if (keyIsDown(65)) { // 'a'
        brushX = brushX - moveSpeed;
        moving = true;
      }
      if (keyIsDown(68)) { // 'd'
        brushX = brushX + moveSpeed;
        moving = true;
      }
      if (keyIsDown(UP_ARROW)) {
        brushY = brushY - moveSpeed;
        moving = true;
      }
      if (keyIsDown(DOWN_ARROW)) {
        brushY = brushY + moveSpeed;
        moving = true;
      }
      if (keyIsDown(LEFT_ARROW)) {
        brushX = brushX - moveSpeed;
        moving = true;
      }
      if (keyIsDown(RIGHT_ARROW)) {
        brushX = brushX + moveSpeed;
        moving = true;
      }
    }
  }

  // keep brush inside the canvas bounds
  brushX = constrain(brushX, 0, width);
  brushY = constrain(brushY, 0, height);

  // only draw while moving with WASD or arrows
  if (moving) {
    fill(brushR, brushG, brushB);
    if (myBrush == "oval") {
      ellipse(brushX, brushY, 20, 40);
    } else if (myBrush == "square") {
      rect(brushX, brushY, 20, 20);
      push();
      translate(brushX, brushY);

      ellipse(-30, 0, 5, 5);
      ellipse(-20, 0, 5, 5);
      ellipse(-10, 0, 5, 5);
      ellipse(0, 0, 5, 5);
      ellipse(10, 0, 5, 5);
      ellipse(20, 0, 5, 5);
      ellipse(30, 0, 5, 5);
      pop();
    } else if (myBrush == "spray") {
      let sprayX = random(-20, 20);
      let sprayY = random(-20, 20);
      let spraySize = random(1, 4);
      push();
      translate(brushX, brushY);
      ellipse(sprayX, sprayY, spraySize, spraySize);
      pop();
    }
  }

  if (resetbackground == true) {
    drawingopacity = drawingopacity + 2;
  }
}

function keyPressed() {
  if (key == "c" || key == "C") {
    resetbackground = true;
    MovementLock = true;
  } else if (key == "l" || key == "L") {
    save("mydrawing" + fileNumber);
    fileNumber = fileNumber + 1;
  } else if (key == "r" || key == "R") {
    brushR = random(255);
    brushG = random(255);
    brushB = random(255);
  } else if (key == "1") {
    myBrush = "oval";
  } else if (key == "2") {
    myBrush = "square";
  }
}


