"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Send, MessageCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Get In Touch</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Ready to start your next project? Let's discuss how my expertise across 20+ tech stacks can bring your
              innovative ideas to life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="slide-in-left">
              <h3 className="text-2xl font-bold mb-6">Let's Work Together</h3>
              <p className="text-muted-foreground mb-8 text-pretty">
                I'm always excited to work on challenging projects and collaborate with visionary teams. Whether you
                need full-stack development, technical architecture, or innovative solutions across multiple platforms,
                I'm here to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 hover-scale transition-all duration-300">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center hover-glow">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground">lihen4948@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 hover-scale transition-all duration-300">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center hover-glow">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Response Time</div>
                    <div className="text-muted-foreground">Usually within 24 hours</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 hover-scale transition-all duration-300">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center hover-glow">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-muted-foreground">Available for remote work worldwide</div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <img
                  src="/modern-japanese-developer-workspace-setup-with-mul.jpg"
                  alt="Lihen's modern workspace"
                  className="rounded-lg shadow-lg hover-scale hover-glow transition-all duration-500"
                />
              </div>
            </div>

            <Card className="bg-card border-border hover-glow slide-in-right">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-primary" />
                  Send Me a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="fade-in-up" style={{ animationDelay: "0.1s" }}>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-input border-border hover:border-primary/50 transition-colors duration-300"
                      />
                    </div>
                    <div className="fade-in-up" style={{ animationDelay: "0.2s" }}>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-input border-border hover:border-primary/50 transition-colors duration-300"
                      />
                    </div>
                  </div>
                  <div className="fade-in-up" style={{ animationDelay: "0.3s" }}>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-input border-border hover:border-primary/50 transition-colors duration-300"
                    />
                  </div>
                  <div className="fade-in-up" style={{ animationDelay: "0.4s" }}>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="bg-input border-border hover:border-primary/50 transition-colors duration-300"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 hover-scale glow-animation fade-in-up"
                    style={{ animationDelay: "0.5s" }}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
