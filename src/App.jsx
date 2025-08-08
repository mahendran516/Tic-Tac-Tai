import React, { useState } from 'react'
import ScoreBoard from './components/ScoreBoard'
import GameBoard from './components/GameBoard'
import { useEffect } from 'react';
import {getAIMoveFromOpenRouter}from "./utils/aiOpenRouter"
import { checkWinner } from './utils/winner';
const App = () => {

const[board,setBoard]=useState(Array(9).fill(null));
const[isPlayingTurn,setIsPlayingTurn]=useState(true);
const[winner,setWinner]=useState(null);
const[score,setScore]=useState({X:0,O:0});


// when player click a square

const handleClick = (i) =>{
if(!isPlayingTurn || board[i] || winner) return;

const newBoard = [...board];
newBoard[i] = "X";

setBoard(newBoard);
setIsPlayingTurn(false)

}

useEffect(()=>{

if(winner) return
const result = checkWinner(board);
 
if(result?.winner){
   setWinner(result.winner);
  if(result?.winner === "X" || result.winner==="O"){

  setScore((prev)=>({...prev,[result.winner]:prev[result.winner]+1}));
  return;
}  
}


if(!isPlayingTurn && !winner){
const aiTurn = async () =>{
  const move = await getAIMoveFromOpenRouter(board);
 if(move !== null && board[move]===null){
  const newBoard = [...board];
  newBoard[move]="O";
  setBoard(newBoard);
  setIsPlayingTurn(true);
 }
}
const timeOut = setTimeout(aiTurn,600);
return () => clearTimeout(timeOut);
}
},[board,isPlayingTurn,winner])

const restartGame = () =>{
setBoard(Array(9).fill(null))
setIsPlayingTurn(true)
setWinner(null)
}
  return (
    <div className='min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center'>
      <h1 className='text-3xl font-bold mb-4'>Tic Tac Tai</h1>
     <ScoreBoard score={score}/>
     <GameBoard board={board} handleClick={handleClick}/>
     {winner&&(
      <div className='mt-4 text-xl '>
        {winner==="Draw"? "its a draw" :`${winner}wins`}
        <button className='ml-4 px-4 py-2 bg-[#38BDF8] text-black rounded hover:bg-[#0EA5E9]' onClick={restartGame}>play again</button>
      </div>
     )}
      
    </div>
  )
}

export default App