"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote: "NEXORA Studio transformed our brand vision into a digital reality that exceeded all expectations.",
    author: "Sarah Johnson",
    role: "CEO, TechVenture Co.",
  },
  {
    quote: "Their attention to detail and innovative approach made our product stand out in the market.",
    author: "Michael Chen",
    role: "Founder, Creative Labs",
  },
  {
    quote: "Working with NEXORA was seamless. They delivered a world-class product on time and on budget.",
    author: "Emma Williams",
    role: "Director, Digital Innovation",
  },
]

export const Testimonials = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Testimonials</h2>
          <div className="w-20 h-1 bg-accent rounded mx-auto"></div>
        </motion.div>

        <div className="relative">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-card p-12 rounded-lg border border-border text-center space-y-6 min-h-80"
          >
            <p className="text-xl md:text-2xl leading-relaxed">"{testimonials[current].quote}"</p>
            <div>
              <p className="font-bold text-foreground">{testimonials[current].author}</p>
              <p className="text-foreground/60">{testimonials[current].role}</p>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-border hover:bg-card transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all ${index === current ? "bg-accent w-8" : "bg-border w-2"}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full border border-border hover:bg-card transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
