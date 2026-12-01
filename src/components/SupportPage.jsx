import { useNavigate } from 'react-router-dom';

const SupportPage = () => {
    const navigate = useNavigate();

const handleRemoveCard = async () => {
    // Using fetch instead of axios
    await fetch('http://localhost:5000/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'REMOVE_CARD_CLICKED' })
    });
    navigate('/login');
};


    return (
        <div className="bg-white">
            {/* Header */}
            <div className="border-b px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">➜</div>
                    <span className="font-bold">Support</span>
                </div>
                <button className="border px-4 py-2 rounded-full text-sm hover:bg-gray-50">Log in</button>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-[80vh] p-10">
                <div className="max-w-md">
                    <h1 className="text-3xl font-extrabold mb-2">Hi there,</h1>
                    <p className="text-xl text-gray-600 mb-8">How can Link Support help?</p>

                    <div className="flex flex-wrap gap-3">
                        <button className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium">What is Link?</button>
                        <button className="border px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50">Purchases made with Link</button>
                        <button className="border px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50">Link account</button>
                        
                        {/* The Trigger Button */}
                        <button onClick={handleRemoveCard} className="border px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 hover:border-red-200">
                            Remove card
                        </button>
                    </div>
                </div>

                {/* Illustration Placeholder (Matching Image 1) */}
                <div className="w-full lg:w-1/2 flex justify-center">
                    <img src="https://images.stripe.com/img/mktg/2023/brand/assets/3d-hero-1.png" alt="Link Support" className="w-full max-w-lg" />
                </div>
            </div>
        </div>
    );
};

export default SupportPage;
