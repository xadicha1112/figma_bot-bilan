import "./Footer.css";
import axios from "axios";
import dizf from"./Footer.img/dizf.png";
import logo2 from"./Footer.img/logo2.png"
import locs from"./Footer.img/locs.png";
import kors from "./Footer.img/kors.png";
import tel from"./Footer.img/tel.png";
import fac from "./Footer.img/fac.png";
import ins from "./Footer.img/ins.png";
import tgg from "./Footer.img/tgg.png";
function Footer() {

  const sendMessage = async (event) => {
    event.preventDefault();

    const token = "8649589582:AAHf9jPmmhFOsDaBMvhxXrgsEspsKw-mRFk";
    const chat_id = "8082000060";

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const name = document.getElementById("text").value;
    const phone = document.getElementById("username").value;

    const messageContent = `
     Yangi ariza

         Ism: ${name}
               Telefon: ${phone}
    `;

    try {

      await axios({
        url: url,
        method: "POST",
        data: {
          chat_id: chat_id,
          text: messageContent,
        },
      });

      alert("Ma'lumot yuborildi ");

      document.getElementById("text").value = "";
      document.getElementById("username").value = "";

    } catch (err) {
      console.log(err);
      alert("Xatolik ");
    }
  };

  return (
<>
               <div className="Wrapper">

      <div className="container">

        <div className="wrap_container">

          <div className="form-box">

            <h3>Malumotingizni qoldiring</h3>

            <form onSubmit={sendMessage}>

              <input
                type="text"
                id="text"
                placeholder="Ism"
                required
              />

              <input
                type="text"
                id="username"
                placeholder="+998"
                required
              />

              <label className="check">

                <input type="checkbox" />

                Maxfiylik siyosati

              </label>

              <button type="submit">
                Yozilish
              </button>

            </form>

          </div>

          <div className="right-side">

            <h4>
              Bizga ko'p yillardan beri kompaniyamizga
              ishonch bildirganlar talaygina
            </h4>

            <img
              src={dizf}
              alt=""
            />

          </div>

        </div>

      </div>

               </div>
             
          

           <div className="footr">
            <div className="container">
              <div className="footr_container">
                   <div className="footr_img">
                    <img src={logo2} alt="" />
                   </div>
                   <div className="footr_locs">
                      <img className="footr_loc" src={locs} alt="" />
                      <p>Toshkent shahri  Yashnabod tumani  Moljal Sergeli-4 bekat</p>
                      <img className="footr_kors" src={kors} alt="" />
                   </div>
                    
              </div>
               <div className="footr_tel">
                        <img src={tel} alt="" />
                      <p>+998885715055</p>
                      <img className="footr_kor" src={kors} alt="" />
                     </div>
                     <hr />
                     <div className="footr_ins">
                         <img  src={fac} alt="" />
                          <img className="ins" src={ins} alt="" />
                           <img className="tgg" src={tgg} alt="" />
                     </div>
            </div>
           </div>
</>

  );
}

export default Footer;