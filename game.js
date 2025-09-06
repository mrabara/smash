/**
 * @fileoverview This file contains the core game logic for the brick breaker game.
 * It handles the canvas, game elements, physics, and game state.
 */

/**
 * The HTML5 canvas element for the game.
 * @type {HTMLCanvasElement}
 */
const canvas = document.querySelector('#canvas');

/**
 * The 2D rendering context for the canvas.
 * @type {CanvasRenderingContext2D}
 */
const ctx = canvas.getContext('2d');

/**
 * The player's score.
 * @type {number}
 */
let score = 0;

/**
 * The number of remaining balls.
 * @type {number}
 */
let remainingBall = 3;

/**
 * The number of rows of bricks.
 * @type {number}
 */
const brickRowCount = 5;

/**
 * The number of columns of bricks.
 * @type {number}
 */
const brickColumnCount = 12;

/**
 * The sound effect for hitting a brick.
 * @type {HTMLAudioElement}
 */
const hitBrick = new Audio('./sound/break_brick.mp3');

/**
 * The sound effect for hitting the paddle.
 * @type {HTMLAudioElement}
 */
const hitPaddle = new Audio('./sound/paddle_sound.mp3');

/**
 * The sound effect for hitting the bottom of the screen.
 * @type {HTMLAudioElement}
 */
const hitBottom = new Audio('./sound/buzz-sound-effect.mp3');

/**
 * The sound effect for game over.
 * @type {HTMLAudioElement}
 */
const gameOverSound = new Audio('./sound/game_over.mp3');

/**
 * The sound effect for winning the game.
 * @type {HTMLAudioElement}
 */
const gameWinSound = new Audio('./sound/Stage Win.mp3');

/**
 * A flag to indicate if the game is in the "ready to play" state.
 * @type {boolean}
 */
let onPlay = true;


/**
 * The properties of the paddle.
 * @type {{x: number, y: number, w: number, h: number, speed: number, x_direction: number}}
 */
const paddle = {
    x: canvas.width / 2 - 12.5,
    y: canvas.height  - 8,
    w: 25,
    h: 3,
    speed: 3,
    x_direction: 0
}

/**
 * The properties of the ball.
 * @type {{x: number, y: number, size: number, speed: number, x_direction: number, y_direction: number}}
 */
const ball = {
    x: canvas.width / 2,
    y: canvas.height - 11,
    size: 3,
    speed: 1,
    x_direction: 1.75,
    y_direction: -1.75,
}


/**
 * The properties of the bricks.
 * @type {{w: number, h: number, padding: number, offsetX: number, offsetY: number, visible: boolean}}
 */
const brickProps = {
    w: 20,
    h: 5,
    padding: 3,
    offsetX: 15,
    offsetY: 25,
    visible: true
}


/**
 * An array of bricks.
 * @type {Array<Array<{x: number, y: number, w: number, h: number, padding: number, offsetX: number, offsetY: number, visible: boolean}>>>}
 */
const bricks = [];

for (let i = 0; i < brickColumnCount; i++){
    bricks[i] = [];
    for(let j = 0; j < brickRowCount; j++){
        const x = i * (brickProps.w + brickProps.padding) + brickProps.offsetX;
        const y = j * (brickProps.h + brickProps.padding) + brickProps.offsetY;
        bricks[i][j] = {x, y, ...brickProps}
    }
}

/**
 * Draws the ball on the canvas.
 * @returns {void}
 */
function drawBall(){
    ctx.beginPath();
    ctx.arc(ball.x, ball.y,ball.size, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(55, 255, 255)';
    ctx.fill();
    ctx.strokeStyle = 'rgb(255,255,255)';
    ctx.stroke();
    ctx.closePath();
}

/**
 * Draws the paddle on the canvas.
 * @returns {void}
 */
function drawPaddle(){
    ctx.beginPath();
    ctx.rect(paddle.x, paddle.y, paddle.w, paddle.h);
    ctx.fillStyle = 'rgba(55, 255, 255)';
    ctx.border = 
    ctx.fill();
    ctx.closePath();
}

/**
 * Displays a "Ready!" message on the canvas.
 * @returns {void}
 */
function drawReady(){
    ctx.font = '15px Arial';
    ctx.fillText(`Ready!`, (canvas.width / 2) - 30 , 100);    
    setTimeout(function(){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 3000) 
}

/**
 * Draws the score on the canvas.
 * @returns {void}
 */
function drawScore(){
    ctx.font = '10px Arial';
    ctx.fillText(`Score: ${score}`, canvas.width - 50, 10);   
}


/**
 * Draws the remaining balls on the canvas.
 * @returns {void}
 */
function drawRemainingBall(){
    ctx.font = '10px Arial';
    ctx.fillText(`Ball: ${remainingBall}`, canvas.width - 100, 10);   
}

/**
 * Displays a "You Win!" message on the canvas.
 * @returns {void}
 */
function drawYouWin(){
    ctx.font = '15px Arial';
    ctx.fillText(`You Win!`, (canvas.width / 2) - 30 , 100);     
}

/**
 * Displays a "Game Over!" message on the canvas.
 * @returns {void}
 */
function drawGameOver(){
    ctx.font = '15px Arial';
    ctx.fillText(`Game Over!`, (canvas.width / 2) - 40 , 100);   
}


/**
 * Draws the bricks on the canvas.
 * @returns {void}
 */
function drawBricks(){
    bricks.forEach(column =>{
        column.forEach(brick =>{
            ctx.beginPath();
            ctx.rect(brick.x, brick.y, brick.w, brick.h);
            ctx.fillStyle = brick.visible ? 'rgba(55, 255, 255, 0.5)' : 'transparent';
            ctx.fill();
            ctx.closePath();
        });
    });
}


/**
 * Moves the paddle horizontally and handles wall detection.
 * @returns {void}
 */
function movePaddle(){
    paddle.x += paddle.x_direction;

    //wall detection
    if((paddle.x + paddle.w) > canvas.width){
        paddle.x = canvas.width - paddle.w;
    }

    if(paddle.x <= 0){
        paddle.x = 0;
    }
}


/**
 * Moves the ball, handles collisions with walls, paddle, and bricks.
 * @returns {void}
 */
function moveBall(){
    ball.x += ball.x_direction;
    ball.y += ball.y_direction;


    //Wall collision  on sides
    if(ball.x + ball.size > canvas.width || ball.x - ball.size < 0){
        ball.x_direction *= -1; 
    }

    //Wall collision on top and bottom
    if(ball.y - ball.size < 0){
        ball.y_direction *= -1;
    }


    //For Paddle Collision
    if(ball.x - ball.size > paddle.x && ball.x + ball.size < paddle.x + paddle.w && ball.y + ball.size > paddle.y){
        ball.y_direction = -ball.speed;
        hitPaddle.play();
    }

    //Brick collision
    bricks.forEach(column =>{
        column.forEach(brick =>{
            if(brick.visible){
                if(
                    ball.x - ball.size > brick.x && //check brick on left of ball
                    ball.x + ball.size < brick.x + brick.w && //check brick on right of ball 
                    ball.y + ball.size > brick.y && //check brick on top of ball
                    ball.y - ball.size < brick.y + brick.h // check brick below the ball
                ){
                    ball.y_direction *= -1;
                    hitBrick.play();
                    brick.visible = false;
                    score++;
                }
            }
        });
    });

    //loose a ball if hit the bottom 
    if(ball.y + ball.size > canvas.height){
        resetBall()
    }

}

/**
 * Resets the ball's position and decrements the remaining balls.
 * @returns {void}
 */
function resetBall(){
    hitBottom.play();
    remainingBall--;
    ball.y = paddle.y - ball.size;
    ball.x = paddle.x + (paddle.w / 2);
}

/**
 * Checks the game status for win or lose conditions.
 * @returns {void}
 */
function gameStatus(){
    if(score === 60){
        gameWinSound.play();
        resetBricks();
        drawYouWin();
        cancelAnimationFrame(update());
       
    }else if(remainingBall === 0){
        gameOverSound.play();
        resetBricks();
        drawGameOver();
        cancelAnimationFrame(update());
        
    }
}


/**
 * Resets the bricks, ball, and paddle to their initial state.
 * @returns {void}
 */
function resetBricks(){
    bricks.forEach(column =>{
        column.forEach(brick =>{
            brick.visible = true;
        });
    });
    ball.y = paddle.y - ball.size;
    ball.x = paddle.x + (paddle.w / 2);
    paddle.x = canvas.width / 2 - 12.5,
    paddle.y = canvas.height  - 8,
    paddle.x_direction = 0;
}


/**
 * The main game loop, which updates the canvas, moves the game elements, and checks the game status.
 * @returns {void}
 */
function update(){
    //Draw all
    draw();

    //call moveBall function
    moveBall();

    //call movePaddle function
    movePaddle();

    //Determine game status (win/lose)
    if(gameStatus()) return; 
    
    // update animation frame
    requestAnimationFrame(update);
}



/**
 * Handles the keydown event for moving the paddle.
 * @param {KeyboardEvent} e - The keyboard event.
 * @returns {void}
 */
function keyDown(e){
    if(e.key === 'Right' || e.key === 'ArrowRight'){
        paddle.x_direction = paddle.speed;
    } else if(e.key === 'Left' || e.key === 'ArrowLeft'){
        paddle.x_direction = -paddle.speed;
    }
}


/**
 * Handles the keyup event to stop the paddle's movement.
 * @param {KeyboardEvent} e - The keyboard event.
 * @returns {void}
 */
function keyUp(e){
    if(
        e.key === 'Right' || 
        e.key === 'ArrowRight' ||
        e.key === 'Left' ||
        e.key === 'ArrowLeft'
    ){
        paddle.x_direction = 0;
    }
}

//keyboard events handlers
/**
 * Handles keydown events for paddle movement.
 * @listens keydown
 */
document.addEventListener('keydown', keyDown);
/**
 * Handles keyup events for paddle movement.
 * @listens keyup
 */
document.addEventListener('keyup', keyUp);
/**
 * Handles keydown events for starting the game.
 * @listens keydown
 */
document.addEventListener('keydown', startGame);

/**
 * Draws all the game elements on the canvas.
 * @returns {void}
 */
function draw(){
    //clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBall();
    drawPaddle();
    drawRemainingBall();
    drawScore();
    drawBricks();
  
    
}

draw();


/**
 * Starts the game when the Enter key is pressed.
 * @param {KeyboardEvent} e - The keyboard event.
 * @returns {void}
 */
function startGame(e){
    if(e.key === 'Enter'){
        if(onPlay){
            drawReady();
            setTimeout(function (){
                update();
            }, 3000);  
            onPlay = false;    
        }else{
           window.location.reload(function(){
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                onPlay = true;
           });
        }
    }
}
