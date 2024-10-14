import H1 from '../../atoms/typography/H1';

export default function MeetYourTeacher() {
  return (
    <>
      <section className="flex w-screen">
        <div className="w-full xl:max-w-[1040px] flex flex-col mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:p-2 w-full mt-24 md:mt-24 ">
            <div className="w-full md:w-[50%] md:mb-0 mb-4 p-5 md:p-0 ">
              <div className="md:max-w-[230px] flex mb-8">
                <div className="mx-auto md:h-[40px] p-1 border-2 border-[#C082FF] border-r-[#7967FF]
            rounded-full bg-[#000] ">
                  <span className="bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text p-2 px-4">Conheça o seu mentor_</span>
                </div>
              </div>
              <H1>Cassiano Vellames</H1>
              <p className="mt-6 pr-1 bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text">
                Sou Bacharel em Sistemas de Informação e tenho 11 anos de experiência no setor de Tecnologia da Informação. Minha carreira internacional inclui mais de três anos de trabalho em empresas de tecnologia de renome mundial, como Uber, Epic Games, Turing e BairesDev. Além disso, participei com sucesso de processos seletivos em diversas gigantes do setor, incluindo Amazon, Google, Meta e PayPal.
              </p>
              <p className="mt-6 pr-1 bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text">
                Ao longo dessas experiências em grandes empresas de tecnologia, identifiquei um padrão: a aprovação em uma dessas organizações tende a abrir portas para oportunidades semelhantes em outras. Descobri que, com o conhecimento adequado, é possível aumentar significativamente suas chances de sucesso.
              </p>
              <p className="mt-6 pr-1 bg-gradient-to-r from-[white] to-[gray] text-transparent bg-clip-text">
                Venha aprender a programar do jeito certo comigo!
              </p>
            </div>
            <div className="p-5 md:p-1">
              <img src="/cassiano-image-min.jpeg" alt="Cassiano" className="rounded-md m-auto" width={400} height={450}/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}