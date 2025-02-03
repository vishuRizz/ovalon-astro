import { HeroWithMockup } from "./ui/hero-with-mockup";
import { ArrowBigRight } from "lucide-react";

export default function Hero() {
  return (
    <HeroWithMockup
      title="Build Apps in minutes, not months"
      description="Create sophisticated applications with Horizon. No coding experience required."
      primaryCta={{
        text: "Get Started",
        href: "/login",
      }}
      secondaryCta={{
        text: "7 Days Free Trial",
        href: "/purchase",
        icon: <ArrowBigRight className="mr-2 h-4 w-4" />,
      }}
      mockupImage={{
        alt: "AI Platform Dashboard",
        width: 1248,
        height: 765,
        src: "https://ovalon.org/wp-content/uploads/2024/12/horizon-in-action-2048x1205.png",
      }}
      className="bg-yellow-400 [--foreground:0_0%_0%] [--muted-foreground:0_0%_0%/0.7] [--brand:0_0%_0%] [--brand-foreground:0_0%_0%/0.9] [--accent:0_0%_0%] [--accent-foreground:0_0%_0%] [--background:0_0%_0%/0]"
    />
  );
}
