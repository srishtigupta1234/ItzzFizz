"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Increase in pick up point use", value: "58%", color: "bg-[#a3ff00]", position: "top-10 left-10" },
  { label: "Increase in pick up point use", value: "27%", color: "bg-[#333]", position: "top-10 right-10" },
  { label: "Decreased in customer phone calls", value: "23%", color: "bg-[#00d1ff]", position: "bottom-10 left-10" },
  { label: "Decreased in customer phone calls", value: "40%", color: "bg-[#ff6b00]", position: "bottom-10 right-10" },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const statsRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !carRef.current || !revealRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Initial Load Animation
      const tlIntro = gsap.timeline({ defaults: { ease: "power3.out" } });

      tlIntro.from(headlineRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
      })
        .from(statsRefs.current, {
          scale: 0.8,
          opacity: 0,
          stagger: 0.2,
          duration: 0.8,
        }, "-=0.8")
        .from(carRef.current, {
          x: -500,
          opacity: 0,
          duration: 1.5,
        }, "-=1");

      // 2. Scroll-Based Animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      scrollTl.to(carRef.current, {
        x: "100vw",
        scale: 1.5,
        rotation: 2,
        ease: "none",
      })
        .to(revealRef.current, {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
        }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="hero-container">
      <div ref={sectionRef} className="sticky-section bg-[#8a8a8a]">

        {/* Road Background */}
        <div className="road-path">
          <div className="headline-container">
            <div ref={headlineRef} className="headline-bg">
              W E L C O M E I T Z F I Z Z
            </div>
            <div ref={revealRef} className="headline-reveal">
              W E L C O M E I T Z F I Z Z
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        {stats.map((stat, index) => (
          <div
            key={index}
            ref={(el) => { statsRefs.current[index] = el; }}
            className={`absolute p-6 rounded-2xl shadow-2xl max-w-[280px] ${stat.color} ${stat.position} transform transition-transform hover:scale-105 z-10 ${index === 1 ? 'glass' : 'text-black'}`}
          >
            <div className={`text-5xl font-black ${index === 1 ? 'text-white' : 'text-black'}`}>{stat.value}</div>
            <div className={`mt-2 text-sm font-semibold tracking-tight leading-tight ${index === 1 ? 'text-gray-300' : 'text-black opacity-80'}`}>{stat.label}</div>
            <div className={`mt-4 h-1 w-12 rounded-full ${index === 1 ? 'bg-white/20' : 'bg-black/10'}`} />
          </div>
        ))}

        {/* Car Image */}
        <div
          ref={carRef}
          className="absolute left-[-300px] z-20 pointer-events-none"
          style={{ width: '600px' }}
        >
          <Image
            src="/car.png"
            alt="Sports Car"
            width={800}
            height={400}
            className="w-full h-auto drop-shadow-2xl"
            priority
          />
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full animate-scroll"></div>
          </div>
          <span className="text-[10px] mt-2 tracking-widest uppercase">Scroll</span>
        </div>
      </div>

      {/* Extra space for scrolling */}
      <div className="h-[200vh] bg-[#0a0a0a]"></div>
    </main>
  );
}
