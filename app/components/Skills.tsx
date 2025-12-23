"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "React", category: "Frontend", color: "from-cyan-400 to-blue-500" },
  { name: "Next.js", category: "Frontend", color: "from-zinc-400 to-zinc-600" },
  { name: "TypeScript", category: "Language", color: "from-blue-400 to-blue-600" },
  { name: "Tailwind CSS", category: "Frontend", color: "from-teal-400 to-cyan-500" },
  { name: "React Native", category: "Mobile", color: "from-cyan-400 to-blue-500" },
  { name: "Shadcn/ui", category: "Frontend", color: "from-zinc-400 to-zinc-600" },
  { name: "Express.js", category: "Backend", color: "from-green-400 to-emerald-500" },
  { name: "NestJS", category: "Backend", color: "from-red-400 to-pink-500" },
  { name: "GraphQL", category: "Backend", color: "from-pink-400 to-fuchsia-500" },
  { name: "tRPC", category: "Backend", color: "from-blue-400 to-indigo-500" },
  { name: "Socket.io", category: "Backend", color: "from-zinc-400 to-zinc-600" },
  { name: "PostgreSQL", category: "Database", color: "from-blue-400 to-indigo-500" },
  { name: "MongoDB", category: "Database", color: "from-green-400 to-emerald-500" },
  { name: "Prisma", category: "ORM", color: "from-indigo-400 to-violet-500" },
  { name: "Sequelize", category: "ORM", color: "from-blue-400 to-cyan-500" },
  { name: "Firebase", category: "BaaS", color: "from-yellow-400 to-orange-500" },
  { name: "BullMQ", category: "Backend", color: "from-green-400 to-emerald-500" },
  { name: "Supabase", category: "BaaS", color: "from-emerald-400 to-green-500" },
  { name: "Docker", category: "DevOps", color: "from-blue-400 to-blue-600" },
  { name: "Jest", category: "Testing", color: "from-red-400 to-orange-500" },
  { name: "Playwright", category: "Testing", color: "from-green-400 to-emerald-500" },
  { name: "Supertest", category: "Testing", color: "from-violet-400 to-purple-500" },
  { name: "K6", category: "QA", color: "from-blue-400 to-blue-600" },
  { name: "Railway", category: "DevOps", color: "from-blue-400 to-blue-600" },
  { name: "JMeter", category: "QA", color: "from-blue-400 to-blue-600" },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            A collection of technologies I&apos;ve mastered throughout my journey as a fullstack developer
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{
                duration: 0.5,
                delay: 0.1 * (index % 10),
                ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
              <div className="relative px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all duration-300 cursor-default">
                <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
