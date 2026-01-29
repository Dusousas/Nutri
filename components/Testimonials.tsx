"use client";

import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  {
    text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit...",
    name: "Eduardo Sousa",
    role: "Desenvolvedor",
  },
  {
    text: "Atendimento incrível! Me senti acolhida...",
    name: "Mariana Lima",
    role: "Designer",
  },
  {
    text: "Plano flexível e prático. Consegui evoluir...",
    name: "Camila Rocha",
    role: "Empresária",
  },
  {
    text: "Explicações claras e acompanhamento excelente...",
    name: "Fernanda Alves",
    role: "Professora",
  },
];

export default function Testimonials() {
  return (
    <section className="pb-20">
      <div className="maxW bg-[#224F42] rounded-xl">
        <article className="py-20 lg:px-10">
          <h2 className="text-3xl font-Opensans tracking-wider text-white uppercase text-center mx-auto  lg:max-w-[580px]">
            O que minhas pacientes dizem sobre{" "}
            <span className="font-Charm text-[#dcebb6]">meu atendimento</span>?
          </h2>

          <article className="mt-10">
            <Swiper
              modules={[Autoplay]}
              loop
              slidesPerView="auto"
              spaceBetween={40} // = gap-10
              speed={6000}
              allowTouchMove
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              className="!overflow-hidden"
            >
              {testimonials.map((t, i) => (
                <SwiperSlide
                  key={i}
                  className="
    !h-auto
    !w-[85%]
    md:!w-[60%]
    lg:!w-[calc((100%-80px)/3)]
  "
                >
                  {/* CARD */}
                  <div className="bg-white p-8 rounded-xl w-full min-h-[320px] flex flex-col">
                    {/* estrelas */}
                    <div className="flex text-[#224F42]">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>

                    {/* texto cresce igualmente */}
                    <p className="mt-6 flex-1">{t.text}</p>

                    {/* rodapé sempre alinhado embaixo */}
                    <div className="flex items-center gap-4 mt-6">
                      <div className="h-10 w-10 rounded-full bg-amber-400" />
                      <div>
                        <p className="text-[#476B5F] font-semibold leading-3">
                          {t.name}
                        </p>
                        <p className="text-[#476B5F] text-sm">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </article>
        </article>
      </div>
    </section>
  );
}
