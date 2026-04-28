import React from 'react';
import './App.css';
import Componente from "./components/Componente.jsx";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>¡Hola, React!</h1>
        <p>Bienvenido a tu primer proyecto React.</p>
        
        <Componente /> 
        <Componente /> 
        <Componente /> 
      </header>
    </div>
  );
}

export default App;