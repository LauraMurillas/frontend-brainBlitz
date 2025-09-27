import React, { useState, useEffect } from 'react';
import { createQuestion } from '../../api'; // Assuming this function is defined in src/api/index.ts

const GenerateQuestions = () => {
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerateQuestions = async () => {
        setLoading(true);
        setError('');
        try {
            const generatedQuestions = await createQuestion({ topic, difficulty });
            setQuestions(generatedQuestions);
        } catch (err) {
            setError('Error generating questions. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Generate Questions</h2>
            <div>
                <label>
                    Topic:
                    <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} />
                </label>
                <label>
                    Difficulty:
                    <input type="text" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} />
                </label>
                <button onClick={handleGenerateQuestions} disabled={loading}>
                    {loading ? 'Generating...' : 'Generate Questions'}
                </button>
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <ul>
                {questions.map((question, index) => (
                    <li key={index}>{question}</li>
                ))}
            </ul>
        </div>
    );
};

export default GenerateQuestions;