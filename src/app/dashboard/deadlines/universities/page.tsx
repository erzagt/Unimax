import type { Metadata } from "next";
import { FULL_NEED_UNIVERSITIES } from "@content/admissions";
import { Card } from "@/components/ui";
import { AdmissionsNav, CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import { UniversityFinder } from "@/components/cabinet/UniversityFinder";

export const metadata: Metadata = {
  title: "Вузы с полной финпомощью — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function UniversitiesPage() {
  return (
    <CabinetFrame
      active="deadlines"
      next="/dashboard/deadlines/universities"
      render={() => (
        <>
          <PageTitle
            title="Вузы с полной"
            italic="финпомощью."
            text={`${FULL_NEED_UNIVERSITIES.length} вузов, которые закрывают полную финансовую потребность принятых студентов (meet full need). Это не значит «бесплатно для всех»: размер помощи считают по документам семьи.`}
          />
          <AdmissionsNav active="universities" />
          <Card padding="sm" className="mt-6 text-sm leading-relaxed text-muted">
            Условия для иностранных студентов у вузов разные и меняются каждый год: где-то поступление зависит от
            запроса на помощь (need-aware), где-то семья всё равно платит фиксированную часть. Перед подачей проверь
            раздел Financial Aid на сайте вуза — или спроси наставника.
          </Card>
          <div className="mt-8">
            <UniversityFinder universities={FULL_NEED_UNIVERSITIES} />
          </div>
        </>
      )}
    />
  );
}
