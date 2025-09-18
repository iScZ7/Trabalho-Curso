import React from 'react';
import { Link } from 'react-router-dom';
import './Homepage.css'

const Homepage = () => {
    return (
    <div className="home-container">
      <div className="home-texto">
        <h1>Bem-vindo à EuroShoes</h1>
        <p>Para os verdadeiros apaixonados por sneakers, cada par de tênis é mais do que um item de vestuário, é uma obra de arte, uma história, uma expressão de identidade. Na EuroShoes, entendemos que colecionar tênis é uma jornada que vai muito além da moda. É sobre cultura, legado e autenticidade. Explore nossa seleção e descubra pares que contam histórias. Cada tênis tem alma, tem propósito, tem impacto.
</p>
      </div>

      <div className="home-imagem">
        <img src="https://i.pinimg.com/736x/d5/b1/e8/d5b1e819e9ce9a4468606ee2f530c3d6.jpg" alt="Imagem destaque" />
      </div>
    </div>
  );
};


export default Homepage;