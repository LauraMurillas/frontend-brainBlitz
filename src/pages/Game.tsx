import React, { useEffect, useState } from 'react';
import GameList from '../components/Game/GameList';
import GameRoom from '../components/Game/GameRoom';
import GameStats from '../components/Game/GameStats';
import { socket } from '../services/socket';

const Game = () => {
    const [currentGame, setCurrentGame] = useState(null);
    const [gameStats, setGameStats] = useState(null);
    const [isInGame, setIsInGame] = useState(false);

    useEffect(() => {
        socket.on('gameStarted', (game) => {
            setCurrentGame(game);
            setIsInGame(true);
        });

        socket.on('gameStatsUpdate', (stats) => {
            setGameStats(stats);
        });

        return () => {
            socket.off('gameStarted');
            socket.off('gameStatsUpdate');
        };
    }, []);

    return (
        <div>
            <h1>BrainBlitz Game</h1>
            {!isInGame ? (
                <GameList />
            ) : (
                <>
                    <GameRoom game={currentGame} />
                    <GameStats stats={gameStats} />
                </>
            )}
        </div>
    );
};

export default Game;