import { useTranslation } from "react-i18next";
import "./Header.css";
import logo from "./imge/logo.png";

function Header() {

  const { t, i18n } = useTranslation();

  const handleChangeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div className="header">

      <div className="container">

        <div className="header_container">

          <img src={logo} alt="" />

          <ul className="nav">

            <li className="nav_list">
              <a href="#">{t("header.home")}</a>
            </li>

            <li className="nav_list">
              <a href="#">{t("header.about")}</a>
            </li>

            <li className="nav_list">
              <a href="#">{t("header.contact")}</a>
            </li>

            <li className="nav_list">
              <a href="#">{t("header.services")}</a>
            </li>

          </ul>

          <button className="nav_btn">
            {t("header.button")}
          </button>
          <select className="header-select" onChange={handleChangeLanguage} value={i18n.language} >
                <option value="uz">UZB</option>
                <option value="en">ENG</option>
                <option value="ru">RUS</option>
              </select>

        </div>

      </div>

    </div>
  );
}

export default Header;