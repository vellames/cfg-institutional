import { ReactNode } from 'react';

export default function LargeContainer({ children }: {children: ReactNode}) {
  return (
    <section className='w-full sm:max-w-[1040px] md:mx-auto px-4'>
      {children}
    </section>
  );
}