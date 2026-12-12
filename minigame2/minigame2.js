let bones = [];
let cacti = [];
let score = 0;

function setup() {
  createCanvas(800, 400);
  noCursor(); // Hide default mouse arrow

  // Place 10 bones in the desert
  for (let i = 0; i < 10; i++) {
    bones.push({
      x: random(80, width - 120),
      y: random(90, height - 60)
    });
  }

  // Place 8 cacti in the desert
  for (let i = 0; i < 8; i++) {
    cacti.push({
      x: random(80, width - 120),
      y: random(90, height - 60)
    });
  }
}

function draw() {
  // Desert sand background
  background(237, 201, 138);

  // Spike's house on the right
  drawHouse(width - 60, 70);

  // Draw and collect bones
  for (let i = bones.length - 1; i >= 0; i--) {
    let b = bones[i];
    drawBone(b.x, b.y);

    // Collect bone when dog nose touches it
    if (dist(mouseX, mouseY, b.x, b.y) < 35) {
      bones.splice(i, 1);
      score++;

      // Bring back mouse arrow and show Continue Story button at 10 bones
      if (score >= 10) {
        cursor();
        let btn = document.getElementById("continue-btn");
        if (btn) {
          btn.classList.remove("hidden");
        }
      }
    }
  }

  // Draw cacti (only active while playing)
  for (let c of cacti) {
    drawCactus(c.x, c.y);

    // Lose a point if you touch a cactus before finishing
    if (score < 10 && dist(mouseX, mouseY, c.x, c.y) < 28 && score > 0) {
      score--;
      c.x = random(80, width - 120);
      c.y = random(90, height - 60);
    }
  }

  // Score text
  fill(255);
  textSize(24);
  text("Bones Sniffed: " + score + " / 10", 20, 40);

  // Win message when all 10 bones are collected
  if (score >= 10) {
    text("You found the trail to Spike's house!", 20, 75);
  } else {
    // Draw the dog nose cursor while playing
    drawDogNose(mouseX, mouseY);
  }
}

// Dog nose shape
function drawDogNose(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill(190, 145, 95); // Snout fur
  ellipse(0, 6, 50, 40);
  fill(45, 30, 25); // Nose pad
  ellipse(0, -2, 36, 24);
  fill(15); // Nostrils
  ellipse(-8, -2, 7, 5);
  ellipse(8, -2, 7, 5);
  pop();
}

// Cactus shape
function drawCactus(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill(46, 139, 87);
  rectMode(CENTER);
  rect(0, 0, 16, 48, 8);
  rect(-12, -4, 14, 10, 5);
  rect(-16, -12, 10, 18, 5);
  rect(12, 2, 14, 10, 5);
  rect(16, -6, 10, 18, 5);
  pop();
}

// Bone shape
function drawBone(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill(255, 250, 240);
  rectMode(CENTER);
  rect(0, 0, 28, 8, 3);
  ellipse(-14, -4, 10, 10);
  ellipse(-14, 4, 10, 10);
  ellipse(14, -4, 10, 10);
  ellipse(14, 4, 10, 10);
  pop();
}

// Spike's house shape
function drawHouse(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill(210, 105, 75);
  rectMode(CENTER);
  rect(0, 10, 50, 36);
  fill(120, 60, 40);
  triangle(-32, -8, 32, -8, 0, -32);
  fill(80, 40, 20);
  rect(0, 18, 14, 20);
  pop();
}
