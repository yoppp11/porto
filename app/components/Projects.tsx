"use client";

import { motion, useInView } from "framer-motion";
import { ExternalLink, Folder, Github } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import RasoMinang from "../raso-minang.png";
import CollabSpace from "../collab-space.png"
import FoodDelivery from "../food-delivery.png"

const projects = [
  {
    id: 1,
    title: "Food Delivery",
    description:
      "an online food ordering SaaS, there are four roles, namely customer, merchant, driver, and admin. data is updated in real-time with socket.io integration and the payment gateway uses Pakasir.",
    technologies: ["React", "Nestjs", "TypeScript", "PostgreSQL", "Redis", "Socket.io", "Payment Gateway", "Prisma", "Shadcn", "I18Next", "React Query", "Docker"],
    image: FoodDelivery,
    github: "https://github.com/yoppp11/food-delivery-platform",
    live: "https://food-delivery-platform-virid.vercel.app/",
    featured: true,
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    id: 2,
    title: "Task Management",
    description:
      "A real-time collaboration application featuring live document editing, chat functionality, and presence indicators. Implements WebSocket connections for instant updates.",
    technologies: ["Next.js", "Django", "PostgreSQL", "Docker", "Redis", "Daphne"],
    image: CollabSpace,
    github: "https://github.com/yoppp11/collab-space-server",
    live: "https://collab-space-client.vercel.app/",
    featured: true,
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 3,
    title: "Raso Minang UMKM Food Order",
    description:
      "an UMKM website for ordering food with payment gateway integration.",
    technologies: ["React", "Express", "PostgreSQL", "Sequelize", "Docker", "Socket.io", "Midtrans"],
    image: RasoMinang,
    github: "https://github.com/yoppp11/raso-minang",
    live: "https://raso-minang.vercel.app/",
    featured: true,
    color: "from-emerald-500 to-teal-500",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Some of the projects I&apos;ve worked on, showcasing my expertise in fullstack development
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col gap-8 ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Project Image */}
              <motion.div
                className="flex-1 relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} rounded-2xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-300`} />
                <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>

              {/* Project Info */}
              <div className={`flex-1 flex flex-col justify-center ${index % 2 === 0 ? "lg:pl-8" : "lg:pr-8"}`}>
                <span className={`text-sm font-medium bg-gradient-to-r ${project.color} bg-clip-text text-transparent mb-2`}>
                  Featured Project
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                <div className="relative p-6 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm mb-6">
                  <p className="text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    className="p-3 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="View on GitHub"
                  >
                    <Github size={20} />
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      className="p-3 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label="View Live Site"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-white">Other Noteworthy Projects</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="relative h-full p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${project.color} bg-opacity-10`}>
                      <Folder className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        className="text-zinc-400 hover:text-white transition-colors"
                        aria-label="View on GitHub"
                      >
                        <Github size={18} />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          className="text-zinc-400 hover:text-white transition-colors"
                          aria-label="View Live Site"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-fuchsia-400 group-hover:bg-clip-text transition-all">
                    {project.title}
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded text-xs text-zinc-500 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
