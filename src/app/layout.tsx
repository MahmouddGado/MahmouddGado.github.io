import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";

const title = "Mahmoud Gado | Applied AI Engineer";
const description =
  "Applied AI Engineer and Forward Deployed Engineer in Cairo. I build LLM agents, RAG pipelines and the web and mobile apps around them, and deploy them into real fintech and enterprise systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahmouddgado.github.io"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: [{ url: "/portrait-ai.jpg", width: 1024, height: 1024, alt: "Mahmoud Gado" }],
  },
  twitter: { card: "summary", title, description, images: ["/portrait-ai.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript is running, so scroll reveals only hide content when they can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
