let cars = [];
let score = 0;

function setup() {
  createCanvas(800, 400);
  textFont("LesFlosSans");
  document.fonts.load('24px "LesFlosSans"');
}

function draw() {
  background(135, 206, 235);
  fill(80);
  noStroke();
  rect(0, 220, width, 180);

  stroke(255, 204, 0);
  strokeWeight(4);
  for (let x = 0; x < width; x += 50) {
    line(x, 310, x + 25, 310);
  }
  noStroke();

  if (frameCount % 60 === 0 && score < 15) {
    cars.push({
      x: -80,
      y: random(250, 360),
      speed: random(4, 8),
      carColor: color(random(50, 255), random(50, 255), random(50, 255))
    });
  }

  for (let i = cars.length - 1; i >= 0; i--) {
    let c = cars[i];
    c.x += c.speed;

    drawCar(c.x, c.y, c.carColor);

    if (c.x > width + 100) {
      cars.splice(i, 1);
    }
  }

  fill(255);
  textFont("LesFlosSans");
  textSize(24);
  text("Rides Caught: " + score + " / 15", 20, 40);

  if (score >= 15) {
    text("You caught a ride! Click Continue Story below.", 20, 75);
  }
}

function drawCar(x, y, col) {
  push();
  translate(x, y);
  rectMode(CENTER);
  noStroke();

  fill(col);
  rect(0, 0, 100, 30, 8);
  rect(-5, -20, 55, 22, 8);

  fill(200, 235, 255);
  rect(8, -19, 20, 14, 3);
  rect(-16, -19, 18, 14, 3);

  fill(30);
  ellipse(-28, 16, 24, 24);
  ellipse(28, 16, 24, 24);
  fill(180);
  ellipse(-28, 16, 10, 10);
  ellipse(28, 16, 10, 10);
  pop();
}

function mousePressed() {
  for (let i = cars.length - 1; i >= 0; i--) {
    let c = cars[i];
    let d = dist(mouseX, mouseY, c.x, c.y);
    if (d < 55) {
      score++;
      cars.splice(i, 1);

      if (score >= 15) {
        cars = [];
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
      break;
    }
  }
}

document.addEventListener("mousemove", (e) => {
  const cursorImg = document.getElementById("cursor-img");
  if (!cursorImg) return;

  if (score >= 15) {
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
