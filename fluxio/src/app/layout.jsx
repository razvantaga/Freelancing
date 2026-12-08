import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PrivacyProvider } from "@/components/providers/PrivacyProvider";
import { MonthProvider } from "@/components/providers/MonthProvider";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Fluxio",
    template: "%s · Fluxio",
  },
  description: "Gestiunea veniturilor și cheltuielilor personale.",
};

// Applies the saved theme and privacy mode before the first paint to avoid a flash.
// The storage keys must match the ones used in ThemeProvider and PrivacyProvider.
const preferencesScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("fluxio-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);if(localStorage.getItem("fluxio-privacy")==="on")d.setAttribute("data-privacy","on")}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="ro"
      data-theme="light"
      data-privacy="off"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body className="min-h-full">
        <ThemeProvider>
          <PrivacyProvider>
            <MonthProvider>
              <div className="flex min-h-dvh">
                <Sidebar />
                <div className="flex min-w-0 flex-1 flex-col">
                  <Topbar />
                  <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
                    {children}
                  </main>
                </div>
              </div>
            </MonthProvider>
          </PrivacyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
