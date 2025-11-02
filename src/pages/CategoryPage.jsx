import React from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/dashboard.css";
import RestaurantCard from "./RestaurantCard";
import Cart from "./Cart";

export default function CategoriaPage() {
  // nome do parâmetro deve bater com o da rota
  const { categoria } = useParams();

  const categorias = {
    promocoes: [
      { id: 1, name: "Mini Salgados", price: 12.99, image: "/images/foods/salgados.jpg" },
      { id: 2, name: "X-Burger", price: 9.99, image: "/images/foods/x-burguer.jpg" },
      { id: 3, name: "Pizza Calabresa", price: 29.99, image: "/images/foods/pizza-calabresa.jpg" },
      { id: 4, name: "X-Tudo", price: 19.99, image: "/images/foods/x-tudo.jpg" },
      { id: 5, name: "X-Salada", price: 11.99, image: "/images/foods/x-salada.jpg" },
    ],
    lanches: [
      { id: 6, name: "X-Bacon", price: 14.99, image: "/images/foods/x-bacon.jpg" },
      { id: 7, name: "X-Frango", price: 13.99, image: "/images/foods/x-frango.jpg" },
      { id: 8, name: "X-Egg", price: 15.99, image: "/images/foods/x-egg.jpg" },
      { id: 9, name: "X-Tudo", price: 19.99, image: "/images/foods/x-tudo.jpg" },
      { id: 10, name: "X-Salada", price: 11.99, image: "/images/foods/x-salada.jpg" },
    ],
    pizzas: [
      { id: 11, name: "Pizza Calabresa", price: 29.99, image: "/images/foods/pizza-calabresa.jpg" },
      { id: 12, name: "Pizza 4 Queijos", price: 34.99, image: "/images/foods/pizza-quatro-queijos.jpg" },
      { id: 13, name: "Pizza Portuguesa", price: 36.99, image: "/images/foods/pizza-portuguesa.jpg" },
      { id: 14, name: "Pizza Frango Catupiry", price: 33.99, image: "/images/foods/pizza-frango-catupiry.jpg" },
      { id: 15, name: "Pizza Bacon", price: 32.99, image: "/images/foods/pizza-bacon.jpg" },
    ],
  };

  // busca os produtos da categoria selecionada
  const produtos = categorias[categoria] || [];

  // título bonito
  const nomeFormatado = {
    promocoes: "Promoções com entrega grátis",
    lanches: "Lanches e Burgers",
    pizzas: "Pizzas Artesanais",
  }[categoria] || "Categoria";

  return (
    <div className="dashboard-page">
      <div className="topbar">
  <div className="top-left">
    <Link to="/dashboard" className="back-circle">
      <span className="arrow">←</span>
    </Link>
    <h3>{nomeFormatado}</h3>
  </div>
</div>


      <div className="cards-grid fade-in">
        {produtos.map((p) => (
          <RestaurantCard key={p.id} {...p} />
        ))}
      </div>

      <Cart />
    </div>
  );
}
