import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900  to-gray-800 text-white font-sans p-4 md:p-8">
            <div className="w-full mx-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                <header className="bg-white/5 p-6 border-b border-white/10 text-center">
                    <h1 className="text-2xl md:text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                        MS STUDIO PHOTOGRAPHY
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">PRIVATE LIMITED</p>
                </header>
                <main className="p-6">
                    {children}
                </main>
                <footer className="bg-white/5 p-4 text-center text-xs text-gray-500 border-t border-white/10">
                    &copy; {new Date().getFullYear()} MS Studio Photography Pvt Ltd. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default Layout;
