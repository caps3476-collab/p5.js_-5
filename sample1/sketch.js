function setup() {
  createCanvas(400, 400);
  background(18);

  strokeWeight(5);

  quad(200,10,100,200,200,390,300,200);
  arc(300,300,100,100,0,radians(200));
  fill(200, 500, 1000);

  quad(200,50,130,200,200,350,270,200);
  arc(300,300,100,100,0,radians(200));
  fill(0, 255, 1000);

  rectMode(CENTER);
  rect(200, 200, 50, 100);

  fill(255, 0, 0);
  ellipse(50, 50, 100, 100);

  fill(0, 255, 0);
  ellipse(350, 50, 100, 100);

  fill(0, 0, 255);
  ellipse(50, 350, 100, 100);

  fill(255, 255, 0);
  ellipse(350, 350, 100, 100);

  fill(200, 0, 0);
  ellipse(75, 75, 100, 100);

  fill(0, 200, 0);
  ellipse(325, 75, 100, 100);

  fill(0, 0, 200);
  ellipse(75, 325, 100, 100);

  fill(255, 200, 0);
  ellipse(325, 325, 100, 100);

  fill(255, 0, 0);
  ellipse(100, 100, 100, 100);

  fill(0, 255, 0);
  ellipse(300, 100, 100, 100);

  fill(0, 0, 255);
  ellipse(100, 300, 100, 100);

  fill(255, 255, 0);
  ellipse(300, 300, 100, 100);
}
