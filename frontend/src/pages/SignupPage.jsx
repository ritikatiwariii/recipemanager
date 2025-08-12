import React, { useState } from 'react';
import Signup from '../components/Signup';

const SignupPage = () => {
    const [message, setMessage] = useState('');

    const handleSignupSuccess = (msg) => {
        setMessage(msg);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-4">Sign Up</h1>
            {message && <p className="text-green-500 mb-4">{message}</p>}
            <Signup onSuccess={handleSignupSuccess} />
        </div>
    );
};

export default SignupPage;