import React from "react";
import { useTranslation } from "react-i18next";
import { render } from "../ch/rendering";
import { Dateline } from "./Dateline";
import { useDrag, DragSourceMonitor } from "react-dnd";
import { ItemTypes } from "../ch/ItemTypes";
import { DragHandle } from "./DragHandle";
import { DayDetails, Units } from "types/app";
import type { Language } from "../i18n";

interface Props {
  dayDetails: DayDetails;
  date: Date;
  units: Units;
  swap: (d1: Date, d2: Date) => void;
}

function renderDesc(
  dayDetails: DayDetails,
  from: Units,
  to: Units,
  lang: Language,
): React.ReactElement {
  let [title, desc] = render(dayDetails, from, to, lang);
  // Only render the description if it differs from the title
  // In the ical file we always render both and we automatically render the description using the same text as title if description is empty
  desc = title.replace(/\s/g, "") === desc.replace(/\s/g, "") ? "" : desc;
  return (
    <>
      <p>
        <span className="workout-title">{title}</span>
      </p>
      {desc && 
        <p>
          <span className="workout-description">{desc}</span>
        </p>
      }
    </>
  );
}

export const WorkoutCard = ({ dayDetails, date, units }: Props) => {
  const { i18n } = useTranslation();
  const lang = i18n.language as Language;
  const [{ isDragging }, drag, preview] = useDrag({
    type: ItemTypes.DAY,
    item: { date: date, dayDetails: dayDetails, units: units },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
      canDrag: dayDetails !== undefined,
    }),
    end: (item: { date: Date } | undefined, monitor: DragSourceMonitor) => {
      const dropResult = monitor.getDropResult();
      if (item && dropResult) {
      }
    },
  });

  return (
    <div ref={preview} className={`workout-card ${isDragging ? "dragging" : ""}`}>
      <Dateline $date={date} />
      <div className="workout-content">
        <div ref={drag}>
          <DragHandle viewBox="0 0 32 36" />
        </div>
        {renderDesc(dayDetails, dayDetails.sourceUnits, units, lang)}
      </div>
    </div>
  );
};
