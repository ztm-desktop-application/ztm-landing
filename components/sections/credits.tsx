import { Copyright, Scale } from "lucide-react";

export function Credits() {
  return (
    <section
      id="credits"
      className="mx-auto flex min-h-svh w-full max-w-3xl flex-col justify-center px-6 py-24"
    >
      <h2 className="text-gradient mb-12 self-center text-center text-3xl font-semibold tracking-tight sm:text-4xl">
        Credits
      </h2>
      <div className="flex flex-col gap-6">
        <div className="flex gap-4 rounded-xl border bg-card/60 p-6 backdrop-blur">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30">
            <Copyright className="size-5" aria-hidden />
          </div>
          <div>
            <h3 className="mb-2 text-lg font-medium">Branding</h3>
            <p className="text-muted-foreground">
              All logos and branding remain the copyright of{" "}
              <a
                href="https://zerotomastery.io"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-violet-300 underline decoration-violet-400/50 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-300"
              >
                Zero To Mastery
              </a>
              .
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border bg-card/60 p-6 backdrop-blur">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30">
            <Scale className="size-5" aria-hidden />
          </div>
          <div>
            <h3 className="mb-2 text-lg font-medium">Licence</h3>
            <p className="text-muted-foreground">
              All software featured is released under the MIT licence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
