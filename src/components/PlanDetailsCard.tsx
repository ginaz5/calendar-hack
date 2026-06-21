import { useTranslation } from "react-i18next";
import { RacePlan } from "../ch/dategrid";
import { translatePlanDescription } from "../ch/planI18n";
import type { Language } from "../i18n";

interface Props {
  racePlan: RacePlan | undefined;
}

export const PlanDetailsCard = ({ racePlan }: Props) => {
  const { t, i18n } = useTranslation();
  const description = racePlan
    ? translatePlanDescription(
        racePlan.planId,
        racePlan.description,
        i18n.language as Language,
      )
    : "";
  return (
    <div className="plan-details">
      <div className="plan-details-content">
        <p>{description}</p>
        <p>
          <a href={racePlan?.sourceUrl}>{t("source")}</a>
        </p>
      </div>
    </div>
  );
};
