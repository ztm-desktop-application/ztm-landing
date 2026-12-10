import { AppWindow, ArrowUpRight, Globe, Server } from "lucide-react";

const repositories = [
  {
    name: "ztm-desktop",
    iconClass: "text-violet-300",
    description: "The desktop application, built with Tauri (Rust) and React (TypeScript).",
    icon: AppWindow,
  },
  {
    name: "ztm-backend",
    iconClass: "text-amber-300",
    description: "The Axum (Rust) backend that powers the desktop application.",
    icon: Server,
  },
  {
    name: "ztm-landing",
    iconClass: "text-cyan-300",
    description: "This landing page, built with Next.js.",
    icon: Globe,
  },
];

export function SourceCode() {
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-6 py-24">
      <h2 className="mb-4 self-center text-center text-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
        Source Code
      </h2>
      <p className="mb-12 text-center text-lg text-muted-foreground">
        Every part of the project is open-source on GitHub.
      </p>
      <div className="grid gap-6 md:grid-cols-3">
        {repositories.map(({ name, description, icon: Icon, iconClass }) => (
          <a
            key={name}
            href={`https://github.com/ztm-desktop-application/${name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-4 rounded-xl border bg-card/60 p-6 backdrop-blur transition-[background-color,border-color,box-shadow] hover:border-violet-400/40 hover:bg-card hover:shadow-[0_0_40px_-10px_oklch(0.6_0.25_290/0.5)]"
          >
            <div className="flex items-center justify-between">
              <Icon className={`size-6 ${iconClass}`} aria-hidden />
              <ArrowUpRight
                className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-violet-300 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </div>
            <div>
              <h3 className="mb-2 font-mono text-lg font-medium">{name}</h3>
              <p className="text-muted-foreground">{description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
