"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "lucide-react";
import Linka from "next/link";
import Image from "next/image";
import backgroundImage from "/assets/modern-2.jpg";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Titre principal
      gsap.fromTo(
        ".hero-title",
        { opacity: 0, y: 80, rotateX: -60 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "power3.out" }
      );

      // Sous-texte
      gsap.fromTo(
        ".hero-text",
        { opacity: 0, y: 50, rotateX: -45 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      // Boutons (apparition séquentielle 3D)
      gsap.fromTo(
        ".hero-btn",
        { opacity: 0, y: 50, rotateY: -45, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          delay: 0.6,
          stagger: 0.2, // effet en cascade
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col items-center justify-center  h-screen pt-32 text-center w-screen px-6 md:px-12 f perspective-1000"
    >
      {" "}
      <Image
        src={"/assets/modern-2.jpg"}
        alt="Background"
        fill
        className="absolute inset-0 object-cover "
        priority
      />
      {/* ✅ Titre principal */}
      <h1 className="hero-title mb-6 text-4xl md:text-6xl font-bold font-Ultravision leading-tight text-white">
        Bienvenue sur <span className="text-HoverEffect">Mon Portfolio</span>
      </h1>
      {/* ✅ Sous-texte */}
      <p className="hero-text max-w-2xl text-base md:text-lg text-gray-400 mt-4 flex font-Ultravision gap-3 group">
        <Link className="hidden group-hover:flex" />
        Mon CV et mes projets personnels sont ici.
      </p>
      {/* ✅ Boutons */}
      <div className="mt-10 gap-5 flex">
        <a
          href="#projects"
          className="hero-btn px-6 py-3 bg-HoverEffect text-white font-semibold text-sm md:text-base rounded-md hover:scale-105 transition-transform duration-300 font-Horix"
        >
          Découvrir mes projets
        </a>
        <a
          href="/CV-IDA_Noel.pdf"
          download="CV-IDA_Noel.pdf"
          className="hero-btn px-6 py-3 bg-HoverEffect text-white font-semibold text-sm md:text-base rounded-md hover:scale-105 transition-transform duration-300 font-Horix"
        >
          Découvrir mon CV
        </a>
      </div>
    </section>
  );
}
