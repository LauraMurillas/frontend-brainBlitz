import { io } from 'socket.io-client';

const SOCKET_SERVER_URL = 'https://backend-mg37.onrender.com'; // backend URL
const socket = io(SOCKET_SERVER_URL);

export default socket;