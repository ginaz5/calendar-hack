import React from "react";
import { useTranslation } from "react-i18next";
import { WeekStartsOn, WeekStartsOnValues } from "../ch/datecalc";

interface Props {
  weekStartsOn: WeekStartsOn;
  changeHandler: (v: WeekStartsOn) => void;
}

const WeekStartsOnPicker = ({ weekStartsOn, changeHandler }: Props) => {
  const { t } = useTranslation();
  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const newValue = Number(event.target.value) as WeekStartsOn;
    changeHandler(newValue);
  };

  return (
    <div className="week-start-picker">
      <h3>{t("weekStartsOn")}</h3>
      <select className="select" value={weekStartsOn} onChange={handleChange}>
        <option key="monday" value={WeekStartsOnValues.Monday}>
          {t("days.Monday")}
        </option>
        <option key="sunday" value={WeekStartsOnValues.Sunday}>
          {t("days.Sunday")}
        </option>
        <option key="saturday" value={WeekStartsOnValues.Saturday}>
          {t("days.Saturday")}
        </option>
      </select>
    </div>
  );
};

export default WeekStartsOnPicker;
