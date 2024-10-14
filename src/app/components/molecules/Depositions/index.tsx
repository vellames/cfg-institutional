
import H1 from '../../atoms/typography/H1';

export default function Depositions () {
  const depoiments = [
    { depoiment: '"Conheci o Code for Giants na terceira vez que estudei algoritmos e estruturas de dados, nas duas primeiras tive dificuldade e parei no meio. Em 2023, perdi na última etapa de um processo seletivo que era desafio de código. Me faltou uma plataforma direcionada e com explicações mais simples para focar realmente em entender a lógica por trás do código e praticar. Segui os exercícios e esse ano passei nas etapas de desafio de código e em entrevistas técnicas com perguntas teóricas de estruturas de dados. Vou começar num novo emprego em Março!"', author: 'João Pedro' },
    { depoiment: '"Hj pela manhã resolvi iniciar o curso em ordem. Estou gostando muito, vc tem uma didática muito boa e é bem objetivo.\nOs videos tbm não são longos, o que é muito bom. Nunca consegui terminar treinando com aulas gigantes. Agora estou botando a mão no código, assisto a aula e tento implementar logo em seguida"', author: 'Pedro Lopes' },
    { depoiment: '"Eu comprei o curso com o intuito de melhorar em algoritmos, porque estava com bastante dificuldade em entender os principais conceitos de algoritmos e estrutura de dados, mas agora com essas aulas de estrutura de dados ajuda bastante a pensar em soluções, com certeza vai me ajudar muito a avançar e conseguir aquela vaga na gringa!"', author: 'Gabriel Palhares' },
    { depoiment: '"Este curso tem uma abordagem didática simples e fácil de entender, explicando a funcionalidade do código linha por linha. A voz é tranquila e passiva, não há pressa na explicação. Sinceramente, considero este o melhor curso que já fiz sobre lógica e estrutura de dados. Anteriormente, comprei um curso que prometia ensinar lógica, mas foi uma experiência terrível. Os vídeos eram antigos do YouTube e a explicação era extremamente rápida e confusa."', author: 'Gleidiane Silva' },
  ];

  return (
    <>
      <section id="depositions" className='w-screen flex flex-col bg-no-repeat bg-cover' style={{ backgroundImage: 'url(/bg-section-5.svg)' }}>
        <div className="w-full xl:max-w-[1040px] mx-auto flex flex-col">
          {/* SEPARAR EM COMPONENTE E REAPROVEITAR NOS OUTROS */}
          <div className="md:w-[600px] mx-auto flex flex-col mt-[100px]">
            <div className="mx-auto h-[40px] p-1 border-2 border-[#C082FF] border-r-[#7967FF]
           rounded-full bg-[#000] ">
              <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text p-2 px-4">Depoimentos_</span>
            </div>
            <div className="mt-8 text-center">
              <H1>O que a galera está falando sobre o<span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text"> Code For Giants</span> </H1>
            </div>
          </div>

          {/* CARD DEPOIMENTOS */}
          <div className="flex flex-wrap mt-8 justify-between w-full">
            {depoiments.map((depoiment, index) => {
              return (
                <div key={index} className="p-5 w-[90%] md:w-[48%] mx-auto mt-8 bg-[#1E1E1E] rounded-lg border-[0.05em] border-[#A1A1AA] text-[#A1A1AA]">
                  <div>
                    <img src="/stars.svg" alt="" />
                  </div>
                  <div>
                    <p>
                      {depoiment.depoiment}
                    </p>
                  </div>
                  <div className="w-full justify-end">
                    <h1 className="text-[#fff]">{depoiment.author}</h1>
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