import Welcome from "@/components/home/Welcome";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Signatures from "@/components/home/Signatures";
import Moods from "@/components/home/Moods";
import FireSteam from "@/components/home/FireSteam";
import Locations from "@/components/home/Locations";
import BookSection from "@/components/home/BookSection";
import Press from "@/components/press/Press";
import { news } from "@/data/news";

export default function Home() {
  return (
    <>
      <Welcome />
      <Hero />
      <About />
      <Signatures />
      <Moods />
      <FireSteam />
      <Press items={news.filter((n) => n.brand === "ycd")} dark />
      <BookSection />
      <Locations />
    </>
  );
}
