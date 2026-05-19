import { useTranslation } from "react-i18next";
import miyya from "./img/miyya.png";
import dok from "./img/dok.png";
import qol from"./img/qol.png";
import klapa from"./img/klapa.png";
import res1 from"./img/res1.png";
import res2 from"./img/res2.png";
import res3 from"./img/res3.png";
import nik from"./img/nik.png";
import diz from"./img/diz.png";
import strelka from"./img/strelka.png";
import strelka2 from"./img/strelka2.png";
import"./Section.css";
function Section (){
        const { t, i18n } = useTranslation();
      
        const handleChangeLanguage = (event) => {
          i18n.changeLanguage(event.target.value);
        };
    return(
        <>
         <div className="section_cards">
            <div className="container">
                  <h3 className="card_avf">{t("cards.title")}</h3>
                  <hr />
                <div className="cards_container">
                       <div className="card">
                        <span>
                            <img className="card_img" src={miyya} alt="" />
                            <h4 className="card_title">{t("cards.card1_title")} </h4>
                            <p className="card_text">{t("cards.card1_text")}</p>
                        </span>
                    </div>
                     <div className="card">
                        <span>
                            <img className="card_img" src={dok} alt="" />
                            <h4 className="card_title">{t("cards.card2_title")}</h4>
                            <p className="card_text">{t("cards.card2_text")}</p>
                        </span>
                    </div>
                     <div className="card">
                        <span>
                            <img className="card_img" src={qol} alt="" />
                            <h4 className="card_title">{t("cards.title")}</h4>
                            <p className="card_text">{t("cards.card3_text")}</p>
                        </span>
                    </div>
                   </div>
            </div>
         </div>

      
            <div className="klapa">
                <div className="container">
                    <div className="klapa_container">
                       <div className="overlay"></div>
                <img src={klapa} alt="service" className="bg-image" />
               <div className="content">
               <h4>{t("klapa.title")}</h4>
               <p> {t("klapa.text")}</p>
              <button> {t("klapa.button")}</button>
              </div>
                    </div>
                </div>
            </div>
               <div className="ser">
                <div className="container">
                    <div className="ser_container">
                      <h3 className="serv">{t("service.title")}</h3>
                      <p className="ser_text">{t("service.text")}</p>
                      <div className="ser_cards">
                       <div className="ser_card">
        <h4>
  {t("service_cards.card1_title")}
</h4>

<h5>
  {t("service_cards.card1_text")}
</h5>

<p>
  {t("service_cards.card1_lessons")}
</p>

<div className="logo blue">
  <img src={res1} alt="" />
</div>

</div>

<div className="ser_card">

  <h4>
    {t("service_cards.card2_title")}
  </h4>

  <h5>
    {t("service_cards.card2_text")}
  </h5>

  <p>
    {t("service_cards.card2_lessons")}
  </p>

  <div className="logo cyan">
    <img src={res2} alt="" />
  </div>

</div>

<div className="ser_card">
  <h4>
    {t("service_cards.card3_title")}
  </h4>

  <h5>
    {t("service_cards.card3_text")}
  </h5>
  <p>
    {t("service_cards.card3_lessons")}
  </p>
        <div className="logo green">
            <img src={res3} alt="" />
        </div>
      </div>
                      </div>
                    </div>
                </div>
               </div>
         <div className="war">
            <div className="container">
                
                <div className="wrapper">
      <div className="wra_card">
        <div className="left">
          <img src={diz} alt="" />
        </div>

        <div className="right">
          <div className="icon"><img src={nik} alt="" /></div>
      <h5>
  {t("war.text")}
</h5>

<button>
  {t("war.button")}
</button>
        </div>
      </div>
    </div>
            </div>
         </div>
          <div className="faq">
                  <div className="container">
                    <div className="faq_container">
                      <div className="faq_title">
                     <h4>{t("faq.title")}</h4>
                      </div>
                      <div className="faq_text">
                    <h5>{t("faq.question1")}</h5>
                        <hr />
                       <h5>{t("faq.question2")}</h5>
                        <hr />
                       <h6>{t("faq.question3")}</h6>
                        
                        <p>{t("faq.answer")}</p>
                        
                      </div>
                      <div className="faq_imge">
                        <img className="faq_img1" src={strelka} alt="" />
                        <img className="faq_img2" src={strelka} alt="" />
                        <img className="faq_img3" src={strelka2} alt="" />
                      </div>
                    </div>
                  </div>
          </div> 

        </>
    )
}
export default Section;