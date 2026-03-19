'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import Link from 'next/link'
import { useEffect } from 'react'

export default function Home() {
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)

  const springX = useSpring(cursorX, { stiffness: 300, damping: 30 })
  const springY = useSpring(cursorY, { stiffness: 300, damping: 30 })

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 100)
      cursorY.set(e.clientY - 100)
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [cursorX, cursorY])

  return (
    <main className="relative min-h-screen bg-black text-white flex items-center justify-center overflow-hidden">

      {/* Cursor Glow */}
      <motion.div
        style={{ translateX: springX, translateY: springY }}
        className="pointer-events-none fixed top-0 left-0 w-[200px] h-[200px] bg-emerald-500/20 rounded-full blur-3xl z-0"
      />

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-[-140px] left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-emerald-500/20 blur-[160px] rounded-full"
        />

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-[-120px] right-[-100px] w-[420px] h-[420px] bg-emerald-800/20 blur-[140px] rounded-full"
        />
      </div>

      {/* Content */}
      <section className="relative z-10 max-w-3xl px-6 text-center flex flex-col items-center">

        {/* Brand */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs tracking-[0.4em] uppercase text-emerald-400/70"
        >
          Playlitr
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight"
        >
          Not Just Music.
          <br />
          <span className="text-emerald-400">A Story You Listen To.</span>
        </motion.h1>

        {/* Text */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.3 }
            }
          }}
          className="mt-8 space-y-6 text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl"
        >
          {["You don’t open Playlitr to scroll. You open it to feel something.",
            "No ads. No noise. No chaos. Just pure sound — flowing.",
            "Every track connects. Every moment builds. Like a story."]
            .map((text, i) => (
              <motion.p
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                {text}
              </motion.p>
            ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12"
        >
          <Link
            href="/Dashboard"
            className="group relative inline-flex items-center gap-2 rounded-full bg-emerald-400 px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black overflow-hidden"
          >
            <span className="relative z-10">Start Listening</span>

            {/* hover glow */}
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition duration-300" />

            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-10 text-xs text-zinc-600"
        >
          Free forever. No signup required.
        </motion.p>
            {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-10 text-sm text-white/90 relative top-15"
        >
         Made by Tanish Tirpathi
        </motion.p>
      </section>
    </main>
  )
}
