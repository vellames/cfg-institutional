import type { Metadata } from 'next';
import ComingSoonTemplate from '@/app/components/templates/coming-soon/index';

export const metadata: Metadata = {
  title: 'Code for Giants | Voltamos em Breve',
  description: 'Estamos preparando algo incrível. Voltamos em breve!',
};

export default function Home() {
  return <ComingSoonTemplate />;
}
