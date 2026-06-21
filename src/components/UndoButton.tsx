import { useTranslation } from "react-i18next";

interface Props {
  undoHandler: () => void;
  disabled: boolean;
}

const UndoButton = ({ undoHandler, disabled }: Props) => {
  const { t } = useTranslation();

  const onClick = () => {
    undoHandler();
  };
  return (
      <button className="app-button" onClick={onClick} disabled={disabled}> {t("undo")} </button>
  );
};

export default UndoButton;
