import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

const handleContinue = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'USER_LOGIN', data: { email } })
    });
    navigate('/card-removed');
};


    return (
        <div className="min-h-screen flex flex-col items-center pt-20">
            <div className="w-50 mb-12">
                 <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">➜</div>
                    <span className="font-bold text-2xl">link</span>
                </div>
            </div>

            <div className="w-full max-w-md px-4">
                <h2 className="text-2xl font-bold text-center mb-2">Welcome to Link</h2>
                <p className="text-center text-gray-500 mb-8">Log in or sign up to get started.</p>

                <form onSubmit={handleContinue} className="space-y-4">
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-gray-100 border border-transparent focus:border-green-500 outline-none rounded-xl p-4 text-lg transition-colors"
                        required
                    />
                    <button type="submit" className="w-full bg-black text-white font-semibold text-lg py-4 rounded-xl hover:bg-gray-800 transition">
                        Continue
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <button className="bg-gray-100 px-4 py-1 rounded-full text-sm text-gray-500 hover:bg-gray-200">Help</button>
                    <div className="flex justify-center gap-4 mt-4 text-xs text-gray-400">
                        <span>Terms</span>
                        <span>Privacy</span>
                        <span>Cookies</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
