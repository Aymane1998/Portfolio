import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";

export default function Home() {
  return (
    <main className="mx-auto max-w-295 px-8 py-32">
      <Hero />
      <About />
      <Experience />
    </main>
  );
}
