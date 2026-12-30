import type { Metadata } from "next";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANPR Control Room",
  description: "City-wide ANPR intelligence dashboard",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-density="comfortable" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var p=JSON.parse(localStorage.getItem('crosssight:prefs')||'{}');document.documentElement.dataset.density=p.density==='compact'?'compact':'comfortable';}catch(e){document.documentElement.dataset.density='comfortable';}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
