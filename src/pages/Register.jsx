import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Register(){
  const [nome,setNome]=useState("");
  const [email,setEmail]=useState("");
  const [senha,setSenha]=useState("");
  const [erro,setErro]=useState("");
  const nav=useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    try{
      const r=await fetch("http://localhost:3000/api/auth/register",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({ nome, email, senha })
      });
      const data=await r.json();
      if(!r.ok){ setErro(data.message||"Erro ao registrar"); return; }
      nav("/login",{ replace:true });
    }catch{
      setErro("Erro de conexão");
    }
  }

  return(
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-logo">
          <img src="/images/logos/smarty-logo.png" alt="Smarty Entregas" />
        </div>
        <h1 className="auth-title">Registrar-se</h1>

        {erro && <p className="helper" style={{color:"#d32f2f"}}>{erro}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" type="text" placeholder="Nome" value={nome} onChange={e=>setNome(e.target.value)} required />
          <input className="auth-input" type="email" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input className="auth-input" type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)} required />
          <button className="btn-primary" type="submit">Registrar</button>
        </form>

        <button className="btn-secondary" onClick={()=>nav("/login")}>Já tenho conta</button>
        <button className="btn-secondary" onClick={()=>nav("/trabalheconosco")}>Trabalhe Conosco</button>
      </section>
    </main>
  );
}
