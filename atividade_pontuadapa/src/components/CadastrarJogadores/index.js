import React, { useState } from 'react';
import './style.css';

const CadastrarJogadores = ({ jogadores, setJogadores }) => {
    const [nome, setNome] = useState('');
    const [numeroCamisa, setnumeroCamisa] = useState('');

    const handleCadastrarJogador = (e) => {
        e.preventDefault();

        if (!nome || !numeroCamisa) {
            alert('Por favor, preencha os campos corretamente.');
            return;
        }
        const novoJogador = { nome, numeroCamisa };
        setJogadores([...jogadores, novoJogador]);
        setNome('');
        setnumeroCamisa('');
    };

    return (
        <div className="cadastrar-jogadores">
            <h2>Cadastrar Jogadores</h2>
            <form onSubmit={handleCadastrarJogador}>
                <div>
                    <label htmlFor="nome">Nome:</label>
                    <input
                        type="text"
                        id="nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Digite o Nome do Jogador"
                    />
                </div>

                <div>
                    <label htmlFor="numeroCamisa">Número da Camisa:</label>
                    <input
                        type="text"
                        id="numeroCamisa"
                        value={numeroCamisa}
                        onChange={(e) => setnumeroCamisa(e.target.value)}
                        placeholder="Digite o Número da Camisa"
                    />
                </div>

                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
};

export default CadastrarJogadores;