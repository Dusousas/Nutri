"use client";

import { FaArrowRight } from "react-icons/fa";
import { LuApple } from "react-icons/lu";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards
      gsap.from(".process-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });

      // Setas
      gsap.from(".process-arrow", {
        scale: 0.5,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)",
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-30">
      <div className="maxW" ref={containerRef}>
        <h2 className="text-3xl font-Opensans tracking-wider text-center uppercase">
          Como será o{" "}
          <span className="font-Charm text-[#476B5F]">nosso processo?</span>
        </h2>

        <p className="text-center mt-4 max-w-[500px] mx-auto text-lg text-[#476B5F]">
          Juntas, criaremos um{" "}
          <span className="font-semibold">plano alimentar leve, flexível</span> e{" "}
          <span className="font-semibold">prazeroso,</span> com estratégias
          simples para o seu dia a dia{" "}
          <span className="font-semibold">
            sem culpa e sem restrições exageradas
          </span>
        </p>

        <article className="flex items-center justify-center gap-10 mt-20 flex-wrap">
          {/* Card 1 */}
          <div className="process-card bg-[#dcebb6] p-10 rounded-xl">
            <LuApple className="text-[#476B5F] text-4xl" />
            <h3 className="text-[#476B5F] text-xl max-w-[220px] mt-6 tracking-wider">
              Primeira consulta
            </h3>
            <p className="mt-6 text-[#476B5F] max-w-[220px]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <FaArrowRight className="process-arrow bg-[#dcebb6] text-[#224F42] p-4 h-12 w-12 rounded-full" />

          {/* Card 2 */}
          <div className="process-card bg-[#dcebb6] p-10 rounded-xl">
            <LuApple className="text-[#476B5F] text-4xl" />
            <h3 className="text-[#476B5F] text-xl max-w-[220px] mt-6 tracking-wider">
              Plano personalizado
            </h3>
            <p className="mt-6 text-[#476B5F] max-w-[220px]">
              Estratégias simples e possíveis para sua rotina.
            </p>
          </div>

          <FaArrowRight className="process-arrow bg-[#dcebb6] text-[#224F42] p-4 h-12 w-12 rounded-full" />

          {/* Card 3 */}
          <div className="process-card bg-[#dcebb6] p-10 rounded-xl">
            <LuApple className="text-[#476B5F] text-4xl" />
            <h3 className="text-[#476B5F] text-xl max-w-[220px] mt-6 tracking-wider">
              Acompanhamento
            </h3>
            <p className="mt-6 text-[#476B5F] max-w-[220px]">
              Ajustes contínuos respeitando seu ritmo.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
