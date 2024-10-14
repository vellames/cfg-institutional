'use client';

import About from '../../molecules/Fundaments';
import Tecnologys from '../../molecules/Tecnologys';
import Benefits from '../../molecules/Benefits';
import Development from '../../molecules/Development';
import Signature from '../../molecules/Signature';
import Depositions from '../../molecules/Depositions';
import MeetYourTeacher from '../../molecules/MeetYourTeacher';
import Doubts from '../../molecules/Doubts';
import ContactUs from '../../molecules/ContactUs';
import Footer from '../../organism/Footer';
import { useEffect } from 'react';
import BurgerHeader from '../../organism/Header/burgerHeader';
import Header from '../../organism/Header';
import Courses from '../../molecules/Courses';

export default function IndexTemplate(): JSX.Element {
  const scrollToSection = (section: string) => {
    const sectionId = document.getElementById(section);
    if (sectionId) {
      sectionId.scrollIntoView({ behavior: 'smooth' });
    }
  };
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      setTimeout(() => {
        const id = window.location.hash.substring(1);
        scrollToSection(id);
      }, 350);
    }
  }, []);

  return (
    <div className="overflow-x-hidden flex flex-col w-screen p-1 justify-between">
      <Header />
      <BurgerHeader />

      <About />
      <Courses />
      <Benefits />
      <Tecnologys />
      <Development />      
      <Signature />
      <Depositions />
      <MeetYourTeacher />
      <Doubts />
      <ContactUs />
      <Footer />
    </div>
  );
}
