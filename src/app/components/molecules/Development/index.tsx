/* eslint-disable func-style */

import { BalloonIcon, BinaryIcon, CodeGlassIcon, CodeIcon, ComputerIcon, GlobeIcon, GraficArrowIcon, MoneyIcon, RocketIcon, TargetIcon } from '../../atoms/Icons';
import LargeContainer from '../../atoms/containers/LargeContainer';
import H1 from '../../atoms/typography/H1';

export default function Development() {

  const content = [
    { title: 'Aprendizado', text: 'Aprenda com um conteúdo sempre atualizado', icon: <BalloonIcon /> },
    { title: 'Clareza', text: 'Aprenda do jeito certo, sem se sentir perdido', icon: <TargetIcon /> },
    { title: 'Crescimento', text: 'Cresça na área de programação', icon: <GraficArrowIcon /> },
    { title: 'Oportunidades', text: 'Aumente as suas chances de passar em uma Big Tech', icon: <RocketIcon /> },
    { title: 'Gringa', text: 'Aumente as suas chances de conquistar vagas na gringa', icon: <GlobeIcon /> },
    { title: 'Escala', text: 'Conquiste salários altos no mercado', icon: <MoneyIcon /> },
  ];

  return (
    <>
      <section id="development" className='pb-12 w-screen flex flex-col bg-no-repeat bg-cover bg-center' style={{ backgroundImage: 'url(/bg-section-3.svg)' }}>
        <LargeContainer>
          <div className="max-w-[600px] p-4 md:p-0 mx-auto flex flex-col mt-8 md:mt-[100px]">
            <div className="mx-auto p-1 border-2 border-[#C082FF] border-r-[#7967FF] rounded-full bg-[#000] ">
              <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text p-2">Desenvolvimento_</span>
            </div>
            <div className="my-8 text-center">
              <H1>A Code For Giants é para todos os<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> Devs que buscam subir de nível</span> </H1>
            </div>
          </div>

          <div className='grid md:grid-cols-3 sm:grid-cols-1 gap-10 p-14 border-violet-500 border rounded-lg'>
            {content.map((developments, index) => {
              return (
                <div key={index} className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text">
                  <div>
                    <span className="flex gap-2 mb-3 text-14 font-bold"> {developments.icon} {developments.title}</span>
                    <p className="text-12" >{developments.text}</p>
                  </div>
                </div>
              );
            })
            }
          </div>
        </LargeContainer>

        <Cards />
      </section>
    </>
  );
}

function Cards() {
  return (
    <section className='flex flex-col justify-center mt-12 gap-12'>
      <LargeContainer>
        <div className='rounded-lg border border-violet-500 bg-zinc-900 bg-opacity-60'>
          <div className='flex flex-col-reverse sm:flex-row'>
            <img src="card-1.png" className='rounded-lg w-full sm:w-[40%]'/>
            <div className="m-auto mx-24 py-8">
              <div className='flex justify-center sm:justify-start m-8 sm:m-1'>
                <ComputerIcon />
              </div>
              <H1 className='mt-2'>Aprenda onde e<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> quando quiser</span> </H1>
              <p className="bg-gradient-to-r mt-2 from-[white] to-[gray] text-transparent bg-clip-text">
              As aulas disponibilizadas na plataforma são gravadas para que você consiga assistir no seu tempo, onde e quando quiser.
              </p>
            </div>
          </div>
        </div>
      </LargeContainer>
      

      <LargeContainer>
        <div className='rounded-lg border border-violet-500 bg-zinc-900 bg-opacity-60'>
          <div className='flex flex-col sm:flex-row'>
            <div className="m-auto mx-24 py-8">
              <div className='flex justify-center sm:justify-start m-8 sm:m-1'>
                <CodeIcon />
              </div>
              <H1 className='mt-2'>Desafios de Big Tech<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> para você praticar</span> </H1>
              <p className="bg-gradient-to-r mt-2 from-[white] to-[gray] text-transparent bg-clip-text">
              Você vai ter acesso a uma série de desafios.
              </p>
            </div>
            <img src="card-2.png" className='rounded-lg w-full sm:w-[40%]'/>
          </div>
        </div>
      </LargeContainer>

      <LargeContainer>
        <div className='rounded-lg border border-violet-500 bg-zinc-900 bg-opacity-60'>
          <div className='flex flex-col-reverse sm:flex-row'>
            <img src="card-3.png" className='rounded-lg w-full sm:w-[40%]'/>
            <div className="m-auto mx-24 py-8">
              <div className='flex justify-center sm:justify-start m-8 sm:m-1'>
                <CodeGlassIcon />
              </div>
              <H1 className='mt-2'>Acompanhe todo<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> o seu progresso</span> </H1>
              <p className="bg-gradient-to-r mt-2 from-[white] to-[gray] text-transparent bg-clip-text">
                Veja em tempo real o desenvolvimento do seu progresso na plataforma.
              </p>
            </div>
          </div>
        </div>
      </LargeContainer>

      <LargeContainer>
        <div className='rounded-lg border border-violet-500 bg-zinc-900 bg-opacity-60'>
          <div className='flex flex-col sm:flex-row'>
            <div className="m-auto mx-24 py-8">
              <div className='flex justify-center sm:justify-start m-8 sm:m-1'>
                <BinaryIcon />
              </div>
              <H1 className='mt-2'>Deixe de ser um fazedor de código e<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> vire um resolvedor de problemas!</span> </H1>
              <p className="bg-gradient-to-r mt-2 from-[white] to-[gray] text-transparent bg-clip-text">
                Aqui você encontra todos os fundamentos que você precisa para subir de nível.
              </p>
            </div>
            <img src="card-4.png" className='rounded-lg w-full sm:w-[40%]'/>
          </div>
        </div>
      </LargeContainer>

    </section>
  );
}
