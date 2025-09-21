import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Globe, Smartphone, Server, Cloud, Palette, Shield } from "lucide-react"

export function AboutSection() {
  const skills = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Frontend Development",
      description: "React, Next.js, Vue.js, Angular, TypeScript, Tailwind CSS",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Backend Development",
      description: "Node.js, Python, Java, C#, Go, Rust, PostgreSQL, MongoDB",
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Server Technologies",
      description: "Express.js, FastAPI, Spring Boot, .NET Core, GraphQL",
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud & DevOps",
      description: "AWS, Azure, GCP, Docker, Kubernetes, CI/CD",
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "React Native, Flutter, Swift, Kotlin, PWAs",
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Design & UX",
      description: "Figma, Adobe XD, UI/UX Design, Design Systems",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Full Stack Solutions",
      description: "End-to-end application development & architecture",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security & Testing",
      description: "OAuth, JWT, Unit Testing, E2E Testing, Security Best Practices",
    },
  ]

  const techStack = [
    "React",
    "Next.js",
    "Vue.js",
    "Angular",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Python",
    "Java",
    "C#",
    "Go",
    "Rust",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "GraphQL",
    "REST APIs",
    "AWS",
    "Azure",
    "Docker",
    "Kubernetes",
    "Git",
  ]

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Me</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              I'm a passionate full-stack developer with expertise in 20+ modern technologies. I love creating digital
              solutions that make a real difference in people's lives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="slide-in-left">
              <img
                src="/modern-japanese-developer-workspace-setup-with-mul.jpg"
                alt="Lihen's workspace"
                className="rounded-lg shadow-2xl hover-scale"
              />
            </div>
            <div className="slide-in-right">
              <h3 className="text-2xl font-bold mb-6">My Journey</h3>
              <p className="text-muted-foreground mb-6 text-pretty">
                With over 6 years of experience in web development, I've mastered 20+ technology stacks and had the
                privilege of working with innovative startups and established enterprises to bring their digital visions
                to life. My approach combines deep technical expertise with creative problem-solving and user-centric
                design.
              </p>
              <p className="text-muted-foreground mb-6 text-pretty">
                I specialize in building scalable, high-performance applications using cutting-edge technologies. From
                concept to deployment, I ensure every project meets the highest standards of quality, security, and
                performance while delivering exceptional user experiences.
              </p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, index) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm hover-scale hover-glow transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover-scale hover-glow fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-primary mb-4 flex justify-center hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{skill.title}</h4>
                  <p className="text-muted-foreground text-sm">{skill.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
