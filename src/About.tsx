import { useTranslation, Trans } from "react-i18next";

const strike = { textDecoration: "line-through" } as const;

const About = () => {
    const { t } = useTranslation();
    return <>
        <div className="about-container">
            <h3 className="title">{t("about.title")}</h3>
            <hr/>

            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
            <ol>
                <li>{t("about.li1")}</li>
                <li>{t("about.li2")}</li>
                <li>{t("about.li3")}</li>
                <li>{t("about.li4")}</li>
            </ol>
            <p>
                <Trans i18nKey="about.pIcal" components={[
                    <a href="https://en.wikipedia.org/wiki/ICalendar" target="_blank" rel="noreferrer" />,
                ]} />
            </p>
            <p>{t("about.pGoogle")}</p>
            <p>{t("about.pKnows")}</p>
            <ul>
                <li style={strike}>
                    <Trans i18nKey="about.book1" components={[
                        <a href="http://www.amazon.com/Advanced-Marathoning-Edition-Pete-Pfitzinger/dp/0736074600" target="_blank" rel="noreferrer" />,
                    ]} />
                </li>
                <li style={strike}>
                    <Trans i18nKey="about.book2" components={[
                        <a href="https://www.amazon.com/dp/1718237472" target="_blank" rel="noreferrer" />,
                    ]} />
                </li>
                <li style={strike}>
                    <Trans i18nKey="about.book3" components={[
                        <a href="https://www.amazon.com/Faster-Road-Racing-Half-Marathon/dp/1450470459" target="_blank" rel="noreferrer" />,
                    ]} />
                </li>
                <li>
                    <Trans i18nKey="about.book4" components={[
                        <a href="https://www.amazon.com/Hansons-Marathon-Method-Your-Fastest/dp/1937715485" target="_blank" rel="noreferrer" />,
                    ]} />
                </li>
                <li>
                    <Trans i18nKey="about.book5" components={[
                        <a href="http://www.amazon.com/Marathon-Ultimate-Training-Programs-Marathons/dp/1609612248" target="_blank" rel="noreferrer" />,
                    ]} />
                </li>
                <li>{t("about.book6")}</li>
            </ul>
            <p style={{ fontWeight: "bold" }}>{t("about.update")}</p>
            <p>{t("about.pRead")}</p>
            <p>{t("about.pScope")}</p>
            <p>{t("about.pChanges")}</p>
            <ol>
                <li>{t("about.edit1")}</li>
                <li>{t("about.edit2")}</li>
                <li>{t("about.edit3")}</li>
            </ol>
            <p>{t("about.pNote")}</p>
            <p>{t("about.pThanks")}</p>
        </div>
    </>
}

export default About;
