import React, { useEffect, useState } from 'react';
import { fetchGames } from '../../api'; // Assuming there's a function to fetch games from the API

const GameList: React.FC = () => {
    const [games, setGames] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getGames = async () => {
            try {
                const gameData = await fetchGames();
                setGames(gameData);
            } catch (err) {
                setError('Error fetching games');
            } finally {
                setLoading(false);
            }
        };

        getGames();
    }, []);

    const handleJoinGame = (gameId: string) => {
        // Logic to join the game (e.g., navigate to GameRoom)
    };

    if (loading) {
        return <div>Loading games...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Available Games</h2>
            <ul>
                {games.map(game => (
                    <li key={game.id}>
                        <span>{game.name}</span>
                        <button onClick={() => handleJoinGame(game.id)}>Join Game</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default GameList;