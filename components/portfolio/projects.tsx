"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github, Mic, ShoppingCart, MapPin, Globe } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "AI Voice Assistant",
    description: "Built a futuristic AI-powered web application featuring a neural voice assistant using the Groq API. Implemented real-time voice-to-text interaction, live AI streaming responses, and secure authentication using Supabase. Designed and developed a highly responsive custom UI from scratch.",
    image: "/projects/ai-voice.jpg",
    tags: ["React.js", "Groq API", "Supabase", "Web Speech API", "Custom CSS"],
    features: ["Voice Input (Speech-to-Text)", "Real-time AI Responses", "Streaming Data", "Authentication", "Futuristic UI"],
    icon: Mic,
    gradient: "from-purple-500 to-cyan-500",
    github: "#",
    live: "#",
    featured: true
  },

  {
    title: "Vehicle Breakdown Assistance",
    description: "Developed a responsive web application to connect users with nearby mechanics during vehicle breakdowns. Integrated real-time location tracking for efficient assistance.",
    image: "/projects/vehicle.jpg",
    tags: ["HTML", "CSS", "JavaScript", "Geolocation API"],
    features: ["Real-time Location", "Mechanic Discovery", "Emergency Assistance", "Responsive Design"],
    icon: MapPin,
    gradient: "from-orange-500 to-red-500",
    github: "#",
    live: "#",
    featured: false
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio website showcasing projects, skills, and professional experience. Features responsive design, smooth animations, and modern UI/UX patterns.",
    image: "/projects/portfolio.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: ["Responsive Design", "Smooth Animations", "Dark Theme", "Modern UI"],
    icon: Globe,
    gradient: "from-pink-500 to-violet-500",
    github: "#",
    live: "#",
    featured: false
  }
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group ${project.featured ? "md:col-span-2" : ""}`}
    >
      <div className="glass-card rounded-2xl overflow-hidden h-full hover:glow-purple transition-all duration-500">
        {/* Project Header with Image */}
        <div className={`relative h-48 md:h-56 bg-gradient-to-br ${project.gradient} p-6 flex items-end overflow-hidden`}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute top-4 right-4 z-10">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <project.icon className="text-white" size={24} />
            </div>
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h3>
            {project.featured && (
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                Featured Project
              </span>
            )}
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6">
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.features.map((feature) => (
              <span
                key={feature}
                className="text-xs px-2 py-1 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full glass text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>


        </div>
      </div>
    </motion.div>
  )
}

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-neon-pink/10 rounded-full blur-3xl" />
      
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-neon-cyan font-medium mb-4">
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my projects demonstrating skills in full-stack development, AI integration, and modern web technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
