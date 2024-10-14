/* eslint-disable import/no-anonymous-default-export */
import H1 from '../../atoms/typography/H1';
import NormalizedLink from '../../atoms/links/NormalizedLink';

export default function Tecnologys () {
  return (
    <>
      <section className='w-screen bg-zinc-900'>
        <div className="w-full xl:max-w-[1040px] mx-auto flex flex-col">
          <div className="max-w-[700px] mt-8 mx-auto flex flex-col">
            <div className="p-6 md:p-0 text-center mt-8">
              <H1>Pratique com questões reais em nosso<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> editor de código integrado</span> </H1>
            </div>
          </div>
          <NormalizedLink>
            <div className="flex md:flex-row flex-col w-full p-4 mt-8 mb-8 items-center justify-center gap-4">
              <img
                className="w-[50%] md:w-[30%] mb-4 max-w-[100px] hover:opacity-80"
                src="/py.png" 
                alt="python"
              />
              <img
                className="w-[50%] md:w-[30%] mb-4 max-w-[100px] hover:opacity-80"
                src="cpp.png" 
                alt="cpp"
              />
              <img
                className="w-[50%] md:w-[30%] mb-4 max-w-[100px] hover:opacity-80"
                src="/js.png" 
                alt="Javascript"
              />
            </div>
          </NormalizedLink>
        </div>
      </section>
    </>
  );
}