import React from 'react';
import '../css/GameCard.css';
import placeholder from '../assets/placeholder.png';

function GameCard({ game, studio }) {
  const imgSrc = game.imageUrl ? game.imageUrl : placeholder;

  return (
    <div className="GameCard">
      <img src={imgSrc} alt={game.name} />
      <h3>{game.name}</h3>
      <p>{studio?.name}</p>
    </div>
  );
}

export default GameCard;
