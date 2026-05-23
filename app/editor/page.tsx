import { Bot, Cloud, Database, FileText, Server } from "lucide-react";

interface CanvasNode {
  title: string;
  subtitle: string;
  icon: typeof Cloud;
  className: string;
}

const canvasNodes: CanvasNode[] = [
  {
    title: "Client App",
    subtitle: "Web experience",
    icon: Cloud,
    className: "left-[8%] top-[18%]",
  },
  {
    title: "API Gateway",
    subtitle: "Request boundary",
    icon: Server,
    className: "left-[38%] top-[28%]",
  },
  {
    title: "AI Worker",
    subtitle: "Design generation",
    icon: Bot,
    className: "left-[66%] top-[15%]",
  },
  {
    title: "Project DB",
    subtitle: "Metadata",
    icon: Database,
    className: "left-[20%] top-[62%]",
  },
  {
    title: "Spec Store",
    subtitle: "Generated docs",
    icon: FileText,
    className: "left-[58%] top-[68%]",
  },
];

function CanvasNodeCard({ node }: { node: CanvasNode }) {
  const Icon = node.icon;

  return (
    <div
      className={`absolute flex w-48 items-start gap-3 rounded-2xl border border-surface-border bg-surface px-4 py-3 shadow-2xl ${node.className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-accent-dim text-brand">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-copy-primary">
          {node.title}
        </span>
        <span className="mt-1 block text-xs text-copy-muted">{node.subtitle}</span>
      </span>
    </div>
  );
}

export default function EditorPage() {
  return (
    <div className="relative h-full overflow-hidden bg-base">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border-default)_1px,transparent_0)] bg-[length:32px_32px] opacity-40" />
      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-dim blur-3xl" />

      <div className="absolute inset-0">
        <div className="absolute left-[18%] top-[30%] h-px w-[32%] rotate-12 bg-border-subtle" />
        <div className="absolute left-[49%] top-[31%] h-px w-[25%] -rotate-12 bg-border-subtle" />
        <div className="absolute left-[28%] top-[55%] h-px w-[25%] -rotate-45 bg-border-subtle" />
        <div className="absolute left-[48%] top-[62%] h-px w-[24%] rotate-12 bg-border-subtle" />
      </div>

      <div className="relative h-full">
        {canvasNodes.map((node) => (
          <CanvasNodeCard key={node.title} node={node} />
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-surface-border bg-sidebar/95 px-4 py-3 text-sm text-copy-secondary shadow-2xl backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-state-success" aria-hidden="true" />
        <span>Workspace ready</span>
      </div>
    </div>
  );
}
