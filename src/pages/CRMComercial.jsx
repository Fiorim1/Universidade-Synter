import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import CRMProdutos, {
  calcularTotalProdutos,
} from "../components/CRMProdutos";
import CRMTarefas from "../components/CRMTarefas";
import CRMPagamentos from "../components/CRMPagamentos";
import "../styles/CRMComercial.css";
import "../styles/CRMComercialAbas.css";
import CRMRelatorios, { FiltrosCRM, EncerramentoCRM, filtrarCRM, filtrosIniciais } from "../components/CRMRelatorios";
const KEY = "synter-crm-comercial-v1";
const SEQUENCE_KEY = `${KEY}-sequence`;
const TAG_KEY = `${KEY}-tags`;

function normalizarTags(value) {
  const values = Array.isArray(value) ? value : String(value || "").split(/[,;]+/);
  const unique = new Map();
  values.forEach(v => { const t = String(v).trim(); if (t && !unique.has(t.toLocaleLowerCase("pt-BR"))) unique.set(t.toLocaleLowerCase("pt-BR"), t); });
  return [...unique.values()];
}
function whatsappURL(value) {
  const raw = String(value || "").trim();
  if (!/^[+\d\s().-]+$/.test(raw)) return null;
  let digits = raw.replace(/\D/g, "");
  if (!raw.startsWith("+") && (digits.length === 10 || digits.length === 11)) digits = "55" + digits;
  else if (!raw.startsWith("+") && !/^55\d{10,11}$/.test(digits)) return null;
  return /^[1-9]\d{9,14}$/.test(digits) ? `https://wa.me/${digits}` : null;
}
const categoriasTags = ["A fazer", "Em andamento", "Concluídos"];
const coresTags = ["#e6a34d", "#ed7777", "#62b5eb", "#db8ebc", "#64c6a0", "#a6a0ee"];
function TagPill({ nome, meta, onRemove }) {
  const cor = meta?.[nome.toLocaleLowerCase("pt-BR")]?.cor || coresTags[0];
  return <span className="crm-tag" style={{"--tag-color": cor}}><i aria-hidden="true" />{nome}{onRemove && <button type="button" aria-label={`Remover ${nome}`} onClick={onRemove}>×</button>}</span>;
}
function ContatoLink({ value }) {
  const url = whatsappURL(value);
  return url ? <a className="crm-whatsapp" href={url} target="_blank" rel="noopener noreferrer" title="Abrir WhatsApp" aria-label={`Abrir WhatsApp de ${value}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z"/><path d="M9 8c-2 2 3 7 5 6l1-1-2-1-1 1-2-2 1-1-1-2Z"/></svg>{value}</a> : null;
}
function EditorTags({ value, catalogo, meta, onCreate, onChange }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [categoria, setCategoria] = useState(categoriasTags[0]);
  const [cor, setCor] = useState(coresTags[0]);
  const selected = normalizarTags(value);
  const names = normalizarTags(catalogo);
  const key = t => t.toLocaleLowerCase("pt-BR");
  const exists = names.find(t => key(t) === key(text.trim()));
  function toggle(t) { onChange(selected.some(x => key(x) === key(t)) ? selected.filter(x => key(x) !== key(t)) : [...selected, t]); }
  function add() {
    const nome = text.trim();
    if (!nome) return;
    if (!exists) { if (!onCreate(nome, categoria, cor)) return; }
    const t = exists || nome;
    if (!selected.some(x => key(x) === key(t))) onChange([...selected, t]);
    setText("");
  }
  return <div className="crm-tag-editor">
    <div className="crm-tag-trigger"><div className="crm-tag-list">{selected.map(t => <TagPill key={t} nome={t} meta={meta} onRemove={() => toggle(t)} />)}</div><button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{selected.length ? "Selecionar tags" : "Selecionar ou criar tags"} <span>{open ? "⌃" : "⌄"}</span></button></div>
    {open && <div className="crm-tag-menu">
      <input aria-label="Buscar ou criar tag" placeholder="Buscar ou criar tag..." value={text} onChange={e => setText(e.target.value)} onKeyDown={e => {if(e.key === "Enter") {e.preventDefault(); add();}}}/>
      {categoriasTags.map(c => <section className="crm-tag-group" key={c}><small>{c}</small>{names.filter(t => (meta[key(t)]?.categoria || categoriasTags[0]) === c && key(t).includes(key(text))).map(t => <button className="crm-tag-option" type="button" key={t} aria-pressed={selected.some(x => key(x) === key(t))} onClick={() => toggle(t)}><TagPill nome={t} meta={meta}/><span>{selected.some(x => key(x) === key(t)) ? "✓" : ""}</span></button>)}</section>)}
      {text.trim() && !exists && <div className="crm-tag-new"><small>CRIAR NOVA TAG</small><select aria-label="Categoria da tag" value={categoria} onChange={e => setCategoria(e.target.value)}>{categoriasTags.map(c => <option key={c}>{c}</option>)}</select><div className="crm-tag-colors">{coresTags.map(c => <button key={c} type="button" aria-label={`Cor ${c}`} aria-pressed={cor === c} style={{background:c}} onClick={() => setCor(c)}>{cor === c ? "✓" : ""}</button>)}</div><button type="button" className="crm-tag-save" onClick={add}>+ Criar e selecionar</button></div>}
      <button type="button" className="crm-tag-done" onClick={() => setOpen(false)}>Concluir seleção</button>
    </div>}
  </div>;
}
function EditorContato({value, onChange}) {
  const [editing, setEditing] = useState(false);
  return <div className="crm-contact-editor">{whatsappURL(value) && !editing ? <div className="crm-contact-display"><ContatoLink value={value}/><button type="button" onClick={() => setEditing(true)} aria-label="Editar telefone">✎</button></div> : <input type="tel" aria-label="Telefone do contato" placeholder="(48) 99999-9999" value={value ?? ""} onChange={e => onChange(e.target.value)} onBlur={() => setEditing(false)} onKeyDown={e => {if(e.key === "Enter") {e.preventDefault(); e.currentTarget.blur();}}}/>}</div>;
}

function proximoCodigo(items) {
  const ultimo = items.reduce((max, item) => {
    const match = /^SYN-CRM-(\d+)$/.exec(item.codigoComercial || "");
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  const contador = Number(localStorage.getItem(SEQUENCE_KEY)) || 0;
  const next = Math.max(ultimo, contador) + 1;
  localStorage.setItem(SEQUENCE_KEY, String(next));
  return `SYN-CRM-${String(next).padStart(7, "0")}`;
}
const fields = [
  ["responsavel", "Atribuído a"],
  ["tags", "Tags"],
  ["prazo", "Prazo", "datetime-local"],
  ["origem", "Origem da oportunidade"],
  ["perfil", "Perfil do cliente"],
  ["linha", "Linha de interesse"],
  ["observacao", "Observação gerencial", "textarea"],
  ["probabilidade", "Probabilidade de fechamento (%)", "number"],
  ["contato", "Contato"],
];
const tabs = [
  "Gerais",
  "Documentos",
  "Pagamentos",
  "Tarefas",
  "Produtos",
];
const columns = [
  ["concluido", "Concluído"],
  ["aberto", "Aberto"],
  ["perdido", "Perdido"],
];
function moeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
function DocIcon({ name }) {
  const paths = {
    upload: "M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4",
    plus: "M12 5v14M5 12h14",
    folder: "M3 7V5h7l2 2h9v13H3z",
    file: "M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h7",
    download: "M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4",
    trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7",
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export default function CRMComercial() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [items, setItems] = useState(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem(KEY) || "[]"
      );
      if (!Array.isArray(data)) return [];
      return data.map((item) => item.codigoComercial ? item : {
        ...item,
        codigoComercial: proximoCodigo(data),
      });
    } catch {
      return [];
    }
  });
  const [tagCatalog, setTagCatalog] = useState(() => {
    try { return normalizarTags(JSON.parse(localStorage.getItem(TAG_KEY) || "[]")); } catch { return []; }
  });
  const [tagMeta, setTagMeta] = useState(() => { try { return JSON.parse(localStorage.getItem(TAG_KEY + "-meta") || "{}") || {}; } catch { return {}; } });
  function criarTag(nome, categoria, cor) {
    const next = normalizarTags([...catalogoTags, nome]);
    const meta = {...tagMeta, [nome.toLocaleLowerCase("pt-BR")]: {categoria, cor}};
    try { localStorage.setItem(TAG_KEY + "-meta", JSON.stringify(meta)); localStorage.setItem(TAG_KEY, JSON.stringify(next)); }
    catch { alert("Não foi possível salvar a tag."); return false; }
    setTagMeta(meta); setTagCatalog(next); return true;
  }
  const catalogoTags = normalizarTags([...tagCatalog, ...items.flatMap(n => normalizarTags(n.tags))]);
  const [error, setError] = useState("");
  const [active, setActive] = useState(null);
  const [view, setView] = useState("funil");
  const [search, setSearch] = useState("");
  const [filtros, setFiltros] = useState(filtrosIniciais);
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState("Gerais");
  const [note, setNote] = useState("");
  const target =
    view === "fechados"
      ? "concluido"
      : view === "perdidos"
      ? "perdido"
      : null;
  const visible = filtrarCRM(items, filtros, search, target);
  const totalNegocios = visible.reduce(
    (total, negocio) =>
      total + (Number(negocio.valor) || 0),
    0
  );
  function changeView(next) {
    setView(next);
    setSearch("");
    setFiltros(filtrosIniciais);
  }
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
      setError("");
    } catch {
      setError("Não foi possível salvar os dados.");
    }
  }, [items]);
  function open(n) {
    setDraft({
      ...n,
      tags: normalizarTags(n.tags),
      produtos: Array.isArray(n.produtos)
        ? n.produtos.map((produto) => ({ ...produto }))
        : [],
      pagamento: {
        codigo: "",
        descricao: "",
        tipo: "",
        observacao: "",
        ...(n.pagamento || {}),
      },
    });
    setTab("Gerais");
    setNote("");
  }
  function add(status) {
    let codigoComercial;
    try {
      codigoComercial = proximoCodigo(items);
    } catch {
      setError("Não foi possível gerar o código do negócio.");
      return;
    }
    open({
      codigoComercial,
      id: crypto.randomUUID(),
      titulo: "",
      status,
      criado: new Date().toISOString(),
      valor: "",
      produtos: [],
      notas: [],
      historico: [],
      pagamento: {
        codigo: "",
        descricao: "",
        tipo: "",
        observacao: "",
      },
    });
  }
  function edit(n) {
    open(n);
  }
  function change(key, value) {
    setDraft((d) => ({
      ...d,
      [key]: value,
    }));
  }
  /* ==========================================
     INTEGRAÇÃO COM A TABELA DE PREÇOS
  ========================================== */
  function atualizarProdutos(produtos) {
    setDraft((d) => ({
      ...d,
      produtos,
      valor: calcularTotalProdutos(produtos),
    }));
  }
  /* ==========================================
     CONDIÇÕES DE PAGAMENTO
  ========================================== */
  function atualizarPagamento(pagamento) {
    setDraft((d) => ({
      ...d,
      pagamento,
    }));
  }
  function move(id, status) {
    const n = items.find(item => item.id === id);
    if (!n || n.status === status) return;
    open({ ...n, status, encerramento: {} });
  }
  function mudarStatus(status) {
    setDraft(d => d.status === status ? d : { ...d, status, encerramento: {} });
    setTab("Gerais");
  }
  function save(e) {
    e.preventDefault();
    if (!draft.titulo.trim()) {
      setTab("Gerais");
      return;
    }
    if (draft.status !== "aberto" && (!draft.encerramento?.motivo || !draft.encerramento?.relato?.trim())) {
      setTab("Gerais");
      alert("Informe o motivo e o relato do encerramento.");
      return;
    }
    const produtos = draft.produtos || [];
    const produtoInvalido = produtos.some(
      (produto) =>
        !Number.isInteger(Number(produto.quantidade)) ||
        Number(produto.quantidade) < 1 ||
        produto.valorUnitario === "" ||
        !Number.isFinite(Number(produto.valorUnitario)) ||
        Number(produto.valorUnitario) < 0 ||
        Number(produto.desconto || 0) < 0 ||
        Number(produto.desconto || 0) > 100
    );
    if (produtoInvalido) {
      setTab("Produtos");
      alert(
        "Confira as quantidades e valores dos produtos."
      );
      return;
    }
    const previous = items.find(
      (n) => n.id === draft.id
    );
    const historico = [
      ...(draft.historico || []),
      {
        texto: previous
          ? `Negócio atualizado: ${
              columns.find(
                (c) => c[0] === draft.status
              )?.[1]
            }`
          : "Negócio criado",
        data: new Date().toISOString(),
      },
    ];
    /* REGISTRA ALTERAÇÕES NO PAGAMENTO */
    const codigoAnterior =
      previous?.pagamento?.codigo || "";
    const codigoAtual =
      draft.pagamento?.codigo || "";
    if (codigoAnterior !== codigoAtual) {
      historico.push({
        texto: codigoAtual
          ? `Condição de pagamento definida: ${
              draft.pagamento.codigo
            } - ${draft.pagamento.descricao}`
          : "Condição de pagamento removida",
        data: new Date().toISOString(),
      });
    }
    const saved = {
      ...draft,
      titulo: draft.titulo.trim(),
      tags: normalizarTags(draft.tags),
      encerramento: draft.status === "aberto" ? null : { ...draft.encerramento, data: draft.encerramento?.data || new Date().toISOString() },
      valor: produtos.length
        ? calcularTotalProdutos(produtos)
        : draft.valor,
      historico,
    };
    const nextItems = previous
      ? items.map((n) =>
          n.id === saved.id ? saved : n
        )
      : [...items, saved];
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify(nextItems)
      );
      setItems(nextItems);
      const nextTags = normalizarTags([...catalogoTags, ...saved.tags]);
      setTagCatalog(nextTags);
      try { localStorage.setItem(TAG_KEY, JSON.stringify(nextTags)); } catch { /* Tags remain stored with the deal. */ }
      setError("");
      setDraft(null);
    } catch {
      alert(
        "Não foi possível salvar o negócio. Verifique o espaço de armazenamento."
      );
    }
  }
  function addNote() {
    if (!note.trim()) return;
    setDraft((d) => ({
      ...d,
      notas: [
        ...(d.notas || []),
        {
          texto: note.trim(),
          data: new Date().toISOString(),
        },
      ],
    }));
    setNote("");
  }
  function removerRegistro(aba, indice) {
    setDraft((d) => ({
      ...d,
      registros: {
        ...d.registros,
        [aba]: (d.registros?.[aba] || []).filter(
          (_, i) => i !== indice
        ),
      },
    }));
  }
  async function attach(e) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    const result = [];
    const negocioId = draft.id;
    for (const f of files) {
      if (f.size > 1024 * 1024) {
        alert(
          "Limite de 1 MB por arquivo nesta versão local."
        );
        continue;
      }
      try {
        const data = await new Promise(
          (resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result);
            r.onerror = reject;
            r.readAsDataURL(f);
          }
        );
        result.push({
          nome: f.name,
          data,
        });
      } catch {
        alert("Falha ao ler arquivo.");
      }
    }
    setDraft((d) =>
      d && d.id === negocioId
        ? {
            ...d,
            arquivos: [
              ...(d.arquivos || []),
              ...result,
            ],
          }
        : d
    );
  }
  const drawerOpen = Boolean(draft);
  useEffect(() => {
    if (!drawerOpen) return;
    const handler = (e) => {
      if (e.key === "Escape") {
        setDraft(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () =>
      window.removeEventListener("keydown", handler);
  }, [drawerOpen]);
  return (
    <div className="synter-crm">
      <Header />
      {/* HERO */}
      <section className="crm-hero">
        <div className="crm-container crm-hero-inner">
          <div className="crm-profile">
            <UserProfileButton
              onClick={() => setProfileOpen(true)}
            />
          </div>
          <div className="crm-eyebrow">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 2 9 5-9 5-9-5 9-5Z" />
              <path d="M3 7v10l9 5 9-5V7M12 12v10" />
            </svg>
            GESTÃO E DESENVOLVIMENTO COMERCIAL
          </div>
          <h1>CRM Comercial</h1>
          <p>
            Organize suas oportunidades e acompanhe
            seus negócios em um único lugar.
          </p>
        </div>
      </section>
      {/* CONTEÚDO PRINCIPAL */}
      <main className="crm-container crm-main">
        <nav
          className="crm-tabs"
          aria-label="Áreas do CRM"
        >
          <button
            aria-pressed={view === "funil"}
            onClick={() => changeView("funil")}
          >
            Funil de vendas
          </button>
          <button
            aria-pressed={view === "fechados"}
            onClick={() => changeView("fechados")}
          >
            Negócios fechados
          </button>
          <button
            aria-pressed={view === "perdidos"}
            onClick={() => changeView("perdidos")}
          >
            Negócios perdidos
          </button>
          <button aria-pressed={view === "relatorios"} onClick={() => changeView("relatorios")}>Relatórios comerciais</button>
        </nav>
        {view === "relatorios" ? <CRMRelatorios items={items} /> : <>
        <div className="crm-section-heading">
          <div className="crm-heading-text">
            <h2>
              {view === "perdidos"
                ? "NEGÓCIOS PERDIDOS"
                : view === "fechados"
                ? "NEGÓCIOS FECHADOS"
                : "FUNIL DE VENDAS"}
            </h2>
            <p>
              {view === "perdidos"
                ? "Consulte os negócios perdidos."
                : view === "fechados"
                ? "Consulte os negócios concluídos."
                : "Gerencie suas oportunidades comerciais."}
            </p>
          </div>
          {view === "funil" && (
            <button
              className="crm-primary"
              onClick={() => {
                setSearch("");
                add("aberto");
              }}
            >
              + Novo negócio
            </button>
          )}
        </div>
        {error && (
          <p className="crm-error" role="alert">
            {error}
          </p>
        )}
        {/* FILTRO */}
        <div className="crm-toolbar">
          <label className="crm-search">
            Filtro
            <input
              type="search"
              placeholder="Pesquisar negócio..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </label>
        </div>
        <FiltrosCRM items={items} filtros={filtros} onChange={setFiltros} />
        {/* RESUMO */}
        <div className="crm-summary">
          Total de negócios:{" "}
          <strong>{visible.length}</strong>
          {visible.length !== items.length && (
            <span> de {items.length} cadastrados</span>
          )}
          <span> • {moeda(totalNegocios)}</span>
        </div>
        {/* FUNIL */}
        <div
          className={`crm-board ${
            target ? "crm-single" : ""
          }`}
        >
          {columns
            .filter(([id]) => !target || id === target)
            .map(([status, label]) => {
              const negocios = visible.filter(
                (n) => n.status === status
              );
              const totalColuna = negocios.reduce(
                (total, n) =>
                  total + (Number(n.valor) || 0),
                0
              );
              return (
                <section
                  key={status}
                  className={`crm-column ${
                    active === status ? "crm-active" : ""
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setActive(status);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    move(
                      e.dataTransfer.getData("text/plain"),
                      status
                    );
                    setActive(null);
                  }}
                >
                  <div className="crm-column-heading">
                    <h3 className={`crm-status ${status}`}>
                      {label}
                    </h3>
                    {view === "funil" && (
                      <button
                        className="crm-plus"
                        aria-label={`Adicionar em ${label}`}
                        onClick={() => add(status)}
                      >
                        +
                      </button>
                    )}
                  </div>
                  <p className="crm-count">
                    {negocios.length}{" "}
                    {negocios.length === 1
                      ? "negócio"
                      : "negócios"}
                    {" • "}
                    {moeda(totalColuna)}
                  </p>
                  {view === "funil" && (
                    <button
                      className="crm-add"
                      onClick={() => add(status)}
                    >
                      + Adicionar negócio rápido
                    </button>
                  )}
                  {target && !negocios.length && (
                    <p className="crm-empty">
                      Nenhum negócio encontrado.
                    </p>
                  )}
                  {negocios.map((n) => (
                    <article
                      className="crm-card"
                      key={n.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData(
                          "text/plain",
                          n.id
                        );
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onDragEnd={() => setActive(null)}
                    >
                      <button
                        className="crm-card-title"
                        onClick={() => edit(n)}
                      >
                        {n.titulo}
                      </button>
                      <p>
                        <strong>{moeda(n.valor)}</strong>
                      </p>
                      {!!n.produtos?.length && (
                        <small>
                          {n.produtos.length} itens cadastrados
                        </small>
                      )}
                      {!!normalizarTags(n.tags).length && <div className="crm-tag-list">{normalizarTags(n.tags).map(t => <TagPill key={t} nome={t} meta={tagMeta}/>)}</div>}
                      <ContatoLink value={n.contato} />
                      {/* CONDIÇÃO NO CARD */}
                      {!!n.pagamento?.codigo && (
                        <p>
                          <small>
                            Pagamento: {n.pagamento.codigo}
                            {" - "}
                            {n.pagamento.descricao}
                          </small>
                        </p>
                      )}
                      <div className="crm-actions">
                        <button onClick={() => edit(n)}>
                          Editar
                        </button>
                        <button
                          onClick={() => {
                            if (
                              window.confirm("Excluir negócio?")
                            ) {
                              setItems((old) =>
                                old.filter(
                                  (x) => x.id !== n.id
                                )
                              );
                            }
                          }}
                        >
                          Excluir
                        </button>
                      </div>
                      <select
                        aria-label="Mover negócio"
                        value={n.status}
                        onChange={(e) =>
                          move(n.id, e.target.value)
                        }
                      >
                        {columns.map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </article>
                  ))}
                </section>
              );
            })}
        </div>
        </>}
      </main>
      <Footer />
      {/* PAINEL LATERAL */}
      {draft && (
        <div
          className="crm-overlay"
          onClick={() => setDraft(null)}
        >
          <form
            className="crm-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Detalhes do negócio"
            onClick={(e) => e.stopPropagation()}
            onSubmit={save}
          >
            <header className="crm-drawer-head">
              <input
                aria-label="Título do negócio"
                placeholder="Título do negócio"
                value={draft.titulo}
                onChange={(e) =>
                  change("titulo", e.target.value)
                }
                autoFocus
                required
              />
              <small>{draft.codigoComercial}</small>
              <button
                type="button"
                onClick={() => setDraft(null)}
                aria-label="Fechar"
              >
                ×
              </button>
            </header>
            {/* ETAPAS */}
            <div className="crm-stages">
              {columns.map(([id, label]) => (
                <button
                  type="button"
                  key={id}
                  className={`crm-stage ${id}`}
                  aria-pressed={draft.status === id}
                  onClick={() => mudarStatus(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            {/* ABAS */}
            <nav className="crm-detail-tabs">
              {tabs.map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-pressed={tab === t}
                  onClick={() => {
                    setTab(t);
                  }}
                >
                  {t}
                </button>
              ))}
            </nav>
            <div className={`crm-drawer-body ${tab !== "Gerais" ? "crm-drawer-body-full" : ""}`}>
              <section className="crm-detail-fields">
                {/* ABA GERAIS */}
                {tab === "Gerais" ? (
                  <>
                    <h3>SOBRE O NEGÓCIO</h3>
                    {draft.status !== "aberto" && <EncerramentoCRM status={draft.status} value={draft.encerramento || {}} onChange={v => change("encerramento", v)} />}
                    <label>
                      Valor (BRL)
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={draft.valor ?? ""}
                        readOnly={!!draft.produtos?.length}
                        onChange={(e) =>
                          change("valor", e.target.value)
                        }
                      />
                      {!!draft.produtos?.length && (
                        <small>
                          Valor calculado automaticamente
                          pela aba Produtos.
                        </small>
                      )}
                    </label>
                    <label>
                      Criado
                      <span>
                        {draft.criado
                          ? new Date(
                              draft.criado
                            ).toLocaleString("pt-BR")
                          : "Não registrado"}
                      </span>
                    </label>
                    {/* RESUMO DO PAGAMENTO */}
                    <label>
                      Condição de pagamento
                      <span>
                        {draft.pagamento?.codigo
                          ? `${draft.pagamento.codigo} - ${draft.pagamento.descricao}`
                          : "Não definida"}
                      </span>
                    </label>
                    {fields.map(([key, label, type]) => key === "tags" || key === "contato" ? (
                      <div className="crm-custom-field" key={key}><span>{label}</span>{key === "tags" ? <EditorTags key={draft.id} value={draft.tags} catalogo={catalogoTags} meta={tagMeta} onCreate={criarTag} onChange={v => change("tags", v)} /> : <EditorContato key={draft.id} value={draft.contato} onChange={v => change("contato", v)}/>}</div>
                    ) : (
                      <label key={key}>
                        {label}
                        {type === "textarea" ? (
                          <textarea
                            rows={4}
                            value={draft[key] || ""}
                            onChange={(e) =>
                              change(key, e.target.value)
                            }
                          />
                        ) : (
                          <input
                            type={type || "text"}
                            min={
                              type === "number"
                                ? 0
                                : undefined
                            }
                            max={
                              type === "number"
                                ? 100
                                : undefined
                            }
                            value={draft[key] ?? ""}
                            onChange={(e) =>
                              change(key, e.target.value)
                            }
                          />
                        )}
                      </label>
                    ))}
                  </>
                ) : tab === "Produtos" ? (
                  /* ABA PRODUTOS */
                  <>
                    <CRMProdutos
                      produtos={draft.produtos || []}
                      onChange={atualizarProdutos}
                    />
                    {!!draft.registros?.Produtos?.length && (
                      <>
                        <h3>REGISTROS ANTERIORES</h3>
                        {draft.registros.Produtos.map(
                          (registro, indice) => (
                            <div
                              className="crm-record"
                              key={indice}
                            >
                              {registro}
                              <button
                                type="button"
                                onClick={() =>
                                  removerRegistro(
                                    "Produtos",
                                    indice
                                  )
                                }
                              >
                                Excluir
                              </button>
                            </div>
                          )
                        )}
                      </>
                    )}
                  </>
                ) : tab === "Pagamentos" ? (
                  /* NOVA ABA PAGAMENTOS */
                  <>
                    <CRMPagamentos
                      pagamento={draft.pagamento}
                      valorNegocio={draft.valor}
                      onChange={atualizarPagamento}
                    />
                    {!!draft.registros?.Pagamentos?.length && (
                      <>
                        <h3>REGISTROS ANTERIORES</h3>
                        {draft.registros.Pagamentos.map(
                          (registro, indice) => (
                            <div
                              className="crm-record"
                              key={indice}
                            >
                              {registro}
                              <button
                                type="button"
                                onClick={() =>
                                  removerRegistro(
                                    "Pagamentos",
                                    indice
                                  )
                                }
                              >
                                Excluir
                              </button>
                            </div>
                          )
                        )}
                      </>
                    )}
                  </>
                ) : tab === "Tarefas" ? (
                  <CRMTarefas
                    tarefas={draft.tarefas}
                    anteriores={draft.registros?.Tarefas}
                    onChange={(tarefas) => change("tarefas", tarefas)}
                  />
                ) : tab === "Documentos" ? (
                  <div className="crm-docs">
                    <h3>DOCUMENTOS DO NEGÓCIO</h3>
                    <p>Organize os arquivos da negociação em um único lugar.</p>
                    <div className="crm-doc-upload">
                      <DocIcon name="upload" />
                      <strong>Adicionar documentos</strong>
                      <p>Propostas, contratos, orçamentos e outros arquivos.</p>
                      <button type="button" className="crm-doc-select"
                        onClick={() => document.getElementById("crm-doc-input").click()}>
                        <DocIcon name="plus" /> Selecionar arquivos
                      </button>
                      <input id="crm-doc-input" type="file" multiple hidden onChange={attach} />
                      <small>Limite de 1 MB por arquivo</small>
                    </div>
                    <div className="crm-doc-heading">
                      <h3>ARQUIVOS ANEXADOS</h3>
                      <small>{(draft.arquivos || []).length} arquivo(s)</small>
                    </div>
                    {!(draft.arquivos || []).length && (
                      <div className="crm-doc-empty"><DocIcon name="folder" />Nenhum documento anexado.</div>
                    )}
                    {(draft.arquivos || []).map((f, i) => (
                      <div className="crm-doc-card" key={i}>
                        <div className="crm-doc-file-icon"><DocIcon name="file" /></div>
                        <div className="crm-doc-info">
                          <strong>{f.nome}</strong>
                          <small>{f.nome.includes(".") ? f.nome.split(".").pop().toUpperCase() : "Arquivo"}</small>
                        </div>
                        <a className="crm-doc-action" href={f.data} download={f.nome} title="Baixar arquivo" aria-label={`Baixar ${f.nome}`}><DocIcon name="download" /></a>
                        <button type="button" className="crm-doc-action crm-doc-delete" title="Excluir arquivo" aria-label={`Excluir ${f.nome}`}
                          onClick={() => setDraft(d => ({ ...d, arquivos: (d.arquivos || []).filter((_, j) => j !== i) }))}>
                          <DocIcon name="trash" />
                        </button>
                      </div>
                    ))}
                    <p className="crm-doc-hint">Clique em Salvar negócio para manter as alterações.</p>
                  </div>
                ) : null}
              </section>
              {/* ANOTAÇÕES E HISTÓRICO SOMENTE EM GERAIS */}
              {tab === "Gerais" && (
              <aside className="crm-detail-notes">
                <h3>ANOTAÇÕES</h3>
                <textarea
                  rows={4}
                  placeholder="Escreva uma anotação..."
                  value={note}
                  onChange={(e) =>
                    setNote(e.target.value)
                  }
                />
                <button
                  type="button"
                  onClick={addNote}
                >
                  Enviar
                </button>
                {(draft.notas || []).map((n, i) => (
                  <div
                    className="crm-record"
                    key={i}
                  >
                    {n.texto}
                    <small>
                      {new Date(n.data).toLocaleString("pt-BR")}
                    </small>
                  </div>
                ))}
                <h3>HISTÓRICO</h3>
                {!(draft.historico || []).length && (
                  <p>Sem dados para exibir</p>
                )}
                {[...(draft.historico || [])]
                  .reverse()
                  .map((n, i) => (
                    <div
                      className="crm-record"
                      key={i}
                    >
                      {n.texto}
                      <small>
                        {new Date(
                          n.data
                        ).toLocaleString("pt-BR")}
                      </small>
                    </div>
                  ))}
              </aside>
              )}
            </div>
            {/* RODAPÉ DO PAINEL */}
            <footer className="crm-drawer-footer">
              <button
                type="button"
                onClick={() => setDraft(null)}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="crm-save"
              >
                Salvar negócio
              </button>
            </footer>
          </form>
        </div>
      )}
      {profileOpen && (
        <Profile
          onClose={() => setProfileOpen(false)}
        />
      )}
    </div>
  );
}
