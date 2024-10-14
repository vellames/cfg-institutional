import React, { useState } from 'react';
import { IoIosArrowForward } from 'react-icons/io';

export default function BurgerHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const headerData = [
    { name: 'Sobre', link: 'about' },
    { name: 'Recursos', link: 'development' },
    { name: 'Assinaturas', link: 'signature' },
    { name: 'Depoimentos', link: 'depositions' }
  ];

  const scrollToSection = (section :string) => {
    const sectionId = document.getElementById(section);
    if (sectionId) {
      sectionId.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative xl:hidden flex flex-row justify-between items-center px-2 border-b-[0.05em] border-b-[#A1A1AA]">
      <div onClick={() => scrollToSection('about')} className=''>
        <img
          className='sm:flex hidden'
          src="/Logo-CFG.svg" 
          alt="Logo Code for Giants"
        />

        <img
          className='sm:hidden'
          src="/Logo-CFG-small.svg"
          alt="Logo Code for Giants"
        />
      </div>
      <div className='flex items-center'>
        <button onClick={() => scrollToSection('signature')} className="h-[40px] w-[150px] flex justify-center items-center rounded bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-[14px]">
          ASSINAR AGORA <IoIosArrowForward className="ml-1 text-[#FFF]" />
        </button>
        <button
          className="text-[white] m-5 hover:text-[#7967FF] focus:outline-none focus:text-[#7967FF]"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="h-6 w-6 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19 12a1 1 0 0 1-1 1H6a1 1 0 1 1 0-2h12a1 1 0 0 1 1 1zM5 11a1 1 0 0 0-1 1c0 .265.105.52.293.707l4 4a1 1 0 0 0 1.414-1.414L6.414 12l3.293-3.293A1 1 0 1 0 9.293 7.707l-4 4A1 1 0 0 0 5 11z"
              />
            ) : (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4 6a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zM5 11a1 1 0 0 1 0-2h14a1 1 0 1 1 0 2H5zm14 3H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z"
              />
            )}
          </svg>
          {isOpen && (
            <div className="absolute right-0 top-12 mt-2 w-56 shadow-lg rounded-lg">
              <ul className="text-left bg-[#09090B] py-1">
                {headerData.map((itens, index) => {
                  return (
                    <li key={index} onClick={() => scrollToSection(itens.link)} className=" block px-4 py-2 text-[#C082FF] hover:text-[#000] hover:bg-gray-300">
                      {itens.name}
                    </li>
                  );
                })
                }
              </ul>
            </div>
          )}
        </button>
      </div>


    </div>
  );
}