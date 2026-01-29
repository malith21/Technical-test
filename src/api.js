import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const getUsers = async () => {
    try {
        const response = await axios.get(`${API_BASE}/users`);
        return response.data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

export const addUser = async (userData) => {
    try {
        const response = await axios.post(`${API_BASE}/users`, userData);
        return response.data;
    } catch (error) {
        console.error('Error adding user:', error);
        throw error;
    }
};