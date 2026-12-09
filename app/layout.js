import { Anton, Manrope, Hind_Siliguri } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroSplash from "@/components/IntroSplash";
import site from "@/lib/site";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "600"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${site.fullName} — ${site.tagline}`,
    template: `%s · ${site.fullName}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.fullName} — ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en_BD",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.fullName }],
  },
};

export const viewport = {
  themeColor: "#d8447d",
};

// Runs before paint: hides the intro instantly if it was already shown this session
// Runs before paint:
//  - hides the intro instantly if it was already shown this session
//  - opens the page at the top instead of where the browser last left it
const introFlag = `try{if(sessionStorage.getItem("yc-intro-seen")==="1")document.documentElement.dataset.intro="seen"}catch(e){}
try{if(!location.hash){history.scrollRestoration="manual";window.scrollTo(0,0)}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} ${hind.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introFlag }} />
      </head>
      <body>
        <IntroSplash />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
