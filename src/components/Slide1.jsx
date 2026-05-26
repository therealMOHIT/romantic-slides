import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

const Slide1 = ({ onNext }) => {
  const [displayText, setDisplayText] = useState('')
  const fullText = "I made something special for you..."

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(interval)
      }
    }, 60)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-black via-dark-secondary to-black flex items-center justify-center overflow-hidden">
      <FloatingHearts count={20} />

      {/* Gradient background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-pink-500/10 via-purple-500/5 to-transparent" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        {/* Floating heart icon */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-7xl mb-8 inline-block filter drop-shadow-lg"
        >
          ❤️
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 glow-text"
        >
          Hey <span className="text-pink-400">PRATYUSH</span> ❤️
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-2xl text-gray-300 mb-12 h-8 md:h-10 glow-text"
        >
          {displayText}
          {displayText.length < fullText.length && (
            <span className="animate-pulse">|</span>
          )}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glow-button px-10 py-4 md:px-14 md:py-5 rounded-full text-lg md:text-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 border border-pink-400/50 cursor-pointer"
        >
          Open ✨
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Slide1
