import React from "react";
import { Link } from 'react-router-dom'
import './NotFound.css'

const NotFound = () => {
    return (
        <div className="not-found">
            <div className="not-found-content">
                <div className="error-code">
                    404
                </div>
                <h1>Página não encontrada</h1>
                <p>Desculpe, a página que você está procurando, não existe.</p>
                <Link to='/' className="back-home-btn">Voltar para home</Link>
            </div>
        </div>
    );
};


export default NotFound;