"use client";

import { motion, useInView } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    id: 1,
    role: "Fullstack Developer",
    company: "Full-time Position",
    type: "Full-time",
    period: "3 Month",
    location: "Argentina",
    workLocation: "Remote",
    description:
      "Building and maintaining scalable web applications using modern technologies such as Next.js and NestJS. Working on complex features, applying best practices in software development, and ensuring code quality through testing, debugging, and continuous refactoring. Collaborating with remote teams to deliver reliable and high-quality software solutions.",
    technologies: [
      "Nest.js",
      "TypeScript",
      "NestJs",
      "Next.js",
      "SQL Server",
      "TypeORM",
      "Jest",
      "Supertest",
      "BullMQ",
      "K6",
      "Docker",
    ],
    color: "from-violet-500 to-cyan-500",
  },
  {
    id: 2,
    role: "Fullstack Developer",
    company: "Full-time Position",
    type: "Full-time",
    period: "1 Year",
    location: "Indonesia",
    workLocation: "Onsite",
    description:
      "Building and maintaining scalable web applications with modern technologies. Working on complex features, implementing best practices, and ensuring code quality through comprehensive testing.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Playwright",
      "Jest",
      "Supertest",
      "BullMQ",
      "K6",
      "Docker",
      "Railway",
    ],
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    role: "Freelance Web Developer",
    company: "Self-employed",
    type: "Freelance",
    period: "1 Year",
    location: "Indonesia",
    workLocation: "Remote",
    description:
      "Developed custom web solutions for various clients. Built full-stack applications from scratch, integrating payment systems and real-time features. Managed entire project lifecycles from requirements gathering to deployment.",
    technologies: [
      "Express",
      "React",
      "TypeScript",
      "Firebase",
      "Midtrans",
    ],
    color: "from-amber-500 to-orange-500",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            My professional journey as a fullstack developer
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-transparent md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full md:-translate-x-1/2 -translate-x-1/2 mt-8 z-10">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full animate-ping opacity-25" />
              </div>

              {/* Content */}
              <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <motion.div
                  className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  {/* Gradient glow */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />

                  <div className="relative">
                    {/* Header */}
                    <div className={`flex flex-col gap-2 mb-4 ${index % 2 === 0 ? "md:items-end" : "md:items-start"}`}>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${exp.color} text-white w-fit`}>
                        {exp.type}
                      </span>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-zinc-400 font-medium">{exp.company}</p>
                    </div>

                    {/* Meta info */}
                    <div className={`flex flex-wrap gap-4 mb-4 text-sm text-zinc-500 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {exp.location ? `${exp.location} • ${exp.workLocation}` : exp.workLocation}
                      </span>
                    </div>

                    {/* Description */}
                    <p className={`text-zinc-400 text-sm leading-relaxed mb-4 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Empty space for timeline */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
