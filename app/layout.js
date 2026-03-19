import { Geist, Geist_Mono } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata = {
  title: "Ganesh Yadav | Professional Yoga Trainer in Bhopal",
  description: "Certified Yoga Trainer with 2 years experience. Online & Offline yoga classes in Bhopal. Book your session today.",
  keywords: "Yoga Trainer Bhopal, Online Yoga Classes, Meditation, Hatha Yoga"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
