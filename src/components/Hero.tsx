"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiDownload } from "react-icons/fi";
import { profile } from "@/lib/data";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  const typeSequence = profile.roles.flatMap((role) => [role, 1500]);

  return (
    <section className="flex min-h-[calc(100vh-65px)] flex-col justify-center py-20">
      <motion.p
        className="mb-4 font-mono text-sm text-primary"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Hi, my name is
      </motion.p>

      <motion.h1
        className="text-4xl font-bold tracking-tight sm:text-6xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {profile.name}
      </motion.h1>

      <motion.div
        className="mt-3 h-[2.25rem] text-2xl font-bold tracking-tight text-muted sm:h-[3rem] sm:text-4xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <TypeAnimation
          sequence={typeSequence}
          wrapper="span"
          speed={40}
          repeat={Infinity}
          cursor
          className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        />
      </motion.div>

      <motion.p
        className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {profile.tagline}
      </motion.p>

      <motion.div
        className="mt-8 flex flex-wrap items-center gap-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <a
          href="#projects"
          className="rounded-md bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-medium text-white shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
        >
          View Projects
        </a>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-card"
        >
          <FiDownload className="h-4 w-4" />
          Download CV
        </a>
        <a
          href="#contact"
          className="rounded-md border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
        >
          Hire Me
        </a>
      </motion.div>

      <motion.div
        className="mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <SocialLinks />
      </motion.div>
    </section>
  );
}
