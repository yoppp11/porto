"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import ProfileImage from "../photo_6060116911434960249_y.jpg"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Greeting Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-sm text-violet-300 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Available for opportunities
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-zinc-400 mb-2"
            >
              Hello, I&apos;m
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4"
            >
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Yofi Nurkolifah
              </span>
            </motion.h1>

            {/* Role with decorative lines */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-3 mb-6"
            >
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-violet-500" />
              <p className="text-xl md:text-2xl text-zinc-300 font-light">
                Fullstack Web Developer
              </p>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-violet-500" />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              I craft modern, scalable web applications with beautiful interfaces and robust backends.
              Specializing in React, Next.js, Express, NestJs, and cutting-edge technologies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <motion.a
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium rounded-full overflow-hidden transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">View My Work</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-pink-600"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              <motion.a
                href="#contact"
                className="px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              {[
                { icon: Github, href: "https://github.com/yoppp11?tab=overview&from=2025-11-01&to=2025-11-30", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/yofi-nurkolifah-807977270/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:yopinur040903@gmail.com", label: "Email" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-violet-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Photo Section */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="relative">
              {/* Decorative elements */}
              <motion.div
                className="absolute -inset-4 rounded-2xl border border-violet-500/20"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -inset-8 rounded-3xl border border-dashed border-fuchsia-500/15"
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />

              {/* Corner accents */}
              <motion.div
                className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-violet-500/50 rounded-tl-lg"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -top-2 -right-2 w-8 h-8 border-r-2 border-t-2 border-fuchsia-500/50 rounded-tr-lg"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.div
                className="absolute -bottom-2 -left-2 w-8 h-8 border-l-2 border-b-2 border-cyan-500/50 rounded-bl-lg"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
              <motion.div
                className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-pink-500/50 rounded-br-lg"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              />

              {/* Main photo container */}
              <motion.div
                className="relative w-64 h-80 md:w-72 md:h-96 lg:w-80 lg:h-[26rem] rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Gradient border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 p-1 animate-pulse-glow">
                  <div className="w-full h-full rounded-xl bg-zinc-900 overflow-hidden relative">
                    {/* Photo */}
                    <Image
                      src={ProfileImage}
                      alt="Yofi Nurkolifah"
                      fill
                      className="object-cover"
                      priority
                    />
                    {/* Fallback gradient background with initials */}
                    {/* <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 to-fuchsia-600/30 flex items-center justify-center">
                      <span className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                        YN
                      </span>
                    </div> */}
                  </div>
                </div>

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 5,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </motion.div>

              {/* Floating tech badges */}
              <motion.div
                className="absolute -right-6 top-8 px-3 py-2 rounded-lg bg-violet-500/20 border border-violet-500/30 backdrop-blur-sm"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-sm text-violet-300 font-medium">React</span>
              </motion.div>
              <motion.div
                className="absolute -right-8 top-1/3 px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/30 backdrop-blur-sm"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <span className="text-sm text-cyan-300 font-medium">Next.js</span>
              </motion.div>
              <motion.div
                className="absolute -left-12 top-16 px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-sm"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              >
                <span className="text-sm text-emerald-300 font-medium">ExpressJs</span>
              </motion.div>
              <motion.div
                className="absolute -left-10 top-1/2 px-3 py-2 rounded-lg bg-rose-500/20 border border-rose-500/30 backdrop-blur-sm"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              >
                <span className="text-sm text-rose-300 font-medium">NestJs</span>
              </motion.div>
              <motion.div
                className="absolute -right-4 bottom-1/4 px-3 py-2 rounded-lg bg-fuchsia-500/20 border border-fuchsia-500/30 backdrop-blur-sm"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <span className="text-sm text-fuchsia-300 font-medium">TypeScript</span>
              </motion.div>
              <motion.div
                className="absolute -left-8 bottom-16 px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-500/30 backdrop-blur-sm"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
              >
                <span className="text-sm text-amber-300 font-medium">Python</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={16} />
        </motion.a>
      </motion.div>
    </section>
  );
}
