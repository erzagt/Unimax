import type { Metadata } from "next";
import { site } from "@content/site";
import { Container, Heading } from "@/components/ui";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: `Политика конфиденциальности — ${site.name}`,
  description: `Как ${site.name} собирает, хранит и использует персональные данные.`,
};

/**
 * ЧЕРНОВИК политики. Перед запуском продаж проверить у юриста
 * и заполнить реквизиты оператора ([ВСТАВИТЬ: …]).
 */
function Placeholder({ children }: { children: string }) {
  return <mark className="rounded bg-ec px-1 text-ec-ink">{children}</mark>;
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="py-section lg:py-section-lg">
        <Container className="max-w-[760px]">
          <Heading as="h1" title="Политика" italic="конфиденциальности." className="text-4xl sm:text-5xl" />
          <p className="mt-3 text-sm text-muted">
            Редакция от <Placeholder>[ВСТАВИТЬ: дата]</Placeholder>
          </p>

          <div className="mt-10 flex flex-col gap-8 text-[15px] leading-relaxed text-ink [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:text-muted">
            <section>
              <h2>1. Кто обрабатывает данные</h2>
              <p className="mt-3">
                Оператор персональных данных — <Placeholder>[ВСТАВИТЬ: ФИО / ИП, ИИН или БИН]</Placeholder> (далее —{" "}
                {site.name}). Обработка ведётся в соответствии с Законом Республики Казахстан «О персональных
                данных и их защите».
              </p>
            </section>

            <section>
              <h2>2. Какие данные мы собираем</h2>
              <ul className="mt-3">
                <li>из формы заявки: имя, класс, телефон или Telegram, страна, в которую хотите поступать;</li>
                <li>при регистрации в личном кабинете: email, имя, класс;</li>
                <li>технические данные: IP-адрес (в зашифрованном виде — для защиты от спама).</li>
              </ul>
            </section>

            <section>
              <h2>3. Зачем</h2>
              <ul className="mt-3">
                <li>связаться по заявке, прислать анкету и диагностический тест;</li>
                <li>провести отбор и обучение, отправлять отчёты о прогрессе родителям;</li>
                <li>обеспечить вход в личный кабинет и защиту сайта от спама.</li>
              </ul>
              <p className="mt-3">Мы не продаём данные и не передаём их третьим лицам для рекламы.</p>
            </section>

            <section>
              <h2>4. Несовершеннолетние</h2>
              <p className="mt-3">
                Если вам нет 18 лет, заявку можно отправить только с согласия родителя или законного
                представителя — это подтверждается отметкой в форме.
              </p>
            </section>

            <section>
              <h2>5. Где хранятся данные</h2>
              <p className="mt-3">
                Данные хранятся в защищённой базе данных (Supabase, серверы в Европейском союзе), сайт размещён на
                Vercel. Доступ к заявкам есть только у администраторов {site.name}.
              </p>
            </section>

            <section>
              <h2>6. Сколько храним</h2>
              <p className="mt-3">
                Пока это нужно для целей выше, но не дольше <Placeholder>[ВСТАВИТЬ: срок]</Placeholder> после последнего
                обращения, если закон не требует иного.
              </p>
            </section>

            <section>
              <h2>7. Ваши права</h2>
              <p className="mt-3">
                Вы можете узнать, какие данные о вас хранятся, исправить их или попросить удалить. Напишите нам в
                Telegram {site.contacts.telegramHandle} или WhatsApp {site.contacts.phoneDisplay}.
              </p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
