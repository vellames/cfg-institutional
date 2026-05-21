import Link from 'next/link';
import H1 from '../../atoms/typography/H1';

export default function ComingSoonTemplate(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-[#0a0a0a] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, #C082FF44 0%, transparent 50%), radial-gradient(circle at 80% 80%, #7967FF33 0%, transparent 40%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        <img
          src="/Logo-CFG.svg"
          alt="Logo Code for Giants"
          className="mb-12"
        />

        <span className="mb-6 px-4 py-1 rounded-full border border-[#C082FF66] bg-[#C082FF15] text-sm text-[#C082FF]">
          Em manutenção
        </span>

        <H1 className="text-3xl md:text-5xl mb-4">
          Voltamos{' '}
          <span className="bg-gradient-to-r from-[#C082FF] to-[#7967FF] text-transparent bg-clip-text">
            em breve
          </span>
        </H1>

        <p className="text-[#A1A1AA] text-base md:text-lg mb-8 leading-relaxed">
          Estamos trabalhando em melhorias para você. Acompanhe nossas novidades
          pelo Instagram.
        </p>

        <Link
          href="https://www.instagram.com/codeforgiants/"
          target="_blank"
          className="text-[#A1A1AA] hover:text-[#C082FF] transition-colors text-sm"
        >
          @codeforgiants
        </Link>
      </div>

      <p className="absolute bottom-6 text-[#c182ff79] text-sm">
        © {new Date().getFullYear()} Code for Giants. Todos os direitos reservados.
      </p>
    </div>
  );
}
