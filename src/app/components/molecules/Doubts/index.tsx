import { useState } from 'react';
import H1 from '../../atoms/typography/H1';


export default function Doubts() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const toggleExpand = (index: any) => {
    if (index === expandedIndex) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  const commonQuestions = [
    { title: 'O que é a Code for Giants?', text: 'O Code for Giants é uma plataforma de ensino inovadora e dedicada a transformar a maneira como você aprende programação. Nosso objetivo é ensinar você a programar da maneira correta, focando no desenvolvimento de habilidades sólidas e duradouras, sem depender de atalhos. Com a Code for Giants, você vai aprofundar seu entendimento em lógica, algoritmos e estruturas de dados. Além disso, oferecemos a oportunidade de praticar com desafios baseados em entrevistas reais de grandes empresas de tecnologia. Se você está buscando não apenas aprender, mas masterizar seus conhecimentos em programação, a Code for Giants é a plataforma ideal para você.' },

    { title: 'E se eu não gostar do Code for Giants?', text: 'Entendemos que a satisfação com nossos cursos é fundamental para uma experiência de aprendizado produtiva e gratificante. Por isso, oferecemos uma garantia de reembolso total por um período de 7 dias após a sua inscrição. Caso, por qualquer motivo, você não esteja satisfeito com o conteúdo ou a metodologia do curso, você pode solicitar um reembolso integral dentro desse prazo. Queremos que você se sinta seguro e confiante em investir no seu desenvolvimento com a Code for Giants, e esta política de garantia é uma forma de assegurar que seu investimento é 100% protegido.' },
    
    { title: 'Como funciona a assinatura no Code for Giants?', text: 'A assinatura dá acesso a todos os conteúdos e atualizações enquanto ativa. Se cancelada, você perde acesso aos materiais premium, mas mantém o progresso para caso decida retornar.' },

    { title: 'Por onde começo a estudar no Code for Giants?', text: 'Se você é iniciante, recomendamos começar pelo nosso curso de programação básica, que tem 7 horas de duração e é totalmente gratuito. Este curso oferece uma sólida introdução à programação e também dá acesso a uma parte do nosso curso de estrutura de dados. Para aqueles que já têm alguma experiência, o ideal é avançar para o curso de estrutura de dados, técnicas e algoritmos, e análise assintótica. Além disso, incentivaríamos fortemente a realização dos desafios disponíveis na plataforma para consolidar o aprendizado e ganhar prática.' }
  ];

  return (
    <>
      <section className="flex w-screen">
        <div className="w-full xl:max-w-[1040px] md:p-1 mx-auto">
          <div className="md:max-w-[600px] mx-auto flex flex-col mt-20 md:mt-32">
            <div className="mx-auto md:h-[40px] p-1 border-2 border-[#C082FF] border-r-[#7967FF]
           rounded-full bg-[#000] ">
              <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text  px-4">Tem alguma dúvida?</span>
            </div>
            <div className="mt-8 text-center">
              <H1>Perguntas<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> Frequentes</span> </H1>
            </div>
          </div>

          <div className="flex md:flex-row flex-col flex-wrap items-center w-[90%] mx-auto mt-12 justify-center md:justify-between">
            {commonQuestions.map((ask, index) => {
              return (
                <div key={index} className="sm:w-[49%] w-full">
                  <div onClick={() => toggleExpand(index)} className={`${index === expandedIndex  ? 'hidden' : 'flex'} bg-no-repeat bg-contain bg-center `} style={{ backgroundImage: 'url(/bg-duvidas-1.svg)' }}>
                    <div className="w-full p-4 md:p-6 text-[0.8em]">
                      <h1><strong>{ask.title}</strong></h1>
                    </div>
                  </div>


                  <div onClick={() => toggleExpand(index)} className={`${index === expandedIndex  ? 'block' : 'hidden'}  `}>
                    <div className=' border-[0.05em] rounded-lg border-[gray]'>
                      <div className="p-2  text-[0.8em]">
                        <h1><strong>{ask.title}</strong></h1>
                        <p className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text mt-2">
                          {ask.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
            }
          </div>
        </div>
      </section>
    </>
  );
}