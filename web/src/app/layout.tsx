import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import { appearanceBoot } from "@/lib/appearance";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "Forward Deployed Engineering",
  description:
    "A self-paced rehearsal of one fictional client engagement, with a topic library, retrieval cards, and optional story reading.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.className} ${serif.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html:
              `try{document.documentElement.dataset.navPane=localStorage.getItem("fde-nav-pane")==="closed"?"closed":"open"}catch(e){document.documentElement.dataset.navPane="open"}${appearanceBoot}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
