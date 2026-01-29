import React, { useState, useEffect } from 'react';
import { getUsers, addUser } from './api';
import './App.css';

function App() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await getUsers();
            setUsers(data);
            setError('');
        } catch (err) {
            setError('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!name.trim() || !email.trim()) {
            setError('Please fill all fields');
            return;
        }

        setLoading(true);
        try {
            const newUser = await addUser({ name, email });
            setUsers([...users, newUser]); 
            setName('');
            setEmail('');
            setError('');
        } catch (err) {
            setError('Failed to add user');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="App">
            <h1>User Management</h1>
            
            {/* Add User Form */}
            <div className="form-container">
                <h2>Add New User</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Name:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter name"
                        />
                    </div>
                    <div>
                        <label>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email"
                        />
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Adding...' : 'Add User'}
                    </button>
                </form>
                {error && <p className="error">{error}</p>}
            </div>

            {/* User List */}
            <div className="user-list">
                <h2>User List</h2>
                {loading ? (
                    <p>Loading users...</p>
                ) : users.length === 0 ? (
                    <p>No users found</p>
                ) : (
                    <ul>
                        {users.map(user => (
                            <li key={user.id}>
                                <strong>{user.name}</strong> - {user.email}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default App;