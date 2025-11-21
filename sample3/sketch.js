let mouthY = 35; 
let pupilOffsetLx = 0, pupilOffsetRx = 0; 

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(200,100,40);

  let cx = 300;
  let cy = 200;

  if (keyIsDown(UP_ARROW)) mouthY -= 3;
  if (keyIsDown(DOWN_ARROW)) mouthY += 3;

  // 얼굴
  noStroke();
  fill(215, 170, 140);
  ellipse(cx, cy, 150, 175);
  
  // 머리
  fill(30, 30, 30);
  ellipse(cx, cy - 60, 140, 70);
  rect(cx - 70, cy - 60, 140, 35);

  // 머리카락
  fill(30, 30, 30);
  triangle(cx - 70, cy - 60, cx - 35, cy - 65, cx - 25, cy - 40);
  triangle(cx - 68, cy - 20, cx - 35, cy - 65, cx - 25, cy - 40);
  triangle(cx - 15, cy - 10, cx - 10, cy - 70, cx, cy - 40);
  triangle(cx, cy - 10, cx + 10, cy - 70, cx + 20, cy - 40);
  triangle(cx + 20, cy - 10, cx + 10, cy - 70, cx + 20, cy - 40);
  triangle(cx, cy - 10, cx + 10, cy - 30, cx + 20, cy - 40);
  triangle(cx - 60, cy - 10, cx + 10, cy - 80, cx + 20, cy - 40);
  triangle(cx + 40, cy - 10, cx + 10, cy - 70, cx + 50, cy - 40);
  triangle(cx + 20, cy - 10, cx + 35, cy - 65, cx + 50, cy - 40);
  triangle(cx - 35, cy - 20, cx - 35, cy - 65, cx - 25, cy - 40);
  triangle(cx - 25, cy - 10, cx - 10, cy - 70, cx, cy - 40);
  triangle(cx + 50, cy - 10, cx + 10, cy - 70, cx + 20, cy - 40);
  triangle(cx + 40, cy - 10, cx + 35, cy - 65, cx + 50, cy - 40);
  triangle(cx + 30, cy - 30, cx + 60, cy - 60, cx + 50, cy - 10);

  // 귀
  fill(215, 170, 140);
  ellipse(cx - 75, cy, 28, 44);
  ellipse(cx + 75, cy, 28, 44);

  // 흰자(눈)
  fill(35,35,35);
  ellipse(cx - 30, cy - 5, 20, 16);
  ellipse(cx + 30, cy - 5, 20, 16);

  // 검은자(눈)
  let left_pupil_x = cx - 30, right_pupil_x = cx + 30;
  if (mouseX < width/3) {
    pupilOffsetLx = -4;
    pupilOffsetRx = -4;
  } else if (mouseX > 2*width/3) {
    pupilOffsetLx = 4;
    pupilOffsetRx = 4;
  } else {
    pupilOffsetLx = 0;
    pupilOffsetRx = 0;
  }
  fill(255);
  ellipse(left_pupil_x + pupilOffsetLx, cy - 5, 7, 7);
  ellipse(right_pupil_x + pupilOffsetRx, cy - 5, 7, 7);

  // 코
  stroke(160, 115, 90);
  strokeWeight(3);
  line(cx, cy, cx, cy + 20);

  // 입 
  noFill();
  stroke(130, 70, 70);
  strokeWeight(2);
  arc(cx, cy + mouthY, 36, 15, 0, PI);

  //셔츠
  noStroke();
  fill(40, 40, 40);
  rect(cx - 75, cy + 75, 150, 100, 21);
  fill(80, 80, 80);
  rect(cx - 28, cy + 75, 56, 100, 14);
  
  // 단추
  fill(180);
  ellipse(cx, cy + 105, 11, 11);
  ellipse(cx, cy + 130, 11, 11);
  
  // 카라
  fill(70, 70, 70);
  triangle(cx - 28, cy + 75, cx - 15, cy + 95, cx, cy + 75);
  triangle(cx + 28, cy + 75, cx + 15, cy + 95, cx, cy + 75);
}

function keyPressed() {
  if (keyCode === UP_ARROW) {
    mouthY -= 3;
  }
  if (keyCode === DOWN_ARROW) {
    mouthY += 3;
  }
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}
