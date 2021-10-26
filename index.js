////
//BASISCS
///

//region

const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
console.log(context);

//Set canvas size to the whole screen
canvas.width = innerHeight * 0.9;
canvas.height = innerHeight * 0.9;

//endregion

////
//CLASSES
////

//region
class Player{
    constructor(health) {
        this.health = health;
    }
}

const player = new Player(3);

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
            context.fillStyle = 'green';
            context.arc(this.x, this.y, 23, 0, Math.PI * 2, false);
        }
        else {
            context.fillStyle = 'black';
        }
        if (this.drawn) {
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

class Direction {
    constructor(startX, startY, endX, endY) {
        this.startX = startX;
        this.startY = startY;
        this.endX = endX;
        this.endY = endY;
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
    new Direction(canvas.width / 12 * 4, canvas.height / 12 * 2, canvas.width / 12 * 4, canvas.height / 12 * 10),
    new Direction(canvas.width / 12 * 6, canvas.height / 12 * 2, canvas.width / 12 * 6, canvas.height / 12 * 10),
    new Direction(canvas.width / 12 * 8, canvas.height / 12 * 2, canvas.width / 12 * 8, canvas.height / 12 * 10),
    //Second row
    new Direction(canvas.width / 12 * 2, canvas.height / 12 * 4, canvas.width / 12 * 10, canvas.height / 12 * 4),
    new Direction(canvas.width / 12 * 10, canvas.height / 12 * 4, canvas.width / 12 * 2, canvas.height / 12 * 4),
    //Third row
    new Direction(canvas.width / 12 * 2, canvas.height / 12 * 6, canvas.width / 12 * 10, canvas.height / 12 * 6),
    new Direction(canvas.width / 12 * 10, canvas.height / 12 * 6, canvas.width / 12 * 2, canvas.height / 12 * 6),
    //Fourth row
    new Direction(canvas.width / 12 * 2, canvas.height / 12 * 8, canvas.width / 12 * 10, canvas.height / 12 * 8),
    new Direction(canvas.width / 12 * 10, canvas.height / 12 * 8, canvas.width / 12 * 2, canvas.height / 12 * 8),
    //Fifth row
    new Direction(canvas.width / 12 * 4, canvas.height / 12 * 10, canvas.width / 12 * 4, canvas.height / 12 * 2),
    new Direction(canvas.width / 12 * 6, canvas.height / 12 * 10, canvas.width / 12 * 6, canvas.height / 12 * 2),
    new Direction(canvas.width / 12 * 8, canvas.height / 12 * 10, canvas.width / 12 * 8, canvas.height / 12 * 2)
];
//endregion

class Projectile {
    constructor(x, y, endX, endY, color, speedmodifier) {
        this.x = x;
        this.y = y;
        this.endX = endX;
        this.endY = endY;
        this.color = color;
        this.speedmodifier = speedmodifier;

        //Calculate the velocity necessary to reach the endpoint
        const angle = Math.atan2(endY - y, endX - x);
        this.velocity = {
            x: Math.cos(angle),
            y: Math.sin(angle)
        };
    }

    draw() {
        context.beginPath();
        context.arc(this.x, this.y, 15, 0, Math.PI * 2, false);
        context.fillStyle = this.color;
        context.fill();
    }

    update() {
        this.draw();
        this.x = this.x + this.velocity.x * this.speedmodifier;
        this.y = this.y + this.velocity.y * this.speedmodifier;
        this.speedmodifier = this.speedmodifier * 1.02;
    }
}
const projectiles = [];

//endregion

////
//FUNCTIONS
////

//region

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
    context.fillStyle = 'rgba(50, 50, 0, 0.4)';
    context.fillRect(0, 0, canvas.width, canvas.height)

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
                if (distance < 10) {
                    cancelAnimationFrame(animationId);
                    console.log('GAME OVER');
                }
            }
        });

        projectile.update();
    });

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
}
animate();

function drawLine(startX, startY, endX, endY) {
    context.beginPath();
    context.moveTo(startX, startY);
    context.lineTo(endX, endY);
    context.lineWidth = 5;
    context.stroke();
}

function spawnEnemies() {
    setInterval(() => {
        //Get random projectile directions from the array of Direction objects
        let startX;
        let startY;
        let endX;
        let endY;
        const projectileDirectionIndex = randomIntFromInterval(0, projectileDirections.length - 1)
        projectileDirections.forEach((Direction, index) => {
            if (index === projectileDirectionIndex) {
                startX = Direction.startX;
                startY = Direction.startY;
                endX = Direction.endX;
                endY = Direction.endY;
            }
        });
        const color = 'hsl(' + Math.random() * 360 + ', 50%, 50%)';
        projectiles.push(new Projectile(startX, startY, endX, endY, color, 1));
    }, 500)
}
spawnEnemies();

//endregion

////
//EVENTS
////

//region
addEventListener('keydown', function(event) {
    const key = event.key; // "ArrowRight", "ArrowLeft", "ArrowUp", or "ArrowDown"
    let positionIndex;
    switch (event.key) {
        case "ArrowLeft":
            positionIndex = getCurrentPosition() - 1;
            setNewPosition(positionIndex);
            break;
        case "ArrowRight":
            positionIndex = getCurrentPosition() + 1;
            setNewPosition(positionIndex);
            break;
        case "ArrowUp":
            positionIndex = getCurrentPosition() - 5;
            setNewPosition(positionIndex);
            break;
        case "ArrowDown":
            positionIndex = getCurrentPosition() + 5;
            setNewPosition(positionIndex);
            break;
    }
});
//endregion