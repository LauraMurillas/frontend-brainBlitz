import React from 'react';

interface PlayerStats {
    name: string;
    score: number;
}

interface GameStatsProps {
    players: PlayerStats[];
    currentQuestion: string;
    questionNumber: number;
    totalQuestions: number;
}

const GameStats: React.FC<GameStatsProps> = ({ players, currentQuestion, questionNumber, totalQuestions }) => {
    return (
        <div className="game-stats">
            <h2>Game Statistics</h2>
            <div className="current-question">
                <h3>Current Question:</h3>
                <p>{currentQuestion}</p>
                <p>Question {questionNumber} of {totalQuestions}</p>
            </div>
            <div className="player-scores">
                <h3>Scores:</h3>
                <ul>
                    {players.map((player, index) => (
                        <li key={index}>
                            {player.name}: {player.score}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default GameStats;