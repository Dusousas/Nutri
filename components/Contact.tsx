import { FaArrowRight } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";

export default function Contact() {
  return (
    <>
      <section className="pb-20">
        <div className="maxW">
          <h2 className="text-3xl font-Opensans tracking-wider text-black uppercase text-center lg:text-left">
            Onde você pode{" "}
            <span className="font-Charm text-[#476B5F]">me encontrar</span>?
          </h2>
          <p className="mt-4 text-center lg:text-left lg:max-w-[480px] ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid eos{" "}
            <span className="font-semibold">incidunt, modi nam similique</span>{" "}
            impedit?
          </p>

          <article className="mt-10 flex flex-col  items-center gap-4">
            <div className="flex items-center flex-col gap-4 justify-between w-full lg:flex-row">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-[#dcebb6] flex items-center justify-center rounded-full">
                  <IoLocationOutline className="text-[#476B5F]" />
                </div>
                <div className="text-[#476B5F]">
                  <p>Avenida das nações, 255</p>
                  <p>Centro - São Paulo, SP</p>
                </div>
              </div>

              <div>
                <div className="flex justify-center lg:justify-start">
                  <a
                    className="bg-[#224F42] text-white px-8 py-2 rounded-2xl uppercase font-Roboto flex items-center gap-6"
                    href=""
                  >
                    Agende uma consulta
                    <FaArrowRight className="bg-[#dcebb6] text-[#224F42] p-2 h-8 w-8 rounded-full" />
                  </a>
                </div>
              </div>
            </div>
          </article>

          <iframe
            className="mt-10 rounded-xl w-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14868.621995392266!2d-47.02274143545143!3d-21.30487114526407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b7a5a5c9084a89%3A0x7704d0278043ff7c!2sMilagre%2C%20Monte%20Santo%20de%20Minas%20-%20MG%2C%2037958-000!5e0!3m2!1spt-BR!2sbr!4v1769714002412!5m2!1spt-BR!2sbr"
            width="600"
            height="450"
          ></iframe>
        </div>
      </section>
    </>
  );
}
