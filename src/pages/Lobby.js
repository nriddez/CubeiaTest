import React, { useState } from 'react';
import useLobbyData from '../hooks/useLobbyData';
import GameList from '../components/GameList';
import CurrencyFilter from '../components/Filters/CurrencyFilter';
import CategoryFilter from '../components/Filters/CategoryFilter';
import StudioFilter from '../components/Filters/StudioFilter';
import '../css/Lobby.css';
import '../css/GameList.css';
import '../css/navbar.css';

function Lobby() {
  const { games, studios, categories, loading, error } = useLobbyData();

  const [currency, setCurrency] = useState('EUR');
  const [category, setCategory] = useState('ALL');
  const [studio, setStudio] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  if (loading) return <div>Loading lobby data...</div>;
  if (error) return <div>Error loading data 😢</div>;

  // --- Filter studios depending on selected category ---
  const availableStudios = Array.from(
    new Map(
      studios
        .filter((s) =>
          games.some(
            (g) =>
              g.studioId === s.id &&
              (category === 'ALL' || g.gameType === category)
          )
        )
        .map((s) => [s.name, s]) // Deduplicate by name
    ).values()
  );

  // --- Filter games based on selected filters ---
  const filteredGames = games.filter((game) => {
    const matchCategory = category === 'ALL' || game.gameType === category;
    const matchStudio = studio === 'ALL' || game.studioId === Number(studio);
    const matchCurrency = !currency || !game.blockedCurrencies?.includes(currency);
    const matchSearch = !searchTerm || game.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchStudio && matchCurrency && matchSearch;
  });

  return (
    <div className="Lobby">
      {/* Navbar */}
      <div className="navbar">
        <div className="navbar-left">
          <h1>Casino Lobby</h1>
        </div>

        <div className="navbar-right">
          <input
            type="text"
            placeholder="Search games..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
          <CurrencyFilter currency={currency} setCurrency={setCurrency} />
        </div>
      </div>

      {/* Filters row: Category & Studio */}
      <div className="filters">
        <div className="category-thumbnails-row">
          <CategoryFilter
            category={category}
            setCategory={setCategory}
            categories={categories}
          />
        </div>

        <div className="studio-thumbnails-row">
          <StudioFilter
            studio={studio}
            setStudio={setStudio}
            availableStudios={availableStudios}
          />
        </div>
      </div>

      {/* Game List */}
      <GameList
        games={filteredGames}
        currency={currency}
        category={category}
        studio={studio}
        studios={studios}
        categories={categories}
      />
    </div>
  );
}

export default Lobby;
