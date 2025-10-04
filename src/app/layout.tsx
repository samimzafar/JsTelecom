import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import WhatsAppButton from "./components/whatsappButton/WhatsAppButton";
import CallButton from "./components/callButton/CallButton";

export const metadata: Metadata = {
  title: "JS Telecom",
  icons: {
    icon: "/jstelecom.png",
  },
  description:
    "JS Telecom offers high-speed, reliable, and affordable internet services to keep you seamlessly connected. Experience fast internet with exceptional value and support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <WhatsAppButton/>
        <CallButton/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
