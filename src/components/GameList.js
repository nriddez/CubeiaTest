import React from 'react';
import GameCard from './GameCard';
import '../css/GameList.css';

function GameList({ games, currency, category, studio, studios, categories }) {
  // Testfiltrering: visa bara de första 10 spelen
  const filteredGames = games.slice(0, 20);

  return (
    <div className="GameList">
      {filteredGames.map(game => {
        const gameStudio = studios.find(s => s.id === game.studioId);
        return <GameCard key={game.id} game={game} studio={gameStudio} />;
      })}
    </div>
  );
}

export default GameList;

