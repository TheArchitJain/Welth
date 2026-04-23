import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip"; // ✅ added
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
export const runtime = "nodejs";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });



export const metadata: Metadata = {
  title: "Welth",
  description: "One stop shop for all your financial needs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en">

        <body className={`${inter.className}`}>
          <TooltipProvider>
            <Header />

            <main className="min-h-screen">{children}</main>
            <Toaster richColors />


            {/* {Footer} */}
            <footer className="bg-blue-50 py-12">
              <div className="container mx-auto text-center text-gray-600">
                <p>&copy; 2026 Welth. All rights reserved.</p>
              </div>
            </footer>



          </TooltipProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}