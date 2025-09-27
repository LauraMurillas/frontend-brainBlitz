import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div className="home">
            <h1>Welcome to BrainBlitz</h1>
            <p>Your ultimate multiplayer trivia game!</p>
            <div className="links">
                <h2>Get Started</h2>
                <ul>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                    <li><Link to="/games">View Games</Link></li>
                    <li><Link to="/questions">Manage Questions</Link></li>
                    <li><Link to="/ai/generate">Generate Questions with AI</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default Home;