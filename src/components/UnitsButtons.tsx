import React from "react";
import { useTranslation } from "react-i18next";
import { IconContext } from "react-icons";
import { Radio } from "./Radios";
import { Units } from "types/app";

interface Props {
  units: Units;
  unitsChangeHandler: (u: Units) => void;
}

const UnitsButtons = ({ units, unitsChangeHandler }: Props) => {
  const { t } = useTranslation();
  const changeCb = (event: React.FormEvent<HTMLInputElement>) => {
    const newSelection = "mi" === event.currentTarget.value ? "mi" : "km";
    unitsChangeHandler(newSelection);
  };

  return (
    <IconContext.Provider value={{}}>
      <div className="units-panel">
        <Radio
          id="radio-mi"
          name="radio-units"
          value="mi"
          labelTxt={t("units.mi")}
          changeCb={changeCb}
          currentValue={units}
        />
        <Radio
          id="radio-km"
          name="radio-units"
          value="km"
          labelTxt={t("units.km")}
          changeCb={changeCb}
          currentValue={units}
        />
      </div>
    </IconContext.Provider>
  );
};

export default UnitsButtons;
