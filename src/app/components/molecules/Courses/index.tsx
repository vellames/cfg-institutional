import H2 from '../../atoms/typography/H2';
import NormalizedLink from '../../atoms/links/NormalizedLink';

export default function Courses () {
  return (
    <>
      <section className='w-screen bg-no-repeat bg-cover bg-center' style={{ backgroundImage: 'url(/bg-section-1.1.svg)' }}>
        <div className="w-full xl:max-w-[1040px] mx-auto flex flex-col">
          <div className="max-w-[700px] mt-16 mx-auto flex flex-col">
            <div className="mx-auto h-[40px] p-1 border-2 border-[#C082FF] border-r-[#7967FF] rounded-full bg-[#000] ">
              <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text p-2">Nossos Cursos_</span>
            </div>
            <div className="p-6 md:p-0 text-center mt-8">
              <H2>Aprenda o que realmente importa<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> para ser um dev diferenciado</span> </H2>
            </div>
          </div>
          <div className="flex md:flex-row flex-col md:mt-24 mb-24 items-center justify-center gap-3">
            <NormalizedLink>
              <section className='bg-gray-900 hover:bg-gray-800 border border-purple-700 px-8 py-6 rounded-lg'>
                <H2>GO</H2>
              </section>
            </NormalizedLink>
            
            <NormalizedLink>
              <section className='bg-gray-900 hover:bg-gray-800 border border-purple-700 px-8 py-6 rounded-lg'>
                <H2>Algoritmos</H2>
              </section>
            </NormalizedLink>

            <NormalizedLink>
              <section className='bg-gray-900 hover:bg-gray-800 border border-purple-700 px-8 py-6 rounded-lg'>
                <H2>Estrutura de Dados</H2>
              </section>
            </NormalizedLink>

            <NormalizedLink>
              <section className='bg-gray-900 hover:bg-gray-800 border border-purple-700 px-8 py-6 rounded-lg'>
                <H2>Big O</H2>
              </section>
            </NormalizedLink>
          </div>
        </div>
      </section>
    </>
  );
}