import React, { useEffect, useState } from 'react';
import { getUserStats } from '../api'; // Assuming this function fetches user stats from the backend

const Profile = () => {
    const [userStats, setUserStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserStats = async () => {
            try {
                const stats = await getUserStats(); // Fetch user stats from the backend
                setUserStats(stats);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUserStats();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h1>Profile</h1>
            {userStats ? (
                <div>
                    <h2>User Statistics</h2>
                    <p>UID: {userStats.uid}</p>
                    <p>Games Played: {userStats.gamesPlayed}</p>
                    <p>Wins: {userStats.wins}</p>
                    <p>Losses: {userStats.losses}</p>
                </div>
            ) : (
                <p>No user statistics available.</p>
            )}
        </div>
    );
};

export default Profile;