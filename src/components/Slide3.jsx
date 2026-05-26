import React from 'react'
import { motion } from 'framer-motion'
import FloatingHearts from './FloatingHearts'

const Slide3 = ({ onNext }) => {
  const memories = [
    {
      id: 1,
      emoji: '🌙',
      title: 'Late Night Talks',
      description: 'Our best conversations happen when the world sleeps',
      gradient: 'from-purple-600 to-indigo-600',
    },
    {
      id: 2,
      emoji: '🌅',
      title: 'Golden Moments',
      description: 'Every sunrise with you feels like a new beginning',
      gradient: 'from-pink-600 to-rose-600',
    },
    {
      id: 3,
      emoji: '✨',
      title: 'Simple Joy',
      description: 'The best moments are when we just laugh together',
      gradient: 'from-violet-600 to-fuchsia-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-black via-dark-secondary to-black flex flex-col items-center justify-center overflow-hidden p-4">
      <FloatingHearts count={20} />

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-pink-500/5 via-purple-500/5 to-transparent" />

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold mb-12 glow-text text-center relative z-10"
      >
        Our Precious Moments
      </motion.h2>

      {/* Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12"
      >
        {memories.map((memory) => (
          <motion.div
            key={memory.id}
            variants={itemVariants}
            whileHover={{
              y: -10,
              boxShadow: '0 0 40px rgba(236, 72, 153, 0.6)',
            }}
            className={`relative group overflow-hidden rounded-2xl h-64 bg-gradient-to-br ${memory.gradient} p-6 cursor-pointer transition-all duration-300`}
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/10 transition-opacity duration-300" />

            {/* Content */}
            <motion.div
              className="relative z-10 h-full flex flex-col items-center justify-center text-center"
              initial={{ scale: 0.9 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {memory.emoji}
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-3">{memory.title}</h3>
              <p className="text-white/80 text-sm">{memory.description}</p>
            </motion.div>

            {/* Border glow */}
            <div className="absolute inset-0 rounded-2xl border border-white/20 group-hover:border-white/50 transition-colors duration-300" />
          </motion.div>
        ))}
      </motion.div>

      {/* Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        onClick={onNext}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative z-10 glow-button px-10 py-4 md:px-14 md:py-5 rounded-full text-lg md:text-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 border border-pink-400/50 cursor-pointer"
      >
        One More Thing... 💕
      </motion.button>
    </div>
  )
}

export default Slide3
