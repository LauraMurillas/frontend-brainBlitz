import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DifficultyLevels = () => {
    const [difficultyLevels, setDifficultyLevels] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDifficultyLevels = async () => {
            try {
                const response = await axios.get('/api/ai/difficulty-levels');
                setDifficultyLevels(response.data);
            } catch (err) {
                setError('Error fetching difficulty levels');
            } finally {
                setLoading(false);
            }
        };

        fetchDifficultyLevels();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Select Difficulty Level</h2>
            <ul>
                {difficultyLevels.map((level) => (
                    <li key={level}>{level}</li>
                ))}
            </ul>
        </div>
    );
};

export default DifficultyLevels;