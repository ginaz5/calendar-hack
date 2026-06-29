import React from "react";
import { useTranslation } from "react-i18next";
import { Radio } from "./Radios";
import type { Language } from "../i18n";

interface Props {
  language: Language;
  languageChangeHandler: (lang: Language) => void;
}

const LanguagePicker = ({ language, languageChangeHandler }: Props) => {
  const { t } = useTranslation();

  const changeCb = (event: React.FormEvent<HTMLInputElement>) => {
    const newSelection = "zh-TW" === event.currentTarget.value ? "zh-TW" : "en";
    languageChangeHandler(newSelection);
  };

  return (
    <div className="units-panel" aria-label={t("languageLabel")}>
      <Radio
        id="radio-lang-en"
        name="radio-language"
        value="en"
        labelTxt="EN"
        changeCb={changeCb}
        currentValue={language}
      />
      <Radio
        id="radio-lang-zh"
        name="radio-language"
        value="zh-TW"
        labelTxt="中文"
        changeCb={changeCb}
        currentValue={language}
      />
    </div>
  );
};

export default LanguagePicker;
