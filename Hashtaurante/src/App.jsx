import "./App.css";
import Categorias from "./components/categorias";
import Cards from "./components/Cards";
import Banner from "./components/Banner";
import { useState } from "react";


function App() {
  // hook
  // variavel de estado
  const [numCategoriaSelecionada, setNumCategoriaSelecionada] = useState(0);

  // Forma errada
  // numCategoriaSelecionada = 1
  // Forma Correta
  // setNumCategoriaSeleciada(1)
  return (
    <div className="container">
      <Banner />

      <Categorias
        numCategoriaSelecionada={numCategoriaSelecionada}
        setNumCategoriaSelecionada={setNumCategoriaSelecionada}
      />

      <Cards
        numCategoriaSelecionada={numCategoriaSelecionada}
      />
    </div>
  );
}

export default App;
