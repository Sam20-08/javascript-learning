
    let score=JSON.parse(localStorage.getItem('score')) || {
        wins:0,
        losses:0,
        Ties:0
      }

      
   updateScoreElement();
      /*
    if(!score){
      score={
        wins:0,
        losses:0,
        Ties:0
      }
    }
      */

    let isAutoPlaying=false;
    let intervalId;

   // const autoplay=()=>{} -> not easier to read and not allows Hoisting

    function autoplay(){
      document.querySelector('.auto-play-button')
      .innerHTML='Stop Playing'
      if(!isAutoPlaying){
        intervalId=setInterval(()=> {
          const playerMove=pickComputerMove()
          playGame(playerMove)
        },1000)
        isAutoPlaying=true;
    }else{
      document.querySelector('.auto-play-button')
      .innerHTML='Auto Play'
      clearInterval(intervalId)
      isAutoPlaying=false;

    }
      
    }

    document.querySelector('.js-rock-button')
      .addEventListener('click',()=>{
        playGame('Rock')
      })

    document.querySelector('.js-paper-button')
      .addEventListener('click',()=>{
        playGame('Paper')
      })

      document.querySelector('.js-scissor-button')
      .addEventListener('click',()=>{
        playGame('scissors')
      })

      function resetScore(){
          score.wins=0;
          score.losses=0;
          score.Ties=0;
          localStorage.removeItem('score');
          updateScoreElement();
      }
      document.querySelector('.js-reset-button')
        .addEventListener('click',()=>{
          resetScore();
        })

      document.querySelector('.js-autoplay-button')
        .addEventListener('click',()=>{
          autoplay()
        })

        document.body.addEventListener('keydown',(event)=>{
          if(event.key==='r'){
            playGame('Rock')
          }
          else if(event.key==='p'){
            playGame('Paper')
          }
          else if(event.key==='s'){
            playGame('scissors')
          }
          else if(event.key==='a'){
            autoplay();
          }
          else if(event.key==='Backspace'){
            resetScore()
          }
        }
      )

    function playGame(playerMove){
      const computerMove=pickComputerMove();
      let result='';
      
      if(playerMove==='scissors'){
        if(computerMove==='Rock'){
        result='You lose'
        }
        else if(computerMove==='Paper'){
          result='You win'
        }
        else{
          result='Tie'
        }
       }
      

      else if(playerMove==='Paper'){
        if(computerMove==='Rock'){
        result='You win'
        }
        else if(computerMove==='Paper'){
          result='Tie'
        }
        else{
          result='You lose'
        }
      }


      else{
        if(computerMove==='Rock'){
          result='Tie'
        }
        else if(computerMove==='Paper'){
          result='You lose'
        }
        else{
          result='You win'
        }
      }

      if(result==='You win'){
        score.wins+=1
      } else if(result==='You lose'){
        score.losses+=1
      }else if(result==='Tie') {
        score.Ties+=1
      }

      document.querySelector('.js-result').innerHTML=result;

      document.querySelector('.js-moves')
        .innerHTML=`you 
    <img src="../images/${playerMove}-emoji.png" class="move-icon">
    <img src="../images/${computerMove}-emoji.png" class="move-icon">Computer`
   
      
      localStorage.setItem('score',JSON.stringify(score));

      updateScoreElement();

//       alert(`You picked ${playerMove}. Computer picked ${computerMove}.${result}
// Wins : ${score.wins} , Losses : ${score.losses} , Ties : ${score.Ties}`);
  
    }
     
    function pickComputerMove(){
      const randomNumber=Math.random();
      let computerMove='';
     
      if(randomNumber>=0 && randomNumber< 1/3){
        computerMove='Rock';
      }
      else if(randomNumber>=1/3 && randomNumber<2/3){
        computerMove='Paper';
      }
      else{
        computerMove='Scissors';
      }
      return computerMove;
    }

    function updateScoreElement(){
      document.querySelector('.js-score')
        .innerHTML=`Wins : ${score.wins}, Losses : ${score.losses}, Ties : ${score.Ties}`;
   
    }
