import React from 'react'
import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

const Slide2 = ({ onNext }) => {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-black via-dark-secondary to-black flex items-center justify-center overflow-hidden p-4">
      {/* Animated background lights */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-10"
        />
      </div>

      <FloatingHearts count={25} />

      {/* Glassmorphism card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl mx-auto glassmorphism p-8 md:p-12 rounded-2xl"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-20 h-20 bg-pink-500/10 rounded-full blur-xl" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-xl" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative z-20 text-center"
        >
          <motion.p
            className="text-4xl md:text-5xl font-bold mb-6 glow-text leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            You make ordinary moments feel <span className="text-pink-400">magical</span>.
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Every laugh, every look, every second with you feels like a scene from a beautiful dream. 
            You don't just light up my world—you make it dance with colors I never knew existed.
          </motion.p>

          <motion.p
            className="text-md md:text-lg text-purple-300 italic mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            "Thank you for being the sweetest reason to smile."
          </motion.p>

          {/* Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glow-button px-10 py-4 md:px-14 md:py-5 rounded-full text-lg md:text-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 border border-pink-400/50 cursor-pointer"
          >
            Next ❤️
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Slide2
