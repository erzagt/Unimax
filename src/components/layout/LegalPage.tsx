import type { ReactNode } from "react";
import { Container, Heading } from "@/components/ui";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Каркас текстовых страниц (политика, условия): заголовок, дата редакции, разделы. */
export function LegalPage({
  title,
  italic,
  updated,
  lead,
  children,
}: {
  title: string;
  italic: string;
  updated: string;
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="py-section lg:py-section-lg">
        <Container className="max-w-[760px]">
          <Heading as="h1" title={title} italic={italic} className="text-3xl break-words min-[400px]:text-4xl sm:text-5xl" />
          <p className="mt-3 text-sm text-muted">Редакция от {updated}</p>
          <p className="mt-8 text-[17px] leading-relaxed text-ink">{lead}</p>
          <div className="mt-10 flex flex-col gap-8 text-[15px] leading-relaxed text-ink [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_p]:text-muted [&_ul]:mt-3 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:text-muted">
            {children}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
