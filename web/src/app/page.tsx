import { NavBar } from "@/components/layout/NavBar";
import { Hero } from "@/components/layout/Hero";
import { Products } from "@/components/layout/Products";
import { About } from "@/components/layout/About";
import { WaitlistCTA } from "@/components/layout/WaitlistCTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex min-h-[100svh] flex-col overflow-hidden">
        <Hero />
        <Products />
        <About />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  );
}
