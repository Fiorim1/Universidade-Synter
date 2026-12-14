
import { supabase } from "./supabaseClient";

// ========================================
// AGENDA SYNTER
// SERVIÇO DE INTEGRAÇÃO COM SUPABASE
// ========================================

const TABELA = "agenda_compromissos";

const CAMPOS = `
  id,
  user_id,
  titulo,
  descricao,
  local,
  participantes,
  data_hora,
  telefone_whatsapp,
  lembrete_ativo,
  lembrete_enviado,
  lembrete_enviado_em,
  status,
  created_at,
  updated_at
`;

// ========================================
// USUÁRIO AUTENTICADO
// ========================================

async function obterUsuario() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error(
      "Sessão expirada. Faça login novamente."
    );
  }

  return user;
}

// ========================================
// TRATAMENTO DE ERROS
// ========================================

function tratarErro(error, mensagem) {
  if (!error) return;

  console.error("[Agenda Synter]", error);

  throw new Error(mensagem);
}

// ========================================
// TRATAMENTO DE TEXTOS
// ========================================

function normalizarTexto(valor) {
  if (valor === null || valor === undefined) {
    return null;
  }

  const texto = String(valor).trim();

  return texto || null;
}

// ========================================
// TRATAMENTO DE DATA E HORÁRIO
// ========================================

function normalizarDataHora(valor) {
  if (!valor) {
    throw new Error(
      "Informe a data e o horário do compromisso."
    );
  }

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    throw new Error(
      "A data ou o horário informado é inválido."
    );
  }

  return data.toISOString();
}

// ========================================
// VALIDAR COMPROMISSO
// ========================================

function prepararCompromisso(compromisso) {
  const titulo = normalizarTexto(compromisso.titulo);

  if (!titulo) {
    throw new Error(
      "Informe o título do compromisso."
    );
  }

  return {
    titulo,

    descricao: normalizarTexto(
      compromisso.descricao
    ),

    local: normalizarTexto(
      compromisso.local
    ),

    participantes: normalizarTexto(
      compromisso.participantes
    ),

    data_hora: normalizarDataHora(
      compromisso.data_hora
    ),

    lembrete_ativo:
      compromisso.lembrete_ativo === true,
  };
}

// ========================================
// LISTAR TODOS OS COMPROMISSOS
// ========================================

export async function listarCompromissos() {
  const usuario = await obterUsuario();

  const { data, error } = await supabase
    .from(TABELA)
    .select(CAMPOS)
    .eq("user_id", usuario.id)
    .order("data_hora", {
      ascending: true,
    });

  tratarErro(
    error,
    "Não foi possível carregar os compromissos."
  );

  return data || [];
}

// ========================================
// BUSCAR COMPROMISSO POR ID
// ========================================

export async function buscarCompromisso(id) {
  const usuario = await obterUsuario();

  const { data, error } = await supabase
    .from(TABELA)
    .select(CAMPOS)
    .eq("id", id)
    .eq("user_id", usuario.id)
    .single();

  tratarErro(
    error,
    "Não foi possível localizar o compromisso."
  );

  return data;
}

// ========================================
// LISTAR COMPROMISSOS POR PERÍODO
// ========================================

export async function listarCompromissosPorPeriodo(
  inicio,
  fim
) {
  const usuario = await obterUsuario();

  const dataInicio = normalizarDataHora(inicio);
  const dataFim = normalizarDataHora(fim);

  if (dataInicio >= dataFim) {
    throw new Error(
      "O período informado é inválido."
    );
  }

  const { data, error } = await supabase
    .from(TABELA)
    .select(CAMPOS)
    .eq("user_id", usuario.id)
    .gte("data_hora", dataInicio)
    .lt("data_hora", dataFim)
    .order("data_hora", {
      ascending: true,
    });

  tratarErro(
    error,
    "Não foi possível carregar os compromissos do período."
  );

  return data || [];
}

// ========================================
// LISTAR PRÓXIMOS COMPROMISSOS
// ========================================

export async function listarProximosCompromissos(
  limite = 10
) {
  const usuario = await obterUsuario();

  const quantidade = Math.min(
    100,
    Math.max(1, Math.floor(Number(limite) || 10))
  );

  const { data, error } = await supabase
    .from(TABELA)
    .select(CAMPOS)
    .eq("user_id", usuario.id)
    .eq("status", "agendado")
    .gte(
      "data_hora",
      new Date().toISOString()
    )
    .order("data_hora", {
      ascending: true,
    })
    .limit(quantidade);

  tratarErro(
    error,
    "Não foi possível carregar os próximos compromissos."
  );

  return data || [];
}

// ========================================
// CRIAR NOVO COMPROMISSO
// ========================================

export async function criarCompromisso(
  compromisso
) {
  await obterUsuario();

  const dados = prepararCompromisso(
    compromisso
  );

  const { data, error } = await supabase
    .from(TABELA)
    .insert({
      ...dados,
      status: "agendado",
    })
    .select(CAMPOS)
    .single();

  tratarErro(
    error,
    "Não foi possível criar o compromisso."
  );

  return data;
}

// ========================================
// ATUALIZAR COMPROMISSO
// ========================================

export async function atualizarCompromisso(
  id,
  compromisso
) {
  const usuario = await obterUsuario();

  const dados = prepararCompromisso(
    compromisso
  );

  const { data, error } = await supabase
    .from(TABELA)
    .update(dados)
    .eq("id", id)
    .eq("user_id", usuario.id)
    .select(CAMPOS)
    .single();

  tratarErro(
    error,
    "Não foi possível atualizar o compromisso."
  );

  return data;
}

// ========================================
// ALTERAR STATUS DO COMPROMISSO
// ========================================

export async function alterarStatusCompromisso(
  id,
  status
) {
  const usuario = await obterUsuario();

  const statusPermitidos = [
    "agendado",
    "concluido",
    "cancelado",
  ];

  if (!statusPermitidos.includes(status)) {
    throw new Error(
      "Status do compromisso inválido."
    );
  }

  const { data, error } = await supabase
    .from(TABELA)
    .update({
      status,
    })
    .eq("id", id)
    .eq("user_id", usuario.id)
    .select(CAMPOS)
    .single();

  tratarErro(
    error,
    "Não foi possível alterar o status."
  );

  return data;
}

// ========================================
// CONCLUIR COMPROMISSO
// ========================================

export async function concluirCompromisso(id) {
  return alterarStatusCompromisso(
    id,
    "concluido"
  );
}

// ========================================
// CANCELAR COMPROMISSO
// ========================================

export async function cancelarCompromisso(id) {
  return alterarStatusCompromisso(
    id,
    "cancelado"
  );
}

// ========================================
// REABRIR COMPROMISSO
// ========================================

export async function reabrirCompromisso(id) {
  return alterarStatusCompromisso(
    id,
    "agendado"
  );
}

// ========================================
// ATIVAR OU DESATIVAR LEMBRETE
// ========================================

export async function alterarLembrete(
  id,
  ativo
) {
  const usuario = await obterUsuario();

  const { data, error } = await supabase
    .from(TABELA)
    .update({
      lembrete_ativo: ativo === true,
    })
    .eq("id", id)
    .eq("user_id", usuario.id)
    .select(CAMPOS)
    .single();

  tratarErro(
    error,
    "Não foi possível alterar o lembrete."
  );

  return data;
}

// ========================================
// REAGENDAR COMPROMISSO
// ========================================

export async function reagendarCompromisso(
  id,
  novaDataHora
) {
  const usuario = await obterUsuario();

  const { data, error } = await supabase
    .from(TABELA)
    .update({
      data_hora: normalizarDataHora(
        novaDataHora
      ),
      status: "agendado",
    })
    .eq("id", id)
    .eq("user_id", usuario.id)
    .select(CAMPOS)
    .single();

  tratarErro(
    error,
    "Não foi possível reagendar o compromisso."
  );

  return data;
}

// ========================================
// EXCLUIR COMPROMISSO
// ========================================

export async function excluirCompromisso(id) {
  const usuario = await obterUsuario();

  const { data, error } = await supabase
    .from(TABELA)
    .delete()
    .eq("id", id)
    .eq("user_id", usuario.id)
    .select("id")
    .single();

  tratarErro(
    error,
    "Não foi possível excluir o compromisso."
  );

  return Boolean(data?.id);
}

// ========================================
// INDICADORES DA AGENDA
// ========================================

export async function obterIndicadoresAgenda() {
  const compromissos =
    await listarCompromissos();

  const agora = new Date();

  const formatador = new Intl.DateTimeFormat(
    "pt-BR",
    {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  );

  const hoje = formatador.format(agora);

  return {
    total: compromissos.length,

    hoje: compromissos.filter(
      (item) =>
        item.status === "agendado" &&
        formatador.format(
          new Date(item.data_hora)
        ) === hoje
    ).length,

    proximos: compromissos.filter(
      (item) =>
        item.status === "agendado" &&
        new Date(item.data_hora) >= agora
    ).length,

    agendados: compromissos.filter(
      (item) => item.status === "agendado"
    ).length,

    concluidos: compromissos.filter(
      (item) => item.status === "concluido"
    ).length,

    cancelados: compromissos.filter(
      (item) => item.status === "cancelado"
    ).length,

    lembretesAtivos: compromissos.filter(
      (item) =>
        item.lembrete_ativo &&
        item.status === "agendado" &&
        !item.lembrete_enviado &&
        new Date(item.data_hora) >= agora
    ).length,

    lembretesEnviados: compromissos.filter(
      (item) => item.lembrete_enviado
    ).length,
  };
}

// ========================================
// EXPORTAÇÃO PRINCIPAL
// ========================================

const agendaService = {
  listarCompromissos,
  buscarCompromisso,
  listarCompromissosPorPeriodo,
  listarProximosCompromissos,
  criarCompromisso,
  atualizarCompromisso,
  alterarStatusCompromisso,
  concluirCompromisso,
  cancelarCompromisso,
  reabrirCompromisso,
  alterarLembrete,
  reagendarCompromisso,
  excluirCompromisso,
  obterIndicadoresAgenda,
};

export default agendaService;
