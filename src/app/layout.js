import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";
import AnalyticsTracker from "../components/AnalyticsTracker";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Smile's Learning Classes | Class 5th to 12th Coaching in Gwalior",
  description:
    "Quality coaching for school students from Class 5th to 12th in Gwalior (All Subjects, PCM, BCM, Commerce, Arts & Agriculture). Learn, Grow, Succeed.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pink-50 text-gray-800">
        <AnalyticsTracker />
        <Header />

        <main className="flex-1">{children}</main>

        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
