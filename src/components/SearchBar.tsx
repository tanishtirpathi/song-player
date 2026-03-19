"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';

type SearchProps = {
    onSearch: (query: string) => void;
};

export default function Search({ onSearch }: SearchProps) {
    const [query, setQuery] = useState('');

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-4 w-full"
        >
            <div className="group flex items-center gap-3 rounded-2xl border border-emerald-900/70 bg-black/45 px-2 py-1.5 shadow-[0_22px_45px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors focus-within:border-emerald-500/70">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && query.trim() && onSearch(query)}
                    placeholder="Search tracks, artists, moods..."
                    className="flex-1 bg-transparent px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
                />

                <motion.button
                    whileTap={{ scale: 0.96 }}
                    whileHover={{ y: -1 }}
                    onClick={() => query.trim() && onSearch(query)}
                    className="rounded-xl border border-emerald-400/50 bg-emerald-500/80 px-4 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400"
                >
                    Search
                </motion.button>
            </div>
        </motion.div>
    );
}