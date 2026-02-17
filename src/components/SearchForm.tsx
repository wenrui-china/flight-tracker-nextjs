'use client';

import { useState } from 'react';

interface SearchFormProps {
    onSearch: (flightNumber: string) => void;
    isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSearch(input.trim().toUpperCase());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
            <div className="flex flex-col gap-4">
                <label htmlFor="flight-number" className="text-xs font-bold uppercase tracking-widest text-[#fbbf24]">
                    航班号
                </label>
                <div className="flex gap-4">
                    <input
                        id="flight-number"
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="例如: CX888, UA123..."
                        autoComplete="off"
                        className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#fbbf24]/50 focus:border-[#fbbf24] transition-all"
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary min-w-[140px] flex items-center justify-center"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        ) : (
                            '查找航班'
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}
