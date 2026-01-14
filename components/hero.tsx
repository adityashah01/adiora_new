"use client"

import { motion } from "framer-motion"

export const Hero = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
      },
    }),
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-cyan-500/40 via-blue-500/30 to-purple-500/40 rounded-full blur-3xl"
          animate={{
            x: [0, 100, -100, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        ></motion.div>
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-pink-500/40 via-red-500/30 to-orange-500/40 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 100, 0],
            y: [0, 50, -50, 0],
            scale: [1, 0.9, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
        ></motion.div>
        <motion.div
          className="absolute top-1/2 right-1/4 w-72 h-72 bg-gradient-to-br from-purple-500/40 via-pink-500/30 to-yellow-500/40 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 0.8, 1],
            rotate: [0, 180, 360],
            x: [0, 50, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        ></motion.div>
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-tr from-green-500/30 to-cyan-500/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 0.9, 1.1, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 11,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        ></motion.div>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div className="space-y-6" initial="hidden" animate="visible">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
            <motion.span custom={0} variants={textVariants} className="block">
              We design & build
            </motion.span>
            <motion.span
              custom={1}
              variants={textVariants}
              className="block bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-pulse"
            >
              digital experiences
            </motion.span>
            <motion.span custom={2} variants={textVariants} className="block">
              that move brands forward
            </motion.span>
          </h1>

          <motion.p
            custom={3}
            variants={textVariants}
            className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto"
          >
            Crafting premium digital solutions through strategic design, cutting-edge development, and innovative
            thinking.
          </motion.p>

          <motion.div custom={4} variants={textVariants} className="flex justify-center gap-4 flex-wrap">
            <motion.button
              onClick={() => scrollToSection("work")}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 font-semibold px-8 py-3 rounded-lg shadow-lg shadow-cyan-500/50 text-base"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 212, 255, 0.7)" }}
              whileTap={{ scale: 0.95 }}
            >
              View Our Work
            </motion.button>
            <motion.button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-cyan-500/50 text-foreground hover:bg-cyan-500/10 font-semibold px-8 py-3 rounded-lg text-base"
              whileHover={{ scale: 1.05, borderColor: "rgba(0, 212, 255, 1)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex items-center justify-center">
            <motion.div
              className="w-1 h-2 bg-gradient-to-b from-cyan-500 to-pink-500 rounded-full"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            ></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
