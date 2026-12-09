import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Signatures from "@/components/home/Signatures";
import Moods from "@/components/home/Moods";
import FireSteam from "@/components/home/FireSteam";
import Locations from "@/components/home/Locations";
import Ticker from "@/components/Ticker";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker variant="yellow" speed={36} />
      <About />
      <Signatures />
      <Moods />
      <FireSteam />
      <Locations />
    </>
  );
}
