let cars = [];
let score = 0;

function setup() {
  createCanvas(800, 400);
  noCursor(); // Hide the default mouse arrow
}

function draw() {
  // Sky and road background
  background(135, 206, 235);
  fill(80);
  noStroke();
  rect(0, 220, width, 180);

  // Yellow dashed road line
  stroke(255, 204, 0);
  strokeWeight(4);
  for (let x = 0; x < width; x += 50) {
    line(x, 310, x + 25, 310);
  }
  noStroke();

  // Spawn a new car randomly every ~60 frames (stops once score hits 15)
  if (frameCount % 60 === 0 && score < 15) {
    cars.push({
      x: -80,
      y: random(250, 360),
      speed: random(4, 8),
      carColor: color(random(50, 255), random(50, 255), random(50, 255))
    });
  }

  // Move and draw all cars
  for (let i = cars.length - 1; i >= 0; i--) {
    let c = cars[i];
    c.x += c.speed;

    drawCar(c.x, c.y, c.carColor);

    // Remove car if it drives off the right side
    if (c.x > width + 100) {
      cars.splice(i, 1);
    }
  }

  // Display Score and Goal
  fill(255);
  textSize(24);
  text("Rides Caught: " + score + " / 15", 20, 40);

  // Display win text once 15 rides are caught
  if (score >= 15) {
    text("You caught a ride! Click Continue Story below.", 20, 75);
  }

  // Draw the dog paw cursor while playing
  if (score < 15) {
    drawDogPaw(mouseX, mouseY);
  }
}

// Custom shape function for a car
function drawCar(x, y, col) {
  push();
  translate(x, y);
  rectMode(CENTER);
  noStroke();

  // Car body
  fill(col);
  rect(0, 0, 100, 30, 8);
  // Car roof
  rect(-5, -20, 55, 22, 8);

  // Windows
  fill(200, 235, 255);
  rect(8, -19, 20, 14, 3);
  rect(-16, -19, 18, 14, 3);

  // Wheels
  fill(30);
  ellipse(-28, 16, 24, 24);
  ellipse(28, 16, 24, 24);
  fill(180);
  ellipse(-28, 16, 10, 10);
  ellipse(28, 16, 10, 10);
  pop();
}

// Custom shape function for the dog paw cursor
function drawDogPaw(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill(139, 90, 43); // Brown paw color

  // Main big paw pad
  ellipse(0, 6, 26, 20);

  // Four toe beans
  ellipse(-14, -8, 10, 13);
  ellipse(-5, -14, 10, 13);
  ellipse(5, -14, 10, 13);
  ellipse(14, -8, 10, 13);
  pop();
}

// Catch a car when clicking on it
function mousePressed() {
  for (let i = cars.length - 1; i >= 0; i--) {
    let c = cars[i];
    let d = dist(mouseX, mouseY, c.x, c.y);
    if (d < 55) {
      score++;
      cars.splice(i, 1);

      // Clear cars, bring back normal mouse arrow, and show the button at 15
      if (score >= 15) {
        cars = [];
        cursor();
        let btn = document.getElementById("continue-btn");
        if (btn) {
          btn.classList.remove("hidden");
        }
      }
      break;
    }
  }
}
