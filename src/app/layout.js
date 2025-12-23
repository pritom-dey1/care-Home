import Navbar from "@/components/global/Navbar";
import "./globals.css";
import { Poppins, Roboto } from "next/font/google";
import Footer from "@/components/global/Footer";
import Providers from "./providers";
import { Toaster } from "react-hot-toast"; 
// Poppins font
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

// Roboto font
export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});
export const metadata = {
  title: "Care Home - Home",
  description: "Book your favorite services easily with Festivio",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${roboto.variable}`}>
      <body className="font-sans">
        <Providers>
          <Navbar />
                    <Toaster position="top-right" reverseOrder={false} />

          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
