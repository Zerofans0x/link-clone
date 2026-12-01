import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/link-hero.png'; // Import the image from your local folder

const SupportPage = () => {
    const navigate = useNavigate();

    const handleRemoveCard = async () => {
        try {
            await fetch('http://localhost:5000/api/track', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type: 'REMOVE_CARD_CLICKED' })
            });
        } catch (error) {
            console.error("Server Error", error);
        }
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Navbar */}
            <div className="border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">➜</div>
                    <span className="font-bold text-gray-900 text-lg">Support</span>
                </div>
                <button className="border border-gray-300 px-4 py-2 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                    Log in
                </button>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row items-center justify-center min-h-[80vh] p-6 lg:px-20">
                {/* Text Content */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center text-left max-w-lg">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Hi there,</h1>
                    <p className="text-xl text-gray-500 mb-10 leading-relaxed">How can Link Support help?</p>

                    <div className="flex flex-wrap gap-3">
                        <button className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition shadow-sm">
                            What is Link?
                        </button>
                        <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition shadow-sm">
                            Purchases made with Link
                        </button>
                        <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition shadow-sm">
                            Link account
                        </button>
                        
                        {/* The "Remove Card" Trigger */}
                        <button 
                            onClick={handleRemoveCard}
                            className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-full text-sm font-medium hover:border-red-200 hover:text-red-500 transition shadow-sm"
                        >
                            Remove card
                        </button>
                    </div>
                </div>

                {/* Image Content */}
                <div className="w-full lg:w-1/2 flex justify-center mt-10 lg:mt-0">
                    {/* Fallback image if local one fails */}
                    <img 
                        src={heroImage} 
                        alt="Link Support" 
                        className="w-full max-w-xl drop-shadow-2xl"
                        onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = "https://images.stripe.com/img/mktg/2023/brand/assets/3d-hero-1.png";
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SupportPage;
