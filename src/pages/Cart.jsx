import React from "react";
import { useCart } from "../context/CartContext";
import "../styles/cart.css";

export default function Cart() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    total,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  return (
    <>
      {/* ===== BOTÃO FLUTUANTE ===== */}
      {!isCartOpen && (
        <button className="floating-cart-btn" onClick={() => setIsCartOpen(true)}>
          🛒
          {cartItems.length > 0 && (
            <span className="cart-count">{cartItems.length}</span>
          )}
        </button>
      )}

      {/* ===== MODAL DO CARRINHO ===== */}
      {isCartOpen && (
        <div className="cart-overlay">
          <div className="cart-container">
            <div className="cart-header">
              <h2>Seu carrinho</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                ❌
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="empty">O carrinho está vazio 😕</p>
            ) : (
              <ul className="cart-list">
                {cartItems.map((item) => (
                  <li key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-info">
                      <h3>{item.name}</h3>
                      <p>R$ {item.price.toFixed(2)}</p>
                      <div className="qty-control">
                        <button onClick={() => removeFromCart(item.id)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => addToCart(item)}>+</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="footer-buttons">
                  <p>
                    <strong>Total:</strong> R$ {total.toFixed(2)}
                  </p>
                  <button className="checkout-btn">Finalizar pedido</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
