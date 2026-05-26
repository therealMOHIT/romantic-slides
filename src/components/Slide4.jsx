import React from 'react'
import { motion } from 'framer-motion'

const Slide4 = ({ onReplay }) => {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-black via-dark-secondary to-black flex items-center justify-center overflow-hidden">
      {/* Animated radial glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-gradient-radial from-pink-500 to-transparent rounded-full blur-3xl"
      />

      {/* Pulsing glow rings */}
      {[1, 2, 3, 4, 5].map((index) => (
        <motion.div
          key={index}
          animate={{
            scale: [0, 1],
            opacity: [1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.6,
          }}
          className="absolute inset-0 rounded-full border border-pink-500/30"
          style={{
            inset: `${index * 8}%`,
          }}
        />
      ))}

      {/* Floating sparkles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * 100 - 50 + '%',
            y: Math.random() * 100 - 50 + '%',
            opacity: 0,
          }}
          animate={{
            y: [Math.random() * 100 - 50 + '%', Math.random() * 100 - 50 + '%'],
            x: [Math.random() * 100 - 50 + '%', Math.random() * 100 - 50 + '%'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'easeInOut',
          }}
          className="absolute text-xl"
        >
          ✨
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-4 max-w-4xl"
      >
        {/* Heartbeat animation */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-9xl md:text-9xl mb-8 inline-block filter drop-shadow-2xl"
        >
          ❤️
        </motion.div>

        {/* Main text with glow */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-8 glow-text leading-tight"
        >
          Made With <span className="text-pink-400">Love</span> For
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-12 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent glow-text"
        >
          PRATYUSH ❤️
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-lg md:text-2xl text-gray-300 mb-12 glow-text"
        >
          You are my favorite person, my greatest joy, and my forever.
        </motion.p>

        {/* Replay button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          onClick={onReplay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glow-button px-10 py-4 md:px-14 md:py-5 rounded-full text-lg md:text-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 border border-pink-400/50 cursor-pointer inline-flex items-center gap-2"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            💫
          </motion.span>
          Start Again
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Slide4
