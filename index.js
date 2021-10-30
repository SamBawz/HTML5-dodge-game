////
//BASISCS
///

//region

const canvas = document.querySelector('canvas');
const centerContainerEle = document.getElementById("container-center");
const levelEle = document.getElementById("level");
const gameOverELe = document.getElementById("gameover");
const enemyEle = document.getElementById("enemyHealth");
const enemyMaxEle = document.getElementById("enemyMaxHealth");
const startButtonEle = document.getElementById("startButton");
const playerIMG = document.getElementById("playerIMG");
const projectileIMG = document.getElementById("projectileIMG");
const context = canvas.getContext('2d');
console.log(context);

//Set canvas size to the whole screen
canvas.width = innerHeight * 0.9;
canvas.height = innerHeight * 0.9;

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
        this.ammo = ammo;
    }
}

let player = new Player(3, 10);

class Enemy{
    constructor(health) {
        this.health = health;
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
    constructor(x, y, endX, endY, color, speedmodifier, degree) {
        this.x = x;
        this.y = y;
        this.endX = endX;
        this.endY = endY;
        this.color = color;
        this.speedmodifier = speedmodifier;
        this.degree = degree;

        //Calculate the velocity necessary to reach the endpoint
        const angle = Math.atan2(endY - y, endX - x);
        this.velocity = {
            x: Math.cos(angle),
            y: Math.sin(angle)
        };
    }

    draw() {
        //rotate the sprite a given degree
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.degree * Math.PI/180);
        //Minus half of the width and height of the sprite to center it on the line
        context.translate(-this.x - 50, -this.y - 55);
        context.drawImage(projectileIMG, this.x, this.y, 100, 110);
        context.restore();

        /*context.beginPath();
        context.arc(this.x, this.y, 15, 0, Math.PI * 2, false);
        context.fillStyle = this.color;
        context.fill();*/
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

//endregion

////
//FUNCTIONS
////

//region
let projectiles = [];
let bullets = [];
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
    context.fillStyle = 'rgba(3, 21, 47, 0.96)';
    context.fillRect(0, 0, canvas.width, canvas.height)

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
                if (distance < 15) {
                    endGame();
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
                    bullets.splice(bulletIndex, 1);
                    reduceEnemyHealth();
                }
            }
        });

        bullet.update();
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
    const color = 'hsl(' + Math.random() * 360 + ', 50%, 50%)';
    projectiles.push(new Projectile(startX, startY, endX, endY, 'red', speedmodifier, turnDegree));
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
        enemy = new Enemy(10);
        activateSpawnProjectileTimer(1750);
        speedmodifier = 0.5;
    }
    else if (level === 2) {
        enemy = new Enemy(15);
        activateSpawnProjectileTimer(1500);
        speedmodifier = 1;
    }
    else if (level === 3) {
        enemy = new Enemy(20);
        activateSpawnProjectileTimer(1250);
        speedmodifier = 1.5;
    }
    else if (level === 4) {
        enemy = new Enemy(25);
        activateSpawnProjectileTimer(1000);
        speedmodifier = 2;
    }
    else if (level === 5) {
        enemy = new Enemy(30);
        activateSpawnProjectileTimer(750);
        speedmodifier = 2.5;
    }
    else {
        enemy = new Enemy(30);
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
    time = 0;
    levelEle.innerHTML = level;
    gameOverELe.innerHTML = level;
    enemyEle.innerText = enemy.health;
    enemyMaxEle.innerText = enemy.health;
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
    enemyEle.innerHTML = enemy.health;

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
        positions.forEach((position, positionIndex) => {
            if (position.occupied) {
                bullets.push(new Bullet(position.x, position.y));
            }
        })
    }
});
//endregion