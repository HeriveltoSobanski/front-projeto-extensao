import React, { useState } from "react";
import "../styles/dashboard.css";
import RestaurantCard from "./RestaurantCard";
import Cart from "./Cart";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; // 👈 importa o contexto do carrinho

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const { isCartOpen } = useCart(); // 👈 controla visibilidade do botão flutuante

  // === Todas as categorias e produtos ===
  const categorias = {
    promocoes: [
      { id: 1, name: "Mini Salgados", price: 12.99, image: "/images/foods/salgados.jpg" },
      { id: 2, name: "X-Burger", price: 9.99, image: "/images/foods/x-burguer.jpg" },
      { id: 3, name: "Pizza Calabresa", price: 29.99, image: "/images/foods/pizza-calabresa.jpg" },
    ],

    lanches: [
      { id: 4, name: "X-Bacon", price: 14.99, image: "/images/foods/x-bacon.jpg" },
      { id: 5, name: "X-Frango", price: 13.99, image: "/images/foods/x-frango.jpg" },
      { id: 6, name: "X-Egg", price: 15.99, image: "/images/foods/x-egg.jpg" },
      { id: 7, name: "X-Salada", price: 11.99, image: "/images/foods/x-salada.jpg" },
      { id: 8, name: "X-Tudo", price: 19.99, image: "/images/foods/x-tudo.jpg" },
    ],

    pizzas: [
      { id: 9, name: "Pizza Calabresa", price: 29.99, image: "/images/foods/pizza-calabresa.jpg" },
      { id: 10, name: "Pizza 4 Queijos", price: 34.99, image: "/images/foods/pizza-quatro-queijos.jpg" },
      { id: 11, name: "Pizza Portuguesa", price: 36.99, image: "/images/foods/pizza-portuguesa.jpg" },
      { id: 12, name: "Pizza Frango Catupiry", price: 33.99, image: "/images/foods/pizza-frango-catupiry.jpg" },
      { id: 13, name: "Pizza Bacon", price: 32.99, image: "/images/foods/pizza-bacon.jpg" },
    ],
  };

  // Junta todos os produtos de todas as categorias automaticamente
  const todosProdutos = Object.values(categorias).flat();

  // Remove duplicados (por nome)
  const produtosUnicos = todosProdutos.filter(
    (item, index, self) =>
      index === self.findIndex((p) => p.name.toLowerCase() === item.name.toLowerCase())
  );

  // Filtra produtos com base na busca (sem acentos e sem case-sensitive)
  const produtosFiltrados = produtosUnicos.filter((p) =>
    p.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .includes(
        searchTerm
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
      )
  );

  return (
    <div className="dashboard-page">
      {/* ===== TOPO ===== */}
      <div className="topbar">
        <div className="top-left">
          <div className="logo-molde">
            <img
              src="/images/logos/smarty-logo.png"
              alt="Smarty Entregas"
              className="logo-topo"
            />
          </div>
          <div className="local-info">
            <p className="entregas-em">Entregas em</p>
            <h3>Mallet - PR</h3>
          </div>
        </div>
        <button className="bell">🔔</button>
      </div>

      {/* ===== BARRA DE BUSCA ===== */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar produtos ou lojas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* ===== RESULTADOS DA BUSCA ===== */}
      {searchTerm && (
        <div className="search-results fade-in">
          {produtosFiltrados.length > 0 ? (
            <div className="cards-grid">
              {produtosFiltrados.map((p) => (
                <RestaurantCard key={p.id} {...p} />
              ))}
            </div>
          ) : (
            <p className="no-results">Nenhum produto encontrado 😕</p>
          )}
        </div>
      )}

      {/* ===== CONTEÚDO PADRÃO ===== */}
      {!searchTerm && (
        <>
          {/* ===== BANNER ===== */}
          <div className="banner-container">
            <div className="banner-frame">
              <img
                src="/images/banners/banner1.png"
                alt="Banner promocional"
                className="banner-img"
              />
            </div>
          </div>

          {/* ===== PROMOÇÕES ===== */}
          <div className="promocoes">
            <div className="header-sec">
              <h4>Promoções com entrega grátis</h4>
              <Link to="/categoria/promocoes" className="vermais">
                Ver mais
              </Link>
            </div>

            <div className="cards">
              {[...categorias.promocoes, ...categorias.lanches.slice(0, 2), ...categorias.pizzas.slice(0, 2)]
                .slice(0, 6)
                .map((p) => (
                  <RestaurantCard key={p.id} {...p} />
                ))}
            </div>
          </div>

          {/* ===== LANCHES ===== */}
          <div className="promocoes">
            <div className="header-sec">
              <h4>Lanches e Burgers</h4>
              <Link to="/categoria/lanches" className="vermais">
                Ver mais
              </Link>
            </div>
            <div className="cards">
              {categorias.lanches.map((p) => (
                <RestaurantCard key={p.id} {...p} />
              ))}
            </div>
          </div>

          {/* ===== PIZZAS ===== */}
          <div className="promocoes">
            <div className="header-sec">
              <h4>Pizzas Artesanais</h4>
              <Link to="/categoria/pizzas" className="vermais">
                Ver mais
              </Link>
            </div>
            <div className="cards">
              {categorias.pizzas.map((p) => (
                <RestaurantCard key={p.id} {...p} />
              ))}
            </div>
          </div>
        </>
      )}

      {/* ===== CARRINHO ===== */}
      {/* ===== CARRINHO ===== */}
<Cart />
    </div>
  );
}
