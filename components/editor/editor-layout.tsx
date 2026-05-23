"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { cn } from "@/lib/utils";

interface EditorLayoutProps {
  children: ReactNode;
  navbarCenter?: ReactNode;
  navbarRight?: ReactNode;
  className?: string;
}

export function EditorLayout({
  children,
  navbarCenter,
  navbarRight,
  className,
}: EditorLayoutProps) {
  const [isProjectSidebarOpen, setIsProjectSidebarOpen] = useState(false);

  return (
    <div className={cn("flex h-dvh min-h-0 flex-col bg-base", className)}>
      <EditorNavbar
        isSidebarOpen={isProjectSidebarOpen}
        onToggleSidebar={() => setIsProjectSidebarOpen((isOpen) => !isOpen)}
        centerContent={navbarCenter}
        rightContent={navbarRight}
      />
      <ProjectSidebar
        isOpen={isProjectSidebarOpen}
        onClose={() => setIsProjectSidebarOpen(false)}
      />
      <main className="relative min-h-0 flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
