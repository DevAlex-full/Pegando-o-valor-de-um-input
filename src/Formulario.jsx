import { useState } from 'react';
import './Formulario.css';

function Formulario() {
  const [texto, setTexto] = useState('');
  const [textoExibido, setTextoExibido] = useState('');

  const handleClick = () => {
    setTextoExibido(texto);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Formulário de Texto</h1>
        
        <div className="form-group">
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Digite algo aqui..."
            className="input"
          />
          
          <button onClick={handleClick} className="button">
            Exibir Texto
          </button>
        </div>

        {textoExibido && (
          <div className="resultado">
            <p className="label">Você digitou:</p>
            <p className="texto-exibido">{textoExibido}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Formulario;