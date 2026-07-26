import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/sections/Hero";
import Contact from "@/components/sections/Contact";

import Footer from "@/components/layout/Footer";

import Features from "@/components/sections/Features";

import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen">

      <Navbar />

<Hero />

<Features />

<HowItWorks />

<Pricing />

<Contact />

<Footer />

    </main>
  );
}