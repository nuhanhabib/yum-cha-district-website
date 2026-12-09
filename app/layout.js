import { Anton, Manrope, Hind_Siliguri } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroSplash from "@/components/IntroSplash";
import site from "@/lib/site";
import { getSession } from "@/lib/auth";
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
  },
};

export const viewport = {
  themeColor: "#3d0a12",
};

// Runs before paint: hides the intro instantly if it was already shown this session
const introFlag = `try{if(sessionStorage.getItem("yc-intro-seen")==="1")document.documentElement.dataset.intro="seen"}catch(e){}`;

export default async function RootLayout({ children }) {
  const session = await getSession();
  const user = session ? { name: session.name } : null;

  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} ${hind.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introFlag }} />
      </head>
      <body>
        <IntroSplash />
        <Navbar user={user} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
