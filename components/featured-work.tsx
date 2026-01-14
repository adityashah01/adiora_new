"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const projects = [
  {
    id: 1,
    title: "Brand Identity Redesign",
    category: "Branding",
    image: "/modern-brand-identity.png",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    category: "UI/UX Design",
    image: "/ecommerce-web-interface.jpg",
    color: "from-pink-500 to-red-600",
  },
  {
    id: 3,
    title: "Mobile App Development",
    category: "Development",
    image: "/mobile-app-interface.png",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: 4,
    title: "Motion Design Suite",
    category: "Motion & Interaction",
    image: "/animated-interface-design.jpg",
    color: "from-orange-500 to-yellow-600",
  },
]

export const FeaturedWork = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="work" className="py-20 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-pink-500 rounded"
            animate={{ width: [20, 80, 20] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          ></motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group overflow-hidden rounded-lg cursor-pointer"
            >
              <div className="relative h-96 overflow-hidden bg-card border border-border/30">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  animate={{ scale: hoveredId === project.id ? 1.1 : 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Gradient Overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
                  animate={{ opacity: hoveredId === project.id ? 0.5 : 0 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Text Content */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-end p-6 bg-black/40"
                  animate={{ opacity: hoveredId === project.id ? 1 : 0.7 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.p
                    className="text-cyan-300 text-sm font-medium mb-2"
                    animate={{ y: hoveredId === project.id ? 0 : 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.category}
                  </motion.p>
                  <motion.h3
                    className="text-2xl md:text-3xl font-bold text-white"
                    animate={{ y: hoveredId === project.id ? 0 : 10 }}
                    transition={{ duration: 0.3, delay: 0.05 }}
                  >
                    {project.title}
                  </motion.h3>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
