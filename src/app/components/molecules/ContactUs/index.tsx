import Link from 'next/link';
import { MessageIcon } from '../../atoms/Icons';
import H1 from '../../atoms/typography/H1';
import { SiDiscord } from 'react-icons/si';

export default function ContactUs() {

  return (
    <>
      <section className="flex w-screen">
        <div className="w-[1040px] mt-8 md:mt-32 mx-auto">
          <div className='w-full h-[300px] flex flex-col bg-no-repeat bg-contain bg-bottom' style={{ backgroundImage: `url(/${typeof window !== 'undefined' && window.innerWidth <= 768 ? 'bg-contact-us-mobile.svg' : 'bg-contact-us.svg'})` }}>
            <div className="md:w-[50%] mt-16 text-[0.6em] md:text-base mx-auto">
              <h1 className="text-[#A1A1AA] text-center">FALE COM O NOSSO <br /> SUPORTE AGORA MESMO.</h1>
              <div className="w-full mx-auto  flex flex-col">
                <div className="mt-8 text-center">
                  <H1>Ficou com<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> alguma dúvida?</span> </H1>
                </div>
                <Link href="https://wa.me/553198977981" target="_blank">
                  <button className="mx-auto w-[75%] hover:w-[78%] h-[40px] hover:h-[43px] md:h-[60px] hover:h-[65px] mt-8 px-6 flex items-center justify-center rounded bg-[#29E0A9]">
                    <MessageIcon />
                    <span className="ml-2 text-[#000]">CHAMAR NO WHATSAPP</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Link href="https://discord.gg/DeHTqfv7ds" target="_blank">
        <button className="mx-auto w-[full] p-4 mt-12 md:w-[40%] hover:w-[43%] h-[45px] hover:h-[48px] md:h-[60px] hover:h-[65px] flex items-center justify-center rounded bg-[#566AF7]">
          <SiDiscord size={30} />
          <span className="ml-2 text-[#fff] ">JUNTE-SE AO NOSSO DISCORD</span>
        </button>
      </Link>
    </>
  );
}