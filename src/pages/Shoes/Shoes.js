import React from "react";
import './Shoes.css'

const Shoes = () => {
    return (
    <div className="calcados-container">
      <h1>Nossos <span className="nossos">Calçados</span>...</h1>
        <div className="cards-grid">
            <div className="card">
                <img src="https://diariodonordeste.verdesmares.com.br/image/contentid/policy:1.3228576:1652127328/Tenis%20balenciaga%20(1).png?f=16x9&h=574&w=1020&$p$f$h$w=c67fc95" alt="Adidas Tristeza" />
                <h2>Adidas Tristeza</h2>
            </div>
            <div className="card">
                <img src="https://i.zst.com.br/thumbs/12/f/17/-1448435209.jpg" alt="Lacoste Jacaré" />
                <h2>Lacoste Jacaré</h2>
            </div>
            <div className="card">
                <img src="https://f.i.uol.com.br/fotografia/2022/05/09/16521357476279974375e02_1652135747_3x2_lg.jpg" alt="Balenciaga de Pedreiro" />
                <h2>Balenciaga de Pedreiro</h2>
            </div>
        </div>
        <div className="cards-grid">
            <div className="card">
                <img src="https://i.pinimg.com/736x/45/d1/4c/45d14ca09cb214fb1001c0909830ee7b.jpg" alt="Salto Galinha" />
                <h2>Salto Galinha</h2>
            </div>
            <div className="card">
                <img src="https://m.media-amazon.com/images/I/41bTg6CD57L._SY300_.jpg" alt="Chinelo Tilápia" />
                <h2>Chinelo Tilápia</h2>
            </div>
            <div className="card">
                <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgux_6oy4n3Zrl2ILVVxa8yebVuwaMFfxW4CZs6Sie7gUiVXy0gxOSUh-rPppntnnPg2AW9G1X4N_EBUZKegGThgVfQtFyVb_Cx_no6uqItRaRTaUSOW5HAULaPjWXQIdaJTCR5v4CRZns/s1600/air-hobbits.jpg" alt="Botina Nike" />
                <h2>Botina Nike</h2>
            </div>
        </div>
        <div className="contato-shoes">
            <p>Se interessou? Entre em contato:</p>
            <a href='/contact' className="contato-botao">Fale conosco</a>
        </div>
      </div>
  );
};


export default Shoes;