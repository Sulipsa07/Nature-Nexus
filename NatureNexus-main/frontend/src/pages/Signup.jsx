import React, { useState } from "react";
import authService from "../services/authService";
import { useDispatch } from "react-redux";
import { setUser } from "../store/userSlice";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "USER"
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await authService.signup(formData);
            console.log("Registration success:", response);
            dispatch(setUser(response)); // store {username, email, role} in redux store
            localStorage.setItem("user", JSON.stringify(response)); // store response in local storage - optional persistence
            localStorage.setItem("token", response.token); // save token in localStorage
            navigate("/dashboard");
        } catch (error) {
            if (error.response?.status === 409) {
                alert("User already exists. Please log in instead.");
            } else {
                alert("Registration failed. Try again later.");
                console.error("Registration failed:", error);
            }
        }
    };

    return (
        <div className="bg-green-950 flex-grow flex items-center justify-center p-6 mt-10 mb-20">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-[#2E7D32] px-8 py-6 text-center">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">Create Account</h2>
                    <p className="text-green-100 mt-2">Join the movement for a sustainable future</p>
                </div>
                <div className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent outline-none transition-all"
                                placeholder="Choose a username"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent outline-none transition-all"
                                placeholder="you@example.com"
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
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent outline-none transition-all"
                                placeholder="Create a secure password"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Account Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent outline-none transition-all bg-white"
                            >
                                <option value="USER">User (Individual)</option>
                                <option value="ADMIN">Admin</option>
                                <option value="GROUP">Community Group</option>
                                <option value="NGO">Non-Profit / NGO</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 mt-2"
                        >
                            Sign Up
                        </button>
                    </form>
                    <div className="mt-6 text-center text-sm text-gray-600">
                        Already have an account? <span className="text-[#2E7D32] font-semibold hover:underline cursor-pointer" onClick={() => navigate('/login')}>Log in</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
