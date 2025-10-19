import { useState, useEffect } from 'react';

function useLobbyData() {
  const [data, setData] = useState({
    games: [],
    studios: [],
    categories: [],
    currencies: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    import('../data/lobby.json')
      .then((module) => {
        const jsonData = module.default;
        const games = jsonData.games || [];

        // --- Extract unique categories (gameType) ---
        const categories = Array.from(
          new Set(games.map((game) => game.gameType))
        ).map((type, index) => ({
          id: index + 1,
          name: type,
        }));

        // --- Extract unique studios ---
        const studios = Array.from(
          new Map(
            games.map((game) => [game.studioId, { id: game.studioId, name: game.integration }])
          ).values()
        );

        // --- Set currencies (fixed for now) ---
        const currencies = ['EUR', 'USD', 'mBTC'];

        setData({
          games,
          studios,
          categories,
          currencies,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading JSON:', err);
        setError(err);
        setLoading(false);
      });
  }, []);

  return { ...data, loading, error };
}

export default useLobbyData;
