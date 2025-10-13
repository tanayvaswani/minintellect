import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next";
import { Toaster } from "sonner";

import { ThemeProvider } from "@/providers/theme-provider";
import { TRPCReactProvider } from "@/trpc/client";

import "./globals.css";

export const metadata: Metadata = {
  title: "Home | Mini Intellect",
  description: "Welcome to Mini Intellect, Inc.",
};

interface Props {
  children: React.ReactNode;
}

const Layout = ({ children }: Readonly<Props>) => {
  return (
    <NuqsAdapter>
      <TRPCReactProvider>
        <html lang="en" suppressHydrationWarning>
          <body>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
            >
              <Toaster />
              {children}
            </ThemeProvider>
          </body>
        </html>
      </TRPCReactProvider>
    </NuqsAdapter>
  );
};

export default Layout;
