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

    <section id="container-center">
        <p>Level</p>
        <h1 id="gameover">1</h1>
        <input id="startButton" type="button" onclick="startGame()" value="Start Game">
    </section>
    <canvas></canvas>
</body>
<!-- Gsap library for smooth transition animations -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.8.0/gsap.min.js" integrity="sha512-eP6ippJojIKXKO8EPLtsUMS+/sAGHGo1UN/38swqZa1ypfcD4I0V/ac5G3VzaHfDaklFmQLEs51lhkkVaqg60Q==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="index.js"></script>
</html>
