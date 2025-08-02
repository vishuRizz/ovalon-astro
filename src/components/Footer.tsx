import React from "react";
import { useScreenSize } from "@/components/hooks/use-screen-size";
import { PixelTrail } from "@/components/ui/pixel-trail";

export default function Footer() {
  const screenSize = useScreenSize();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-yellow-400 text-black flex flex-col font-calendas">
      <div className="absolute inset-0 z-0">
        <PixelTrail
          pixelSize={screenSize.lessThan("md") ? 48 : 80}
          fadeDuration={0}
          delay={1200}
          pixelClassName="rounded-full bg-black/20"
        />
      </div>

      <div className="justify-center items-center flex flex-col w-full h-full z-10 pointer-events-none space-y-4 md:space-y-12">
        <h2 className="text-5xl sm:text-6xl md:text-8xl tracking-tight text-center font-bold">
          sudo-it
        </h2>
        <p className="text-2xl md:text-4xl font-light">
          your work just got 10x easier
        </p>
        <button className="pointer-events-auto bg-black text-yellow-400 px-8 py-4 rounded-full text-xl md:text-2xl hover:bg-black/80 transition-colors">
          Get Started
        </button>
      </div>

      <div className="absolute bottom-0 w-full">
        <div className="container mx-auto flex justify-between items-center p-8 text-black">
          <p className="text-sm md:text-base">
            © 2025 sudo-it. All rights reserved.
          </p>
          <p className="text-sm md:text-base">
            Made with ♥ by{" "}
            <a
              href="https://www.thenexcraft.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              nexCraft
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
