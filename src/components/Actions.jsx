import React from 'react';
import { Download, Share2, RefreshCw } from 'lucide-react';

const Actions = ({ onGenerate, onDownload, onWhatsApp, loading }) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 mt-8">
            <button
                onClick={onDownload}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Download className="h-5 w-5" />
                {loading ? 'Generating...' : 'Download Receipt'}
            </button>

            <button
                onClick={onWhatsApp}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold shadow-lg transition-all flex items-center justify-center gap-2"
            >
                <Share2 className="h-5 w-5" />
                Send on WhatsApp
            </button>
        </div>
    );
};

export default Actions;
