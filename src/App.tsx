import React, { useState } from "react";
import { repo } from "./ch/planrepo";
import { endOfWeek, addWeeks, isAfter } from "date-fns";
import { RacePlan } from "./ch/dategrid";
import { build, swap, swapDow } from "./ch/planbuilder";
import { CalendarGrid } from "./components/CalendarGrid";
import { toIcal } from "./ch/icalservice";
import { toCsv } from "./ch/csvService";
import { download } from "./ch/downloadservice";
import UnitsButtons from "./components/UnitsButtons";
import PlanAndDate from "./components/PlanAndDate";
import UndoButton from "./components/UndoButton";
import history from "./defy/history";
import {
  useQueryParams,
  StringParam,
  DateParam,
  NumberParam,
} from "use-query-params";
import { PlanDetailsCard } from "./components/PlanDetailsCard";
import { WeekStartsOn, WeekStartsOnValues } from "./ch/datecalc";
import WeekStartsOnPicker from "./components/WeekStartsOnPicker";
import LanguagePicker from "./components/LanguagePicker";
import { useMountEffect } from "./ch/hooks";
import { Units, PlanSummary, dayOfWeek } from "types/app";
import { getLocaleUnits } from "./ch/localize";
import { isPlanRemoved } from "./ch/config";
import { useTranslation } from "react-i18next";
import i18n, { Language, detectLanguage } from "./i18n";

const App = () => {
  const { t } = useTranslation();
  const [{ u, p, d, s, l }, setq] = useQueryParams({
    u: StringParam,
    p: StringParam,
    d: DateParam,
    s: NumberParam,
    l: StringParam,
  });
  const [selectedUnits, setSelectedUnits] = useState<Units>(
    u === "mi" || u === "km" ? u : getLocaleUnits(),
  );
  const [selectedLang, setSelectedLang] = useState<Language>(
    l === "en" || l === "zh-TW" ? l : detectLanguage(navigator.language),
  );
  var [selectedPlan, setSelectedPlan] = useState(repo.find(p || ""));
  var [racePlan, setRacePlan] = useState<RacePlan | undefined>(undefined);
  var [undoHistory, setUndoHistory] = useState([] as RacePlan[]);
  var [weekStartsOn, setWeekStartsOn] = useState<WeekStartsOn>(
    s === 0 || s === 1 || s === 6 ? s : WeekStartsOnValues.Monday,
  );
  var [planEndDate, setPlanEndDate] = useState(
    d && isAfter(d, new Date())
      ? d
      : addWeeks(endOfWeek(new Date(), { weekStartsOn: weekStartsOn }), 20),
  );

  useMountEffect(() => {
    i18n.changeLanguage(selectedLang);
    initialLoad(selectedPlan, planEndDate, selectedUnits, weekStartsOn);
  });

  const [, forceUpdate] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => {
    // listen for changes to the URL and force the app to re-render
    history.listen(() => {
      forceUpdate();
    });
  }, []);

  const getParams = (
    units: Units,
    plan: PlanSummary,
    date: Date,
    weekStartsOn: WeekStartsOn,
    lang: Language = selectedLang,
  ) => {
    return {
      u: units,
      p: plan[0],
      d: date,
      s: weekStartsOn,
      l: lang,
    };
  };

  const initialLoad = async (
    plan: PlanSummary,
    endDate: Date,
    units: Units,
    weekStartsOn: WeekStartsOn,
  ) => {
    if (isPlanRemoved(plan)) {
      setq(getParams(units, plan, endDate, weekStartsOn));
      return;
    }
    const racePlan = build(await repo.fetch(plan), endDate, weekStartsOn);
    setRacePlan(racePlan);
    setUndoHistory([...undoHistory, racePlan]);
    setq(getParams(units, plan, endDate, weekStartsOn));
  };

  const onSelectedPlanChange = async (plan: PlanSummary) => {
    setSelectedPlan(plan);
    if (isPlanRemoved(plan)) {
      setRacePlan(undefined);
      setUndoHistory([]);
      setq(getParams(selectedUnits, plan, planEndDate, weekStartsOn));
      return;
    }
    const racePlan = build(await repo.fetch(plan), planEndDate, weekStartsOn);
    setRacePlan(racePlan);
    setUndoHistory([racePlan]);
    setq(getParams(selectedUnits, plan, planEndDate, weekStartsOn));
  };

  const onSelectedEndDateChange = async (date: Date) => {
    const racePlan = build(await repo.fetch(selectedPlan), date, weekStartsOn);
    setPlanEndDate(date);
    setRacePlan(racePlan);
    setUndoHistory([racePlan]);
    setq(getParams(selectedUnits, selectedPlan, date, weekStartsOn));
  };

  const onSelectedUnitsChanged = (u: Units) => {
    setSelectedUnits(u);
    setq(getParams(u, selectedPlan, planEndDate, weekStartsOn));
  };

  const onWeekStartsOnChanged = async (v: WeekStartsOn) => {
    const racePlan = build(await repo.fetch(selectedPlan), planEndDate, v);
    setWeekStartsOn(v);
    setRacePlan(racePlan);
    setUndoHistory([racePlan]);
    setq(getParams(selectedUnits, selectedPlan, planEndDate, v));
  };

  const onLangChange = (lang: Language) => {
    setSelectedLang(lang);
    i18n.changeLanguage(lang);
    setq(getParams(selectedUnits, selectedPlan, planEndDate, weekStartsOn, lang));
  };

  function swapDates(d1: Date, d2: Date): void {
    if (racePlan) {
      const newRacePlan = swap(racePlan, d1, d2);
      setRacePlan(newRacePlan);
      setUndoHistory([...undoHistory, newRacePlan]);
    }
  }

  function doSwapDow(dow1: dayOfWeek, dow2: dayOfWeek) {
    if (racePlan) {
      const newRacePlan = swapDow(racePlan, dow1, dow2);
      setRacePlan(newRacePlan);
      setUndoHistory([...undoHistory, newRacePlan]);
    }
  }

  function downloadIcalHandler() {
    if (racePlan) {
      const eventsStr = toIcal(racePlan, selectedUnits, selectedLang);
      if (eventsStr) {
        download(eventsStr, "plan", "ics");
      }
    }
  }

  function downloadCsvHandler() {
    if (racePlan) {
      const eventsStr = toCsv(racePlan, selectedUnits, weekStartsOn, selectedLang);
      if (eventsStr) {
        download(eventsStr, "plan", "csv");
      }
    }
  }

  function undoHandler() {
    if (undoHistory?.length >= 0) {
      undoHistory.pop();
    }
    setRacePlan(undoHistory[undoHistory.length - 1]);
  }

  return (
    <>
      <PlanAndDate
        availablePlans={repo.available}
        selectedPlan={selectedPlan}
        selectedDate={planEndDate}
        dateChangeHandler={onSelectedEndDateChange}
        selectedPlanChangeHandler={onSelectedPlanChange}
        weekStartsOn={weekStartsOn}
      />
      <div className="second-toolbar">
        <LanguagePicker
          language={selectedLang}
          languageChangeHandler={onLangChange}
        />
      </div>
      {!isPlanRemoved(selectedPlan) && (
        <>
          <div className="second-toolbar">
            <div className="units">
              <UnitsButtons
                units={selectedUnits}
                unitsChangeHandler={onSelectedUnitsChanged}
              />
            </div>
          </div>
          <div className="second-toolbar">
            <button className="app-button" onClick={downloadIcalHandler}>{t("downloadIcal")}</button>
            <button className="app-button" onClick={downloadCsvHandler}>{t("downloadCsv")}</button>
            <UndoButton
              disabled={undoHistory.length <= 1}
              undoHandler={undoHandler}
            />
          </div>
          <PlanDetailsCard racePlan={racePlan} />
          <div className="second-toolbar">
            <WeekStartsOnPicker
              weekStartsOn={weekStartsOn}
              changeHandler={onWeekStartsOnChanged}
            />
          </div>
        </>
      )}
      <div className="main-ui">
        {isPlanRemoved(selectedPlan) ? (
          <div className="plan-removed-message">
            <h2>{t("planRemoved.heading")}</h2>
            <p>{t("planRemoved.p1")}</p>
            <p>{t("planRemoved.p2")}</p>
            <p>{t("planRemoved.p3")}</p>
            <p>{t("planRemoved.p4")}</p>
            <p>{t("planRemoved.p5")}</p>
            <p>{t("planRemoved.p6")}</p>
            <br/>
            <p>• Advanced Marathoning, Third Edition</p>
            <p>• Advanced Marathoning, Fourth Edition</p>
            <p>• Faster Road Racing: 5k to Half Marathon</p>
          </div>
        ) : (
          racePlan && (
            <CalendarGrid
              racePlan={racePlan}
              units={selectedUnits}
              weekStartsOn={weekStartsOn}
              swapDates={swapDates}
              swapDow={doSwapDow}
            />
          )
        )}
      </div>
    </>
  );
};

export default App;
