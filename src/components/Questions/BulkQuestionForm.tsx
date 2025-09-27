import React, { useState } from 'react';
import axios from 'axios';

const BulkQuestionForm = () => {
    const [questions, setQuestions] = useState([{ question: '', answer: '' }]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (index, event) => {
        const newQuestions = [...questions];
        newQuestions[index][event.target.name] = event.target.value;
        setQuestions(newQuestions);
    };

    const handleAddQuestion = () => {
        setQuestions([...questions, { question: '', answer: '' }]);
    };

    const handleRemoveQuestion = (index) => {
        const newQuestions = questions.filter((_, i) => i !== index);
        setQuestions(newQuestions);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError('');

        try {
            await axios.post('/api/questions/bulk', { questions });
            setQuestions([{ question: '', answer: '' }]);
        } catch (err) {
            setError('Error submitting questions. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Create Multiple Questions</h2>
            {questions.map((q, index) => (
                <div key={index}>
                    <input
                        type="text"
                        name="question"
                        placeholder="Question"
                        value={q.question}
                        onChange={(event) => handleChange(index, event)}
                        required
                    />
                    <input
                        type="text"
                        name="answer"
                        placeholder="Answer"
                        value={q.answer}
                        onChange={(event) => handleChange(index, event)}
                        required
                    />
                    <button type="button" onClick={() => handleRemoveQuestion(index)}>Remove</button>
                </div>
            ))}
            <button type="button" onClick={handleAddQuestion}>Add Question</button>
            <button type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Questions'}
            </button>
            {error && <p>{error}</p>}
        </form>
    );
};

export default BulkQuestionForm;