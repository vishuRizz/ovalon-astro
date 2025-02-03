import React from "react";
import { Timeline } from "./timeline";

export function TimelineDemo() {
  const data = [
    {
      title: "Understand Code",
      content: (
        <div className="text-black text-base md:text-lg space-y-6 max-w-2xl">
          <h4 className="font-bold text-xl md:text-2xl">
            Chat with Your Codebase
          </h4>
          <p className="leading-relaxed">
            Imagine spotting a bug in a legacy project—no more endless scrolling
            through files, just ask Horizon to locate the function or logic in
            question.
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://ovalon.org/wp-content/uploads/2024/12/1.gif"
              alt="Chat with codebase demo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Package Integration",
      content: (
        <div className="text-black text-base md:text-lg space-y-6 max-w-2xl">
          <h4 className="font-bold text-xl md:text-2xl">
            Integrate and Chat with Packages
          </h4>
          <p className="leading-relaxed">
            Struggling to understand how an external package integrates with
            your project? You can ask for specific functions or get guidance on
            integrating updates with your code.
          </p>
          <p className="text-black/70 text-base italic">
            GitHub, pub, npmjs, and pypi
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://ovalon.org/wp-content/uploads/2024/12/2.gif"
              alt="Package integration demo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Design to Code",
      content: (
        <div className="text-black text-base md:text-lg space-y-6 max-w-2xl">
          <h4 className="font-bold text-xl md:text-2xl">
            Build UIs from Figma Files
          </h4>
          <p className="leading-relaxed">
            Horizon can instantly transform your design into code, with your
            color themes applied, so you can start coding functionality right
            away. Accelerate your front-end process.
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://ovalon.org/wp-content/uploads/2024/12/3.gif"
              alt="Design to code demo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Test Generation",
      content: (
        <div className="text-black text-base md:text-lg space-y-6 max-w-2xl">
          <h4 className="font-bold text-xl md:text-2xl">
            Auto-Create Tests for Your Code
          </h4>
          <p className="leading-relaxed">
            Writing tests is crucial but time-consuming. You can now automate
            test creation for your files or functions, ensuring quality
            assurance while focusing on feature building.
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://ovalon.org/wp-content/uploads/2024/12/4.gif"
              alt="Test generation demo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Git Integration",
      content: (
        <div className="text-black text-base md:text-lg space-y-6 max-w-2xl">
          <h4 className="font-bold text-xl md:text-2xl">
            Debug Faster with Smart Git Summaries
          </h4>
          <p className="leading-relaxed">
            Summarizes changes between branches, so you can quickly understand
            what's been added, removed, or modified. This feature saves hours
            during code reviews, helping you get to the root of bugs or
            improvements faster.
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://ovalon.org/wp-content/uploads/2024/12/5.gif"
              alt="Git integration demo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Model Options",
      content: (
        <div className="text-black text-base md:text-lg space-y-6 max-w-2xl">
          <h4 className="font-bold text-xl md:text-2xl">
            Multi-Model Capability
          </h4>
          <p className="leading-relaxed">
            Whether you're working in a restricted environment or need
            ultra-fast model performance, Horizon lets you install offline
            models or connect to advanced models like OpenAI or Claude. Get
            reliable, secure, and fast AI performance, no matter your working
            conditions.
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://ovalon.org/wp-content/uploads/2024/12/6.gif"
              alt="Model options demo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="w-full relative">
      <Timeline data={data} />
    </section>
  );
}
