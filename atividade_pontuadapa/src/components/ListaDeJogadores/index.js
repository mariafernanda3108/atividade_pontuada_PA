import React from 'react';
import './style.css';

const ListaDeJogadores = ({ jogadores }) => {
  return (
    <div className='lista-de-jogadores'>
      <h2>Lista de Jogadores</h2>
      <ul>
        {jogadores.map((jogador, index) => (
          <li key={index}>
            {jogador.nome} - Camisa nº {jogador.numeroCamisa}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaDeJogadores;