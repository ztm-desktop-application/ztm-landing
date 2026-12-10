import { Globe, LayoutDashboard, MessagesSquare, Star } from "lucide-react";

const features = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    accent: "violet",
    description: "Pick up where you left off and browse every course in one place.",
  },
  {
    title: "Favourites",
    icon: Star,
    accent: "amber",
    description: "Star the courses you care about and keep them a click away.",
  },
  {
    title: "Web View",
    icon: Globe,
    accent: "cyan",
    description: "Open the Academy in a dedicated window, free of browser tabs.",
  },
  {
    title: "Discord",
    icon: MessagesSquare,
    accent: "fuchsia",
    description: "Jump straight into the ZTM community without leaving the app.",
  },
] as const;

// Full class names so Tailwind can find them
const accents = {
  violet: "bg-violet-500/15 text-violet-300 ring-violet-400/30 group-hover:ring-violet-400/60",
  amber: "bg-amber-500/15 text-amber-300 ring-amber-400/30 group-hover:ring-amber-400/60",
  cyan: "bg-cyan-500/15 text-cyan-300 ring-cyan-400/30 group-hover:ring-cyan-400/60",
  fuchsia: "bg-fuchsia-500/15 text-fuchsia-300 ring-fuchsia-400/30 group-hover:ring-fuchsia-400/60",
};

export function Features() {
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-6 py-24">
      <h2 className="mb-12 self-center text-center text-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
        Features
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, description, icon: Icon, accent }) => (
          <div
            key={title}
            className="group rounded-xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-white/20 hover:bg-card"
          >
            <div
              className={`mb-5 flex size-11 items-center justify-center rounded-lg ring-1 transition-shadow ${accents[accent]}`}
            >
              <Icon className="size-5" aria-hidden />
            </div>
            <h3 className="mb-2 text-lg font-medium">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
