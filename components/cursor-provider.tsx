"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export const CursorProvider = ({ children }: { children: React.ReactNode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false)

  useEffect(() => {
    let movingTimeout: NodeJS.Timeout

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsMoving(true)

      clearTimeout(movingTimeout)
      movingTimeout = setTimeout(() => {
        setIsMoving(false)
      }, 100)
    }

    window.addEventListener("mousemove", updateMousePosition)
    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      clearTimeout(movingTimeout)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999] w-6 h-6"
        animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        <div className="w-6 h-6 rounded-full border-2 border-cyan-400/60 flex items-center justify-center">
          <div
            className={`w-2 h-2 rounded-full ${isMoving ? "bg-gradient-to-r from-cyan-400 to-pink-500 shadow-lg shadow-cyan-400/50" : "bg-cyan-400"}`}
          />
        </div>
      </motion.div>

      {/* Trail effect */}
      <motion.div
        className="fixed pointer-events-none z-[9998] w-3 h-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500/30 blur-sm"
        animate={{ x: mousePosition.x - 6, y: mousePosition.y - 6 }}
        transition={{ type: "spring", stiffness: 300, damping: 40 }}
      />

      {children}
    </>
  )
}
