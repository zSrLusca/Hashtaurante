import Card from "./Card";
// import imgBurguer from "../assets/pratos/burguer-picanha.jpeg"
// import imgFile from "../assets/pratos/enroladinho-mignon.jpeg"
// import imgCasal20 from "../assets/pratos/casal-20.jpeg"
// import imgFishChips from "../assets/pratos/fish-chips.jpeg"
// import imgRisoto from "../assets/pratos/risoto-camarao-trufado.jpeg"
import { pratosPrincipais, sobremesas, bebidas } from "../assets/cardapio";

const Cards = ({numCategoriaSelecionada}) => {
  const itensCategoria = [pratosPrincipais, sobremesas, bebidas];
  const categoriaSelecionada = itensCategoria[numCategoriaSelecionada];

  return (
    <div className="cards">
      {categoriaSelecionada.map((item) => (
        <Card
          titulo={item.nome}
          descricao={item.descricao}
          preco={item.preco}
          imagem={item.imagem}
        />
      ))}
    </div>
  );
};

export default Cards;
