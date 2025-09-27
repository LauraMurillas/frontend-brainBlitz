import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Topics = () => {
    const [topics, setTopics] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTopics = async () => {
            try {
                const response = await axios.get('/api/ai/topics');
                setTopics(response.data);
            } catch (err) {
                setError('Error fetching topics');
            } finally {
                setLoading(false);
            }
        };

        fetchTopics();
    }, []);

    if (loading) {
        return <div>Loading topics...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Available Topics</h2>
            <ul>
                {topics.map((topic, index) => (
                    <li key={index}>{topic}</li>
                ))}
            </ul>
        </div>
    );
};

export default Topics;