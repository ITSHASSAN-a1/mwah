window.onload = () => {
  const gameArea = document.getElementById('gameArea');
  const scoreDisplay = document.getElementById('score');

  let gameWidth = gameArea.offsetWidth;
  let gameHeight = gameArea.offsetHeight;

  const player = document.createElement('div');
  player.id = 'player';
  let playerWidth = 50;
  let playerHeight = 50;
  player.style.left = gameWidth / 2 - playerWidth/2 + 'px';
  player.style.top = gameHeight - playerHeight - 10 + 'px';
  gameArea.appendChild(player);

  let playerSpeed = 12;
  let score = 0;
  let gameOver = false;
  let starSpeedBase = 3;
  let starInterval;

  window.addEventListener('resize', () => {
    gameWidth = gameArea.offsetWidth;
    gameHeight = gameArea.offsetHeight;
  });

  // Player movement
  document.addEventListener('keydown', e => movePlayer(e.key));
  gameArea.addEventListener('touchstart', e => {
    const touch = e.touches[0];
    const touchX = touch.clientX - gameArea.getBoundingClientRect().left;
    const touchY = touch.clientY - gameArea.getBoundingClientRect().top;
    const playerX = parseInt(player.style.left) + playerWidth/2;
    const playerY = parseInt(player.style.top) + playerHeight/2;

    if(touchX < playerX - 20) movePlayer('ArrowLeft');
    else if(touchX > playerX + 20) movePlayer('ArrowRight');
    if(touchY < playerY - 20) movePlayer('ArrowUp');
    else if(touchY > playerY + 20) movePlayer('ArrowDown');
  });

  function movePlayer(key) {
    const left = parseInt(player.style.left);
    const top = parseInt(player.style.top);

    if(key === 'ArrowLeft' && left > 0) player.style.left = left - playerSpeed + 'px';
    if(key === 'ArrowRight' && left < gameWidth - playerWidth) player.style.left = left + playerSpeed + 'px';
    if(key === 'ArrowUp' && top > 0) player.style.top = top - playerSpeed + 'px';
    if(key === 'ArrowDown' && top < gameHeight - playerHeight) player.style.top = top + playerSpeed + 'px';
  }

  // Create stars
  function createStar() {
    if(gameOver) return;
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.left = Math.random() * (gameWidth - 15) + 'px';
    star.style.top = '-15px';
    gameArea.appendChild(star);

    let speed = starSpeedBase + Math.random() * 2;

    function moveStar() {
      if(gameOver) return;
      const topPos = parseInt(star.style.top);
      if(topPos > gameHeight) {
        star.remove();
        score++;
        scoreDisplay.innerText = `Score: ${score}`;
        // Increase difficulty gradually
        if(score % 5 === 0) starSpeedBase += 0.5;
        return;
      }
      star.style.top = topPos + speed + 'px';

      const playerRect = player.getBoundingClientRect();
      const starRect = star.getBoundingClientRect();
      if(!(playerRect.right < starRect.left ||
           playerRect.left > starRect.right ||
           playerRect.bottom < starRect.top ||
           playerRect.top > starRect.bottom)) {
        endGame();
        return;
      }

      requestAnimationFrame(moveStar);
    }
    moveStar();
  }

  function startGame() {
    score = 0;
    gameOver = false;
    starSpeedBase = 3;
    scoreDisplay.innerText = `Score: ${score}`;
    document.querySelectorAll('.star').forEach(s => s.remove());
    const retryBtn = document.getElementById('retryBtn');
    if(retryBtn) retryBtn.remove();
    player.style.left = gameWidth / 2 - playerWidth/2 + 'px';
    player.style.top = gameHeight - playerHeight - 10 + 'px';
    starInterval = setInterval(createStar, 900);
  }

  function endGame() {
    gameOver = true;
    clearInterval(starInterval);
    document.querySelectorAll('.star').forEach(s => s.remove());

    const msg = document.createElement('div');
    msg.innerHTML = `<h2>Game Over! 🎉</h2><p>Your Score: ${score}</p>`;
    msg.style.marginTop = '20px';
    msg.style.fontSize = '1.5em';
    gameArea.appendChild(msg);

    const retryBtn = document.createElement('button');
    retryBtn.id = 'retryBtn';
    retryBtn.innerText = 'Try Again';
    retryBtn.onclick = () => {
      msg.remove();
      startGame();
    };
    gameArea.appendChild(retryBtn);
  }

  // Start first game
  startGame();
};

