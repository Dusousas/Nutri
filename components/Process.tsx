"use client";

import { FaArrowRight, FaArrowDown } from "react-icons/fa";
import { LuApple } from "react-icons/lu";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="maxW" ref={containerRef}>
        <h2 className="text-2xl sm:text-3xl font-Opensans tracking-wider text-center uppercase">
          Como será o{" "}
          <span className="font-Charm text-[#476B5F]">nosso processo?</span>
        </h2>

        <p className="text-center mt-4 max-w-[560px] mx-auto text-base sm:text-lg text-[#476B5F] px-2">
          Juntas, criaremos um{" "}
          <span className="font-semibold">plano alimentar leve, flexível</span> e{" "}
          <span className="font-semibold">prazeroso,</span> com estratégias
          simples para o seu dia a dia{" "}
          <span className="font-semibold">
            sem culpa e sem restrições exageradas
          </span>
        </p>

        {/* Layout: coluna no mobile / linha no desktop */}
        <article className="mt-12 sm:mt-16 lg:mt-20 flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-6 sm:gap-8 lg:gap-10">
          {/* Card 1 */}
          <div className="process-card bg-[#dcebb6] p-6 sm:p-8 lg:p-10 rounded-xl w-full lg:w-[320px]">
            <LuApple className="text-[#476B5F] text-3xl sm:text-4xl" />
            <h3 className="text-[#476B5F] text-lg sm:text-xl mt-5 sm:mt-6 tracking-wider">
              Primeira consulta
            </h3>
            <p className="mt-4 sm:mt-6 text-[#476B5F] text-sm sm:text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          {/* Setas: down no mobile, right no desktop */}
          <div className="process-arrow flex justify-center items-center">
            <FaArrowDown className="lg:hidden bg-[#dcebb6] text-[#224F42] p-3 h-11 w-11 rounded-full" />
            <FaArrowRight className="hidden lg:block bg-[#dcebb6] text-[#224F42] p-4 h-12 w-12 rounded-full" />
          </div>

          {/* Card 2 */}
          <div className="process-card bg-[#dcebb6] p-6 sm:p-8 lg:p-10 rounded-xl w-full lg:w-[320px]">
            <LuApple className="text-[#476B5F] text-3xl sm:text-4xl" />
            <h3 className="text-[#476B5F] text-lg sm:text-xl mt-5 sm:mt-6 tracking-wider">
              Plano personalizado
            </h3>
            <p className="mt-4 sm:mt-6 text-[#476B5F] text-sm sm:text-base">
              Estratégias simples e possíveis para sua rotina.
            </p>
          </div>

          <div className="process-arrow flex justify-center items-center">
            <FaArrowDown className="lg:hidden bg-[#dcebb6] text-[#224F42] p-3 h-11 w-11 rounded-full" />
            <FaArrowRight className="hidden lg:block bg-[#dcebb6] text-[#224F42] p-4 h-12 w-12 rounded-full" />
          </div>

          {/* Card 3 */}
          <div className="process-card bg-[#dcebb6] p-6 sm:p-8 lg:p-10 rounded-xl w-full lg:w-[320px]">
            <LuApple className="text-[#476B5F] text-3xl sm:text-4xl" />
            <h3 className="text-[#476B5F] text-lg sm:text-xl mt-5 sm:mt-6 tracking-wider">
              Acompanhamento
            </h3>
            <p className="mt-4 sm:mt-6 text-[#476B5F] text-sm sm:text-base">
              Ajustes contínuos respeitando seu ritmo.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
