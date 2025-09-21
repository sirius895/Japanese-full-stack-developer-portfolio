"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Hiroshi Tanaka",
      role: "CEO, TechInnovate Japan",
      image: "/professional-japanese-businessman-ceo-headshot.jpg",
      content:
        "Lihen is absolutely phenomenal! His expertise across multiple technology stacks is remarkable. He delivered a complex fintech platform that exceeded all our expectations and performance requirements. A true coding genius!",
      rating: 5,
    },
    {
      name: "Marcus Johnson",
      role: "CTO, GlobalTech Solutions",
      image: "/professional-businessman-cto-headshot-technology.jpg",
      content:
        "Working with Lihen was absolutely transformative for our startup. His full-stack mastery and innovative approach helped us scale from prototype to production seamlessly. Simply outstanding work!",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Product Director, InnovateCorp",
      image: "/professional-businessman-product-director-headshot.jpg",
      content:
        "Lihen's ability to work with 20+ tech stacks allowed us to choose the perfect tools for each project phase. His technical leadership was invaluable and his code quality is world-class!",
      rating: 5,
    },
    {
      name: "Roberto Martinez",
      role: "Founder, HealthTech Innovations",
      image: "/professional-businessman-founder-headshot-health.jpg",
      content:
        "The healthcare platform Lihen built for us handles thousands of patients daily. His attention to security and scalability is outstanding. He's a brilliant developer and wonderful to work with!",
      rating: 5,
    },
    {
      name: "Alex Thompson",
      role: "VP Engineering, DataFlow Systems",
      image: "/professional-businessman-vp-engineering-headshot-t.jpg",
      content:
        "Lihen's blockchain and IoT expertise helped us create a revolutionary supply chain solution. His code quality and architecture decisions are top-tier. Absolutely exceptional talent!",
      rating: 5,
    },
    {
      name: "James Wilson",
      role: "Senior Architect, CloudScale Inc",
      image: "/professional-businessman-senior-architect-headshot.jpg",
      content:
        "Lihen is a coding virtuoso! His mastery of 20+ technology stacks is mind-blowing. Every project he touches turns to gold. His innovative solutions and flawless execution make him irreplaceable!",
      rating: 5,
    },
    {
      name: "Kevin Park",
      role: "Lead Developer, DevOps Masters",
      image: "/professional-businessman-lead-developer-headshot.jpg",
      content:
        "Lihen's git commits are poetry in motion - clean, well-documented, and perfectly structured. His code reviews are masterclasses. Working with him elevated our entire team's standards!",
      rating: 5,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 6000) // Slightly longer interval for better reading experience
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Wonderful Words About Lihen</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Don't just take my word for it. Here's what my clients have to say about working with me across diverse
              industries and tech stacks. Every review speaks to exceptional quality and outstanding results!
            </p>
          </div>

          <div className="relative">
            <Card className="bg-card border-border hover-glow transition-all duration-500">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current hover-scale"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <blockquote className="text-lg md:text-xl text-muted-foreground mb-8 italic text-pretty slide-in-left">
                  "{testimonials[currentIndex].content}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4 slide-in-right">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-20 h-20 rounded-full object-cover hover-scale glow-animation"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-foreground text-lg">{testimonials[currentIndex].name}</div>
                    <div className="text-muted-foreground">{testimonials[currentIndex].role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover-scale hover-glow"
              onClick={prevTestimonial}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover-scale hover-glow"
              onClick={nextTestimonial}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 hover-scale ${
                  index === currentIndex ? "bg-primary scale-125" : "bg-muted hover:bg-muted-foreground"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
