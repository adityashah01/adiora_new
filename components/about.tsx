"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const stats = [
  { number: 120, label: "Projects", suffix: "+" },
  { number: 8, label: "Years Experience", suffix: "+" },
  { number: 40, label: "Clients", suffix: "+" },
]

const CountUp = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)

    const interval = setInterval(() => {
      start += increment
      if (start > target) {
        setCount(target)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(interval)
  }, [target])

  return <span>{count}</span>
}

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Who We Are</h2>
              <motion.div
                className="w-20 h-1 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-600 rounded"
                animate={{ width: [20, 80, 20] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              ></motion.div>
            </div>

            <p className="text-foreground/70 leading-relaxed text-lg">
              ADIORA Studio is a creative powerhouse dedicated to designing and building digital experiences that
              transform brands. We combine strategic thinking with cutting-edge design and development.
            </p>

            <p className="text-foreground/70 leading-relaxed text-lg">
              Our team of talented designers and developers work collaboratively to deliver solutions that are not just
              visually stunning, but also strategically sound and highly functional.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-600 bg-clip-text text-transparent mb-2"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <CountUp target={stat.number} />
                  <span>{stat.suffix}</span>
                </motion.div>
                <p className="text-foreground/60 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
