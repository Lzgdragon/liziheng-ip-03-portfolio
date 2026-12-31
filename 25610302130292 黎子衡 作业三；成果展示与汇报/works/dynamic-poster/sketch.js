// 主题：秩序｜抽象包豪斯几何构成【动态版】
let hLines = [];
let vLines = [];
let yellowLines = [];
let yellowDots = [];

function setup() {
  createCanvas(380, 570);
  colorMode(RGB, 255);
  // noLoop(); // 开启动画循环
  describe("高度抽象的包豪斯几何构成，红黄蓝黑与白色负空间交织，断裂网格、弧形结构、错位矩形和疏密节奏");

  // 预生成水平断线数据
  for (let i = 0; i < 14; i++) {
    hLines.push({
      x: random(20, 360),
      y: random(40, 530),
      len: random(20, 90),
      progress: 0
    });
  }
  // 预生成垂直断线数据
  for (let i = 0; i < 14; i++) {
    vLines.push({
      x: random(20, 360),
      y: random(40, 530),
      len: random(20, 90),
      progress: 0
    });
  }
  // 预生成黄色斜线
  for (let i = 0; i < 18; i++) {
    yellowLines.push({
      x: random(30, 350),
      y: random(50, 520),
      baseAngle: random(0, PI),
      len: random(14, 40)
    });
  }
  // 预生成黄色圆点
  for (let i = 0; i < 22; i++) {
    yellowDots.push({
      x: random(20, 360),
      baseX: 0,
      y: random(30, 540),
      r: random(2, 6)
    });
    yellowDots[i].baseX = yellowDots[i].x;
  }
}

function draw() {
  background(245);

  // 底层：大面积灰色块面，建立隐性秩序（静止）
  noStroke();
  fill(232);
  rect(0, 90, 160, 390);
  fill(222);
  rect(260, 0, 120, 180);
  fill(236);
  rect(0, 480, 380, 90);


  // 第一层：水平、垂直断线生长动画
  stroke(20);
  strokeWeight(1);
  for (let obj of hLines) {
    obj.progress += 0.015;
    let currLen = constrain(obj.progress * obj.len, 0, obj.len);
    line(obj.x, obj.y, obj.x + currLen, obj.y);
    if(obj.progress >= 1) obj.progress = 0;
  }
  for (let obj of vLines) {
    obj.progress += 0.012;
    let currLen = constrain(obj.progress * obj.len, 0, obj.len);
    line(obj.x, obj.y, obj.x, obj.y + currLen);
    if(obj.progress >= 1) obj.progress = 0;
  }


  // 第二层：红色块 脉动缩放
  noStroke();
  let redScale = 1 + sin(frameCount * 0.03) * 0.06;
  fill(215, 25, 35);
  push();
  translate(70+55, 40+7); scale(redScale); rect(-55, -7, 110, 14); pop();
  push();
  translate(40+30, 200+30); scale(redScale); rect(-30, -30, 60, 60); pop();
  push();
  translate(290+25, 240+25); scale(redScale); rect(-25, -25, 50, 50); pop();
  push();
  translate(0+70, 340+5); scale(redScale); rect(-70, -5, 140, 10); pop();
  push();
  translate(330+25, 420+50); scale(redScale); rect(-25, -50, 50, 100); pop();


  // 第三层：蓝色弧形圆形 呼吸大小
  fill(30, 70, 175);
  let blueScale = 1 + sin(frameCount * 0.02) * 0.08;
  push();
  translate(190,260); scale(blueScale); arc(0, 0, 180, 180, 0, PI / 2); pop();
  push();
  translate(90,430); scale(blueScale); arc(0,0,120,120, PI, TWO_PI); pop();
  push();
  translate(320,80); scale(blueScale); circle(0,0,46); pop();
  push();
  translate(60,130); scale(blueScale); circle(0,0,22); pop();


  // 第四层：黄色斜线摆动 + 圆点漂移
  stroke(255, 190, 10);
  strokeWeight(3);
  for(let o of yellowLines){
    let swingAngle = o.baseAngle + sin(frameCount*0.02)*0.25;
    line(o.x, o.y, o.x + cos(swingAngle)*o.len, o.y + sin(swingAngle)*o.len);
  }

  noStroke();
  fill(255, 190, 10);
  for(let o of yellowDots){
    o.x = o.baseX + sin(frameCount * 0.015 + o.r) * 12;
    circle(o.x, o.y, o.r);
  }


  // 第五层：黑色重音块与粗线（静止）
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


  // 第六层：白色负形切割（静止）
  noStroke();
  fill(245);
  rect(120, 110, 70, 30);
  rect(220, 320, 50, 50);
  rect(20, 240, 40, 40);
  rect(300, 340, 60, 20);


  // 第七层：半透明灰色复合形（静止）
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