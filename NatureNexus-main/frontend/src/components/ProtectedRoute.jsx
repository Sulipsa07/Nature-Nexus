import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * ProtectedRoute — redirects to /login if user is not authenticated.
 * Usage: <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
 */
export default function ProtectedRoute({ children, adminOnly = false }) {
    const user = useSelector(state => state.user);

    if (!user?.username) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && user.role !== 'ADMIN' && user.role !== 'admin') {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
