import React from 'react';
import { X } from 'lucide-react';
import { useTheme } from '../theme';

export function Modal({ title, onClose, children, dark }) {
    const t = useTheme(dark);
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className={`${t.card} ${t.border} border rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto`}>
                <div className={`flex items-center justify-between p-6 border-b ${t.border}`}>
                    <h2 className={`text-xl font-bold ${t.text}`}>{title}</h2>
                    <button onClick={onClose} className={`p-2 ${t.hover} rounded-xl ${t.text}`}><X size={20} /></button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}
