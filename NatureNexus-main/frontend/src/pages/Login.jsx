import React, { useState } from "react";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../store/userSlice";

const Login = () => {
    const [formData, setFormData] = useState({ username: "", password: "" });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await authService.login(formData);
            console.log("Login success:", response);
            // TODO: save token in Redux store or localStorage
            dispatch(setUser(response)); // store {username, email, role} 
            localStorage.setItem("user", JSON.stringify(response));  // optional persistence
            localStorage.setItem("token", response.token); // save token in localStorage
            if(response && response.username) {
                navigate("/dashboard");  // Redirect to dashboard
            }
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    return (
        <div className="bg-green-950 flex-grow flex items-center justify-center p-6 mt-10 mb-20">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-[#2e7d32] px-8 py-6 text-center">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">Welcome Back</h2>
                    <p className="text-green-100 mt-2">Login to continue tracking your impact</p>
                </div>
                <div className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent outline-none transition-all"
                                placeholder="Enter your username"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="w-full bg-[#2e7d32] hover:bg-[#1b5e20] text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                            Log In
                        </button>
                    </form>
                    <div className="mt-6 text-center text-sm text-gray-600">
                        Don't have an account? <span className="text-[#2e7d32] font-semibold hover:underline cursor-pointer" onClick={() => navigate('/signup')}>Sign up</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;