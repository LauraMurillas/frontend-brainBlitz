import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import socket from '../../services/socket';

const GameRoom = () => {
    const { gameId } = useParams();
    const [players, setPlayers] = useState<{ id: string; name: string }[]>([]);
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [scores, setScores] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        socket.emit('joinGame', gameId);

        socket.on('playersUpdate', (updatedPlayers) => {
            setPlayers(updatedPlayers);
        });

        socket.on('questionUpdate', (newQuestions) => {
            setQuestions(newQuestions);
        });

        socket.on('scoreUpdate', (newScores) => {
            setScores(newScores);
        });

        return () => {
            socket.emit('leaveGame', gameId);
            socket.off('playersUpdate');
            socket.off('questionUpdate');
            socket.off('scoreUpdate');
        };
    }, [gameId]);

    const handleAnswerSubmit = (answer: string) => {
        socket.emit('submitAnswer', { gameId, answer });
    };

    return (
        <div>
            <h1>Game Room</h1>
            <h2>Players</h2>
            <ul>
                {players.map((player) => (
                    <li key={player.id}>{player.name}: {scores[player.id] || 0}</li>
                ))}
            </ul>
            {questions.length > 0 && (
                <div>
                    <h2>Question {currentQuestionIndex + 1}</h2>
                    <p>{questions[currentQuestionIndex].text}</p>
                    <button onClick={() => handleAnswerSubmit('A')}>Answer A</button>
                    <button onClick={() => handleAnswerSubmit('B')}>Answer B</button>
                    <button onClick={() => handleAnswerSubmit('C')}>Answer C</button>
                    <button onClick={() => handleAnswerSubmit('D')}>Answer D</button>
                </div>
            )}
        </div>
    );
};

export default GameRoom;