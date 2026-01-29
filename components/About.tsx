import { FaArrowRight } from "react-icons/fa";

export default function About() {
  return (
    <>
      <section className="pb-20">
        <div className="maxW flex flex-col-reverse justify-center gap-20 items-center lg:flex-row">
          <article className="lg:w-1/2 flex justify-end">
            <img className="rounded-xl lg:w-[60%]" src="/about.png" alt="" />
          </article>

          <article className="lg:w-1/2 flex flex-col justify-start">
            <h2 className="text-3xl font-Opensans tracking-wider uppercase text-center lg:text-left ">
              Quem é{" "}
              <span className="font-Charm text-[#476B5F]">Juliana Facheti</span>
              ?
            </h2>
            <p className="mt-6 text-center lg:text-left lg:max-w-[480px]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
              eos{" "}
              <span className="font-semibold">
                incidunt, modi nam similique
              </span>{" "}
              impedit?
            </p>
            <p className="mt-2 text-center lg:text-left lg:max-w-[480px]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
              eos{" "}
              <span className="font-semibold">
                incidunt, modi nam similique
              </span>{" "}
              impedit?
            </p>
            <p className="mt-2 text-center lg:text-left lg:max-w-[480px]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque
              eos corporis quis tempora reiciendis error voluptas blanditiis
              asperiores accusantium expedita.
            </p>

            <div className="flex mt-6 justify-center lg:justify-start">
              <a
                className="bg-[#224F42] text-white px-8 py-2 rounded-2xl uppercase font-Roboto flex items-center gap-6"
                href=""
              >
                Agende uma consulta
                <FaArrowRight className="bg-[#dcebb6] text-[#224F42] p-2 h-8 w-8 rounded-full" />
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
