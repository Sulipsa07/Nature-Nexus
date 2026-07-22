import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';

const Profile = () => {
    const user = useSelector((state) => state.user);
    const dispatch = useDispatch();
    
    const [email, setEmail] = useState(user?.email || '');
    const [profilePicture, setProfilePicture] = useState(user?.profilePicture || '');

    const handleEmailChange = (e) => setEmail(e.target.value);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfilePicture(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        const updatedUser = { ...user, email, profilePicture };
        dispatch(setUser(updatedUser)); 
        localStorage.setItem("user", JSON.stringify(updatedUser));
        alert("Profile updated successfully!");
    };

    if (!user || !user.username) {
        return (
            <div className="flex-grow flex items-center justify-center p-6">
                <div className="text-center bg-white rounded-2xl shadow-lg border border-gray-100 p-12 max-w-lg w-full">
                    <span className="text-5xl mb-4 block">👤</span>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Not Logged In</h2>
                    <p className="text-gray-500">Please login to view and edit your profile settings.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-grow flex justify-center py-12 px-4 sm:px-6 mb-16">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-[#2E7D32] to-[#0288D1] h-32 relative"></div>
                <div className="px-8 pb-8 flex flex-col items-center -mt-16">
                    <div className="relative group">
                        {profilePicture ? (
                            <img className="h-32 w-32 rounded-full object-cover border-4 border-white bg-white shadow-md relative z-10" src={profilePicture} alt="Profile" />
                        ) : (
                            <div className="h-32 w-32 rounded-full bg-[#2e7d32] border-4 border-white flex items-center justify-center text-white font-bold text-5xl shadow-md relative z-10">
                                {user.username.charAt(0).toUpperCase()}
                            </div>
                        )}
                        <label className="absolute bottom-0 right-0 h-10 w-10 bg-white rounded-full shadow-lg border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors z-20 group-hover:scale-110 duration-200">
                            <span className="text-lg">📷</span>
                            <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                        </label>
                    </div>
                    
                    <h2 className="text-3xl font-extrabold text-gray-900 mt-4 tracking-tight">{user.username}</h2>
                    <span className="px-3 py-1 bg-green-100 text-[#2e7d32] text-xs font-bold uppercase rounded-full mt-2 tracking-wide">{user.role || 'USER'}</span>

                    <div className="w-full mt-8 space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                            <input
                                type="text"
                                value={user.username}
                                disabled
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                            <input
                                type="text"
                                value={user.role || 'USER'}
                                disabled
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={handleEmailChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent outline-none transition-all text-gray-900"
                                placeholder="Enter your email"
                            />
                        </div>
                        
                        <div className="pt-4 border-t border-gray-100">
                            <button 
                                onClick={handleSave}
                                className="w-full bg-[#2e7d32] hover:bg-[#1b5e20] text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex justify-center items-center"
                            >
                                <span className="mr-2">💾</span> Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
