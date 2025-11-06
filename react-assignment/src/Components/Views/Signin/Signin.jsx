import React, { useState } from 'react'
import { signInWithEmailAndPassword, auth, } from '../../../Confige/Confige'
import { Link, useNavigate } from 'react-router-dom'


function Signin() {
    const [signInUser, setSignInUser] = useState({
        email: "",
        password: ""
    })
    const navigate = useNavigate();
    const signInHandler = (e) => {
        e.preventDefault();

        signInWithEmailAndPassword(auth, signInUser.email, signInUser.password)
            .then((userCredential) => {
                console.log("User Logged In:", userCredential.user);
                alert("Login Successful!");
                navigate("/Layout");
            })
            .catch((error) => {
                console.log(error.message);
                alert(error.message);
            });
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
                <h2 className="text-2xl font-bold text-center text-gray-800">Welcome Back</h2>
                <p className="text-sm text-center text-gray-500 mb-6">
                    Sign in with your email and password
                </p>

                <form className="space-y-4" onSubmit={signInHandler}>
                    {/* Email */}
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            required
                            value={signInUser.email}
                            onChange={(e) => setSignInUser({
                                ...signInUser,
                                email: e.target.value
                            })}
                            className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            required
                            value={signInUser.password}
                            onChange={(e) => setSignInUser({
                                ...signInUser,
                                password: e.target.value
                            })}
                            className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Enter your password"
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                    >
                        Sign In
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link className="text-indigo-600 hover:underline" to="/">
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    )

}

export default Signin
