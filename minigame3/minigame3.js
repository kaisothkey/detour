let instruments = [];
let junkItems = [];
let score = 0;

function setup() {
  createCanvas(800, 400);
  noCursor(); // Hide default mouse arrow

  // Place 12 junk boxes across the yard sale
  for (let i = 0; i < 12; i++) {
    junkItems.push({
      x: random(80, width - 80),
      y: random(95, height - 75)
    });
  }

  // Place 10 instruments (some tucked right behind the junk boxes!)
  let types = ["guitar", "drum", "banjo"];
  for (let i = 0; i < 10; i++) {
    let bx = random(80, width - 80);
    let by = random(95, height - 75);

    // Tuck the first 6 instruments slightly behind a junk box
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
  // Sunny grassy lawn background
  background(110, 185, 95);

  // Solid brown Yard Sale sign along the top
  drawYardSaleSign();

  // Draw and collect instruments first
  for (let i = instruments.length - 1; i >= 0; i--) {
    let item = instruments[i];
    drawInstrument(item.x, item.y, item.type);

    // Collect instrument when paw touches it (larger grab radius for bigger instruments)
    if (dist(mouseX, mouseY, item.x, item.y) < 45) {
      instruments.splice(i, 1);
      score++;

      // Bring back mouse arrow and reveal Continue Story button at 10
      if (score >= 10) {
        cursor();
        let btn = document.getElementById("continue-btn");
        if (btn) {
          btn.classList.remove("hidden");
        }
      }
    }
  }

  // Draw junk boxes on top
  for (let j of junkItems) {
    drawJunk(j.x, j.y);

    // Lose a point if you bump directly into the center of a junk box
    if (score < 10 && dist(mouseX, mouseY, j.x, j.y) < 26 && score > 0) {
      score--;
      j.x = random(80, width - 80);
      j.y = random(95, height - 75);
    }
  }

  // Score text at the bottom
  fill(255);
  noStroke();
  textSize(22);
  textAlign(LEFT, BASELINE);
  text("Instruments Found: " + score + " / 10", 20, height - 20);

  // Win message at the bottom when all 10 instruments are collected
  if (score >= 10) {
    textSize(18);
    text("You found enough gifts!", 310, height - 20);
  } else {
    // Draw the rummaging dog paw cursor while playing
    drawDogPaw(mouseX, mouseY);
  }
}

// Solid single-color brown Yard Sale sign
function drawYardSaleSign() {
  noStroke();
  fill(139, 90, 43); // Single solid brown color
  rect(270, 15, 260, 44, 8);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(22);
  text("YARD SALE", 400, 37);
  textAlign(LEFT, BASELINE);
}

// Bigger instrument shapes (scaled up so they are larger than the crates)
function drawInstrument(x, y, type) {
  push();
  translate(x, y);
  scale(1.65);
  noStroke();
  rectMode(CENTER);

  if (type === "guitar") {
    rotate(-0.4);
    fill(190, 110, 45);
    ellipse(-12, 0, 24, 22); // Lower body
    ellipse(0, 0, 18, 16);   // Upper body
    fill(110, 60, 25);
    rect(16, 0, 22, 5);      // Centered neck
    rect(28, 0, 6, 8, 2);    // Headstock
    fill(50, 30, 15);
    ellipse(-4, 0, 7, 7);    // Sound hole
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
    ellipse(-10, 0, 24, 24); // Wood rim
    fill(245, 235, 210);
    ellipse(-10, 0, 19, 19); // Cream drum head
    fill(110, 60, 25);
    rect(12, 0, 24, 4);      // Centered neck
    rect(25, 0, 5, 7, 2);    // Peghead
    fill(60);
    rect(-12, 0, 3, 8);      // Bridge
  }
  pop();
}

// Junk box obstacle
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

// Rummaging dog paw cursor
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

