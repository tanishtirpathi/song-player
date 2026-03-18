"use client";
import { useState } from 'react';

type SearchProps = {
    onSearch: (query: string) => void;
};

export default function Search({ onSearch }: SearchProps) {
    const [query, setQuery] = useState('');

    return (
        <div className="w-full max-w-2xl mx-auto mb-10">
            <div className="flex items-center gap-3 
            bg-black/40 backdrop-blur-md border border-gray-700 rounded-lg px-1 py-2 shadow-lg">
                
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && query.trim() && onSearch(query)}
                    placeholder="Search any song..."
                    className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 text-sm tracking-wide"
                />

                <button
                    onClick={() => query.trim() && onSearch(query)}
                    className="bg-white text-black text-sm font-semibold px-4 py-1 rounded-lg 
                    transition-all duration-200 hover:bg-gray-200 active:scale-95"
                >
                    Search
                </button>
            </div>
        </div>
    );
}