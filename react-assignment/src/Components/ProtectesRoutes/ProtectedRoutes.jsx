
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import UserContext from '../../Context/UserContex';

function ProtectedRoutes({ children }) {
    const { firebaseUser, loading } = useContext(UserContext);

    if (loading) {
        return <p className="text-center mt-10 text-gray-600">Loading...</p>;
    }

    if (!firebaseUser) {
        return <Navigate to="/signin" replace />;
    }

    return children;
}

export default ProtectedRoutes;
