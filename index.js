////
//BASISCS
///

//region

const canvas = document.querySelector('canvas');
const centerContainerEle = document.getElementById("container-center");
const gameOverELe = document.getElementById("gameover");
const startButtonEle = document.getElementById("startButton");
const playerIMG = document.getElementById("playerIMG");
const missileIMG = document.getElementById("missileIMG");
const ammoIMG = document.getElementById("ammoIMG");
const context = canvas.getContext('2d');
console.log(context);

//Set canvas size to the whole screen
canvas.width = innerHeight * 0.95;
canvas.height = innerHeight * 0.95;

//endregion

//region configuration variables
let speedmodifier = 1;
//


////
//CLASSES
////

//region
class Player{
    constructor(health, ammo) {
        this.health = health;
        this.currentAmmo = ammo;
        this.maxAmmo = 14;
    }

    //Use setter to set a maximum amount of ammo that can be set within code
    //Player can't hold more ammo than maxAmmo
    set ammo(_ammo) {
        if (_ammo < this.maxAmmo) {
            this.currentAmmo = _ammo;
        }
        else {
            this.currentAmmo = this.maxAmmo;
        }
    }

    //Draw the ui
    draw() {
        /*
        let x = canvas.width / 12 * 4;
        let y = canvas.height - 60;
        let width = 20;
         */

        let x = canvas.width / 12 * 4;
        let y = canvas.height - (canvas.height / 25);
        let width = canvas.width / 61;
        let height = canvas.height / 30;

        for (let i = 0; i < this.currentAmmo; i++) {
            context.fillStyle = 'rgba(209, 175, 50, 1)';
            context.strokeStyle = 'black';
            context.fillRect(x, y, width, height);
            x = x + width + width / 2;
        }
    }
}

let player = new Player();

class Enemy{
    constructor(health) {
        this.health = health;
        this.maxHealth = health;
    }

    //Draw the ui
    draw() {
        /*
        let x = canvas.width / 12 * 4 - 6;
        let y = 10;
        let width = 20;
         */
        let x = canvas.width / 12 * 4;
        let y = canvas.height / 100;
        let width = canvas.width / 61;
        let height = canvas.height / 30;

        if (this.maxHealth === 21) {
            width = width / 1.5;
        }
        else if (this.maxHealth === 28) {
            width = width / 2;
        }

        for (let i = 0; i < this.health; i++) {
            context.fillStyle = 'red';
            context.fillRect(x, y, width, height);
            x = x + width + width / 2;
        }
    }
}

let enemy = new Enemy(20);

class Position{
    constructor(x, y, teleport = 0, occupied = false, drawn = false) {
        this.x = x;
        this.y = y;
        this.teleport = teleport;
        this.occupied = occupied;
        this.drawn = drawn;
    }

    draw() {
        context.beginPath();
        context.arc(this.x, this.y, 20, 0, Math.PI * 2, false);
        if(this.occupied) {
            context.drawImage(playerIMG, this.x - 55, this.y - 40, 110, 80);
            //context.fillStyle = 'green';
            //context.arc(this.x, this.y, 23, 0, Math.PI * 2, false);
        }
        else if(this.drawn) {
            context.fillStyle = 'rgba(34, 83, 154, 1)';
            context.fill();
        }
    }
}

//region POSITIONS ARRAY
/*
                      0  1  2  3  4
                      5  6  7  8  9
                      10 11 12 13 14
                      15 16 17 18 19
                      20 21 22 23 24
 */
let positions = [
    //First row
    new Position(canvas.width / 12 * 2, canvas.height / 12 * 2),
    new Position(canvas.width / 12 * 4, canvas.height / 12 * 2, 16),
    new Position(canvas.width / 12 * 6, canvas.height / 12 * 2, 17),
    new Position(canvas.width / 12 * 8, canvas.height / 12 * 2, 18),
    new Position(canvas.width / 12 * 10, canvas.height / 12 * 2),

    //Second row
    new Position(canvas.width / 12 * 2, canvas.height / 12 * 4, 8),
    new Position(canvas.width / 12 * 4, canvas.height / 12 * 4, 0, false, true),
    new Position(canvas.width / 12 * 6, canvas.height / 12 * 4, 0, false, true),
    new Position(canvas.width / 12 * 8, canvas.height / 12 * 4, 0, false, true),
    new Position(canvas.width / 12 * 10, canvas.height / 12 * 4, 6),

    //Third row
    new Position(canvas.width / 12 * 2, canvas.height / 12 * 6, 13),
    new Position(canvas.width / 12 * 4, canvas.height / 12 * 6, 0, false, true),
    new Position(canvas.width / 12 * 6, canvas.height / 12 * 6, 0, true, true),
    new Position(canvas.width / 12 * 8, canvas.height / 12 * 6, 0, false, true),
    new Position(canvas.width / 12 * 10, canvas.height / 12 * 6, 11),

    //Fourth row
    new Position(canvas.width / 12 * 2, canvas.height / 12 * 8, 18),
    new Position(canvas.width / 12 * 4, canvas.height / 12 * 8, 0, false, true),
    new Position(canvas.width / 12 * 6, canvas.height / 12 * 8, 0, false, true),
    new Position(canvas.width / 12 * 8, canvas.height / 12 * 8, 0, false, true),
    new Position(canvas.width / 12 * 10, canvas.height / 12 * 8, 16),

    //Fifth row
    new Position(canvas.width / 12 * 2, canvas.height / 12 * 10),
    new Position(canvas.width / 12 * 4, canvas.height / 12 * 10, 6),
    new Position(canvas.width / 12 * 6, canvas.height / 12 * 10, 7),
    new Position(canvas.width / 12 * 8, canvas.height / 12 * 10, 8),
    new Position(canvas.width / 12 * 10, canvas.height / 12 * 10)
    ];
//endregion

class EnemyPosition{
    constructor(x, y, occupied = false) {
        this.x = x;
        this.y = y;
        this.occupied = occupied;
    }

    draw() {
        if(this.occupied) {
            context.drawImage(playerIMG, this.x - 55, this.y - 40, 110, 80);
        }
    }
}

//region ENEMY POSITIONS ARRAY
let enemyPositions = [
    new EnemyPosition(canvas.width / 12 * 4 ,canvas.height / 12),
    new EnemyPosition(canvas.width / 12 * 6 ,canvas.height / 12, true),
    new EnemyPosition(canvas.width / 12 * 8 ,canvas.height / 12)
]
//endregion

class ProjectileDirection {
    constructor(startX, startY, endX, endY, degree) {
        this.startX = startX;
        this.startY = startY;
        this.endX = endX;
        this.endY = endY;
        this.degree = degree;
    }
}

//region PROJECTILE DIRECTIONS ARRAY
/*
    0 1 2
    3   4
    5   6
    7   8
    9 10 11
     */
let projectileDirections = [
    //First row
    new ProjectileDirection(canvas.width / 12 * 4, canvas.height / 12 * 2, canvas.width / 12 * 4, canvas.height / 12 * 10, 180),
    new ProjectileDirection(canvas.width / 12 * 6, canvas.height / 12 * 2, canvas.width / 12 * 6, canvas.height / 12 * 10, 180),
    new ProjectileDirection(canvas.width / 12 * 8, canvas.height / 12 * 2, canvas.width / 12 * 8, canvas.height / 12 * 10, 180),
    //Second row
    new ProjectileDirection(canvas.width / 12 * 2, canvas.height / 12 * 4, canvas.width / 12 * 10, canvas.height / 12 * 4, 90),
    new ProjectileDirection(canvas.width / 12 * 10, canvas.height / 12 * 4, canvas.width / 12 * 2, canvas.height / 12 * 4, 270),
    //Third row
    new ProjectileDirection(canvas.width / 12 * 2, canvas.height / 12 * 6, canvas.width / 12 * 10, canvas.height / 12 * 6, 90),
    new ProjectileDirection(canvas.width / 12 * 10, canvas.height / 12 * 6, canvas.width / 12 * 2, canvas.height / 12 * 6, 270),
    //Fourth row
    new ProjectileDirection(canvas.width / 12 * 2, canvas.height / 12 * 8, canvas.width / 12 * 10, canvas.height / 12 * 8, 90),
    new ProjectileDirection(canvas.width / 12 * 10, canvas.height / 12 * 8, canvas.width / 12 * 2, canvas.height / 12 * 8, 270),
    //Fifth row
    new ProjectileDirection(canvas.width / 12 * 4, canvas.height / 12 * 10, canvas.width / 12 * 4, canvas.height / 12 * 2, 0),
    new ProjectileDirection(canvas.width / 12 * 6, canvas.height / 12 * 10, canvas.width / 12 * 6, canvas.height / 12 * 2, 0),
    new ProjectileDirection(canvas.width / 12 * 8, canvas.height / 12 * 10, canvas.width / 12 * 8, canvas.height / 12 * 2, 0)
];
//endregion

class Projectile {
    constructor(x, y, endX, endY, color, speedmodifier, degree, isAmmoPack = false) {
        this.x = x;
        this.y = y;
        this.endX = endX;
        this.endY = endY;
        this.color = color;
        this.speedmodifier = speedmodifier;
        this.degree = degree;
        this.isAmmoPack = isAmmoPack;

        //Calculate the velocity necessary to reach the endpoint
        const angle = Math.atan2(endY - y, endX - x);
        this.velocity = {
            x: Math.cos(angle),
            y: Math.sin(angle)
        };
    }

    draw() {
        if (this.isAmmoPack) {
            context.drawImage(ammoIMG, this.x - 50, this.y - 55, 100, 110);
        }
        else {
            //rotate the sprite a given degree
            context.save();
            context.translate(this.x, this.y);
            context.rotate(this.degree * Math.PI/180);
            //Minus half of the width and height of the sprite to center it on the line
            context.translate(-this.x - 50, -this.y - 55);
            context.drawImage(missileIMG, this.x, this.y, 100, 110);
            context.restore();
        }
    }

    update() {
        this.draw();
        this.x = this.x + this.velocity.x * this.speedmodifier;
        this.y = this.y + this.velocity.y * this.speedmodifier;
        //Increase the speedmodifier with 2 percent every frame so the projectile starts slow and goes faster
        this.speedmodifier = this.speedmodifier * 1.02;
    }
}

class Bullet {
    constructor(x, y) {
        this.x = x;
        this.y = y;

        //Calculate the velocity necessary to reach the endpoint
        const angle = Math.atan2(canvas.height / 12 - y, x - x);
        this.velocity = {
            x: Math.cos(angle),
            y: Math.sin(angle)
        };
    }

    draw() {
        context.beginPath();
        context.arc(this.x, this.y, 5, 0, Math.PI * 2, false);
        context.fillStyle = 'yellow';
        context.fill();
    }

    update() {
        this.draw();
        this.x = this.x + this.velocity.x * 8;
        this.y = this.y + this.velocity.y * 8;
    }
}

const friction = 0.97;
class Particle {
    constructor(x, y, radius, velocity) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.velocity = velocity;
        this.alpha = 1;
    }

    draw() {
        context.save();
        context.globalAlpha = this.alpha;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        context.fillStyle = 'orange';
        context.fill();
        context.restore();
    }

    update() {
        this.draw();
        this.velocity.x = this.velocity.x * friction;
        this.velocity.y = this.velocity.y * friction;
        this.x = this.x + this.velocity.x;
        this.y = this.y + this.velocity.y;
        this.alpha -= 0.02;
    }
}

//endregion

////
//FUNCTIONS
////

//region
let projectiles = [];
let bullets = [];
let particles = [];
let spawnProjectileTimer;
let shuffleEnemyTimer;
let time = 0;
let level = 1;

//function to create a random number between two numbers
function randomIntFromInterval(min, max) { // min and max included
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function getCurrentPosition() {
    let currentPosition;
    positions.forEach((position, positionIndex) => {
        if(position.occupied === true) {
            currentPosition = positionIndex;
        }
    });
    return currentPosition;
}

function setNewPosition(index) {
    //Set all positions to not occupied
    positions.forEach((position, positionIndex) => {
        position.occupied = false;
    });

    //Check index for optional out of screen teleports
    positions.forEach((position, positionIndex) => {
        if (positionIndex === index && position.teleport > 0) {
            index = position.teleport;
        }
    });

    //Change occupied position in array
    positions.forEach((position, positionIndex) => {
        if(positionIndex === index) {
            position.occupied = true;
        }
    });
}

let animationId;
function animate() {
    animationId = requestAnimationFrame(animate);
    //context.fillStyle = 'rgba(50, 50, 0, 0.4)';
    context.fillStyle = 'rgba(3, 21, 47, 0.5)';
    context.fillRect(0, 0, canvas.width, canvas.height)

    context.font = "30px Arial";
    context.fillStyle = 'white';
    context.fillText("Level " + level, canvas.width / 50, canvas.height / 30);

    player.draw();
    enemy.draw();

    //Draw all lines
    //Horizontal
    drawLine(canvas.width / 12 * 4, canvas.height / 12 * 2, canvas.width / 12 * 4, canvas.height / 12 * 10);
    drawLine(canvas.width / 12 * 6, canvas.height / 12 * 2, canvas.width / 12 * 6, canvas.height / 12 * 10);
    drawLine(canvas.width / 12 * 8, canvas.height / 12 * 2, canvas.width / 12 * 8, canvas.height / 12 * 10)
    //Vertical
    drawLine(canvas.width / 12 * 2, canvas.height / 12 * 4, canvas.width / 12 * 10, canvas.height / 12 * 4);
    drawLine(canvas.width / 12 * 2, canvas.height / 12 * 6, canvas.width / 12 * 10, canvas.height / 12 * 6);
    drawLine(canvas.width / 12 * 2, canvas.height / 12 * 8, canvas.width / 12 * 10, canvas.height / 12 * 8);

    //Draw board
    positions.forEach((position, positionIndex) => {
        position.draw();
    });
    enemyPositions.forEach((enemyPosition, enemyPositionIndex) => {
        enemyPosition.draw();
    });

    //Update projectiles
    projectiles.forEach((projectile, projectileIndex) => {

        //Delete projectile at borders
        let distance = Math.hypot(projectile.x - projectile.endX, projectile.y - projectile.endY);
        if (distance < 10) {
            setTimeout(() => {
                projectiles.splice(projectileIndex, 1);
            }, 0);
        }

        //Player - projectile hit detection
        positions.forEach((position, positionIndex) => {
            if (position.occupied === true) {
                distance = Math.hypot(projectile.x - position.x, projectile.y - position.y);
                if (distance < 15 && !projectile.isAmmoPack) {
                    endGame();
                }
                else if (distance < 15 && projectile.isAmmoPack) {
                    player.ammo = player.currentAmmo + 6;
                    //console.log(player.currentAmmo);
                    projectiles.splice(projectileIndex, 1);
                }
            }
        });

        projectile.update();
    });

    //Update bullets
    bullets.forEach((bullet, bulletIndex) => {

        //Delete bullets the border of the screen
        let distance = Math.hypot(bullet.y - 0);
        if (distance < 10) {
            setTimeout(() => {
                bullets.splice(bulletIndex, 1);
            }, 0);
        }

        //Enemy - bullet hit detection
        enemyPositions.forEach((enemyPosition, enemyPositionIndex) => {
            if (enemyPosition.occupied === true) {
                distance = Math.hypot(bullet.x - enemyPosition.x, bullet.y - enemyPosition.y);
                if (distance < 20) {

                    //Create particles for explosion animation
                    for (let i = 0; i < 10; i++) {
                        particles.push(new Particle(bullet.x, bullet.y, Math.random() * 2,
                            {x: (Math.random() - 0.5) * (Math.random() * 10),
                                y: (Math.random() - 0.5) * (Math.random() * 10)}))
                    }

                    bullets.splice(bulletIndex, 1);
                    reduceEnemyHealth();
                }
            }
        });

        bullet.update();
    })

    particles.forEach((particle, particleIndex) => {
        //Delete particles that have no alpha (exist long enough to not be visible anymore)
        if (particle.alpha <= 0) {
            particles.splice(particleIndex, 1);
        }
        else {
            particle.update();
        }
    })
}

function drawLine(startX, startY, endX, endY) {
    context.beginPath();
    context.moveTo(startX, startY);
    context.lineTo(endX, endY);
    context.lineWidth = 5;
    context.strokeStyle = 'rgba(34, 83, 154, 1)';
    context.stroke();
}

function spawnProjectile() {
    //Get random projectile directions from the array of Direction objects
    let startX;
    let startY;
    let endX;
    let endY;
    let turnDegree;
    let ammoPack;
    const projectileDirectionIndex = randomIntFromInterval(0, projectileDirections.length - 1)
    projectileDirections.forEach((Direction, index) => {
            if (index === projectileDirectionIndex) {
                startX = Direction.startX;
                startY = Direction.startY;
                endX = Direction.endX;
                endY = Direction.endY;
                turnDegree = Direction.degree;
            }
        });
    //const color = 'hsl(' + Math.random() * 360 + ', 50%, 50%)';

    //Chances for ammo packs to appear. 10% when above 0 ammo and 40% when at 0 ammo
    if (player.currentAmmo === 0) {
        Math.random() < 0.4 ? ammoPack = true : ammoPack = false;
    }
    else if (player.currentAmmo === player.maxAmmo) {
        ammoPack = false;
    }
    else {
        Math.random() < 0.1 ? ammoPack = true : ammoPack = false;
    }

    projectiles.push(new Projectile(startX, startY, endX, endY, 'red', speedmodifier, turnDegree, ammoPack));
}

function shuffleEnemy() {
    let enemyPositionIndex = randomIntFromInterval(0, 2);
    enemyPositions.forEach((enemyPosition, index) => {
        enemyPosition.occupied = false;
        if (index === enemyPositionIndex && !enemyPosition.occupied) {
            enemyPosition.occupied = true;
        }
    })
}

function init() {
    //region Difficulty settings
    if (level === 1) {
        enemy = new Enemy(14);
        activateSpawnProjectileTimer(1750);
        speedmodifier = 0.5;
    }
    else if (level === 2) {
        enemy = new Enemy(14);
        activateSpawnProjectileTimer(1500);
        speedmodifier = 1;
    }
    else if (level === 3) {
        enemy = new Enemy(21);
        activateSpawnProjectileTimer(1250);
        speedmodifier = 1.5;
    }
    else if (level === 4) {
        enemy = new Enemy(21);
        activateSpawnProjectileTimer(1000);
        speedmodifier = 2;
    }
    else if (level === 5) {
        enemy = new Enemy(28);
        activateSpawnProjectileTimer(750);
        speedmodifier = 2.5;
    }
    else {
        enemy = new Enemy(28);
        activateSpawnProjectileTimer(500);
        speedmodifier = 3;
    }
    //endregion

    activateShuffleEnemyTimer();

    //Reset board
    positions.forEach((position, positionIndex) => {
        position.occupied = false;
        if (positionIndex === 12) {
            position.occupied = true;
        }
    });
    enemyPositions.forEach((enemyPosition, enemyPositionIndex) => {
        enemyPosition.occupied = false;
        if (enemyPositionIndex === 1) {
            enemyPosition.occupied = true;
        }
    })

    projectiles = [];
    bullets = [];
    player = new Player(3, 10);
    time = 0;
    gameOverELe.innerHTML = level;
}

function startGame() {
    init();
    animate();
    startButtonEle.setAttribute('value','Try again');
    centerContainerEle.style.display = 'none';
}

function endGame() {
    cancelAnimationFrame(animationId);
    clearInterval(spawnProjectileTimer);
    clearInterval(shuffleEnemyTimer);
    centerContainerEle.style.display = 'block';
}

function activateSpawnProjectileTimer(interval) {
    clearInterval(spawnProjectileTimer);
    spawnProjectileTimer = setInterval(spawnProjectile, interval);
}

function activateShuffleEnemyTimer() {
    clearInterval(shuffleEnemyTimer);
    shuffleEnemyTimer = setInterval(shuffleEnemy, 2000)
}

function reduceEnemyHealth() {
    enemy.health --;
    if (enemy.health === 0) {
        startButtonEle.setAttribute('value','Next level');
        level++;
        endGame();
    }
}

//endregion

////
//EVENTS
////

//region
addEventListener('keydown', function(event) {
    const key = event.key; // "ArrowRight", "ArrowLeft", "ArrowUp", or "ArrowDown"
    //console.log(key);
    let positionIndex;
    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
        positionIndex = getCurrentPosition() - 1;
        setNewPosition(positionIndex);
    }
    else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
        positionIndex = getCurrentPosition() + 1;
        setNewPosition(positionIndex);
    }
    else if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        positionIndex = getCurrentPosition() - 5;
        setNewPosition(positionIndex);
    }
    else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
        positionIndex = getCurrentPosition() + 5;
        setNewPosition(positionIndex);
    }

    else if (event.key === " ") {
        if (player.currentAmmo > 0) {
            positions.forEach((position, positionIndex) => {
                if (position.occupied) {
                    bullets.push(new Bullet(position.x, position.y));
                    player.currentAmmo--;
                    //console.log(player.currentAmmo);
                }
            })
        }
    }

    else if (event.key === 'Enter' && centerContainerEle.style.display === 'block') {
        startGame();
    }
});
//endregion