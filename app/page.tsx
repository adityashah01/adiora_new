"use client"

import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeaturedWork } from "@/components/featured-work"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { MusicPlayer } from "@/components/music-player"

export default function Home() {
  return (
    <main className="bg-background">
      <MusicPlayer />
      <Navbar />
      <Hero />
      <FeaturedWork />
      <About />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
