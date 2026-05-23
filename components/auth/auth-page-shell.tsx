import type { ReactNode } from "react";
import { Cpu, FileText, Share2 } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "AI Architecture Generation",
    description:
      "Describe your system, AI maps it to nodes and edges on a live canvas.",
  },
  {
    icon: Share2,
    title: "Real-time Collaboration",
    description:
      "Live cursors, presence indicators, and shared node editing across your team.",
  },
  {
    icon: FileText,
    title: "Instant Spec Generation",
    description:
      "Export a complete Markdown technical spec directly from the canvas graph.",
  },
];

interface AuthPageShellProps {
  children: ReactNode;
}

export function AuthPageShell({ children }: AuthPageShellProps) {
  return (
    <main className="grid min-h-dvh bg-base text-copy-primary lg:grid-cols-[minmax(0,46%)_minmax(0,54%)]">
      <section className="hidden border-r border-surface-border bg-surface px-10 py-10 lg:flex lg:flex-col lg:justify-between xl:px-12">
        <div className="space-y-28">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <span className="h-7 w-7 rounded-lg bg-brand" aria-hidden="true" />
            Ghost AI
          </div>

          <div className="max-w-xl">
            <h1 className="max-w-md text-3xl font-semibold leading-tight tracking-normal text-copy-primary">
              Design systems at the speed of thought.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-copy-muted">
              Describe your architecture in plain English. Ghost AI maps it to a
              shared canvas your whole team can refine in real time.
            </p>

            <ul className="mt-12 space-y-8">
              {features.map((feature) => (
                <li key={feature.title} className="flex gap-5">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-accent-dim text-brand">
                    <feature.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="space-y-1">
                    <span className="block text-base font-semibold text-copy-secondary">
                      {feature.title}
                    </span>
                    <span className="block max-w-lg text-sm leading-6 text-copy-muted">
                      {feature.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-sm text-copy-faint">
          © 2026 Ghost AI. All rights reserved.
        </p>
      </section>

      <section className="flex min-h-dvh items-center justify-center bg-base px-4 py-8 lg:px-10">
        <div className="flex w-full max-w-[30rem] justify-center">
          {children}
        </div>
      </section>
    </main>
  );
}
