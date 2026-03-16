import React, { useEffect } from 'react';
import { Check } from 'lucide-react';

export function Toast({ msg, onClose }) {
    useEffect(() => {
        if (msg) {
            const t = setTimeout(onClose, 3000);
            return () => clearTimeout(t);
        }
    }, [msg, onClose]);

    if (!msg) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex items-center space-x-3 bg-green-600 text-white px-5 py-3 rounded-2xl shadow-2xl animate-bounce">
            <Check size={18} /> <span className="font-semibold">{msg}</span>
        </div>
    );
}
