function setup() {
  createCanvas(400, 400);
  background(18);
}

function draw() {
  background(18);

  strokeWeight(5);

  // 요구사항 1: 도형의 움직임 (기본 애니메이션)
  let quadOffset = 30 * sin(frameCount * 0.03);

  quad(200 + quadOffset,10,100 + quadOffset,200,200 + quadOffset,390,300 + quadOffset,200);
  arc(300,300,100,100,0,radians(200));
  fill(200, 500, 1000);

  // 요구사항 2: 색상 변화
  let c1 = color(255, 100, 100);
  let c2 = color(100, 100, 255);
  let lerpedColor = lerpColor(c1, c2, abs(sin(frameCount * 0.02)));
  fill(lerpedColor);

  quad(200,50,130,200,200,350,270,200);
  arc(300,300,100,100,0,radians(200));
  rectMode(CENTER);
  rect(200, 200, 50, 100);

  // 요구사항 3: 크기 변화
  let ellipseSize = 50 + 50 * abs(sin(frameCount * 0.05));

  fill(255, 0, 0); // red
  ellipse(50, 50, ellipseSize, ellipseSize);

  fill(0, 255, 0); // green
  ellipse(350, 50, ellipseSize, ellipseSize);

  fill(0, 0, 255); // blue
  ellipse(50, 350, ellipseSize, ellipseSize);

  fill(255, 255, 0); // yellow
  ellipse(350, 350, ellipseSize, ellipseSize);


  fill(200, 0, 0); // red
  ellipse(75, 75, 100, 100);

  fill(0, 200, 0); // green
  ellipse(325, 75, 100, 100);

  fill(0, 0, 200); // blue
  ellipse(75, 325, 100, 100);

  fill(255, 200, 0); // yellow
  ellipse(325, 325, 100, 100);

  fill(255, 0, 0); // red
  ellipse(100, 100, 100, 100);

  fill(0, 255, 0); // green
  ellipse(300, 100, 100, 100);

  fill(0, 0, 255); // blue
  ellipse(100, 300, 100, 100);

  fill(255, 255, 0); // yellow
  ellipse(300, 300, 100, 100);
}
function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}