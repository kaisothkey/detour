let instruments = [];
let junkItems = [];
let score = 0;

function setup() {
  createCanvas(800, 400);
  textFont("LesFlosSans");
  document.fonts.load('22px "LesFlosSans"');
  noCursor();

  for (let i = 0; i < 12; i++) {
    junkItems.push({
      x: random(80, width - 80),
      y: random(95, height - 75)
    });
  }

  let types = ["guitar", "drum", "banjo"];
  for (let i = 0; i < 10; i++) {
    let bx = random(80, width - 80);
    let by = random(95, height - 75);

    if (i < 6) {
      let box = junkItems[i];
      bx = box.x + random(-18, 18);
      by = box.y + random(-14, 14);
    }

    instruments.push({
      x: bx,
      y: by,
      type: random(types)
    });
  }
}

function draw() {
  background(110, 185, 95);

  drawYardSaleSign();

  for (let i = instruments.length - 1; i >= 0; i--) {
    let item = instruments[i];
    drawInstrument(item.x, item.y, item.type);

    if (dist(mouseX, mouseY, item.x, item.y) < 45) {
      instruments.splice(i, 1);
      score++;

      if (score >= 10) {
        cursor();
        let btn = document.getElementById("continue-btn");
        if (btn) {
          btn.classList.remove("hidden");
        }
      }
    }
  }

  for (let j of junkItems) {
    drawJunk(j.x, j.y);

    if (score < 10 && dist(mouseX, mouseY, j.x, j.y) < 26 && score > 0) {
      score--;
      j.x = random(80, width - 80);
      j.y = random(95, height - 75);
    }
  }

  fill(255);
  noStroke();
  textFont("LesFlosSans");
  textSize(22);
  textAlign(LEFT, BASELINE);
  text("Instruments Found: " + score + " / 10", 20, height - 20);

  if (score >= 10) {
    textSize(18);
    text("You found enough gifts!", 310, height - 20);
  } else {
    drawDogPaw(mouseX, mouseY);
  }
}

function drawYardSaleSign() {
  noStroke();
  fill(139, 90, 43);
  rect(270, 15, 260, 44, 8);
  fill(255);
  textFont("LesFlosSans");
  textAlign(CENTER, CENTER);
  textSize(22);
  text("YARD SALE", 400, 37);
  textAlign(LEFT, BASELINE);
}

function drawInstrument(x, y, type) {
  push();
  translate(x, y);
  scale(1.65);
  noStroke();
  rectMode(CENTER);

  if (type === "guitar") {
    rotate(-0.4);
    fill(190, 110, 45);
    ellipse(-12, 0, 24, 22);
    ellipse(0, 0, 18, 16);
    fill(110, 60, 25);
    rect(16, 0, 22, 5);
    rect(28, 0, 6, 8, 2);
    fill(50, 30, 15);
    ellipse(-4, 0, 7, 7);
  } else if (type === "drum") {
    fill(220, 50, 50);
    rect(0, 4, 28, 18, 3);
    fill(245);
    ellipse(0, -5, 28, 10);
    stroke(210, 170, 110);
    strokeWeight(2);
    line(-14, -14, 6, -4);
    line(14, -14, -6, -4);
    noStroke();
  } else {
    rotate(-0.4);
    fill(130, 75, 35);
    ellipse(-10, 0, 24, 24);
    fill(245, 235, 210);
    ellipse(-10, 0, 19, 19);
    fill(110, 60, 25);
    rect(12, 0, 24, 4);
    rect(25, 0, 5, 7, 2);
    fill(60);
    rect(-12, 0, 3, 8);
  }
  pop();
}

function drawJunk(x, y) {
  push();
  translate(x, y);
  noStroke();
  rectMode(CENTER);
  fill(130, 100, 70);
  rect(0, 0, 48, 36, 4);
  stroke(80, 60, 40);
  strokeWeight(3);
  line(-20, -14, 20, 14);
  line(20, -14, -20, 14);
  noStroke();
  pop();
}

function drawDogPaw(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill(139, 90, 43);
  ellipse(0, 6, 26, 20);
  ellipse(-14, -8, 10, 13);
  ellipse(-5, -14, 10, 13);
  ellipse(5, -14, 10, 13);
  ellipse(14, -8, 10, 13);
  pop();
}
