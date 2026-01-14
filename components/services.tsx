"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const servicesList = [
  {
    number: "01",
    title: "Brand Identity",
    description: "Strategic branding and visual identity design that captures your essence.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description: "User-centered design solutions that create intuitive and beautiful interfaces.",
    color: "from-pink-500 to-red-600",
  },
  {
    number: "03",
    title: "Web Development",
    description: "High-performance web applications built with modern technologies.",
    color: "from-purple-500 to-pink-600",
  },
  {
    number: "04",
    title: "Motion & Animation",
    description: "Engaging micro-interactions and animations that bring designs to life.",
    color: "from-orange-500 to-yellow-600",
  },
]

export const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="services" className="py-20 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-pink-500 rounded"
            animate={{ width: [20, 80, 20] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          ></motion.div>
        </motion.div>

        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`p-8 rounded-lg transition-all duration-300 cursor-pointer border ${
                hoveredIndex === index
                  ? `bg-gradient-to-r ${service.color} text-white border-transparent shadow-lg shadow-${service.color.split(" ")[1].split("-")[0]}-500/50`
                  : "bg-card text-foreground border-border/30 hover:border-border"
              }`}
            >
              <div className="flex gap-6">
                <motion.div
                  className="text-5xl md:text-6xl font-bold opacity-30"
                  animate={{ rotate: hoveredIndex === index ? 360 : 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {service.number}
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className={`leading-relaxed ${hoveredIndex === index ? "opacity-100" : "opacity-70"}`}>
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
