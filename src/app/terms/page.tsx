import type { Metadata } from "next";
import Link from "next/link";
import { bootcamp } from "@content/bootcamp";
import { site } from "@content/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: `Условия участия — ${site.name}`,
  description: `Правила онлайн-буткэмпа ${site.name}: расписание, оплата, посещение.`,
};

const money = new Intl.NumberFormat("ru-RU");
const { contacts } = site;

/** Положение о буткэмпе простыми словами. Цена, даты и правила — из content/bootcamp.ts. */
export default function TermsPage() {
  const { price } = bootcamp;
  return (
    <LegalPage
      title="Условия"
      italic="участия."
      updated="9 декабря 2026 г."
      lead={
        <>
          Здесь собраны правила онлайн-буткэмпа {site.name}. Записываясь, ученик и родитель соглашаются с ними. Если
          что-то непонятно — спросите до оплаты, мы всё объясним.
        </>
      }
    >
      <section>
        <h2>1. Что это за программа</h2>
        <ul>
          <li>Онлайн-буткэмп на 3 месяца, старт — {bootcamp.start}. Уроки в {bootcamp.online}.</li>
          <li>3 урока в неделю: понедельник, среда, пятница, 19:00–20:30 по времени Астаны.</li>
          <li>Январь — SAT, февраль — эссе, март — внеклассные активности и свой проект.</li>
          <li>Пробники в формате SAT, курсы, домашние задания и словарь — в личном кабинете на сайте.</li>
          <li>В группе — до {bootcamp.seatsMax} человек.</li>
        </ul>
      </section>

      <section>
        <h2>2. Стоимость и оплата</h2>
        <ul>
          <li>
            Участие стоит {money.format(price.amount)} ₸ {price.period}. {price.installments}
          </li>
          <li>Место в группе закрепляется после оплаты, тогда же открываем доступ к учебным разделам кабинета.</li>
          <li>{price.note}</li>
          <li>Возврат оплаты {price.refund}.</li>
        </ul>
      </section>

      <section>
        <h2>3. Посещение</h2>
        <ul>
          <li>Приходить на уроки вовремя и делать домашние задания — основа программы.</li>
          <li>Если не получается прийти, предупредите заранее.</li>
          <li>2 пропуска без уважительной причины — исключение из буткэмпа: темп высокий, и группа идёт вместе.</li>
          <li>Если урок переносится с нашей стороны, мы предупредим заранее и проведём его в другое время.</li>
        </ul>
      </section>

      <section>
        <h2>4. Что мы обещаем — и чего не обещаем</h2>
        <ul>
          <li>Проводим все занятия по программе, проверяем работы и даём обратную связь.</li>
          <li>Отправляем родителям отчёт о прогрессе в начале, середине и конце курса.</li>
          <li>
            Мы не гарантируем конкретный балл SAT или поступление в определённый вуз: результат зависит от многих
            вещей, в том числе от работы самого ученика.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Честная работа</h2>
        <ul>
          <li>Эссе и задания ученик пишет сам. Текст, написанный ИИ или другим человеком, сдавать нельзя.</li>
          <li>Наставники дают обратную связь, но не переписывают эссе за ученика.</li>
          <li>На уроках и в чатах группы — уважение друг к другу.</li>
        </ul>
      </section>

      <section>
        <h2>6. Материалы</h2>
        <p>
          Материалы курса, пробники и задания — только для личной учёбы. Пожалуйста, не публикуйте и не передавайте их
          другим.
        </p>
      </section>

      <section>
        <h2>7. Данные и связь</h2>
        <p>
          Как мы обращаемся с данными, описано в{" "}
          <Link href="/privacy" className="text-ink underline underline-offset-4">
            политике конфиденциальности
          </Link>
          . По любым вопросам: Telegram{" "}
          <a href={contacts.telegramHref} className="text-ink underline underline-offset-4">
            {contacts.telegramHandle}
          </a>{" "}
          или WhatsApp {contacts.phoneDisplay}.
        </p>
      </section>
    </LegalPage>
  );
}
