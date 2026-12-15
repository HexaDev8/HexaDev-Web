import { HeroVideoStage } from "@/src/components/sections/HeroVideoStage";
import { Navbar } from "@/src/components/sections/Navbar";

/**
 * Full-screen hero section framing the scroll-scrubbed HexaDev laptop video
 * across the entire viewport with floating pill navigation and progressive reveals.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-x-clip bg-[#DFDFDA]"
    >
      <HeroVideoStage headerSlot={<Navbar />} />
    </section>
  );
}
