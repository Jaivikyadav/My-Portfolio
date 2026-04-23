"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Brain, Rocket, Users } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and well-documented code"
  },
  {
    icon: Brain,
    title: "AI/ML Enthusiast",
    description: "Exploring artificial intelligence and machine learning applications"
  },
  {
    icon: Rocket,
    title: "Innovation",
    description: "Building creative solutions to complex problems"
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively in teams and communicating ideas clearly"
  }
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-3xl" />
      
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-neon-cyan font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Passionate <span className="text-gradient">Developer</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I&apos;m a <span className="text-foreground font-medium">Full-Stack Developer & AI Enthusiast</span> with a passion for building 
                innovative solutions that merge cutting-edge technology with seamless user experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                With a robust academic background complemented by hands-on experience in 
                <span className="text-neon-purple font-medium"> software development</span>, 
                <span className="text-neon-cyan font-medium"> AI/ML</span>, and 
                <span className="text-neon-pink font-medium"> full-stack web development</span>, 
                I&apos;m adept at synthesizing complex concepts into actionable solutions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to leverage my technical skills and creative thinking to contribute 
                effectively to dynamic engineering teams, while continuously growing as a developer 
                and problem solver.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card rounded-xl p-6 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 flex items-center justify-center mb-4 group-hover:glow-purple transition-all">
                  <item.icon className="text-neon-purple" size={24} />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
