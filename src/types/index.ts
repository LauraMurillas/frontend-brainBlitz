// This file exports TypeScript types and interfaces used throughout the application for better type safety.

export interface User {
    uid: string;
    email: string;
    displayName?: string;
    stats: UserStats;
}

export interface UserStats {
    gamesPlayed: number;
    gamesWon: number;
    totalScore: number;
}

export interface Game {
    id: string;
    host: string;
    players: Player[];
    questions: Question[];
    status: 'waiting' | 'in-progress' | 'finished';
}

export interface Player {
    uid: string;
    name: string;
    score: number;
}

export interface Question {
    id: string;
    text: string;
    options: string[];
    correctAnswer: string;
}

export interface GeneratedQuestion {
    topic: string;
    difficulty: string;
    questions: Question[];
}

export interface Topic {
    id: string;
    name: string;
}

export interface DifficultyLevel {
    id: string;
    level: string;
}