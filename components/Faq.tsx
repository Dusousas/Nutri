'use client'

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

export default function Faq() {
  const faqItems = [
    {
      question: "As dietas são restritivas?",
      answer:
        "Não! Nossas dietas são balanceadas e flexíveis, permitindo que você desfrute de uma alimentação variada enquanto alcança seus objetivos de saúde. Focamos em educação nutricional, não em privação.",
    },
    {
      question: "Preciso seguir um cardápio rígido?",
      answer:
        "Absolutamente não. Desenvolvemos planos personalizados que se adaptam ao seu estilo de vida, preferências alimentares e rotina. Você terá opções e substituições para manter a flexibilidade.",
    },
    {
      question: "Em quanto tempo vejo resultados?",
      answer:
        "Os primeiros resultados geralmente aparecem nas primeiras 2-4 semanas, mas isso varia de pessoa para pessoa. O importante é focar em mudanças sustentáveis e duradouras para sua saúde a longo prazo.",
    },
    {
      question: "Posso fazer acompanhamento mesmo sem querer emagrecer?",
      answer:
        "Com certeza! Oferecemos acompanhamento para diversos objetivos: ganho de massa muscular, melhora de saúde metabólica, controle de condições específicas, nutrição esportiva e bem-estar geral.",
    },
  ];

  return (
    <section className="pb-20">
      <div className="maxW">
        <h2 className="text-3xl font-Opensans tracking-wider text-black uppercase text-center">
          Ainda com <span className="font-Charm text-[#476B5F]">dúvidas</span>?
        </h2>
        <p className="mt-4 lg:max-w-[480px] mx-auto text-center text-gray-700">
          Separamos as perguntas mais frequentes para ajudar você a entender
          melhor nosso <span className="font-semibold">método de trabalho</span>
        </p>

        {/* FAQ */}
        <article className="mt-12 max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, index) => (
            <FaqItem key={index} item={item} index={index} />
          ))}
        </article>
      </div>
    </section>
  );
}

function FaqItem({ item, index }: { item: { question: string; answer: string }; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const answerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animação de entrada
    if (itemRef.current) {
      gsap.from(itemRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        delay: index * 0.1,
        ease: "power2.out",
      });
    }
  }, [index]);

  useEffect(() => {
    if (isOpen) {
      // Anima a abertura
      if (answerRef.current) {
        gsap.to(answerRef.current, {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      }
      if (iconRef.current) {
        gsap.to(iconRef.current, {
          rotation: 45,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    } else {
      // Anima o fechamento
      if (answerRef.current) {
        gsap.to(answerRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
      }
      if (iconRef.current) {
        gsap.to(iconRef.current, {
          rotation: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    }
  }, [isOpen]);

  const handleClick = () => {
    // Efeito de pulse no clique
    if (itemRef.current) {
      gsap.to(itemRef.current, {
        scale: 0.98,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }
    setIsOpen(!isOpen);
  };

  return (
    <div
      ref={itemRef}
      className="bg-[#dcebb6] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <button
        onClick={handleClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left group"
      >
        <span className="text-[#476B5F] font-medium text-base md:text-lg pr-4 group-hover:text-[#3a5a4f] transition-colors">
          {item.question}
        </span>
        <div
          ref={iconRef}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-white/60 flex items-center justify-center group-hover:bg-white transition-colors"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 5V15M5 10H15"
              stroke="#476B5F"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      <div
        ref={answerRef}
        className="h-0 opacity-0 overflow-hidden"
      >
        <div className="px-6 pb-5 pt-0">
          <p className="text-[#476B5F]/80 text-sm md:text-base leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}