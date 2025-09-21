import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "AI-Powered E-Commerce Platform",
      description:
        "A next-generation e-commerce solution with AI recommendations, real-time inventory, and advanced analytics. Built with microservices architecture for scalability.",
      image: "/professional-male-developer-ecommerce-project.jpg",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis", "TensorFlow"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Real-Time Collaboration Platform",
      description:
        "A comprehensive project management and collaboration tool with real-time updates, video conferencing, and advanced team analytics.",
      image: "/professional-male-developer-collaboration-project.jpg",
      technologies: ["React", "Go", "WebSocket", "MongoDB", "WebRTC"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Blockchain-Based Supply Chain",
      description:
        "Transparent supply chain management system using blockchain technology for tracking products from origin to consumer with immutable records.",
      image: "/blockchain-supply-chain-tracking-dashboard-with-pr.jpg",
      technologies: ["Vue.js", "Solidity", "Ethereum", "IPFS", "Node.js"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "IoT Smart Home Dashboard",
      description:
        "Comprehensive IoT platform for smart home automation with real-time device monitoring, energy optimization, and predictive maintenance.",
      image: "/smart-home-iot-dashboard-with-device-controls-and-.jpg",
      technologies: ["Angular", "Python", "InfluxDB", "MQTT", "Docker"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Healthcare Management System",
      description:
        "HIPAA-compliant healthcare platform with patient records, appointment scheduling, telemedicine, and AI-powered diagnostic assistance.",
      image: "/professional-male-developer-healthcare-project.jpg",
      technologies: ["React Native", "Java", "Spring Boot", "PostgreSQL", "AWS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Financial Trading Platform",
      description:
        "High-frequency trading platform with real-time market data, algorithmic trading, risk management, and comprehensive portfolio analytics.",
      image: "/financial-trading-platform-with-charts-and-market-.jpg",
      technologies: ["Rust", "React", "Kafka", "TimescaleDB", "Kubernetes"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Recent Projects</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Here are some of my recent projects that showcase my expertise across 20+ technology stacks and passion
              for creating innovative digital solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-500 group hover-scale hover-glow fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-primary/90 hover:bg-primary">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="bg-background/90">
                        <Github className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm text-pretty">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary/20 text-primary rounded text-xs hover-scale hover-glow transition-all duration-300"
                        style={{ animationDelay: `${techIndex * 0.05}s` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 hover-scale">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent hover-scale">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
