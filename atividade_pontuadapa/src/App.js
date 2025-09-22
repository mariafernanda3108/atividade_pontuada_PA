import React, { useState } from 'react';
import './App.css';
import CadastrarJogadores from './components/CadastrarJogadores';
import ListaDeJogadores from './components/ListaDeJogadores';

const App = () => {
  const [jogadores, setJogadores] = useState([]);

  return(
    <div>
      <ListaDeJogadores jogadores={jogadores} />
      <CadastrarJogadores setJogadores={setJogadores} jogadores={jogadores} />
    </div>
  );
}

export default App;