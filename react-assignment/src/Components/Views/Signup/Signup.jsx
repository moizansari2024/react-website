import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from '../../../Confige/Confige'
import { auth, db, setDoc, doc } from '../../../Confige/Confige'
import { Link } from 'react-router-dom'

function SignUp() {
    const [userSignUp, setUserSignUp] = useState({
        fullname: '',
        email: "",
        password: ""
    })

    const signUpHandler = (e) => {
        e.preventDefault()

        createUserWithEmailAndPassword(auth, userSignUp.email, userSignUp.password)
            .then(async (userCredential) => {
                const user = userCredential.user;

                await setDoc(doc(db, "users", user.uid), {
                    fullname: userSignUp.fullname,
                    email: userSignUp.email,

                });

                alert("Signup Successful");
                console.log("User Created:", user);
            })


            .catch((error) => {
                console.log(error.message);
                alert(error.message);
            });

    }



    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
                <h2 className="text-2xl font-bold text-center text-gray-800">Create Account</h2>
                <p className="text-sm text-center text-gray-500 mb-6">
                    Sign up using your email and password
                </p>

                <form className="space-y-4" onSubmit={signUpHandler}>
                    {/* Full Name */}
                    <div>
                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            required
                            value={userSignUp.fullname}
                            onChange={(e) => setUserSignUp({
                                ...userSignUp,
                                fullname: e.target.value

                            })}

                            className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Enter your full name"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            required
                            value={userSignUp.email}
                            onChange={(e) => setUserSignUp({
                                ...userSignUp,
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
                            value={userSignUp.password}
                            onChange={(e) => setUserSignUp({
                                ...userSignUp,
                                password: e.target.value

                            })}

                            className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Enter your password"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                    >
                        Sign Up
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link className="text-indigo-600 hover:underline" to={"/signin"}>
                        Login
                    </Link>
                </p>
            </div>
        </div>

    )
}

export default SignUp
