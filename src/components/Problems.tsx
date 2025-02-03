"use client";

import { motion } from "framer-motion";
import { SmartphoneIcon, FileCode, Terminal, Database } from "lucide-react";

const problems = [
  {
    icon: SmartphoneIcon,
    text: "Android developers struggle with Gradle configurations, slow build times, and complex dependency management in Android Studio",
  },
  {
    icon: FileCode,
    text: "iOS developers face challenges with Xcode complexities, provisioning profiles, and Swift/Objective-C integration issues",
  },
  {
    icon: Terminal,
    text: "Cross-platform development requires managing multiple build systems and dealing with platform-specific bugs",
  },
  {
    icon: Database,
    text: "Development teams waste hours on environment setup, dependency conflicts, and build system maintenance",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function ProblemsSection() {
  return (
    <section className="min-h-screen bg-yellow-400 py-20 px-4 md:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center"
        >
          <motion.p
            className="text-sm font-medium text-black/80 mb-4"
            variants={itemVariants}
          >
            The problem
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-black mb-12 leading-tight"
            variants={itemVariants}
          >
            Mobile development is full of time-consuming challenges
          </motion.h2>

          <motion.div className="space-y-6" variants={containerVariants}>
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 bg-black/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-black/10 transition-colors text-left"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-2 bg-[#FFC017] rounded-xl border-2 border-black/10 flex-shrink-0">
                  <problem.icon className="w-6 h-6 text-black" />
                </div>
                <p className="text-black/80 text-lg leading-relaxed">
                  {problem.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
