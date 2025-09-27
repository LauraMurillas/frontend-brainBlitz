import axios from 'axios';

const API_BASE_URL = 'https://backend-mg37.onrender.com/api';

export const registerUser = async (userData) => {
    const response = await axios.post(`${API_BASE_URL}/users/register`, userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await axios.post(`${API_BASE_URL}/users/login`, credentials);
    return response.data;
};

export const recoverPassword = async (email) => {
    const response = await axios.post(`${API_BASE_URL}/users/recover-password`, { email });
    return response.data;
};

export const getUserStats = async (uid) => {
    const response = await axios.get(`${API_BASE_URL}/users/me/stats?uid=${uid}`);
    return response.data;
};

export const getGameList = async () => {
    const response = await axios.get(`${API_BASE_URL}/games`);
    return response.data;
};

export const createGame = async (gameData) => {
    // Implement WebSocket logic for creating a game
};

export const joinGame = async (gameId) => {
    // Implement WebSocket logic for joining a game
};

export const submitAnswer = async (gameId, answerData) => {
    // Implement WebSocket logic for submitting an answer
};

export const getQuestions = async () => {
    const response = await axios.get(`${API_BASE_URL}/questions`);
    return response.data;
};

export const createQuestion = async (questionData) => {
    const response = await axios.post(`${API_BASE_URL}/questions`, questionData);
    return response.data;
};

export const bulkCreateQuestions = async (questions) => {
    const response = await axios.post(`${API_BASE_URL}/questions/bulk`, questions);
    return response.data;
};

export const updateQuestion = async (id, questionData) => {
    const response = await axios.put(`${API_BASE_URL}/questions/${id}`, questionData);
    return response.data;
};

export const deleteQuestion = async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/questions/${id}`);
    return response.data;
};

export const generateQuestionsAI = async (aiRequest) => {
    const response = await axios.post(`${API_BASE_URL}/ai/generate-questions`, aiRequest);
    return response.data;
};

export const getAITopics = async () => {
    const response = await axios.get(`${API_BASE_URL}/ai/topics`);
    return response.data;
};

export const getAIDifficultyLevels = async () => {
    const response = await axios.get(`${API_BASE_URL}/ai/difficulty-levels`);
    return response.data;
};