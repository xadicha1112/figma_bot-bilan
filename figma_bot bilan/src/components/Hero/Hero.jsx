import { useTranslation } from "react-i18next";
import"./Hero.css";
import rasm2 from "./img/rasm2.png"
import rasm3 from"./img/rasm3.png"
import rasm4 from"./img/rasm4.png"
import rasm5 from"./img/rasm 5.png"

function hero (){
    
      const { t, i18n } = useTranslation();
    
      const handleChangeLanguage = (event) => {
        i18n.changeLanguage(event.target.value);
      };
    return(
        <> 
        <div className="hero">
            <div className="container">
                <div className="hero_container">
                    <div className="hero_left">
                        <h2 className="hero_title">
                         {t("hero.title")}
                        </h2>
                        <p className="hero_text">
                        {t("hero.text")}
                        </p>
                        <img className="hero_quti3" src={rasm3} alt="" />
                         <img className="hero_quti4" src={rasm4} alt="" />
                          <img className="hero_quti5" src={rasm5} alt="" />
                        <button className="hero_btn">{t("hero.button")}</button>

                    </div>

                    <div className="hero_right">
                        <img src={rasm2} alt="" />
                    </div>
                </div>
            </div>
        </div>
        
        
        </>
    )
}
export default hero;