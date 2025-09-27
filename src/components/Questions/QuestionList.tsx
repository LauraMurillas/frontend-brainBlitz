import React, { useEffect, useState } from 'react';
import { fetchQuestions } from '../../api';

const QuestionList: React.FC = () => {
    const [questions, setQuestions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getQuestions = async () => {
            try {
                const data = await fetchQuestions();
                setQuestions(data);
            } catch (err) {
                setError('Error fetching questions');
            } finally {
                setLoading(false);
            }
        };

        getQuestions();
    }, []);

    if (loading) {
        return <div>Loading questions...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Question List</h2>
            <ul>
                {questions.map((question) => (
                    <li key={question.id}>{question.text}</li>
                ))}
            </ul>
        </div>
    );
};

export default QuestionList;