import { IoIosArrowForward } from 'react-icons/io';
import { UserIcon } from '../../atoms/Icons';
import NormalizedLink from '../../atoms/links/NormalizedLink';

export default function Header() {
  const scrollToSection = (section :string) => {
    const sectionId = document.getElementById(section);
    if (sectionId) {
      sectionId.scrollIntoView({ behavior: 'smooth' });
    }
  };
      
  return (
    <section className="hidden xl:flex items-center bg-[#00000012] p-4 border-b-[0.05em] border-b-[#A1A1AA]">
      <nav className="w-[1040px] h-full flex justify-between items-center mx-auto ">
        <div className="cursor-pointer" onClick={() => scrollToSection('about')}>
          <img
            src="/Logo-CFG.svg" 
            alt="Logo Code for Giants"
          />
        </div>
        <ul className="text-[#A1A1AA] w-[35%] flex justify-between ">
          <li onClick={() => scrollToSection('about')} className="p-4 cursor-pointer hover:text-[#C082FF]">Sobre</li>
          <li onClick={() => scrollToSection('development')} className="p-4 cursor-pointer hover:text-[#C082FF]">Recursos</li>
          <li onClick={() => scrollToSection('signature')} className="p-4 cursor-pointer hover:text-[#C082FF]">Assinatura</li>
          <li onClick={() => scrollToSection('depositions')} className="p-4 cursor-pointer hover:text-[#C082FF]">Depoimentos</li>
        </ul>
        <div className="flex">
          <NormalizedLink baseUrl='https://app.codeforgiants.com'>
            <button className="h-[40px] w-[155px] hover:h-[43px] hover:w-[158px] flex justify-center items-center rounded bg-[#27272A] text-[14px] mr-4" >
              <UserIcon />  <span className="ml-1">FAZER LOGIN</span>
            </button>
          </NormalizedLink>
          <button onClick={() => scrollToSection('signature')} className="h-[40px] w-[155px] hover:h-[43px] hover:w-[158px] flex justify-center items-center rounded bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-[14px]">
            ASSINAR AGORA <IoIosArrowForward className="ml-1 text-[#FFF]" />
          </button>
        </div>
      </nav>
    </section>

  );
}