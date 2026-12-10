import Image from "next/image";
import gui from "@/public/images/gui.webp";

export function Hero() {
  return (
    <section className="relative flex h-svh min-h-[36rem] flex-col items-center justify-center gap-6 overflow-x-clip px-6 py-8 text-center sm:gap-8 sm:py-12">
      <h1 className="hero-title text-gradient shrink-0 pb-1 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-6xl lg:whitespace-nowrap [@media(max-height:720px)]:lg:text-5xl">
        Zero To Mastery Desktop Application
      </h1>
      {/* Fills the space left between the title and text; the image scales to fit it at 16:9 */}
      <div className="hero-zoom-in flex max-h-[calc(min(100vw-3rem,72rem)*9/16)] min-h-0 w-full max-w-6xl flex-1 items-center justify-center [container-type:size]">
        <div className="relative w-[min(100cqw,calc(100cqh*16/9))]">
        {/* Coloured glow behind the screenshot */}
        <div
          aria-hidden
          className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-r from-violet-600/70 via-fuchsia-500/60 to-cyan-500/70 opacity-70 blur-2xl"
        />
        <div className="overflow-hidden rounded-xl border border-white/15 shadow-2xl shadow-violet-950/50 transition-[scale,box-shadow] duration-500 ease-out hover:scale-[1.03] hover:shadow-[0_35px_90px_-15px_oklch(0.55_0.25_290/0.6)]">
          <Image
            src={gui}
            alt="Zero To Mastery Desktop Application dashboard showing course library"
            className="w-full"
            sizes="(min-width: 1200px) 1152px, 100vw"
            placeholder="blur"
            preload
          />
        </div>
        </div>
      </div>
      <div className="hero-subtitle flex max-w-3xl shrink-0 flex-col gap-2 text-balance sm:gap-3">
        <p className="text-base text-muted-foreground sm:text-lg lg:text-xl [@media(max-height:720px)]:lg:text-lg">
          An open-source multi platform desktop application for the Zero To
          Mastery Academy written with <ExternalLink href="https://tauri.app">Tauri</ExternalLink>{" "}
          (<ExternalLink href="https://www.rust-lang.org">Rust</ExternalLink>) and{" "}
          <ExternalLink href="https://react.dev">React</ExternalLink> (TypeScript)
        </p>
        <p className="text-base text-muted-foreground sm:text-lg lg:text-xl [@media(max-height:720px)]:lg:text-lg">
          Browse the Zero To Mastery Academy from the comfort of a desktop
          application
        </p>
      </div>
    </section>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-violet-300 underline decoration-violet-400/50 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-300"
    >
      {children}
    </a>
  );
}
