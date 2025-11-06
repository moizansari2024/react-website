
import UserContex from "./UserContex";
import React, { useEffect, useState } from 'react'
import { onAuthStateChanged, auth } from "../Confige/Confige";



function UserContextProvider({ children }) {
    const [firebaseUser, setFirebaseUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, see docs for a list of available properties
                // https://firebase.google.com/docs/reference/js/auth.user
                setFirebaseUser(user)
                setLoading(false)
                // ...
            } else {
                // User is signed out
                // ...
            }
        });

        return unsubscribe

    }, [])
    return (
        <UserContex.Provider value={{ firebaseUser, loading }} >
            {children}
        </UserContex.Provider>
    )
}

export default UserContextProvider
