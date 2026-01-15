import { IoIosArrowForward } from 'react-icons/io';
import { CheckIcon } from '../../atoms/Icons';
import H1 from '../../atoms/typography/H1';
import NormalizedLink from '../../atoms/links/NormalizedLink';

export default function Signature() {
  return (
    <>
      <section id="signature" className='w-screen md:h-[650px] bg-gradient-to-r from-[#C082FF] to-[#7967FF]'>
        <div className="flex bg-no-repeat md:mt-4 md:mb-4 bg-cover " style={{ backgroundImage: 'url(/bg-section-price.svg)' }}>
          <div className="w-full xl:max-w-[1040px] flex flex-col justify-center items-center m-auto">
            <div className="mx-auto h-[40px] p-1 mt-12 border-2 border-1
           rounded-full bg-[#fff]">
              <span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text p-2 px-4">Assinatura_</span>
            </div>
            <H1>Comece a aprender agora</H1>
            <div className="flex flex-col md:flex-row mb-12 mt-8">
              {/* CARDS */}
              <div className="h-[400px] p-4 mb-8 md:mb-0 rounded text-[#000] w-[350px] mt-6 md:rounded-l-md border-[0.05em] border-[#000] bg-[#fff]">
                <p className="mt-2 mb-4">Gratuíto</p>
                <H1>R$0<small className="text-[14px] font-normal"> /grátis</small></H1>
                <p className="mt-2">Comece agora sem pagar nenhum centavo</p>
                <NormalizedLink>
                  <button className="mx-auto mt-2 flex items-center h-[53px] hover:h-[55px] w-[98%] hover:w-full justify-center border-2 border-[#C082FF] border-r-[#7967FF] rounded mt-6 mb-4 p-2">
                    <span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text flex">CRIAR CONTA GRATUITA <IoIosArrowForward className="h-6 ml-2 text-[#7967FF]" /></span>
                  </button>
                </NormalizedLink>

                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">Acesso a mais de 10 horas de conteúdo gratuito</span></p>
                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">Acesso a 25 desafios gratuitos</span></p>
              </div>
              

              <div className="h-[460px] flex flex-col p-4 w-[350px] rounded border-[0.05em] border-[#000] bg-[#fff] text-[#000]">
                <p className="mt-2 mb-4">Plano Anual</p>
                <H1>R$799<small className="text-[14px] font-normal"> /anual</small></H1>
                <p className="mt-2 mb-4 text-[#9902fa]">Desconto de R$88 por ano</p>
                <p className="mt-2">Escolha a assinatura que melhor se adapta aos seus objetivos de longo prazo</p>
                <NormalizedLink baseUrl='https://app.codeforgiants.com/br/offers'>
                  <button className="mt-2 mx-auto h-[53px] hover:h-[55px] flex justify-center items-center w-[98%] hover:w-full rounded bg-gradient-to-r from-[#C082FF] to-[#7967FF] mt-6 mb-4 p-2">
                    <span className="text-[#fff] flex">ASSINE AGORA <IoIosArrowForward className="h-6 ml-2 text-[#fff]" /></span>
                  </button>
                </NormalizedLink>
                {/* <p className="flex mt-2"><CheckIcon /> <span className="pl-1"><strong>1 sessão de mentoria por uma hora</strong></span></p> */}
                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">1 ANO DE ACESSO ao Code For Giants</span></p>
                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">Acesso a todas as aulas gravadas</span></p>
                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">Acesso a todos os desafios</span></p>
              </div>

              <div className="h-[400px] p-4 mb-8 md:mb-0 text-[#000] w-[350px] mt-6 rounded md:rounded-r-md border-[0.05em] border-[#000] bg-[#fff]">
                <p className="mt-2 mb-4">Plano Mensal</p>
                <H1>R$89<small className="text-[14px] font-normal"> /mensal</small></H1>
                <p className="mt-2">Escolha a assinatura que melhor se adapta aos seus objetivos de longo prazo</p>
                <NormalizedLink baseUrl='https://app.codeforgiants.com/br/offers'>
                  <button className="mx-auto mt-2 flex items-center h-[53px] hover:h-[55px] w-[98%] hover:w-full justify-center border-2 border-[#C082FF] border-r-[#7967FF] rounded mt-6 mb-4 p-2">
                    <span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text flex">ASSINE AGORA <IoIosArrowForward className="h-6 ml-2 text-[#7967FF]" /></span>
                  </button>
                </NormalizedLink>

                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">1 MÊS DE ACESSO ao Code For Giants</span></p>
                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">Acesso a todas as aulas gravadas</span></p>
                <p className="flex mt-2"><CheckIcon /> <span className="pl-1">Acesso a todos os desafios</span></p>
              </div>
            </div>
          </div>

        </div>

      </section>
    </>
  );
}