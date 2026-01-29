"use client";

import { IoLogoAmplify } from "react-icons/io5";
import { motion } from "framer-motion";

const ITEMS = [
  "Resultados que respeitam o seu ritmo",
  "Resultados que respeitam o seu ritmo",
  "Resultados que respeitam o seu ritmo",
  "Resultados que respeitam o seu ritmo",
];

function Badge({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-2 text-[#476B5F] font-medium whitespace-nowrap">
      <IoLogoAmplify className="text-2xl text-[#476B5F]" />
      {text}
    </p>
  );
}

export default function LineHero() {
  return (
    <section className="bg-[#dcebb6] py-4 overflow-hidden">
      <div className="relative">
        {/* camada que faz o fade nas bordas (opcional, fica bem “outdoor”) */}
        <div className="pointer-events-none absolute inset-0 z-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" />

        <motion.div
          className="flex w-max gap-20 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 18, // aumenta pra ficar mais lento
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* Bloco 1 */}
          {ITEMS.map((t, i) => (
            <Badge key={`a-${i}`} text={t} />
          ))}

          {/* Bloco 2 (duplicado) */}
          {ITEMS.map((t, i) => (
            <Badge key={`b-${i}`} text={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
