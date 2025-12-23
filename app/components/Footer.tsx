"use client";

import { motion } from "framer-motion";
import { Github, Heart, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <motion.a
              href="#"
              className="text-xl font-bold"
              whileHover={{ scale: 1.05 }}
            >
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                Yofi Nurkolifah
              </span>
            </motion.a>
            <p className="text-sm text-zinc-500 flex items-center gap-1">
              Made with <Heart size={14} className="text-red-500 fill-red-500" /> © {currentYear}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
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
                className="p-2 text-zinc-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
