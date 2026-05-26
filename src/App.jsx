import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Slide1 from './components/Slide1'
import Slide2 from './components/Slide2'
import Slide3 from './components/Slide3'
import Slide4 from './components/Slide4'

const slideVariants = {
  enter: (direction) => ({
    y: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    y: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    y: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
}

const transition = {
  x: { type: 'spring', stiffness: 300, damping: 30 },
  opacity: { duration: 0.5 },
}

export default function App() {
  const [slide, setSlide] = useState(0)
  const [[page, direction], setPage] = useState([0, 0])

  const slides = [Slide1, Slide2, Slide3, Slide4]
  const SlideComponent = slides[slide]

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection])
    setSlide((prev) => (prev + 1) % slides.length)
  }

  const goToSlide = (index) => {
    setPage([page + (index > slide ? 1 : -1), index > slide ? 1 : -1])
    setSlide(index)
  }

  return (
    <div className="relative w-full h-screen bg-dark overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={page}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          className="absolute inset-0 w-full h-screen"
        >
          <SlideComponent
            onNext={() => paginate(1)}
            onReplay={() => goToSlide(0)}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
