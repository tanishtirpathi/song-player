"use client";
import { useState } from 'react';

type SearchProps = {
    onSearch: (query: string) => void;
};

export default function Search({ onSearch }: SearchProps) {
    const [query, setQuery] = useState('');

    return (
        <div className="w-full max-w-3xl mb-4">
            <div className="flex items-center gap-3 rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-2 py-1 shadow-lg shadow-black/20 backdrop-blur">
                
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && query.trim() && onSearch(query)}
                    placeholder="Search any song..."
                    className="flex-1 bg-transparent px-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
                />

                <button
                    onClick={() => query.trim() && onSearch(query)}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-400 active:scale-95"
                >
                    Search
                </button>
            </div>
        </div>
    );
}