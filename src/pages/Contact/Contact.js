import React from "react";
import './Contact.css'

const Contact = () => {
    return (
    <div className="contact-container">
      <h1>Fale com a <span>EuroShoes</span>...</h1>
      <p>Estamos prontos para te atender!</p>
      <div className="contact-info">
        <p><strong>Email:</strong>contato@euroshoes.com.br</p>
        <p><strong>Telefone:</strong> (15) 99999-1234</p>
        <p><strong>WhatsApp:</strong> (15) 98888-5678</p>
      </div>
    </div>
  );
};


export default Contact;