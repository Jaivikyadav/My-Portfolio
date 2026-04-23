"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Briefcase, Calendar } from "lucide-react"

const education = [
  {
    title: "Bachelor of Computer Engineering",
    organization: "Indus University, Ahmedabad",
    period: "2021 - 2025",
    description: "Pursuing B.Tech with focus on computer science principles, hardware design, and software engineering."
  }
]

const experience = [
  {
    title: "AI & Machine Learning Intern",
    organization: "Patel Web Solution",
    period: "June 2024",
    description: "Explored AI/ML concepts and their practical applications. Gained hands-on experience with machine learning algorithms and artificial intelligence frameworks.",
    skills: ["AI", "Machine Learning", "Python", "Data Analysis"]
  },
  {
    title: "Frontend Development Intern",
    organization: "Kavobits",
    period: "June 2023",
    description: "Designed and implemented user interface components using HTML/CSS. Added interactivity with JavaScript and built static websites following best practices.",
    skills: ["HTML", "CSS", "JavaScript", "UI Design"]
  }
]

function TimelineItem({ 
  item, 
  index, 
  type 
}: { 
  item: typeof education[0] | typeof experience[0]; 
  index: number; 
  type: "education" | "experience" 
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const isExperience = type === "experience"
  const expItem = item as typeof experience[0]
  const eduItem = item as typeof education[0]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isExperience ? 50 : -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-8 pb-8 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple via-neon-cyan to-transparent" />
      
      {/* Timeline dot */}
      <div className={`absolute left-0 top-0 w-3 h-3 rounded-full -translate-x-1/2 ${
        isExperience ? "bg-neon-cyan" : "bg-neon-purple"
      } glow-${isExperience ? "cyan" : "purple"}`} />

      <div className="glass-card rounded-xl p-6 hover:scale-[1.02] transition-transform">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar size={14} />
            {item.period}
          </span>
        </div>
        
        <p className={`text-sm font-medium mb-2 ${isExperience ? "text-neon-cyan" : "text-neon-purple"}`}>
          {item.organization}
        </p>
        
        <p className="text-muted-foreground text-sm mb-3">
          {item.description}
        </p>

        {isExperience && expItem.skills && (
          <div className="flex flex-wrap gap-2">
            {expItem.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {!isExperience && eduItem.highlight && (
          <span className="inline-block text-sm font-medium text-neon-purple bg-neon-purple/10 px-3 py-1 rounded-full">
            {eduItem.highlight}
          </span>
        )}
      </div>
    </motion.div>
  )
}

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-neon-cyan/10 rounded-full blur-3xl" />
      
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-neon-purple font-medium mb-4">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience & <span className="text-gradient">Education</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-cyan/5 flex items-center justify-center">
                <Briefcase className="text-neon-cyan" size={20} />
              </div>
              <h3 className="text-2xl font-bold">Work Experience</h3>
            </motion.div>
            
            <div>
              {experience.map((item, index) => (
                <TimelineItem key={item.title} item={item} index={index} type="experience" />
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-purple/5 flex items-center justify-center">
                <GraduationCap className="text-neon-purple" size={20} />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </motion.div>
            
            <div>
              {education.map((item, index) => (
                <TimelineItem key={item.title} item={item} index={index} type="education" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
