import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import "../styles/CRMComercial.css";

const KEY = "synter-crm-comercial-v1";
const columns = [["concluido", "Concluído"], ["aberto", "Aberto"], ["perdido", "Perdido"]];

export default function CRMComercial() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [items, setItems] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  });
  const [error, setError] = useState("");
  const [active, setActive] = useState(null);
  const [view, setView] = useState("funil");
  const [search, setSearch] = useState("");
  const visible = items.filter(n =>
    (view !== "fechados" || n.status === "concluido") &&
    String(n.titulo || "").toLocaleLowerCase("pt-BR").includes(search.trim().toLocaleLowerCase("pt-BR"))
  );
  function changeView(next) {
    setView(next); setSearch("");
  }
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); setError(""); }
    catch { setError("Não foi possível salvar os dados."); }
  }, [items]);
  function add(status) {
    const titulo = window.prompt("Título do negócio");
    if (titulo?.trim()) setItems(old => [...old, { id: crypto.randomUUID(), titulo: titulo.trim(), status }]);
  }
  function move(id, status) {
    setItems(old => old.map(n => n.id === id ? { ...n, status } : n));
  }
  function edit(n) {
    const titulo = window.prompt("Editar negócio", n.titulo);
    if (titulo?.trim()) setItems(old => old.map(x => x.id === n.id ? { ...x, titulo: titulo.trim() } : x));
  }
  return (
    <div className="synter-crm">
      <Header />
      <section className="crm-hero">
        <div className="crm-container crm-hero-inner">
          <div className="crm-profile"><UserProfileButton onClick={() => setProfileOpen(true)} /></div>
          <div className="crm-eyebrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="M3 7v10l9 5 9-5V7M12 12v10"/></svg>
            GESTÃO E DESENVOLVIMENTO COMERCIAL
          </div>
          <h1>CRM Comercial</h1>
          <p>Organize suas oportunidades e acompanhe seus negócios em um único lugar.</p>
        </div>
      </section>
      <main className="crm-container crm-main">
        <nav className="crm-tabs" aria-label="Áreas do CRM">
          <button aria-pressed={view === "funil"} onClick={() => changeView("funil")}>Funil de vendas</button>
          <button aria-pressed={view === "fechados"} onClick={() => changeView("fechados")}>Negócios fechados</button>
        </nav>
        <div className="crm-section-heading">
          <div className="crm-heading-text"><h2>{view === "fechados" ? "NEGÓCIOS FECHADOS" : "FUNIL DE VENDAS"}</h2><p>{view === "fechados" ? "Consulte os negócios concluídos." : "Gerencie suas oportunidades comerciais."}</p></div>
          {view === "funil" && <button className="crm-primary" onClick={() => { setSearch(""); add("aberto"); }}>+ Novo negócio</button>}
        </div>
        {error && <p className="crm-error" role="alert">{error}</p>}
        <div className="crm-toolbar">
          <label className="crm-search">Filtro<input type="search" placeholder="Pesquisar negócio..." value={search} onChange={e => setSearch(e.target.value)} /></label>
        </div>
        <div className="crm-summary">Total de negócios: <strong>{visible.length}</strong>{visible.length !== items.length && <span> de {items.length} cadastrados</span>}</div>
        <div className={`crm-board ${view === "fechados" ? "crm-single" : ""}`}>
          {columns.filter(([id]) => view !== "fechados" || id === "concluido").map(([status, label]) => {
            const negocios = visible.filter(n => n.status === status);
            return (
              <section key={status} className={`crm-column ${active === status ? "crm-active" : ""}`} onDragOver={e => { e.preventDefault(); setActive(status); }} onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData("text/plain"), status); setActive(null); }}>
                <div className="crm-column-heading"><h3 className={`crm-status ${status}`}>{label}</h3>{view === "funil" && <button className="crm-plus" aria-label={`Adicionar em ${label}`} onClick={() => add(status)}>+</button>}</div>
                <p className="crm-count">{negocios.length} {negocios.length === 1 ? "negócio" : "negócios"}</p>
                {view === "funil" && <button className="crm-add" onClick={() => add(status)}>+ Adicionar negócio rápido</button>}
                {view === "fechados" && !negocios.length && <p className="crm-empty">Nenhum negócio fechado encontrado.</p>}
                {negocios.map(n => (
                  <article className="crm-card" key={n.id} draggable onDragStart={e => { e.dataTransfer.setData("text/plain", n.id); e.dataTransfer.effectAllowed = "move"; }} onDragEnd={() => setActive(null)}>
                    <strong>{n.titulo}</strong>
                    <div className="crm-actions"><button onClick={() => edit(n)}>Editar</button><button onClick={() => { if (window.confirm("Excluir negócio?")) setItems(old => old.filter(x => x.id !== n.id)); }}>Excluir</button></div>
                    <select aria-label="Mover negócio" value={n.status} onChange={e => move(n.id, e.target.value)}>{columns.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select>
                  </article>
                ))}
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
      {profileOpen && <Profile onClose={() => setProfileOpen(false)} />}
    </div>
  );
}
