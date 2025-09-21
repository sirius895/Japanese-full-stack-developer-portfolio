"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Code, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        ></div>
        <div
          className="absolute bottom-20 right-20 w-80 h-80 bg-accent rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
          }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/50 rounded-full blur-2xl rotate-slow"
          style={{
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary opacity-20 pulse-ring"></div>
              <div
                className="absolute inset-0 rounded-full bg-primary opacity-10 pulse-ring"
                style={{ animationDelay: "1s" }}
              ></div>
              <img
                src="/handsome-young-japanese-man-in-his-20s-professiona.jpg"
                alt="Lihen - Full Stack Developer"
                className="w-52 h-52 rounded-full border-4 border-primary glow-animation object-cover hover-scale relative z-10"
              />
              <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-primary rounded-full flex items-center justify-center hover-scale">
                <Code className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="absolute -top-2 -left-2 w-12 h-12 bg-accent rounded-full flex items-center justify-center float-animation">
                <Zap className="w-5 h-5 text-accent-foreground" />
              </div>
            </div>
          </div>

          <div className="fade-in-up">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
              Hi, I'm <span className="text-primary hover-glow transition-all duration-300">Lihen</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance slide-in-left">
              Full Stack Developer mastering 20+ tech stacks and crafting exceptional digital experiences
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty slide-in-right">
              Passionate about creating scalable web applications, beautiful user interfaces, and robust backend
              systems. I transform complex ideas into elegant solutions with cutting-edge technologies and innovative
              approaches.
            </p>
          </div>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12 fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg hover-scale glow-animation group"
              onClick={() => scrollToSection("projects")}
            >
              <span className="group-hover:scale-110 transition-transform duration-300">View My Work</span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg bg-transparent hover-scale group"
              onClick={() => scrollToSection("contact")}
            >
              <span className="group-hover:scale-110 transition-transform duration-300">Let's Talk</span>
            </Button>
          </div>

          <div className="flex justify-center space-x-8 mb-12 fade-in-up" style={{ animationDelay: "0.6s" }}>
            <a
              href="https://github.com"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover-scale hover-glow"
            >
              <Github size={28} />
            </a>
            <a
              href="https://linkedin.com"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover-scale hover-glow"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:lihen4948@gmail.com"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover-scale hover-glow"
            >
              <Mail size={28} />
            </a>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <ArrowDown className="w-6 h-6 text-muted-foreground bounce-gentle hover:text-primary transition-colors duration-300" />
          </div>
        </div>
      </div>
    </section>
  )
}
