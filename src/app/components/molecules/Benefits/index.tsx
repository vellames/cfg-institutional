import { RoundedIcon } from '../../atoms/Icons';
import NormalizedLink from '../../atoms/links/NormalizedLink';
import H1 from '../../atoms/typography/H1';

export default function Benefits() {
  const benefits = [
    {value: '350', text:'aulas gravadas até o momento'},
    {value: '30h', text:'de conteúdo disponíveis para você'},
    {value: '25', text:'desafios para aprender na prática'},
    {value: '7 dias', text:'de garantia para testar o curso'},
  ];
   
  return (
    <div className='w-full flex flex-col bg-zinc-900'>
      <div className="w-[70%] h-full mx-auto" >
        <div className="max-w-[600px] mx-auto flex flex-col mt-8">
          <div className="mx-auto p-1 border-2 border-[#C082FF] border-r-[#7967FF] rounded-full bg-[#000] ">
            <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text p-2 px-4">Benefícios_</span>
          </div>
          <div className="mt-8 text-center">
            <H1>Tudo o que você precisa para aprender<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> do jeito certo</span> </H1>
          </div>
        </div>
        <div className="flex md:flex-row flex-col items-center md:justify-around mt-8">
          {benefits.map((data, index) => {
            return (
              <div key={index} className="w-[130px] mb-8 flex flex-col flex-row justify-center items-center text-center">
                <div className="flex items-center justify-center">
                  <H1><span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text text-[38px] mr-1">{data.value}</span></H1>
                  <NormalizedLink>
                    <RoundedIcon />
                  </NormalizedLink>
                </div>
                <p className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text" >{data.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}