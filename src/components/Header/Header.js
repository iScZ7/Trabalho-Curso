import React from "react";
import { Link } from 'react-router-dom';
import './Header.css'

const Header = () => {
    return (
    <header className="header">
      <nav className="nav">
        <div className="nav-left">
          <Link to="/" className="logo">EuroShoes</Link>
        </div>
        <div className="nav-right">
          <Link to="/tenis"><span className="calcado">Calçados</span></Link>
          <Link to="/contact"><span className="contatinho">Contato</span></Link>
        </div>
      </nav>
    </header>
  );
};



export default Header;