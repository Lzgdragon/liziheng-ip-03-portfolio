// 主题：秩序｜抽象包豪斯几何构成
function setup() {
  createCanvas(380, 570);
  colorMode(RGB, 255);
  noLoop();
  describe("高度抽象的包豪斯几何构成，红黄蓝黑与白色负空间交织，断裂网格、弧形结构、错位矩形和疏密节奏");
}

function draw() {
  background(245);
  noStroke();

  // 底层：大面积灰色块面，建立隐性秩序
  fill(232);
  rect(0, 90, 160, 390);
  fill(222);
  rect(260, 0, 120, 180);
  fill(236);
  rect(0, 480, 380, 90);

  // 第一层：垂直与水平断裂网格
  stroke(20);
  strokeWeight(1);
  for (let i = 0; i < 14; i++) {
    let x = random(20, 360);
    let y = random(40, 530);
    let len = random(20, 90);
    line(x, y, x + len, y);
  }

  for (let i = 0; i < 14; i++) {
    let x = random(20, 360);
    let y = random(40, 530);
    let len = random(20, 90);
    line(x, y, x, y + len);
  }

  // 第二层：红色压迫形块面
  noStroke();
  fill(215, 25, 35);
  rect(70, 40, 110, 14);
  rect(40, 200, 60, 60);
  rect(290, 240, 50, 50);
  rect(0, 340, 140, 10);
  rect(330, 420, 50, 100);

  // 第三层：蓝色弧形与圆形系统
  noStroke();
  fill(30, 70, 175);
  arc(190, 260, 180, 180, 0, PI / 2);
  arc(90, 430, 120, 120, PI, TWO_PI);
  circle(320, 80, 46);
  circle(60, 130, 22);

  // 第四层：黄色动态短线与点结构
  stroke(255, 190, 10);
  strokeWeight(3);
  for (let i = 0; i < 18; i++) {
    let x = random(30, 350);
    let y = random(50, 520);
    let angle = random(0, PI);
    let len = random(14, 40);
    line(x, y, x + cos(angle) * len, y + sin(angle) * len);
  }

  noStroke();
  fill(255, 190, 10);
  for (let i = 0; i < 22; i++) {
    let x = random(20, 360);
    let y = random(30, 540);
    let r = random(2, 6);
    circle(x, y, r);
  }

  // 第五层：黑色重音块与粗线
  noStroke();
  fill(15);
  rect(160, 170, 14, 110);
  rect(240, 380, 100, 14);
  rect(20, 500, 80, 10);

  stroke(15);
  strokeWeight(5);
  line(140, 40, 240, 40);
  line(30, 300, 120, 300);
  line(340, 140, 340, 200);

  // 第六层：白色负形切割，制造“被遮挡”的抽象关系
  noStroke();
  fill(245);
  rect(120, 110, 70, 30);
  rect(220, 320, 50, 50);
  rect(20, 240, 40, 40);
  rect(300, 340, 60, 20);

  // 第七层：半透明灰色复合形
  fill(0, 0, 0, 18);
  beginShape();
  vertex(180, 80);
  vertex(300, 130);
  vertex(260, 230);
  vertex(140, 180);
  endShape(CLOSE);

  beginShape();
  vertex(60, 380);
  vertex(180, 360);
  vertex(200, 460);
  vertex(80, 480);
  endShape(CLOSE);
}