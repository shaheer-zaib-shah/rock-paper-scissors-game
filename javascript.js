    let score = JSON.parse(localStorage.getItem('score')) ||
    {
      wins: 0,
      losses: 0,
      draws : 0
    };

    updateScore();

    function updateMoves(playerMove,computerMove)
    {
      if(playerMove=='ROCK')
        playerMove = '✊'
      else if(playerMove=='PAPER')
        playerMove = '✋'
      else if(playerMove=='SCISSOR')
        playerMove = '✌️'

      if(computerMove=='ROCK')
        computerMove = '✊'
      else if(computerMove=='PAPER')
        computerMove = '✋'
      else if(computerMove=='SCISSOR')
        computerMove = '✌️'

      document.querySelector('.js-moves').innerHTML=
      `you  <span class="emoji">${playerMove}</span>  <span class="emoji">${computerMove}</span>  computer`;
    }

    function updateResult(result)
    {
      document.querySelector('.js-result').innerHTML=
      result;
    }

    function updateScore()
    {
      document.querySelector('.js-scores').innerHTML = 
        `Wins: ${score.wins}   losses: ${score.losses}    Draws: ${score['draws']}`;
    }

      function pickComputerMove()
    {
      let computerMove = '';
      const scissor = Math.random();
      if(scissor>=0 && scissor <=1/3)
        computerMove = 'ROCK';
      else if(scissor>1/3 && scissor <= 2/3)
        computerMove='PAPER'
      else if(scissor>2/3 && scissor <1)
        computerMove = 'SCISSOR';
      return computerMove;
    }
    function getResult(playerMove)
    {
      let computerMove = pickComputerMove();
      let result = '';
      switch(playerMove)
      {
        case 'ROCK':
          if(computerMove === 'ROCK') 
          result = 'Draw!';
          else if (computerMove==='PAPER')
          result = 'You lose!';
          else if(computerMove==='SCISSOR')
          result = 'You win!';
          break;
        case 'PAPER':
          if(computerMove === 'ROCK') 
          result = 'You win!';
          else if (computerMove==='PAPER')
          result = 'Draw!';
          else if(computerMove==='SCISSOR')
          result = 'You lose!';
          break;
        case 'SCISSOR':
          if(computerMove === 'ROCK') 
          result = 'You lose!';
          else if (computerMove==='PAPER')
          result = 'You win!';
          else if(computerMove==='SCISSOR')
          result = 'Draw!';
          break;
      }
      if(result === 'You win!')
        score.wins++;
      else if(result === 'You lose!')
        score.losses++;
      else if(result === 'Draw!')
        score.draws++;
      localStorage.setItem('score', JSON.stringify(score));

      updateResult(result);

      updateMoves(playerMove, computerMove);
      
      updateScore();  

    }
    function resetScores()
    {
      score.wins = 0;
      score.losses = 0;
      score.draws = 0;
      localStorage.setItem('score',JSON.stringify(score));
      updateScore();
      document.querySelector('.js-result').innerHTML = "";
      document.querySelector('.js-moves').innerHTML = "";
    }