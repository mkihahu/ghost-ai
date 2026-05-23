import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI",
  description: "Collaborative AI system design workspace",
};

const clerkAppearance = {
  theme: dark,
  variables: {
    colorBackground: "var(--bg-surface)",
    colorBorder: "var(--border-default)",
    colorDanger: "var(--state-error)",
    colorForeground: "var(--text-primary)",
    colorInput: "var(--bg-subtle)",
    colorInputForeground: "var(--text-primary)",
    colorModalBackdrop: "color-mix(in srgb, var(--bg-base), transparent 20%)",
    colorMuted: "var(--bg-subtle)",
    colorMutedForeground: "var(--text-muted)",
    colorNeutral: "var(--text-primary)",
    colorPrimary: "var(--accent-primary)",
    colorPrimaryForeground: "var(--bg-base)",
    colorRing: "var(--accent-primary)",
    colorShadow: "var(--bg-base)",
    colorSuccess: "var(--state-success)",
    colorWarning: "var(--state-warning)",
    fontFamily: "var(--font-geist-sans)",
    fontFamilyButtons: "var(--font-geist-sans)",
    fontFamilyMono: "var(--font-geist-mono)",
    borderRadius: "var(--radius)",
  },
  elements: {
    rootBox: "w-full",
    cardBox:
      "mx-auto w-full max-w-[28rem] overflow-hidden rounded-3xl border border-surface-border bg-surface shadow-none",
    card: "bg-surface text-copy-primary",
    headerTitle: "text-copy-primary",
    headerSubtitle: "text-copy-secondary",
    socialButtonsBlockButton:
      "border-surface-border bg-surface text-copy-secondary hover:bg-subtle",
    dividerLine: "bg-surface-border",
    dividerText: "text-copy-muted",
    formFieldLabel: "text-copy-secondary",
    formFieldInput:
      "border-surface-border bg-subtle text-copy-primary placeholder:text-copy-muted",
    formButtonPrimary:
      "bg-primary text-primary-foreground hover:bg-primary/80",
    footer: "bg-elevated",
    footerActionText: "text-copy-secondary",
    footerActionLink: "text-brand hover:text-brand",
    footerPagesLink: "text-copy-muted",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ClerkProvider appearance={clerkAppearance}>{children}</ClerkProvider>
      </body>
    </html>
  );
}
