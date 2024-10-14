import { UserIcon } from '../../atoms/Icons';
import NormalizedLink from '../../atoms/links/NormalizedLink';
import H1 from '../../atoms/typography/H1';
import { IoIosArrowForward } from 'react-icons/io';

export default function About() {
  const scrollToSection = (section :string) => {
    const sectionId = document.getElementById(section);
    if (sectionId) {
      sectionId.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="about" className='flex w-full flex-col bg-no-repeat bg-cover bg-bottom' style={{ backgroundImage: 'url(/bg-section-1.svg)' }}>
        <section className="w-screen mt-12 text-center flex flex-col items-center justify-center">
          <div className="mx-auto mb-8 md:h-[40px] p-1 border-2 border-[#C082FF] border-r-[#7967FF]
           rounded-full bg-[#000] text-[0.7em] md:text-base ">
            <NormalizedLink>
              <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text p-2 px-4">Os fundamentos que você precisa para subir de nível_</span>
            </NormalizedLink>
          </div>
          <div className="w-full flex flex-col p-2 xl:p-0 xl:w-[800px]">
            <H1>Aprenda a programar do jeito certo e conquiste <span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text">as melhores vagas na gringa</span> </H1>
            <p className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text mt-4 w-full text-center md:w-[600px] mx-auto p-2" >A única plataforma completa pra você se tornar GIGANTE no mercado de programação internacional. Aprenda lógica, algoritmos e estrutura de dados do jeito certo e passe nas melhores vagas internacionais</p>
          </div>
          <div className="mt-8 flex md:flex-row flex-col justify-around items-center">
            <NormalizedLink>
              <button className="md:mr-3 h-[50px] hover:h-[55px] rounded w-[250px] hover:w-[255px] bg-[#27272A] flex justify-center items-center border border-gray-500" >
                <UserIcon />  <span className="ml-2">CRIAR CONTA GRATUITA</span>
              </button>
            </NormalizedLink>
            <button onClick={() => scrollToSection('signature')} className="h-[50px] hover:h-[55px] w-[250px] hover:w-[255px] flex justify-center items-center rounded bg-gradient-to-r from-[#C082FF] to-[#7967FF]">
              ASSINAR AGORA <IoIosArrowForward className="h-6 ml-2 text-[#FFF]" />
            </button>
          </div>
          <div className="w-full flex mt-8">
            <div className="h-[100px] my-auto w-[20%] md:h-[246px] bg-gradient-to-r from-[#C082FF] to-[#7967FF]">
            </div>
            <NormalizedLink>
              <img
                className="w-[100%] button-0 left-[3em] md:left-24 xl:left-50 lg:left-24 rounded-lg"
                src="/courses.jpg"
                alt="cursos Code for Giants"
              />
            </NormalizedLink>
            <div className="h-[100px] my-auto w-[20%] md:h-[246px] bg-gradient-to-r from-[#C082FF] to-[#7967FF]">
            </div>
          </div>
        </section>
      </section>
    </>
  );
}