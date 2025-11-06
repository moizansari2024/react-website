import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Sidebar() {

    const location = useLocation();

    const links = [
        { name: "Home", path: "/layout" },
        { name: "Profile", path: "/layout/profile" },
        { name: "Settings", path: "/layout/settings" },
    ];

    return (
        <aside className="w-64 bg-white shadow-md flex flex-col">
            <div className="p-4 text-2xl font-bold text-blue-600 border-b">MyApp</div>
            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`block px-4 py-2 rounded-md text-gray-700 font-medium ${location.pathname === link.path
                            ? "bg-blue-500 text-white"
                            : "hover:bg-blue-100"
                            }`}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar
