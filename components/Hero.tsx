"use client";

import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { IoLogoAmplify } from "react-icons/io5";

export default function Hero() {
  return (
    <>
      <section className="relative pt-20  lg:pt-20">
        <div className="maxW flex flex-col h-full items-center justify-center gap-20 lg:flex-row">
          <article className="lg:w-1/2">
            <div className="flex items-center justify-center gap-2 lg:justify-start">
              <IoLogoAmplify className="text-7xl text-[#476B5F]" />
              <div>
                <h1 className="max-w-[220px] leading-6 uppercase font-Roboto text-2xl text-[#476B5F] tracking-wide">
                  Juliana Facheti
                </h1>
                <h1 className="text-[#476B5F] uppercase tracking-wider">
                  Mitocôndrias
                </h1>
              </div>
            </div>

            <p className="text-4xl font-Opensans mt-6 text-center lg:text-left">
              Transforme sua relação com a comida{" "}
              <span className="font-Charm text-[#476B5F] ">
                sem dietas restritivas, culpa ou sofrimento
              </span>
            </p>
            <p className="mt-6 font-Opensans text-lg text-center lg:text-left">
              Lorem ipsum dolor sit amet consectetur{" "}
              <span className="font-semibold">adipisicing elit.</span> Ipsam
              enim quibusdam soluta excepturi sequi? Debitis nam fugit quisquam
              veritatis laborum. Fuga, in ducimus commodi maxime veritatis
              quibusdam ad, nam mollitia tempora tenetur, ab{" "}
              <span className="font-semibold">
                facere rem velit cum debitis inventore.
              </span>{" "}
              Neque.
            </p>

            <div className="flex mt-6 justify-center lg:justify-start">
              <a
                className="bg-[#224F42] text-white px-8 py-2 rounded-2xl uppercase font-Roboto flex items-center gap-6"
                href=""
              >
                Agendar minha consulta
                <FaArrowRight className="bg-[#dcebb6] text-[#224F42] p-2 h-8 w-8 rounded-full" />
              </a>
            </div>
          </article>

          <article className="flex items-center justify-center lg:w-1/2">
            <div className="flex  justify-center h-full w-full">
              <div className="relative">
                <img
                  src="/main.png"
                  alt=""
                  className="flex w-[400px]"
                />
                <div className="bg-[#dcebb6] z-20 px-6 py-3 flex items-center gap-3 rounded-xl bottom-20 absolute shadow-xl">
                  <div className="h-10 w-10 rounded-full bg-amber-400"></div>
                  <div>
                    <p className="text-[#476B5F] font-semibold leading-3">
                      Juliana Facheti
                    </p>
                    <a
                      href="https://www.instagram.com/juufachetinutri/"
                      target="_blank"
                      className="text-[#476B5F] text-sm"
                    >
                      @juufachetinutri
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <img
              className="object-cover absolute w-full lg:w-[70%] -z-10 lg:-bottom-44 lg:-right-20"
              src="/j.png"
              alt=""
            />
          </article>
        </div>
      </section>
    </>
  );
}
