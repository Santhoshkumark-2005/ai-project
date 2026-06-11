import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Tasks from './pages/Tasks';
import Simulation from './pages/Simulation';
import Login from './pages/Login';
import Register from './pages/Register';
import Chatbot from './pages/Chatbot';

const App = () => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

    const handleLogin = (newToken, newUser) => {
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    if (!token) {
        return (
            <Routes>
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/register" element={<Register />} />
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        );
    }

    return (
        <div className="flex min-h-screen bg-background text-slate-200">
            <Sidebar user={user} onLogout={handleLogout} />
            <div className="flex-1 flex flex-col">
                <Navbar user={user} />
                <main className="p-6 overflow-auto">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/employees" element={<Employees />} />
                        <Route path="/tasks" element={<Tasks />} />
                        <Route path="/simulation" element={<Simulation />} />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
                <Chatbot />
            </div>
        </div>
    );
};

export default App;
