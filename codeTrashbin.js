function updateScore() {
    time++;
    if (time === 1) {
        activateSpawnProjectileTimer(1750);
        speedmodifier = 0.5;
        console.log("level 1");
    }
    else if (time === 11) {
        activateSpawnProjectileTimer(1500);
        speedmodifier = 1;
        console.log("level 2");
    }
    else if (time === 21) {
        activateSpawnProjectileTimer(1250);
        speedmodifier = 1.5;
        console.log("level 3");
    }
    else if (time === 31) {
        activateSpawnProjectileTimer(1000);
        speedmodifier = 2;
        console.log("level 4");
    }
    else if (time === 41) {
        activateSpawnProjectileTimer(750);
        speedmodifier = 2.5;
        console.log("level 5");
    }
    else if (time === 51) {
        activateSpawnProjectileTimer(500);
        speedmodifier = 3;
        console.log("level 6");
    }
    scoreEle.innerHTML = time;
    gameOverELe.innerHTML = time;
}