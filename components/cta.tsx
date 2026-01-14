"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export const CTA = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="cta" className="py-20 md:py-32 px-4 relative overflow-hidden">
      {/* Animated Background gradients */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"
          animate={{
            x: [0, 50, -50, 0],
            y: [0, 30, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        ></motion.div>
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-pink-500/30 to-purple-500/30 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 50, 0],
            y: [0, -30, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
        ></motion.div>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-5xl md:text-6xl font-bold">
            Let's build something{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              remarkable
            </span>{" "}
            together
          </h2>

          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Ready to transform your vision into reality? Let's collaborate and create something extraordinary.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-to-r from-cyan-500 to-pink-600 text-white hover:from-cyan-600 hover:to-pink-700 text-base px-10 py-4 shadow-lg shadow-cyan-500/50"
            >
              Start a Project
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
