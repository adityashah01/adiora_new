"use client"

import { motion } from "framer-motion"
import { Mail, Linkedin, Instagram, Twitter } from "lucide-react"

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ]

  return (
    <footer id="contact" className="bg-card/50 border-t border-border/30 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-pink-600 bg-clip-text text-transparent">
              ADIORA
            </h3>
            <p className="text-foreground/60">
              Premium creative agency specializing in digital design and development.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold">Quick Links</h4>
            <div className="space-y-2">
              {["Work", "Services", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-foreground/60 hover:text-cyan-400 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="font-bold">Get in Touch</h4>
            <a
              href="mailto:aditya.shh15@gmail.com"
              className="flex items-center gap-2 text-foreground/60 hover:text-cyan-400 transition-colors"
            >
              <Mail size={18} />
              aditya.shh15@gmail.com
            </a>
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="text-foreground/60 hover:text-cyan-400 transition-colors"
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-border/30 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/50">
            <div className="flex flex-col gap-2">
              <p>&copy; {currentYear} ADIORA Studio. All rights reserved.</p>
              <p className="text-xs">Made by Aditya Raj Shah</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
