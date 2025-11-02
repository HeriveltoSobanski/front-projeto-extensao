import React from "react";
import { useCart } from "../context/CartContext";

export default function RestaurantCard({ id, name, price, image }) {
  const cartContext = useCart();

  // ⚠️ Proteção — se o contexto não estiver disponível, evita erro
  if (!cartContext) {
    return null;
  }

  const { cartItems = [], addToCart, removeFromCart } = cartContext;
  const item = cartItems.find((i) => i.id === id);

  return (
    <div className="restaurant-card">
      <img src={image} alt={name} className="card-img" />
      <p className="card-name">{name}</p>
      <p className="price">R$ {price.toFixed(2)}</p>

      {item ? (
        <div className="qty-control">
          <button onClick={() => removeFromCart(id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => addToCart(item)}>+</button>
        </div>
      ) : (
        <button
          className="btn-add"
          onClick={() => addToCart({ id, name, price, image })}
        >
          Adicionar
        </button>
      )}
    </div>
  );
}
