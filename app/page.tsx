import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { SourceCode } from "@/components/sections/source-code";
import { Contributors } from "@/components/sections/contributors";
import { Credits } from "@/components/sections/credits";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Features />
      <SourceCode />
      <Contributors />
      <Credits />
    </main>
  );
}
