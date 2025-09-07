import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// Import into the warehouse
import { AuthProvider, useAuth } from './context/AuthContext';
import App from './App';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import NewPostPage from './view/NewPostPage';

const ProtectedRoute = ({ children }) => {
    const { currentUser } = useAuth();
    // Determine if the user has logged in? If there is, go directly to the page; otherwise, jump to login
    return currentUser ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Release the permissions of the login page and the registration page. Other pages are controlled by ProtectedRoute to determine whether there is a login */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <App />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </Router>
        </AuthProvider>
    );
};

export default AppRoutes;