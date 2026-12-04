import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/CRMComercial.css";
const KEY = "synter-crm-comercial-v1";
const columns = [["concluido","Concluído"],["aberto","Aberto"],["perdido","Perdido"]];
export default function CRMComercial() {
  const [items,setItems] = useState(() => { try { const data=JSON.parse(localStorage.getItem(KEY)||"[]"); return Array.isArray(data)?data:[]; } catch { return []; } });
  const [error,setError]=useState("");
  useEffect(()=>{try {localStorage.setItem(KEY,JSON.stringify(items));setError("");} catch {setError("Não foi possível salvar os dados.");}},[items]);
  function add(status){const titulo=window.prompt("Título do negócio");if(titulo?.trim())setItems(old=>[...old,{id:crypto.randomUUID(),titulo:titulo.trim(),status}]);}
  function move(id,status){setItems(old=>old.map(n=>n.id===id?{...n,status}:n));}
  function edit(n){const titulo=window.prompt("Editar negócio",n.titulo);if(titulo?.trim())setItems(old=>old.map(x=>x.id===n.id?{...x,titulo:titulo.trim()}:x));}
  return <main className="synter-crm"><Link to="/treinamento-comercial">← Treinamento Comercial</Link><header><div><small>UNIVERSIDADE SYNTER / COMERCIAL</small><h1>CRM Comercial</h1><p>Organize e acompanhe suas oportunidades comerciais.</p></div><button onClick={()=>add("aberto")}>+ Novo negócio</button></header>{error&&<p role="alert">{error}</p>}<div className="crm-summary">Total de negócios: {items.length}</div><div className="crm-board">{columns.map(([status,label])=><section key={status} className="crm-column" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();move(e.dataTransfer.getData("text/plain"),status);}}><h2><span className={status}>{label}</span><button aria-label={`Adicionar em ${label}`} onClick={()=>add(status)}>+</button></h2><p className="crm-count">{items.filter(n=>n.status===status).length} negócios</p><button className="crm-add" onClick={()=>add(status)}>+ Adicionar negócio rápido</button>{items.filter(n=>n.status===status).map(n=><article key={n.id} draggable onDragStart={e=>{e.dataTransfer.setData("text/plain",n.id);e.dataTransfer.effectAllowed="move";}}><strong>{n.titulo}</strong><div className="crm-actions"><button onClick={()=>edit(n)}>Editar</button><button onClick={()=>{if(window.confirm("Excluir negócio?"))setItems(old=>old.filter(x=>x.id!==n.id));}}>Excluir</button></div><select aria-label="Mover negócio" value={n.status} onChange={e=>move(n.id,e.target.value)}>{columns.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></article>)}</section>)}</div></main>;
}
