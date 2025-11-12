// src/layout/AuthLayout.jsx
import React from "react";

const AuthLayout = ({ children, title = "Welcome" }) => {
    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left side - image and overlay */}
            <div className="md:w-1/2 relative flex justify-center items-center p-10">
                <div className="relative z-10 text-center">
                    <h1 className="text-4xl font-bold mb-4 text-[#F59635]">Explore the World</h1>
                    <p className="max-w-md mx-auto text-lg text-gray-600 leading-relaxed">
                        Plan your next journey with <span className="font-semibold">TRAWELL</span>.
                        Discover, book, and explore with ease.
                    </p>
                </div>
            </div>

            {/* Right side - form */}
            <div className="flex items-center justify-center">
                {children}
            </div>
        </div>
    );
};

export default AuthLayout;
