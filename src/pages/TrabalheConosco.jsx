import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function onlyDigits(v){ return v.replace(/\D/g,""); }

function maskCPF(v){
  const d=onlyDigits(v).slice(0,11);
  return d
    .replace(/(\d{3})(\d)/,"$1.$2")
    .replace(/(\d{3})(\d)/,"$1.$2")
    .replace(/(\d{3})(\d{1,2})$/,"$1-$2");
}
function maskCNPJ(v){
  const d=onlyDigits(v).slice(0,14);
  return d
    .replace(/(\d{2})(\d)/,"$1.$2")
    .replace(/(\d{3})(\d)/,"$1.$2")
    .replace(/(\d{3})(\d)/,"$1/$2")
    .replace(/(\d{4})(\d{1,2})$/,"$1-$2");
}

export default function TrabalheConosco(){
  const [tipo,setTipo]=useState("motoboy");
  const [nome,setNome]=useState("");
  const [email,setEmail]=useState("");
  const [doc,setDoc]=useState("");
  const [senha,setSenha]=useState("");
  const [erro,setErro]=useState("");
  const nav=useNavigate();

  function handleDoc(v){
    setDoc(tipo==="motoboy" ? maskCPF(v) : maskCNPJ(v));
  }

  async function handleSubmit(e){
    e.preventDefault();
    const payload={
      tipo,
      nome,
      email,
      documento: onlyDigits(doc),
      senha
    };
    try{
      const r=await fetch("http://localhost:3000/api/trabalhe/registrar",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify(payload)
      });
      const data=await r.json();
      if(!r.ok){ setErro(data.message||"Erro ao enviar cadastro"); return; }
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

        <h1 className="auth-title">Trabalhe Conosco</h1>

       <div className="switcher">
  <button
    type="button"
    className={tipo === "motoboy" ? "active" : ""}
    onClick={() => { setTipo("motoboy"); setDoc(""); }}
  >
    Motoboy
  </button>
  <button
    type="button"
    className={tipo === "restaurante" ? "active" : ""}
    onClick={() => { setTipo("restaurante"); setDoc(""); }}
  >
    Restaurante
  </button>
</div>

        {erro && <p className="helper" style={{color:"#d32f2f"}}>{erro}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" type="text" placeholder="Nome" value={nome} onChange={e=>setNome(e.target.value)} required />
          <input className="auth-input" type="email" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input className="auth-input" inputMode="numeric" placeholder={tipo==="motoboy"?"CPF":"CNPJ"} value={doc} onChange={e=>handleDoc(e.target.value)} required />
          <input className="auth-input" type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)} required />
          <button className="btn-primary" type="submit">Enviar Cadastro</button>
        </form>

        <button className="btn-secondary" onClick={()=>nav("/login")}>Voltar</button>
      </section>
    </main>
  );
}
