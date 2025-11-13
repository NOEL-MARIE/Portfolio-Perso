"use client";

import { useEffect } from "react";
import gsap from "gsap";
import Footer from "./components/Footer";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/app/components/HeroSection";
import AboutSection from "@/app/components/AboutSection";
import ServicesSection from "@/app/components/ServicesSection";
import ContactSection from "@/app/components/ContactSection";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    gsap.utils.toArray("section, Footer").forEach((section, Footer) => {
      ScrollTrigger.create({
        trigger: section, Footer,
        start: "bottom bottom",
        scale: 8,
        pin: true,
        pinSpacing: false,
        scrub: true,
      });
    });
  }, []);

  return (
    <main className="overflow-x-hidden ">
      <section id="hero" className=" w-screen">
        <HeroSection />
      </section>

      <section id="about" className=" w-screen">
        <AboutSection />
      </section>

      <section id="services" className=" w-screen">
        <ServicesSection />
      </section>

      <section id="contact" className=" w-screen">
        <ContactSection />
      </section>
      <footer>
        <Footer />
      </footer>
    </main>
  );
}
