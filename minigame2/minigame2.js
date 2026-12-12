let bones = [];
let cacti = [];
let score = 0;

function setup() {
  createCanvas(800, 400);
  textFont("LesFlosSans");
  document.fonts.load('24px "LesFlosSans"');

  for (let i = 0; i < 10; i++) {
    bones.push({
      x: random(80, width - 120),
      y: random(90, height - 60)
    });
  }

  for (let i = 0; i < 8; i++) {
    cacti.push({
      x: random(80, width - 120),
      y: random(90, height - 60),
      hitCooldown: 0
    });
  }
}

function draw() {
  background(237, 201, 138);

  drawHouse(width - 60, 70);

  for (let i = bones.length - 1; i >= 0; i--) {
    let b = bones[i];
    drawBone(b.x, b.y);

    if (dist(mouseX, mouseY, b.x, b.y) < 35) {
      bones.splice(i, 1);
      score++;

      if (score >= 10) {
        document.body.classList.add("game-won");
        const cursorImg = document.getElementById("cursor-img");
        if (cursorImg) {
          cursorImg.style.display = "none";
        }
        const btn = document.getElementById("continue-btn");
        if (btn) {
          btn.classList.remove("hidden");
        }
      }
    }
  }

  for (let c of cacti) {
    drawCactus(c.x, c.y);

    if (c.hitCooldown > 0) {
      c.hitCooldown--;
    }

    if (score < 10 && dist(mouseX, mouseY, c.x, c.y) < 28 && c.hitCooldown === 0) {
      if (score > 0) {
        score--;
      }
      c.hitCooldown = 45;
    }
  }

  fill(255);
  textFont("LesFlosSans");
  textSize(24);
  text("Bones Sniffed: " + score + " / 10", 20, 40);

  if (score >= 10) {
    text("You found the trail to Spike's house!", 20, 75);
  }
}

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

  stroke(255, 225, 75);
  strokeWeight(2);
  line(-8, -14, -12, -16);
  line(8, -12, 12, -14);
  line(-8, 6, -12, 5);
  line(8, 12, 12, 11);
  line(-21, -14, -25, -16);
  line(-16, -21, -16, -25);
  line(21, -8, 25, -10);
  line(16, -15, 16, -19);
  pop();
}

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

document.addEventListener("mousemove", (e) => {
  const cursorImg = document.getElementById("cursor-img");
  if (!cursorImg) return;

  if (score >= 10) {
    cursorImg.style.display = "none";
    return;
  }

  cursorImg.style.display = "block";
  cursorImg.style.left = e.clientX + "px";
  cursorImg.style.top = e.clientY + "px";
});

document.addEventListener("mouseleave", () => {
  const cursorImg = document.getElementById("cursor-img");
  if (cursorImg) {
    cursorImg.style.display = "none";
  }
});
