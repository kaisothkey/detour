<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chapter 5: We Made It</title>
  <link rel="stylesheet" href="../style.css">

  <!-- PLEASE NO CHANGES BELOW THIS LINE (UNTIL I SAY SO) -->
  <script language="javascript" type="text/javascript" src="libraries/p5.min.js"></script>
  <script language="javascript" type="text/javascript" src="minigame3.js"></script>
  <!-- OK, YOU CAN MAKE CHANGES BELOW THIS LINE AGAIN -->

  <style>
    body {
      background-color: #6EB95F;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      padding: 20px;
      text-align: center;
    }

    h1 {
      font-size: 46px;
      margin-top: 0;
      margin-bottom: 14px;
      letter-spacing: 1px;
    }

    p {
      font-size: 24px;
      line-height: 1.4;
      margin-top: 0;
      margin-bottom: 25px;
    }

    canvas {
      border: 4px solid #ffffff;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
      display: block;
    }

    .play-button {
      display: inline-block;
      margin-top: 25px;
      padding: 14px 32px;
      font-size: 20px;
      background-color: #ffffff;
      color: #111111;
      text-decoration: none;
      font-weight: bold;
      border-radius: 5px;
      transition: opacity 0.4s ease, background-color 0.3s ease;
    }

    .play-button:hover {
      background-color: #cccccc;
    }

    .hidden {
      opacity: 0;
      pointer-events: none;
    }
  </style>
</head>
<body>

  <h1>Chapter 5: We Made It</h1>
  <p>Get gifts for the fam to continue the story!</p>

  <main></main>

  <a href="../chapter6.html" id="continue-btn" class="play-button hidden">Continue Story &rarr;</a>

</body>
</html>
