<?php ?>
<html>
<head>
    <link rel="stylesheet" href="index.css">
</head>
<body>

    <img id="playerIMG" src="img/spaceship.png" style="display: none">
    <img id="missileIMG" src="img/missile.gif" style="display: none">
    <img id="ammoIMG" src="img/ammoPack.png" style="display: none">

<!--
    <div class="container-score">
        <span>Level: </span>
        <span id="level">1</span>
        <br>
        <span>Enemy: </span>
        <span id="enemyHealth"></span>
        <span>/</span>
        <span id="enemyMaxHealth"></span>
    </div>
    -->
    <section class="container-center" id="tutorial-screen">
        <h2>Controls</h2>
        <hr>
        <h2>Use <img src="img/wasd.png"> or <img src="img/arrowkeys.png"> to move</h2>
        <h2 style="margin-bottom: 3rem;">Use <img src="img/space.png"> to shoot</h2>
        <h2>Objective</h2>
        <hr>
        <h2>Pick up <img src="img/ammoPackCropped.png"> to refill your ammo</h2>
        <h2>Avoid the missiles <img src="img/missile.gif"></h2>
        <h2 style="margin-bottom: 2rem;">Shoot down the enemy <img src="img/spaceship.png"> to win!</h2>
        <input type="button" onclick="startGame()" value="Start Game">
    </section>

    <section class="container-center" id="gameover-screen">
        <p>Level</p>
        <h1 id="level">1</h1>
        <input id="startButton" type="button" onclick="startGame()" value="Try again">
    </section>
    <canvas></canvas>
</body>
<!-- Gsap library for smooth transition animations -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.8.0/gsap.min.js" integrity="sha512-eP6ippJojIKXKO8EPLtsUMS+/sAGHGo1UN/38swqZa1ypfcD4I0V/ac5G3VzaHfDaklFmQLEs51lhkkVaqg60Q==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="index.js"></script>
</html>
