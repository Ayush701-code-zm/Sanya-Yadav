import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import End from "@/components/End";
import Lamp from "@/components/Lamp";

export default function Home() {
  return (
    <main className="grain">
      <Lamp />
      <Header />
      <Hero />
      <Work />
      <End />
    </main>
  );
}
