"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding your vision, goals, and target audience through collaborative workshops.",
    color: "bg-cyan-500/20",
    borderColor: "border-cyan-500/50",
  },
  {
    number: "02",
    title: "Design",
    description: "Creating compelling visual concepts and interactive prototypes that tell your story.",
    color: "bg-pink-500/20",
    borderColor: "border-pink-500/50",
  },
  {
    number: "03",
    title: "Build",
    description: "Developing robust, scalable solutions with cutting-edge technologies and best practices.",
    color: "bg-purple-500/20",
    borderColor: "border-purple-500/50",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploying your project and providing ongoing support to ensure continued success.",
    color: "bg-orange-500/20",
    borderColor: "border-orange-500/50",
  },
]

export const Process = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="process" className="py-20 md:py-32 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-600 rounded"
            animate={{ width: [20, 80, 20] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          ></motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className={`space-y-4 p-6 rounded-lg border ${step.color} ${step.borderColor}`}>
                <motion.div
                  className="text-7xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-pink-600 bg-clip-text"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                >
                  {step.number}
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan-500 to-pink-500"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                ></motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
