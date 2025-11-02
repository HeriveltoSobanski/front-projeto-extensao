import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart = [], clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.length > 0
    ? cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    : 0;


  const handleConfirmar = () => {
    alert("Pedido confirmado com sucesso!");
    clearCart();
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #ff6f00, #ffa000)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px",
        color: "#222",
      }}
    >
      <h1 style={{ color: "#fff", fontSize: "1.6rem", marginBottom: "20px" }}>
        Finalizar Pedido
      </h1>

      {cart.length === 0 ? (
        <p style={{ color: "#fff" }}>Seu carrinho está vazio 😕</p>
      ) : (
        <>
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              background: "#fff",
              borderRadius: "16px",
              padding: "16px",
              boxShadow: "0 4px 10px rgba(0,0,0,.15)",
              marginBottom: "20px",
            }}
          >
            {cart.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #eee",
                  padding: "10px 0",
                }}
              >
                <div>
                  <p style={{ margin: "0", fontWeight: "600" }}>{item.name}</p>
                  <p style={{ margin: "0", color: "#777" }}>
                    {item.quantity}x R$ {item.price.toFixed(2)}
                  </p>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontWeight: "700",
                    color: "#ff6f00",
                  }}
                >
                  R$ {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
            <h3
              style={{
                textAlign: "right",
                marginTop: "10px",
                fontSize: "1.1rem",
              }}
            >
              Total: R$ {total.toFixed(2)}
            </h3>
          </div>

          <button
            onClick={handleConfirmar}
            style={{
              background: "#ff6f00",
              color: "#fff",
              border: "none",
              padding: "14px 32px",
              borderRadius: "12px",
              fontWeight: "700",
              fontSize: "1rem",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,.2)",
            }}
          >
            Confirmar Pedido
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            style={{
              marginTop: "12px",
              background: "#fff",
              color: "#ff6f00",
              border: "2px solid #ff6f00",
              padding: "12px 30px",
              borderRadius: "12px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Voltar
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
