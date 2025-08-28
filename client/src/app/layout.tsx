import type { Metadata } from "next";
import "./globals.css";
import { Roboto } from "next/font/google";
//import Sidebar from "@/components/Sidebar";

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Connect the Stars",
  description: "Connect the Stars",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${roboto.variable} h-full`}>
      <body className="antialiased">
        {/*<Sidebar />*/}
        <div className="App">
          {children}
        </div>
      </body>
    </html>
  );
}