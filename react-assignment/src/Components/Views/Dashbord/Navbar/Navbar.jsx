import React, { useDebugValue } from 'react'
import { auth } from '../../../../Confige/Confige'
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';



function Navbar() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/signin");
    };

    return (
        <header className="bg-white shadow flex items-center justify-between px-6 py-4">
            <h1 className="text-xl font-bold text-blue-600">Dashboard</h1>

            <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded"
            >
                Logout
            </button>
        </header>
    );

}

export default Navbar
