/*  =================================================================
    --------------------- JS: DO ZERO AO JOGO! ----------------------
    =================================================================
*/

// DENISE CABRAL


Game.createGame();


//  ==================================================  CREATE THINGS
//  DECLARE VARIABLES  ----------------------------------------------

let player;
let speed = 10


let enemy;

let coins = newList()



//  START FUNCTION  -------------------------------------------------

let start = function () {
  player = Draw.square({ position: "center", color: "#9500ff" });
  player = Draw.image("sprites/characters/pacman/pacman.png", { position: "center", width: 40 });
  player.lives = 3;

  loop(5, function () {
    coins.add(Draw.circle({ radius: 10, color: "yellow", position: "random" }));
  });
  player.move = function (x, y) {
    if (player.staysOnScreenX(player.x + x)) {
      player.x = player.x + x;
    }

    if (player.staysOnScreenY(player.y + y)) {
      player.y = player.y + y;
    }
  }



  enemy = Draw.square({ x: 500, y: 50, color: "red" })
  enemy.speedX = 2;
  enemy.speedY = 2;


};



//  ==================================================  WRITE RECIPES
//  YOUR FUNCTIONS  -------------------------------------------------

let catchCoin = function () {

  if (player.isTouching(coins)) {
    player.getTouching(coins).getNewPosition();
    player.addScore(1)
  }
  if (player.isTouching(coins)) {
    if (player.getTouching(coins)) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
    }
  }
}


let bounceEnemy = function () {
  if (enemy.isOnWallX(enemy.x + enemy.speedX)) {
    enemy.speedX = -enemy.speedX;
  }
  if (enemy.isOnWallY(enemy.y + enemy.speedY)) {
    enemy.speedY = -enemy.speedY;
  }
}


let touchEnemy = function () {
  if (!player.isBlinking()) {
    if (player.isTouching(enemy)) {
      player.loseLife();
      player.blink(1000);
      if (player.lives < 1) {
        Game.gameOver("GAME OVER");
      }
    }
  }
};











//  ====================================================  USE RECIPES
//  RUN FUNCTION  ---------------------------------------------------
let run = function () {
  catchCoin()
  bounceEnemy();
  touchEnemy()

}






//  KEYBOARD FUNCTION  ----------------------------------------------

Keyboard.onHold({
  left: function () {
    player.move(-speed, 0)
    player.flipX = false;
  },
  right: function () {
    player.flipX = true;
    player.move(speed, 0)
  },
  up: function () {
    player.move(0, -speed)
  },
  down: function () {
    player.move(0, speed)
  },
  enter:
    function () {
      if (Game.isGameOver) {
        Game.restart();
      }
    }

})



//  ------------------------ DONT CHANGE THIS -----------------------
Game.startGame(start);
Game.onUpdate(run);
