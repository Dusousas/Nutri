import { FaArrowRight } from "react-icons/fa";

export default function Cta() {
  return (
    <>
      <section className="py-20">
        <div className="maxW">
          <article className="bg-[#dcebb6] w-full rounded-xl px-10 pt-20  mx-auto flex flex-col justify-center relative lg:max-w-[900px] lg:py-20">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-Opensans tracking-wider uppercase max-w-[400px] italic text-center lg:text-left">
                Pronta para dar o{" "}
                <span className="font-Charm text-[#476B5F]">próximo passo</span>
                ?
              </h2>
              <p className="mt-6 text-center lg:text-left lg:max-w-[480px] ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                eos{" "}
                <span className="font-semibold text-center lg:text-left">
                  incidunt, modi nam similique
                </span>{" "}
                impedit?
              </p>
              <div className="flex mt-8 justify-center lg:justify-start">
                <a
                  className="bg-[#224F42] text-white px-8 py-2 rounded-2xl uppercase font-Roboto flex items-center gap-6"
                  href=""
                >
                  Agendar Consulta
                  <FaArrowRight className="bg-[#dcebb6] text-[#224F42] p-2 h-8 w-8 rounded-full" />
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-end">
              <img src="/main.png" alt="" className="lg:absolute bottom-0 w-[330px]" />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
