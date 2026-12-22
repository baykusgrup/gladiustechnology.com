import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://gladiustechnology.com"),
  title: "Gladius Technology — IT Company",
  description:
    "Gladius Technology is an Information Technology Research and Development company providing software, hardware, biometric and mobile solutions.",
  keywords: [
    "Gladius Technology",
    "IT Company",
    "software",
    "hardware",
    "R&D",
    "biometric solutions",
    "web development",
  ],
  openGraph: {
    title: "Gladius Technology — IT Company",
    description:
      "Information Technology Research and Development company. Software, Hardware, R&D and Consultancy.",
    images: ["/images/slides/biometric.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={raleway.variable}>{children}</body>
    </html>
  );
}
