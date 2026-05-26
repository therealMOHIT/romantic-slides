import React from 'react'
import { motion } from 'framer-motion'
import { Wind, Eye, Gauge } from 'lucide-react'

const AirQuality = ({ airQuality }) => {
  const getAQILevel = (aqi) => {
    switch (aqi) {
      case 1:
        return { text: 'Good', color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400' }
      case 2:
        return { text: 'Fair', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400' }
      case 3:
        return { text: 'Moderate', color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400' }
      case 4:
        return { text: 'Poor', color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400' }
      case 5:
        return { text: 'Very Poor', color: 'text-red-600', bg: 'bg-red-600/10', border: 'border-red-600' }
      default:
        return { text: 'Unknown', color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400' }
    }
  }

  const aqiLevel = getAQILevel(airQuality.main.aqi)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`glass rounded-xl p-6 border ${aqiLevel.border}`}
    >
      <h3 className="text-xl font-bold text-white mb-6">Air Quality</h3>

      <div className={`${aqiLevel.bg} rounded-lg p-4 mb-6 border ${aqiLevel.border}`}>
        <p className={`text-3xl font-bold ${aqiLevel.color}`}>{aqiLevel.text}</p>
        <p className="text-gray-300 text-sm mt-2">AQI: {airQuality.main.aqi}</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-300 flex items-center gap-2">
            <Wind className="w-4 h-4" />
            PM2.5
          </span>
          <span className="text-white font-semibold">{airQuality.components.pm2_5.toFixed(1)} µg/m³</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300 flex items-center gap-2">
            <Wind className="w-4 h-4" />
            PM10
          </span>
          <span className="text-white font-semibold">{airQuality.components.pm10.toFixed(1)} µg/m³</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300 flex items-center gap-2">
            <Eye className="w-4 h-4" />
            NO₂
          </span>
          <span className="text-white font-semibold">{airQuality.components.no2.toFixed(1)} µg/m³</span>
        </div>
      </div>
    </motion.div>
  )
}

export default AirQuality
