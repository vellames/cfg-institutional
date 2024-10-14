import Link from 'next/link';
import { DiscordIcon, InstagramIcon } from '../../atoms/Icons';
import NormalizedLink from '../../atoms/links/NormalizedLink';

export default function Footer() {

  const scrollToSection = (section: string) => {
    const sectionId = document.getElementById(section);
    if (sectionId) {
      sectionId.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div id="footer" className="flex flex-col w-screen bg-[#09090B]">
        <div className="mx-auto mt-24 flex md:flex-row flex-col md:justify-between justify-center items-center md:py-2 border-t-[0.05em] border-t-[#A1A1AA] md:max-w-[1040px] w-full">
          <div onClick={() => scrollToSection('about')} className=" cursor-pointer pt-4 md:pt-0 ">
            <img
              src="/Logo-CFG.svg" 
              alt="Logo Code for Giants"
            />
          </div>
          <div className=" flex flex-col items-center" >
            <div className="flex gap-2 pt-4 md:pt-0">
              <Link href="https://www.instagram.com/codeforgiants/" target="_blank">
                <InstagramIcon />
              </Link>
              <Link href="https://discord.gg/DeHTqfv7ds" target="_blank">
                <DiscordIcon />
              </Link>
            </div>
            <div className="flex">
              <NormalizedLink baseUrl="https://app.codeforgiants.com/br/termsOfUse">
                <p className="p-1 text-[#A1A1AA] hover:underline">Termos e condiçoes /</p>
              </NormalizedLink>
              <NormalizedLink baseUrl="https://app.codeforgiants.com/br/privacyPolicy">
                <p className="p-1 text-[#A1A1AA] hover:underline"> Política de privacidade</p>
              </NormalizedLink>
            </div>
            <p className="text-center text-[#c182ff79]">© 2024 Code for Giants. Todos os direitos reservados.</p>
                        
          </div>

          <div className="pt-4 md:pt-0">
            <Link href="https://www.instagram.com/eumateusvidal/" target="_blank">
              <p className=" p-2 cursor-pointer flex text-[#A1A1AA] ">Design by:<span className="flex ml-2 bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text">
                <img
                  className="mr-1" 
                  src="/Logo-design.svg"
                  alt="Logo Matheus Vidal"
                />
                                matheus<strong>vidal</strong></span>
              </p>
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}