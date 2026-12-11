import { useAuth } from "../context/AuthContext";
import { supabase } from "../services/supabaseClient";
import { useState, useEffect, useRef } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import CRMProdutos, {
  calcularTotalProdutos,
} from "../components/CRMProdutos";
import { CRMTarefas } from "../components/CRMTarefas";
import CRMPagamentos from "../components/CRMPagamentos";
import "../styles/CRMComercial.css";
import "../styles/CRMComercialAbas.css";
import CRMRelatorios, { FiltrosCRM, EncerramentoCRM, filtrarCRM, filtrosIniciais } from "../components/CRMRelatorios";
import { CONDICOES_PAGAMENTO_SYNTER, textoCondicaoPagamento } from "../data/condicoesPagamentoSynter.js";
function pagamentoIntegrado(texto) {
  const raw = String(texto || "");
  const c = CONDICOES_PAGAMENTO_SYNTER.find(([codigo, descricao]) => textoCondicaoPagamento(codigo, descricao) === raw);
  return c ? {codigo:c[0], descricao:c[1], tipo:c[2]} : {codigo:"", descricao:raw, tipo:""};
}
function ProdutosIntegrados({negocio}) {
  return <div className="crm-detail-fields"><h3>PRODUTOS DO ORÇAMENTO</h3><p>Consulta somente. Altere os produtos no módulo de orçamentos.</p>
    {(negocio.produtos || []).map(p => <div className="crm-record" key={p.id}><div><strong>{p.referencia} — {p.descricao}</strong><p>{p.tipo}</p><p>{p.quantidade} × {moeda(p.valorUnitario)} = {moeda(p.subtotal ?? p.quantidade * p.valorUnitario)}</p><small>Preço de referência: {moeda(p.valorTabela)}</small></div></div>)}
    <p>Subtotal: {moeda(negocio.subtotalProdutos)}</p><p>Frete: {moeda(negocio.frete)}</p><strong>Total: {moeda(negocio.valor)}</strong></div>;
}
function PagamentoIntegrado({negocio}) {
  return <div className="crmpg-container"><h3>PAGAMENTOS</h3><p>Condição sincronizada com o orçamento.</p><div className="crmpg-valor"><span>VALOR TOTAL DO NEGÓCIO</span><strong>{moeda(negocio.valor)}</strong></div><div className="crmpg-selecionado"><strong>{negocio.condicaoPagamentoOrcamento || "Não definida"}</strong></div></div>;
}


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

const coresTags = ["#e6a34d", "#ed7777", "#62b5eb", "#db8ebc", "#64c6a0", "#a6a0ee"];
function TagPill({ nome, meta, onRemove }) {
  const cor = meta?.[nome.toLocaleLowerCase("pt-BR")]?.cor || coresTags[0];
  return <span className="crm-tag" style={{"--tag-color": cor}}><i aria-hidden="true" />{nome}{onRemove && <button type="button" aria-label={`Remover ${nome}`} onClick={onRemove}>×</button>}</span>;
}
function ContatoLink({ value }) {
  const url = whatsappURL(value);
  return url ? <a className="crm-whatsapp" href={url} target="_blank" rel="noopener noreferrer" title="Abrir WhatsApp" aria-label={`Abrir WhatsApp de ${value}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z"/><path d="M9 8c-2 2 3 7 5 6l1-1-2-1-1 1-2-2 1-1-1-2Z"/></svg>{value}</a> : null;
}
function EditorTags({ value, catalogo, meta, onCreate, onDelete, onChange, disabled }) {
  const [open,setOpen]=useState(false), [text,setText]=useState(""), [cor,setCor]=useState(coresTags[2]), [busy,setBusy]=useState(false);
  const selected=normalizarTags(value), key=t=>t.toLocaleLowerCase("pt-BR"), names=normalizarTags(catalogo);
  const exists=names.find(t=>key(t)===key(text.trim()));
  const toggle=t=>onChange(selected.some(x=>key(x)===key(t))?selected.filter(x=>key(x)!==key(t)):[...selected,t]);
  async function add(){if(busy||!text.trim()||disabled)return;setBusy(true);try{const t=exists||await onCreate(text.trim(),cor);if(t&&!selected.some(x=>key(x)===key(t)))onChange([...selected,t]);if(t)setText("");}finally{setBusy(false);}}
  return <div className="crm-tag-editor"><div className="crm-tag-trigger"><div className="crm-tag-list">{selected.map(t=><TagPill key={t} nome={t} meta={meta} onRemove={disabled||busy?undefined:()=>toggle(t)}/>)}</div>{!disabled&&<button type="button" onClick={()=>setOpen(!open)} aria-expanded={open}>Selecionar tags <span>{open?"⌃":"⌄"}</span></button>}</div>
  {open&&!disabled&&<div className="crm-tag-menu"><input maxLength={80} placeholder="Buscar ou criar tag..." value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();add();}}}/><small>MINHAS TAGS</small>{names.filter(t=>key(t).includes(key(text))).map(t=><div className="crm-tag-row" key={t}><button type="button" className="crm-tag-option" disabled={busy} aria-pressed={selected.some(x=>key(x)===key(t))} onClick={()=>toggle(t)}><TagPill nome={t} meta={meta}/><span>{selected.some(x=>key(x)===key(t))?"✓":""}</span></button><button type="button" className="crm-tag-trash" disabled={busy} aria-label={`Excluir ${t}`} onClick={async()=>{if(!window.confirm(`Excluir a tag ${t} de todos os seus negócios?`))return;setBusy(true);try{await onDelete(t);}finally{setBusy(false);}}}><DocIcon name="trash"/></button></div>)}
  {text.trim()&&!exists&&<div className="crm-tag-new"><small>CRIAR NOVA TAG</small><div className="crm-tag-colors">{coresTags.map(c=><button type="button" key={c} style={{background:c}} aria-label={`Cor ${c}`} aria-pressed={cor===c} onClick={()=>setCor(c)}>{cor===c?"✓":""}</button>)}</div><button type="button" disabled={busy} onClick={add}>+ Criar e selecionar</button></div>}<button type="button" className="crm-tag-done" onClick={()=>setOpen(false)}>Concluir seleção</button></div>}</div>;
}
function EditorContato({value, onChange}) {
  const [editing, setEditing] = useState(false);
  return <div className="crm-contact-editor">{whatsappURL(value) && !editing ? <div className="crm-contact-display"><ContatoLink value={value}/><button type="button" onClick={() => setEditing(true)} aria-label="Editar telefone">✎</button></div> : <input type="tel" aria-label="Telefone do contato" placeholder="(48) 99999-9999" value={value ?? ""} onChange={e => onChange(e.target.value)} onBlur={() => setEditing(false)} onKeyDown={e => {if(e.key === "Enter") {e.preventDefault(); e.currentTarget.blur();}}}/>}</div>;
}

const fields = [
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

export default function CRMComercial(){
 const {user,loading}=useAuth();
 if(loading && !user)return <div className="synter-crm"><Header/><section className="crm-hero"><div className="crm-container crm-hero-inner"><h1>CRM Comercial</h1><p>Organize suas oportunidades e acompanhe seus negócios em um único lugar.</p></div></section></div>;
 if(!user)return <p>Entre na sua conta para acessar o CRM.</p>;
 return <CRMConta key={user.id} user={user}/>;
}
function CRMConta({user}) {
  const [profileOpen,setProfileOpen]=useState(false);
  const [items,setItems]=useState([]), [tags,setTags]=useState([]), [ready,setReady]=useState(false), [busy,setBusy]=useState(false);
  const lock=useRef(false);
  const catalogoTags=tags.map(t=>t.nome);
  const tagMeta=Object.fromEntries(tags.map(t=>[t.nome.toLocaleLowerCase("pt-BR"),t]));
  const decode=r=>({...r.dados,id:r.id,owner_id:r.user_id,orcamento_id:r.orcamento_id,versao:r.versao,...(r.orcamento_id ? {pagamento:pagamentoIntegrado(r.dados.condicaoPagamentoOrcamento)} : {}),codigoComercial:`SYN-CRM-${String(r.codigo).padStart(7,"0")}`});
  async function load(){const [a,b,c]=await Promise.all([supabase.from("crm_negocios").select("*").order("codigo",{ascending:false}).limit(1000),supabase.from("crm_tags").select("*").eq("user_id",user.id).order("nome"),supabase.from("crm_negocio_tags_privadas").select("negocio_id,tags").eq("user_id",user.id).limit(1000)]);if(a.error||b.error||c.error)throw a.error||b.error||c.error;const m=new Map(c.data.map(x=>[x.negocio_id,x.tags]));return [a.data.map(r=>({...decode(r),tags:m.get(r.id)||[]})),b.data];}
  async function criarTag(nome,cor){const {data,error}=await supabase.from("crm_tags").insert({nome,cor,user_id:user.id}).select().single();if(error){alert(error.message);return null;}setTags(old=>[...old,data]);return data.nome;}
  async function excluirTag(nome){const t=tags.find(x=>x.nome===nome);if(!t)return;const {error}=await supabase.from("crm_tags").delete().eq("id",t.id);if(error){alert(error.message);return;}const clean=n=>(n.owner_id===user.id||n.orcamento_id)?{...n,tags:normalizarTags(n.tags).filter(x=>x.toLocaleLowerCase("pt-BR")!==nome.toLocaleLowerCase("pt-BR"))}:n;setTags(old=>old.filter(x=>x.id!==t.id));setItems(old=>old.map(clean));setDraft(old=>old?clean(old):old);}
  async function excluirNegocio(id){if(lock.current||items.find(n=>n.id===id)?.orcamento_id)return;lock.current=true;try{const {error}=await supabase.from("crm_negocios").delete().eq("id",id).select("id").single();if(error)throw error;setItems(old=>old.filter(x=>x.id!==id));}catch(e){alert(e.message);}finally{lock.current=false;}}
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
  useEffect(()=>{let alive=true;let running=false;async function refresh(){if(running||lock.current)return;running=true;try{const [a,b]=await load();if(alive&&!lock.current){setItems(a);setTags(b);setReady(true);}}catch(e){if(alive)setError(e.message);}finally{running=false;}}refresh();const timer=setInterval(refresh,15000);window.addEventListener("focus",refresh);return()=>{alive=false;clearInterval(timer);window.removeEventListener("focus",refresh);};},[user.id,Boolean(draft)]);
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
    if(!ready)return;
    open({
      codigoComercial: "Gerado ao salvar",
      owner_id: user.id,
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
    if (!n || n.orcamento_id || n.status === status) return;
    open({ ...n, status, encerramento: {} });
  }
  function mudarStatus(status) {
    setDraft(d => d.orcamento_id || d.status === status ? d : { ...d, status, encerramento: {} });
    setTab("Gerais");
  }
  async function save(e) {
    e.preventDefault();
    if(lock.current||!ready)return;
    if (!String(draft.titulo || "").trim()) {
      setTab("Gerais");
      return;
    }
    if (!draft.orcamento_id && draft.status !== "aberto" && (!draft.encerramento?.motivo || !draft.encerramento?.relato?.trim())) {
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
    if (!draft.orcamento_id && produtoInvalido) {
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
      titulo: String(draft.titulo || "").trim(),
      tags: normalizarTags(draft.tags),
      encerramento: draft.status === "aberto" ? null : draft.orcamento_id && !draft.encerramento?.motivo ? (draft.encerramento || null) : { ...draft.encerramento, data: draft.encerramento?.data || new Date().toISOString() },
      valor: draft.orcamento_id ? draft.valor : produtos.length
        ? calcularTotalProdutos(produtos)
        : draft.valor,
      historico,
    };
    lock.current=true;setBusy(true);
    try {
      const {id,owner_id,codigoComercial,orcamento_id,versao,...dados}=saved;
      if(orcamento_id) delete dados.pagamento;
      const query=versao != null?supabase.from("crm_negocios").update({dados}).eq("id",id).eq("versao",versao):supabase.from("crm_negocios").insert({id,user_id:user.id,dados});
      const {data,error}=await query.select().maybeSingle();if(error)throw error;
      if(!data){alert("O negócio foi atualizado por outro usuário ou pelo orçamento, ou você não tem permissão. Suas alterações continuam abertas; copie o que precisar antes de fechar e reabrir o negócio.");return;}
      setDraft(null);setError("");
      try {const [a,b]=await load();setItems(a);setTags(b);} catch(e){setError("Negócio salvo. Falha ao atualizar a lista: "+e.message);}
    }catch(e){alert("Não foi possível salvar: "+e.message);}finally{lock.current=false;setBusy(false);}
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
          "Limite de 1 MB por arquivo."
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
        {!ready ? <div aria-busy={!error}>
          {error ? <div className="crm-error" role="alert">{error}<button type="button" onClick={()=>window.location.reload()}>Tentar novamente</button></div> : <>
            <div className="crm-section-heading"><div className="crm-heading-text"><h2>{view === "relatorios" ? "INTELIGÊNCIA COMERCIAL" : view === "fechados" ? "NEGÓCIOS FECHADOS" : view === "perdidos" ? "NEGÓCIOS PERDIDOS" : "FUNIL DE VENDAS"}</h2></div></div>
            <div className="crm-board" role="status" aria-label="Sincronizando dados comerciais">
              {(view === "relatorios" ? [["resumo","Resumo comercial"]] : columns.filter(([id])=>!target||id===target)).map(([id,label])=><section key={id} className="crm-column"><div className="crm-column-heading"><h3 className={`crm-status ${id}`}>{label}</h3></div><div aria-hidden="true" style={{height:48,background:"rgba(128,128,128,.12)",borderRadius:8,marginTop:12}} /></section>)}
            </div>
          </>}
        </div> : view === "relatorios" ? <CRMRelatorios items={items} /> : <>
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
                      draggable={!n.orcamento_id}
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
                      {n.orcamento_id && <small>Compartilhado • {n.representanteNome} • {n.orcamentoStatus}</small>}
                      <p>
                        <strong>{moeda(n.valor)}</strong>
                      </p>
                      {!!n.produtos?.length && (
                        <small>
                          {n.produtos.length} itens cadastrados
                        </small>
                      )}
                      {!!normalizarTags(n.tags).length && <div className="crm-tag-list">{normalizarTags(n.tags).map(t => <TagPill key={t} nome={t} meta={(n.owner_id===user.id||n.orcamento_id)?tagMeta:{}}/>)}</div>}
                      <ContatoLink value={n.contato} />
                      {/* CONDIÇÃO NO CARD */}
                      {!!(n.pagamento?.codigo || n.condicaoPagamentoOrcamento) && (
                        <p>
                          <small>
                            Pagamento: {n.orcamento_id ? n.condicaoPagamentoOrcamento : `${n.pagamento.codigo} - ${n.pagamento.descricao}`}
                          </small>
                        </p>
                      )}
                      <div className="crm-actions">
                        <button onClick={() => edit(n)}>
                          Editar
                        </button>
                        {!n.orcamento_id && <button
                          onClick={() => {
                            if (
                              window.confirm("Excluir negócio?")
                            ) {
                              excluirNegocio(n.id);
                            }
                          }}
                        >
                          Excluir
                        </button>}
                      </div>
                      <select
                        aria-label="Mover negócio"
                        disabled={!!n.orcamento_id}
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
                readOnly={!!draft.orcamento_id}
                onChange={(e) =>
                  change("titulo", e.target.value)
                }
                autoFocus
                required
              />
              <small>{draft.codigoComercial}</small>
              {draft.orcamento_id && <small>Compartilhado • {draft.representanteNome} • Status do orçamento: {draft.orcamentoStatus}</small>}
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
                  disabled={!!draft.orcamento_id}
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
                        readOnly={!!draft.orcamento_id || !!draft.produtos?.length}
                        onChange={(e) =>
                          change("valor", e.target.value)
                        }
                      />
                      {!!draft.produtos?.length && (
                        <small>
                          {draft.orcamento_id ? "Valor sincronizado com o orçamento, incluindo frete." : "Valor calculado automaticamente pela aba Produtos."}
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
                    {/* CONDIÇÃO DE PAGAMENTO — SINCRONIZADA COM A ABA PAGAMENTOS */}
                    <label>
                      Condição de pagamento
                      {draft.orcamento_id ? (
                        <span>{draft.condicaoPagamentoOrcamento || "Não definida"}</span>
                      ) : (
                        <select
                          aria-label="Condição de pagamento"
                          value={draft.pagamento?.codigo || ""}
                          onChange={(e) => {
                            const condicao = CONDICOES_PAGAMENTO_SYNTER.find(
                              ([codigo]) => codigo === e.target.value
                            );
                            atualizarPagamento({
                              ...draft.pagamento,
                              codigo: condicao?.[0] || "",
                              descricao: condicao?.[1] || "",
                              tipo: condicao?.[2] || "",
                              ...(condicao ? { base: "SIGA/MATA410", atualizacao: "22/10/2026" } : {}),
                            });
                          }}
                          style={{ width: "100%", minWidth: 0 }}
                        >
                          <option value="">Não definida</option>
                          {draft.pagamento?.codigo && !CONDICOES_PAGAMENTO_SYNTER.some(
                            ([codigo]) => codigo === draft.pagamento.codigo
                          ) && (
                            <option value={draft.pagamento.codigo}>
                              {textoCondicaoPagamento(draft.pagamento.codigo, draft.pagamento.descricao)}
                            </option>
                          )}
                          {CONDICOES_PAGAMENTO_SYNTER.map(([codigo, descricao]) => (
                            <option key={codigo} value={codigo}>
                              {textoCondicaoPagamento(codigo, descricao)}
                            </option>
                          ))}
                        </select>
                      )}
                    </label>
                    {fields.map(([key, label, type]) => key === "tags" || key === "contato" ? (
                      <div className="crm-custom-field" key={key}><span>{label}</span>{key === "tags" ? <EditorTags key={draft.id} value={draft.tags} catalogo={catalogoTags} meta={tagMeta} onCreate={criarTag} onDelete={excluirTag} disabled={!draft.orcamento_id && draft.owner_id!==user.id} onChange={v => change("tags", v)} /> : draft.orcamento_id ? <span><ContatoLink value={draft.contato}/>{!whatsappURL(draft.contato) && draft.contato}</span> : <EditorContato key={draft.id} value={draft.contato} onChange={v => change("contato", v)}/>}</div>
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
                            readOnly={!!draft.orcamento_id && key === "origem"}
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
                    {draft.orcamento_id ? <ProdutosIntegrados negocio={draft}/> : <CRMProdutos
                      produtos={draft.produtos || []}
                      onChange={atualizarProdutos}
                    />}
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
                    {draft.orcamento_id ? <PagamentoIntegrado negocio={draft}/> : <CRMPagamentos
                      pagamento={draft.pagamento}
                      valorNegocio={draft.valor}
                      onChange={atualizarPagamento}
                    />}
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
                    tarefas={Array.isArray(draft.tarefas) ? draft.tarefas : Array.isArray(draft.registros?.Tarefas) && draft.registros.Tarefas.length ? undefined : []}
                    anteriores={Array.isArray(draft.registros?.Tarefas) ? draft.registros.Tarefas : []}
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
                className="crm-save" disabled={busy}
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
