import { Github, Linkedin, Mail, Heart, Code, Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="fade-in-up">
              <h3 className="text-2xl font-bold text-primary mb-4 hover-glow transition-all duration-300">Lihen</h3>
              <p className="text-muted-foreground mb-4 text-pretty">
                Full Stack Developer with expertise in 20+ technology stacks, passionate about creating exceptional
                digital experiences and innovative solutions that make a real impact.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://github.com"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover-scale hover-glow"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://linkedin.com"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover-scale hover-glow"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:lihen4948@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover-scale hover-glow"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Code className="w-4 h-4 text-primary" />
                Quick Links
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#home"
                    className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Testimonials
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                Expertise
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="hover:text-primary transition-colors duration-300">Full Stack Development</li>
                <li className="hover:text-primary transition-colors duration-300">Frontend & Backend</li>
                <li className="hover:text-primary transition-colors duration-300">Mobile Development</li>
                <li className="hover:text-primary transition-colors duration-300">Cloud & DevOps</li>
                <li className="hover:text-primary transition-colors duration-300">Technical Architecture</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center fade-in-up" style={{ animationDelay: "0.3s" }}>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 hover-scale" /> by Lihen © 2025. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
