import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  BootcampApply,
  BootcampFaq,
  BootcampFit,
  BootcampFormat,
  BootcampFounder,
  BootcampHero,
  BootcampPrice,
  BootcampProgram,
} from "@/components/bootcamp/BootcampSections";
import { BootcampForm } from "@/components/bootcamp/BootcampForm";

/**
 * Главная = лендинг буткэмпа.
 * Онлайн-версия (Hero с пазлом, курсы, инструменты, наставники) осталась
 * в src/components/sections/* и content/* — её можно вернуть отдельной страницей.
 */
export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Перейти к содержанию
      </a>
      <Navbar />
      <main id="main">
        <BootcampHero />
        <BootcampFit />
        <BootcampProgram />
        <BootcampFormat />
        <BootcampFounder />
        <BootcampPrice />
        <BootcampFaq />
        <BootcampApply form={<BootcampForm />} />
      </main>
      <Footer />
    </>
  );
}
