import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <div className="footer">
        {t("footer.noAds")}<br />
        {t("footer.contact")} <a href="mailto:run@defy.org">{t("footer.email")}</a> / <a rel="me" href="https://sfba.social/@nanreh">{t("footer.mastodon")}</a>
    </div>
  )
}

export default Footer;