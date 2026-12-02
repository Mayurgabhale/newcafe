import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { SignatureDrinks } from "@/components/sections/SignatureDrinks";
import { MenuSection } from "@/components/sections/MenuSection";
import { FeaturedDrink } from "@/components/sections/FeaturedDrink";
import { Gallery } from "@/components/sections/Gallery";
import { Story } from "@/components/sections/Story";
import { Visit } from "@/components/sections/Visit";
import { InstaGrid } from "@/components/sections/InstaGrid";
import { Marquee } from "@/components/ui/Marquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Marquee items={["Slow coffee", "Ceremonial matcha", "Injeolmi everything", "Soft desserts", "A little pause"]} />
      <SignatureDrinks />
      <MenuSection />
      <FeaturedDrink />
      <Gallery />
      <Story />
      <Visit />
      <InstaGrid />
    </>
  );
}
