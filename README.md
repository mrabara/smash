# SMASH! - A Brick Breaker Game

This is a classic brick breaker game built with HTML5 Canvas, JavaScript, and Materialize CSS. The objective of the game is to break all the bricks with a ball that bounces off a paddle.

## Table of Contents

- [Gameplay](#gameplay)
- [Features](#features)
- [Getting Started](#getting-started)
- [File Structure](#file-structure)
- [How to Play](#how-to-play)

## Gameplay

The player controls a paddle at the bottom of the screen and must deflect a bouncing ball to break the bricks at the top. If the ball hits the bottom of the screen, the player loses a life. The game is won by breaking all the bricks.

## Features

- Classic brick breaker gameplay
- Score tracking
- Multiple lives
- Sound effects for game events
- Responsive design using Materialize CSS
- Modals for rules and music controls

## Getting Started

To run the game, simply open the `index.html` file in your web browser. No special setup or dependencies are required.

```bash
# Clone the repository (optional)
git clone https://github.com/your-username/smash-game.git

# Navigate to the project directory
cd smash-game

# Open index.html in your browser
open index.html
```

## File Structure

The repository is structured as follows:

- `index.html`: The main HTML file that sets up the game page.
- `style.css`: The CSS file for styling the game.
- `script.js`: A script for initializing Materialize components and adding click sounds.
- `game.js`: The core game logic, including the canvas, paddle, ball, bricks, and their interactions.
- `img/`: A directory containing images used in the game.
- `sound/`: A directory containing sound effects.
- `smash_plan.txt`: The original development plan for the game.
- `README.md`: This file.

## How to Play

1.  **Open `index.html` in your browser.**
2.  **Click the "Play Game" button** to go to the game screen.
3.  **Use the left and right arrow keys** to move the paddle.
4.  **Press Enter to start the game.**
5.  **Bounce the ball off the paddle** to break the bricks.
6.  **Don't let the ball hit the bottom of the screen!** You have three lives.
7.  **Break all the bricks to win the game.**
8.  **You can control the music** by clicking the music icon.
9.  **You can view the rules** by clicking the info icon.
