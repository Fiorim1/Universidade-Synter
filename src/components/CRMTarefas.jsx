import { useState } from "react";
import "../styles/CRMTarefas.css";

const vazio = { titulo: "", descricao: "", responsavel: "", prazo: "", prioridade: "Média" };
const prioridades = ["Baixa", "Média", "Alta", "Urgente"];
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const atrasada = t => !t.concluida && t.prazo && t.prazo < hoje();
export function CRMTarefas({ tarefas, anteriores, onChange }) {
    const origem = Array.isArray(tarefas) ? tarefas : Array.isArray(anteriores) ? anteriores : [];
    const lista = origem.map((t,i) => t && typeof t === "object" ? { ...vazio, ...t, id: t.id ?? `legado-${i}`, titulo: String(t.titulo ?? t.texto ?? ""), descricao: String(t.descricao ?? ""), responsavel: String(t.responsavel ?? ""), prazo: String(t.prazo ?? ""), prioridade: prioridades.includes(t.prioridade) ? t.prioridade : "Média" } : { ...vazio, id: `legado-${i}`, titulo: String(t ?? ""), concluida: false });
    const [form, setForm] = useState({ ...vazio });
    const [edit, setEdit] = useState(null);
    const [filtro, setFiltro] = useState("Todas");
    const [busca, setBusca] = useState("");
    const [ordem, setOrdem] = useState("Cadastro");
    const feitas = lista.filter(t => t.concluida).length;
    const vencidas = lista.filter(atrasada).length;
    const progresso = lista.length ? Math.round(feitas / lista.length * 100) : 0;
    const atualizar = (id, dados) => onChange(lista.map(t => t.id === id ? { ...t, ...dados } : t));
    const limpar = () => { setForm({ ...vazio }); setEdit(null); };
    function salvar() {
        if (!form.titulo.trim()) return;
        const dados = { ...form, titulo: form.titulo.trim() };
        if (edit !== null) atualizar(edit, dados);
        else onChange([...lista, { ...dados, id: crypto.randomUUID(), concluida: false, criadaEm: new Date().toISOString() }]);
        limpar();
    }
    const visiveis = lista.filter(t => (filtro === "Todas" || (filtro === "Pendentes" && !t.concluida) || (filtro === "Concluídas" && t.concluida) || (filtro === "Atrasadas" && atrasada(t))) && `${t.titulo} ${t.descricao} ${t.responsavel}`.toLowerCase().includes(busca.toLowerCase())).sort((a,b) => ordem === "Prazo" ? (a.prazo || "9999").localeCompare(b.prazo || "9999") : ordem === "Prioridade" ? prioridades.indexOf(b.prioridade)-prioridades.indexOf(a.prioridade) : 0);
    const campo = (k,v) => setForm(f => ({...f,[k]:v}));
    return <section className="crmt">
        <header><h3>TAREFAS DO NEGÓCIO</h3><p>Organize as atividades e acompanhe o progresso comercial.</p></header>
        <div className="crmt-stats">{[["Total",lista.length],["Pendentes",lista.length-feitas],["Concluídas",feitas],["Atrasadas",vencidas]].map(([label,n]) => <div key={label}><span>{label}</span><strong>{n}</strong></div>)}</div>
        <div className="crmt-panel"><div className="crmt-row"><strong>Progresso das tarefas</strong><strong>{progresso}%</strong></div><progress max="100" value={progresso} aria-label="Progresso das tarefas"/><small>{feitas} de {lista.length} tarefas concluídas</small></div>
        <div className="crmt-panel"><h4>{edit !== null ? "Editar tarefa" : "Nova tarefa"}</h4>
            <label>Título<input value={form.titulo} onChange={e=>campo("titulo",e.target.value)} placeholder="Ex.: Enviar orçamento" onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();salvar();}}}/></label>
            <div className="crmt-grid"><label>Responsável<input value={form.responsavel} onChange={e=>campo("responsavel",e.target.value)}/></label><label>Prazo<input type="date" value={form.prazo} onChange={e=>campo("prazo",e.target.value)}/></label><label>Prioridade<select value={form.prioridade} onChange={e=>campo("prioridade",e.target.value)}>{prioridades.map(p=><option key={p}>{p}</option>)}</select></label></div>
            <label>Descrição<textarea rows={3} value={form.descricao} onChange={e=>campo("descricao",e.target.value)}/></label>
            <div className="crmt-actions">{edit!==null&&<button type="button" onClick={limpar}>Cancelar edição</button>}<button type="button" className="crmt-primary" disabled={!form.titulo.trim()} onClick={salvar}>{edit!==null?"Salvar tarefa":"+ Adicionar tarefa"}</button></div>
        </div>
        <div className="crmt-filters">{["Todas","Pendentes","Concluídas","Atrasadas"].map(f=><button type="button" key={f} aria-pressed={filtro===f} onClick={()=>setFiltro(f)}>{f}</button>)}</div>
        <div className="crmt-grid"><label>Pesquisar<input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Pesquisar tarefas..."/></label><label>Ordenar por<select value={ordem} onChange={e=>setOrdem(e.target.value)}>{["Cadastro","Prazo","Prioridade"].map(o=><option key={o}>{o}</option>)}</select></label></div>
        {!visiveis.length&&<p className="crmt-empty">Nenhuma tarefa para exibir.</p>}
        {visiveis.map(t=><article className={`crmt-task ${t.concluida?"crmt-done":""}`} key={t.id}>
            <input type="checkbox" aria-label={`Concluir ${t.titulo}`} checked={!!t.concluida} onChange={e=>atualizar(t.id,{concluida:e.target.checked,concluidaEm:e.target.checked?new Date().toISOString():null})}/>
            <div className="crmt-task-content"><strong>{t.titulo}</strong><div className="crmt-meta"><span data-priority={t.prioridade}>{t.prioridade}</span>{t.responsavel&&<span>{t.responsavel}</span>}{t.prazo&&<span>{t.prazo.split("-").reverse().join("/")}</span>}{atrasada(t)&&<span className="crmt-late">Atrasada</span>}</div>{t.descricao&&<p>{t.descricao}</p>}</div>
            <div className="crmt-actions"><button type="button" onClick={()=>{setEdit(t.id);setForm({...vazio,titulo:t.titulo,descricao:t.descricao,responsavel:t.responsavel,prazo:t.prazo,prioridade:t.prioridade});}}>Editar</button><button type="button" onClick={()=>{if(window.confirm("Excluir esta tarefa?")){onChange(lista.filter(x=>x.id!==t.id));if(edit===t.id)limpar();}}}>Excluir</button></div>
        </article>)}
        <small>As alterações serão registradas ao salvar o negócio.</small>
    </section>;
}
export default CRMTarefas;
