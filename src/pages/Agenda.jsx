
import {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import "../styles/Dashboard.css";
import "../styles/DashboardHero.css";
import "../styles/DashboardGrid.css";

import agendaService from "../services/agendaService";

import "../styles/Agenda.css";

import wppIcon from "../assets/logowpp.png"

// ========================================
// CONFIGURAÇÕES DA AGENDA
// ========================================

const FUSO_HORARIO = "America/Sao_Paulo";

const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const DIAS_SEMANA = [
  "Dom",
  "Seg",
  "Ter",
  "Qua",
  "Qui",
  "Sex",
  "Sáb",
];

const STATUS = {
  agendado: "Agendado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

// ========================================
// ÍCONES
// ========================================

const ICONES = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),

  plus: <path d="M12 5v14M5 12h14" />,

  left: <path d="m15 18-6-6 6-6" />,

  right: <path d="m9 18 6-6-6-6" />,

  back: <path d="m12 19-7-7 7-7M5 12h14" />,

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),

  check: <path d="m5 12 4 4L19 6" />,

  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),

  close: <path d="m6 6 12 12M18 6 6 18" />,

  edit: (
    <>
      <path d="m15 5 4 4M4 20l4-1L20 7l-4-4L4 15z" />
    </>
  ),

  trash: (
    <>
      <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
    </>
  ),

  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),

  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M21 20v-3a6 6 0 0 0-4-5" />
    </>
  ),

  search: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 5 5" />
    </>
  ),

  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),

  refresh: (
    <>
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M5 9a8 8 0 0 1 14-3l1 6M4 12l1 6a8 8 0 0 0 14-3" />
    </>
  ),

  list: (
    <>
      <path d="M9 6h12M9 12h12M9 18h12" />
      <path d="M3 6h1M3 12h1M3 18h1" />
    </>
  ),

  alert: (
    <>
      <path d="m12 3 10 18H2L12 3Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),

  whatsapp: (
    <>
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.5a8.5 8.5 0 1 1 16.3-4Z" />
      <path d="M8 7c-2 2 3 8 6 8 2 0 2-2 2-2l-3-1-1 1c-2-1-3-2-3-4l1-1-1-2z" />
    </>
  ),
};

function Icon({
  name,
  size = 20,
  className = "",
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICONES[name] || ICONES.calendar}
    </svg>
  );
}

// ========================================
// FUNÇÕES DE DATA E HORÁRIO
// ========================================

function obterPartesData(valor = new Date()) {
  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    return {};
  }

  const partes = new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone: FUSO_HORARIO,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }
  ).formatToParts(data);

  return Object.fromEntries(
    partes
      .filter((parte) => parte.type !== "literal")
      .map((parte) => [
        parte.type,
        parte.value,
      ])
  );
}

function obterDataISO(valor = new Date()) {
  const partes = obterPartesData(valor);

  if (!partes.year) return "";

  return `${partes.year}-${partes.month}-${partes.day}`;
}

function obterHoraInput(valor) {
  const partes = obterPartesData(valor);

  if (!partes.hour) return "";

  return `${partes.hour}:${partes.minute}`;
}

function formatarData(valor) {
  if (!valor) return "—";

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat(
    "pt-BR",
    {
      timeZone: FUSO_HORARIO,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  ).format(data);
}

function formatarHora(valor) {
  if (!valor) return "—";

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat(
    "pt-BR",
    {
      timeZone: FUSO_HORARIO,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }
  ).format(data);
}

function formatarDataSelecionada(dataISO) {
  if (!dataISO) return "";

  const [ano, mes, dia] =
    dataISO.split("-").map(Number);

  const data = new Date(
    Date.UTC(ano, mes - 1, dia, 12)
  );

  return new Intl.DateTimeFormat(
    "pt-BR",
    {
      timeZone: FUSO_HORARIO,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  ).format(data);
}

function criarDataHoraISO(data, hora) {
  if (!data || !hora) {
    throw new Error(
      "Informe a data e o horário."
    );
  }

  // Horário de Brasília: UTC-03:00.
  // O offset explícito evita depender do
  // fuso horário configurado no computador.

  const resultado = new Date(
    `${data}T${hora}:00-03:00`
  );

  if (Number.isNaN(resultado.getTime())) {
    throw new Error(
      "Data ou horário inválido."
    );
  }

  return resultado.toISOString();
}

function montarDataCalendario(
  ano,
  mes,
  dia
) {
  return [
    String(ano),
    String(mes + 1).padStart(2, "0"),
    String(dia).padStart(2, "0"),
  ].join("-");
}

function criarFormulario(
  dataSelecionada = obterDataISO()
) {
  return {
    titulo: "",
    descricao: "",
    local: "",
    participantes: "",
    data: dataSelecionada,
    hora: "09:00",
    lembrete_ativo: false,
  };
}

// ========================================
// STATUS DO LEMBRETE
// ========================================

function obterStatusLembrete(item) {
  if (item.lembrete_enviado) {
    return {
      texto: "Lembrete registrado como enviado",
      classe: "enviado",
      icone: "checkCircle",
    };
  }

  if (!item.lembrete_ativo) {
    return {
      texto: "Lembrete desativado",
      classe: "desativado",
      icone: "bell",
    };
  }

  if (item.status !== "agendado") {
    return {
      texto: "Lembrete suspenso",
      classe: "desativado",
      icone: "bell",
    };
  }

  if (!item.telefone_whatsapp) {
    return {
      texto: "WhatsApp não autorizado no cadastro",
      classe: "pendente",
      icone: "alert",
    };
  }

  if (
    new Date(item.data_hora).getTime() <=
    Date.now()
  ) {
    return {
      texto: "Lembrete não registrado como enviado",
      classe: "pendente",
      icone: "alert",
    };
  }

  if (
    obterDataISO(item.data_hora) ===
    obterDataISO()
  ) {
    return {
      texto: "Fora do período de envio",
      classe: "pendente",
      icone: "alert",
    };
  }

  return {
    texto: "Lembrete programado",
    classe: "ativo",
    icone: "whatsapp",
  };
}

// ========================================
// COMPONENTE PRINCIPAL
// ========================================

function IconeSynter() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="M3 7v10l9 5 9-5V7" />
      <path d="M12 12v10" />
    </svg>
  );
}

function DestaqueDashboard({
  icone,
  titulo,
  descricao,
}) {
  return (
    <div className="synter-db-feature">
      <span className="synter-db-feature-icon">
        {icone}
      </span>

      <div className="synter-db-feature-text">
        <strong>{titulo}</strong>
        <span>{descricao}</span>
      </div>
    </div>
  );
}

export default function Agenda() {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const [cadastroWhatsApp, setCadastroWhatsApp] = useState(null);
  const [consultandoWhatsApp, setConsultandoWhatsApp] = useState(true);
  const [telefoneWhatsApp, setTelefoneWhatsApp] = useState("");
  const [consentimentoWhatsApp, setConsentimentoWhatsApp] = useState(false);
  const [salvandoWhatsApp, setSalvandoWhatsApp] = useState(false);
  const [erroWhatsApp, setErroWhatsApp] = useState("");

  const consultarCadastroWhatsApp = useCallback(async () => {
    setConsultandoWhatsApp(true);
    setErroWhatsApp("");
    try {
      const cadastro = await agendaService.consultarWhatsApp();
      setCadastroWhatsApp(cadastro);
    } catch (error) {
      setCadastroWhatsApp(null);
      setErroWhatsApp(error.message || "Não foi possível consultar seu WhatsApp.");
    } finally {
      setConsultandoWhatsApp(false);
    }
  }, []);

  useEffect(() => {
    consultarCadastroWhatsApp();
  }, [consultarCadastroWhatsApp]);

  const whatsappAutorizado = cadastroWhatsApp?.cadastrado === true &&
    cadastroWhatsApp?.autorizado === true;

  async function salvarCadastroWhatsApp(event) {
    event.preventDefault();
    if (salvandoWhatsApp) return;
    setSalvandoWhatsApp(true);
    setErroWhatsApp("");
    try {
      const cadastro = await agendaService.cadastrarWhatsApp(
        telefoneWhatsApp, consentimentoWhatsApp
      );
      setCadastroWhatsApp(cadastro);
    } catch (error) {
      setErroWhatsApp(error.message || "Não foi possível cadastrar seu WhatsApp.");
    } finally {
      setSalvandoWhatsApp(false);
    }
  }

  const [compromissos, setCompromissos] =
    useState([]);

  const [carregando, setCarregando] =
    useState(true);

  const [salvando, setSalvando] =
    useState(false);

  const [processandoId, setProcessandoId] =
    useState(null);

  const [erro, setErro] = useState("");

  const [sucesso, setSucesso] =
    useState("");

  const [busca, setBusca] = useState("");

  const [filtroStatus, setFiltroStatus] =
    useState("todos");

  const [visualizacao, setVisualizacao] =
    useState("calendario");

  const [dataSelecionada, setDataSelecionada] =
    useState(() => obterDataISO());

  const [mesAtual, setMesAtual] =
    useState(() => {
      const partes = obterPartesData();

      return {
        ano: Number(partes.year),
        mes: Number(partes.month) - 1,
      };
    });

  const [modalAberto, setModalAberto] =
    useState(false);

  const [compromissoEditando, setCompromissoEditando] =
    useState(null);

  const [formulario, setFormulario] =
    useState(() => criarFormulario());

  const [erroFormulario, setErroFormulario] =
    useState("");

  const [confirmacaoExclusao, setConfirmacaoExclusao] =
    useState(null);

  // ========================================
  // CARREGAR COMPROMISSOS
  // ========================================

  const carregarCompromissos = useCallback(
    async () => {
      setCarregando(true);
      setErro("");

      try {
        const dados =
          await agendaService.listarCompromissos();

        setCompromissos(dados);
      } catch (error) {
        setErro(
          error.message ||
            "Não foi possível carregar a agenda."
        );
      } finally {
        setCarregando(false);
      }
    },
    []
  );

  useEffect(() => {
    if (whatsappAutorizado) carregarCompromissos();
  }, [carregarCompromissos, whatsappAutorizado]);

  // ========================================
  // MENSAGENS TEMPORÁRIAS
  // ========================================

  useEffect(() => {
    if (!sucesso) return undefined;

    const timer = setTimeout(() => {
      setSucesso("");
    }, 4500);

    return () => clearTimeout(timer);
  }, [sucesso]);

  // ========================================
  // FECHAR MODAIS COM ESC
  // ========================================

  useEffect(() => {
    function fecharComEscape(event) {
      if (
        event.key === "Escape" &&
        !salvando &&
        !processandoId
      ) {
        setModalAberto(false);
        setConfirmacaoExclusao(null);
      }
    }

    window.addEventListener(
      "keydown",
      fecharComEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        fecharComEscape
      );
    };
  }, [salvando, processandoId]);

  // ========================================
  // INDICADORES
  // ========================================

  const indicadores = useMemo(() => {
    const hoje = obterDataISO();
    const agora = Date.now();

    return {
      hoje: compromissos.filter(
        (item) =>
          item.status === "agendado" &&
          obterDataISO(item.data_hora) === hoje
      ).length,

      proximos: compromissos.filter(
        (item) =>
          item.status === "agendado" &&
          new Date(item.data_hora).getTime() >=
            agora
      ).length,

      concluidos: compromissos.filter(
        (item) =>
          item.status === "concluido"
      ).length,

      lembretes: compromissos.filter(
        (item) =>
          item.status === "agendado" &&
          item.lembrete_ativo &&
          !item.lembrete_enviado &&
          Boolean(item.telefone_whatsapp) &&
          obterDataISO(item.data_hora) > hoje &&
          new Date(item.data_hora).getTime() >
            agora
      ).length,
    };
  }, [compromissos]);

  // ========================================
  // FILTRAGEM
  // ========================================

  const compromissosFiltrados = useMemo(
    () => {
      const termo = busca
        .trim()
        .toLocaleLowerCase("pt-BR");

      return compromissos.filter((item) => {
        const correspondeStatus =
          filtroStatus === "todos" ||
          item.status === filtroStatus;

        const texto = [
          item.titulo,
          item.descricao,
          item.local,
          item.participantes,
        ]
          .filter(Boolean)
          .join(" ")
          .toLocaleLowerCase("pt-BR");

        const correspondeBusca =
          !termo || texto.includes(termo);

        return (
          correspondeStatus &&
          correspondeBusca
        );
      });
    },
    [compromissos, busca, filtroStatus]
  );

  // ========================================
  // COMPROMISSOS AGRUPADOS POR DIA
  // ========================================

  const compromissosPorDia = useMemo(
    () => {
      const grupos = {};

      compromissosFiltrados.forEach(
        (item) => {
          const data = obterDataISO(
            item.data_hora
          );

          if (!grupos[data]) {
            grupos[data] = [];
          }

          grupos[data].push(item);
        }
      );

      return grupos;
    },
    [compromissosFiltrados]
  );

  const compromissosDoDia =
    compromissosPorDia[dataSelecionada] || [];

  // ========================================
  // PRÓXIMOS COMPROMISSOS
  // ========================================

  const proximosCompromissos = useMemo(
    () => {
      const agora = Date.now();

      return compromissos
        .filter(
          (item) =>
            item.status === "agendado" &&
            new Date(item.data_hora).getTime() >=
              agora
        )
        .sort(
          (a, b) =>
            new Date(a.data_hora) -
            new Date(b.data_hora)
        )
        .slice(0, 5);
    },
    [compromissos]
  );

  // ========================================
  // CONSTRUÇÃO DO CALENDÁRIO
  // ========================================

  const diasCalendario = useMemo(() => {
    const { ano, mes } = mesAtual;

    const primeiroDia = new Date(
      Date.UTC(ano, mes, 1)
    ).getUTCDay();

    const quantidadeDias = new Date(
      Date.UTC(ano, mes + 1, 0)
    ).getUTCDate();

    const totalCelulas =
      Math.ceil(
        (primeiroDia + quantidadeDias) / 7
      ) * 7;

    return Array.from(
      { length: totalCelulas },
      (_, indice) => {
        const data = new Date(
          Date.UTC(
            ano,
            mes,
            indice - primeiroDia + 1
          )
        );

        const anoDia = data.getUTCFullYear();
        const mesDia = data.getUTCMonth();
        const dia = data.getUTCDate();

        const dataISO = montarDataCalendario(
          anoDia,
          mesDia,
          dia
        );

        return {
          dia,
          dataISO,
          mesAtual: mesDia === mes,
          hoje: dataISO === obterDataISO(),
        };
      }
    );
  }, [mesAtual]);

  // ========================================
  // NAVEGAÇÃO DO CALENDÁRIO
  // ========================================

  function alterarMes(direcao) {
    setMesAtual((anterior) => {
      const data = new Date(
        Date.UTC(
          anterior.ano,
          anterior.mes + direcao,
          1
        )
      );

      return {
        ano: data.getUTCFullYear(),
        mes: data.getUTCMonth(),
      };
    });
  }

  function voltarParaHoje() {
    const partes = obterPartesData();

    setMesAtual({
      ano: Number(partes.year),
      mes: Number(partes.month) - 1,
    });

    setDataSelecionada(obterDataISO());
  }

  function selecionarDia(dataISO) {
    const [ano, mes] =
      dataISO.split("-").map(Number);

    setDataSelecionada(dataISO);

    setMesAtual({
      ano,
      mes: mes - 1,
    });
  }

  // ========================================
  // ABRIR NOVO COMPROMISSO
  // ========================================

  function abrirNovoCompromisso(
    data = dataSelecionada
  ) {
    setCompromissoEditando(null);

    setFormulario(
      criarFormulario(data)
    );

    setErroFormulario("");
    setModalAberto(true);
  }

  // ========================================
  // ABRIR EDIÇÃO
  // ========================================

  function abrirEdicao(item) {
    setCompromissoEditando(item);

    setFormulario({
      titulo: item.titulo || "",
      descricao: item.descricao || "",
      local: item.local || "",
      participantes: item.participantes || "",
      data: obterDataISO(item.data_hora),
      hora: obterHoraInput(item.data_hora),
      lembrete_ativo:
        item.lembrete_ativo === true,
    });

    setErroFormulario("");
    setModalAberto(true);
  }

  // ========================================
  // FECHAR FORMULÁRIO
  // ========================================

  function fecharModal() {
    if (salvando) return;

    setModalAberto(false);
    setCompromissoEditando(null);
    setErroFormulario("");
  }

  function alterarCampo(campo, valor) {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  // ========================================
  // SALVAR COMPROMISSO
  // ========================================

  async function salvarCompromisso(event) {
    event.preventDefault();

    if (salvando) return;

    setErroFormulario("");

    if (!formulario.titulo.trim()) {
      setErroFormulario(
        "Informe o título do compromisso."
      );

      return;
    }

    if (!formulario.data || !formulario.hora) {
      setErroFormulario(
        "Informe a data e o horário."
      );

      return;
    }

    setSalvando(true);

    try {
      const dataHora = criarDataHoraISO(
        formulario.data,
        formulario.hora
      );

      const dados = {
        titulo: formulario.titulo,
        descricao: formulario.descricao,
        local: formulario.local,
        participantes: formulario.participantes,
        data_hora: dataHora,
        lembrete_ativo:
          formulario.lembrete_ativo,
      };

      let resultado;

      if (compromissoEditando) {
        resultado =
          await agendaService.atualizarCompromisso(
            compromissoEditando.id,
            dados
          );

        setCompromissos((anteriores) =>
          anteriores
            .map((item) =>
              item.id === resultado.id
                ? resultado
                : item
            )
            .sort(
              (a, b) =>
                new Date(a.data_hora) -
                new Date(b.data_hora)
            )
        );
      } else {
        resultado =
          await agendaService.criarCompromisso(
            dados
          );

        setCompromissos((anteriores) =>
          [...anteriores, resultado].sort(
            (a, b) =>
              new Date(a.data_hora) -
              new Date(b.data_hora)
          )
        );
      }

      let mensagem = compromissoEditando
        ? "Compromisso atualizado com sucesso!"
        : "Compromisso criado com sucesso!";

      if (
        resultado.lembrete_ativo &&
        !resultado.telefone_whatsapp
      ) {
        mensagem +=
          " O WhatsApp ainda não está autorizado.";
      }

      setSucesso(mensagem);

      selecionarDia(formulario.data);

      setModalAberto(false);
      setCompromissoEditando(null);
      setErroFormulario("");
    } catch (error) {
      setErroFormulario(
        error.message ||
          "Não foi possível salvar o compromisso."
      );
    } finally {
      setSalvando(false);
    }
  }

  // ========================================
  // ALTERAR STATUS
  // ========================================

  async function alterarStatus(item, status) {
    if (processandoId) return;

    setProcessandoId(item.id);
    setErro("");

    try {
      const resultado =
        await agendaService.alterarStatusCompromisso(
          item.id,
          status
        );

      setCompromissos((anteriores) =>
        anteriores.map((compromisso) =>
          compromisso.id === resultado.id
            ? resultado
            : compromisso
        )
      );

      const mensagens = {
        agendado:
          "Compromisso reaberto com sucesso!",
        concluido:
          "Compromisso concluído com sucesso!",
        cancelado:
          "Compromisso cancelado com sucesso!",
      };

      setSucesso(
        mensagens[status] ||
          "Status atualizado!"
      );
    } catch (error) {
      setErro(
        error.message ||
          "Não foi possível alterar o status."
      );
    } finally {
      setProcessandoId(null);
    }
  }

  // ========================================
  // ALTERAR LEMBRETE
  // ========================================

  async function alterarLembrete(item) {
    if (processandoId) return;

    setProcessandoId(item.id);
    setErro("");

    try {
      const resultado =
        await agendaService.alterarLembrete(
          item.id,
          !item.lembrete_ativo
        );

      setCompromissos((anteriores) =>
        anteriores.map((compromisso) =>
          compromisso.id === resultado.id
            ? resultado
            : compromisso
        )
      );

      if (!resultado.lembrete_ativo) {
        setSucesso("Lembrete desativado.");
      } else if (!resultado.telefone_whatsapp) {
        setSucesso(
          "Preferência de lembrete ativada. " +
          "O WhatsApp ainda não está autorizado."
        );
      } else {
        setSucesso(
          "Preferência de lembrete ativada."
        );
      }
    } catch (error) {
      setErro(
        error.message ||
          "Não foi possível alterar o lembrete."
      );
    } finally {
      setProcessandoId(null);
    }
  }

  // ========================================
  // EXCLUIR COMPROMISSO
  // ========================================

  async function excluirCompromisso() {
    if (
      !confirmacaoExclusao ||
      processandoId
    ) {
      return;
    }

    const id = confirmacaoExclusao.id;

    setProcessandoId(id);
    setErro("");

    try {
      await agendaService.excluirCompromisso(
        id
      );

      setCompromissos((anteriores) =>
        anteriores.filter(
          (item) => item.id !== id
        )
      );

      setConfirmacaoExclusao(null);

      setSucesso(
        "Compromisso excluído com sucesso!"
      );
    } catch (error) {
      setErro(
        error.message ||
          "Não foi possível excluir o compromisso."
      );

      setConfirmacaoExclusao(null);
    } finally {
      setProcessandoId(null);
    }
  }

  // ========================================
  // CARD DE COMPROMISSO
  // ========================================

  function renderizarCompromisso(item) {
    const lembrete =
      obterStatusLembrete(item);

    const ocupado =
      processandoId === item.id;

    return (
      <article
        key={item.id}
        className={`agenda-event-card agenda-event-${item.status}`}
      >
        <div className="agenda-event-top">
          <div className="agenda-event-time">
            <Icon name="clock" size={15} />

            {formatarHora(item.data_hora)}
          </div>

          <span
            className={`agenda-status agenda-status-${item.status}`}
          >
            {STATUS[item.status] || item.status}
          </span>
        </div>

        <h3 className="agenda-event-title">
          {item.titulo}
        </h3>

        <div className="agenda-event-date">
          <Icon name="calendar" size={15} />

          {formatarData(item.data_hora)}
        </div>

        {item.descricao && (
          <p className="agenda-event-description">
            {item.descricao}
          </p>
        )}

        {item.local && (
          <div className="agenda-event-info">
            <Icon name="location" size={16} />

            <span>{item.local}</span>
          </div>
        )}

        {item.participantes && (
          <div className="agenda-event-info">
            <Icon name="users" size={16} />

            <span>{item.participantes}</span>
          </div>
        )}

        <div
          className={`agenda-reminder-status agenda-reminder-${lembrete.classe}`}
        >
          <Icon
            name={lembrete.icone}
            size={16}
          />

          <span>{lembrete.texto}</span>
        </div>

        <div className="agenda-event-actions">
          <button
            type="button"
            className="agenda-action-button"
            title="Editar compromisso"
            aria-label="Editar compromisso"
            disabled={Boolean(processandoId)}
            onClick={() => abrirEdicao(item)}
          >
            <Icon name="edit" size={16} />
          </button>

          {item.status === "agendado" && (
            <>
              <button
                type="button"
                className="agenda-action-button agenda-action-success"
                title="Concluir compromisso"
                aria-label="Concluir compromisso"
                disabled={Boolean(processandoId)}
                onClick={() =>
                  alterarStatus(
                    item,
                    "concluido"
                  )
                }
              >
                <Icon name="check" size={17} />
              </button>

              <button
                type="button"
                className="agenda-action-button"
                title="Cancelar compromisso"
                aria-label="Cancelar compromisso"
                disabled={Boolean(processandoId)}
                onClick={() =>
                  alterarStatus(
                    item,
                    "cancelado"
                  )
                }
              >
                <Icon name="close" size={16} />
              </button>
            </>
          )}

          {item.status !== "agendado" && (
            <button
              type="button"
              className="agenda-action-button"
              title="Reabrir compromisso"
              aria-label="Reabrir compromisso"
              disabled={Boolean(processandoId)}
              onClick={() =>
                alterarStatus(
                  item,
                  "agendado"
                )
              }
            >
              <Icon name="refresh" size={16} />
            </button>
          )}

          <button
            type="button"
            className={`agenda-action-button ${
              item.lembrete_ativo
                ? "agenda-action-whatsapp"
                : ""
            }`}
            title={
              item.lembrete_ativo
                ? "Desativar lembrete"
                : "Ativar lembrete"
            }
            aria-label={
              item.lembrete_ativo
                ? "Desativar lembrete"
                : "Ativar lembrete"
            }
            aria-pressed={item.lembrete_ativo}
            disabled={
              Boolean(processandoId) ||
              item.status !== "agendado"
            }
            onClick={() =>
              alterarLembrete(item)
            }
          >
            <Icon name="bell" size={16} />
          </button>

          <button
            type="button"
            className="agenda-action-button agenda-action-danger"
            title="Excluir compromisso"
            aria-label="Excluir compromisso"
            disabled={Boolean(processandoId)}
            onClick={() =>
              setConfirmacaoExclusao(item)
            }
          >
            <Icon name="trash" size={16} />
          </button>

          {ocupado && (
            <span className="agenda-action-loading">
              Atualizando...
            </span>
          )}
        </div>
      </article>
    );
  }

  // ========================================
  // ESTADO VAZIO
  // ========================================

  function renderizarEstadoVazio(
    titulo,
    descricao,
    mostrarBotao = true
  ) {
    return (
      <div className="agenda-empty">
        <div className="agenda-empty-icon">
          <Icon name="calendar" size={32} />
        </div>

        <h3>{titulo}</h3>

        <p>{descricao}</p>

        {mostrarBotao && (
          <button
            type="button"
            className="agenda-button agenda-button-secondary"
            onClick={() =>
              abrirNovoCompromisso()
            }
          >
            <Icon name="plus" size={17} />

            Novo compromisso
          </button>
        )}
      </div>
    );
  }

  // ========================================
  // INTERFACE PRINCIPAL
  // ========================================

  return (
    <div className="dashboard-page synter-dashboard">
      <Header />
      <section className="synter-db-hero">
        <div className="synter-db-hero-container">

          <div className="synter-db-profile">
            <UserProfileButton
              onClick={() => setProfileOpen(true)}
            />
          </div>

          <div className="synter-db-hero-content">

            <div className="synter-db-eyebrow">
              <IconeSynter />
              <span>
                GESTÃO DE COMPROMISSOS
              </span>
            </div>

            <h1 className="synter-db-title">
              Agenda Synter
            </h1>

            <p className="synter-db-description">
              Organize seus compromissos e receba lembretes pelo WhatsApp.
            </p>

            <div className="synter-db-features">

              <DestaqueDashboard
                icone={<Icon name="calendar" />}
                titulo="Organização"
                descricao="Seus compromissos"
              />

              <DestaqueDashboard
                icone={<Icon name="whatsapp" />}
                titulo="Lembretes"
                descricao="Integração WhatsApp"
              />

              <DestaqueDashboard
                icone={<Icon name="clock" />}
                titulo="Produtividade"
                descricao="Gestão do seu tempo"
              />

            </div>
          </div>
        </div>
      </section>

      <main className="agenda-page dashboard-content">
      {!whatsappAutorizado ? (
        <div className="agenda-container">
          <section className="agenda-modal" style={{ margin: "24px auto", width: "100%", maxWidth: 480 }} aria-labelledby="agenda-whatsapp-titulo">
            <div className="agenda-modal-header">
              <div className="agenda-modal-heading">
                <div className="agenda-modal-icon"><Icon name="whatsapp" size={25} /></div>
                <div>
                  <h2 id="agenda-whatsapp-titulo">Configure seu WhatsApp</h2>
                  <p>Receba lembretes dos seus compromissos.</p>
                </div>
              </div>
            </div>
            <form className="agenda-form" onSubmit={salvarCadastroWhatsApp}>
              {erroWhatsApp && <div className="agenda-form-error" role="alert">{erroWhatsApp}</div>}
              {consultandoWhatsApp ? (
                <p role="status">Consultando seu cadastro...</p>
              ) : cadastroWhatsApp === null ? (
                <button type="button" className="agenda-button agenda-button-secondary" onClick={consultarCadastroWhatsApp}>Tentar novamente</button>
              ) : cadastroWhatsApp.cadastrado ? (
                <p>Seu cadastro está sem autorização. Entre em contato com o administrador para regularizá-lo.</p>
              ) : (
                <>
                  <div className="agenda-form-group">
                    <label htmlFor="agenda-whatsapp-numero">Seu número de WhatsApp com DDD</label>
                    <input id="agenda-whatsapp-numero" type="tel" autoComplete="tel" placeholder="(48) 99999-9999" value={telefoneWhatsApp} maxLength={22} required disabled={salvandoWhatsApp} onChange={(event) => setTelefoneWhatsApp(event.target.value)} />
                  </div>
                  <label style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <input type="checkbox" checked={consentimentoWhatsApp} required disabled={salvandoWhatsApp} onChange={(event) => setConsentimentoWhatsApp(event.target.checked)} />
                    <span>Confirmo que este número é meu e autorizo o recebimento de lembretes da Agenda Synter pelo WhatsApp.</span>
                  </label>
                  <button type="submit" className="agenda-button agenda-button-primary" disabled={salvandoWhatsApp || !consentimentoWhatsApp || !telefoneWhatsApp.trim()}>{salvandoWhatsApp ? "Salvando..." : "Confirmar e continuar"}</button>
                </>
              )}
              <button type="button" className="agenda-button agenda-button-secondary" disabled={salvandoWhatsApp} onClick={() => navigate("/dashboard")}>Voltar ao Dashboard</button>
            </form>
          </section>
        </div>
      ) : (
      <>
      <div className="agenda-container">

        {/* CABEÇALHO */}

        <header className="agenda-header">
          <div className="agenda-header-left">
            <button
              type="button"
              className="agenda-back-button"
              onClick={() =>
                navigate("/dashboard")
              }
            >
              <Icon name="back" size={18} />

              Voltar ao dashboard
            </button>

          </div>

          <div className="agenda-header-actions">
            <button
              type="button"
              className="agenda-button agenda-button-secondary"
              disabled={carregando}
              onClick={carregarCompromissos}
            >
              <Icon name="refresh" size={18} />

              Atualizar
            </button>

            <button
              type="button"
              className="agenda-button agenda-button-primary"
              onClick={() =>
                abrirNovoCompromisso()
              }
            >
              <Icon name="plus" size={20} />

              Novo compromisso
            </button>
          </div>
        </header>

        {/* MENSAGENS */}

        {erro && (
          <div
            className="agenda-feedback agenda-feedback-error"
            role="alert"
          >
            <Icon name="alert" size={20} />

            <span>{erro}</span>

            <button
              type="button"
              aria-label="Fechar mensagem"
              onClick={() => setErro("")}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        )}

        {sucesso && (
          <div
            className="agenda-feedback agenda-feedback-success"
            role="status"
          >
            <Icon name="checkCircle" size={20} />

            <span>{sucesso}</span>

            <button
              type="button"
              aria-label="Fechar mensagem"
              onClick={() => setSucesso("")}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        )}

        {/* INDICADORES */}

        <section
          className="agenda-stats"
          aria-label="Indicadores da agenda"
        >
          <div className="agenda-stat-card">
            <div className="agenda-stat-icon agenda-stat-purple">
              <Icon name="calendar" size={24} />
            </div>

            <div className="agenda-stat-content">
              <span>Compromissos hoje</span>

              <strong>
                {carregando
                  ? "—"
                  : indicadores.hoje}
              </strong>

              <small>Agenda do dia</small>
            </div>
          </div>

          <div className="agenda-stat-card">
            <div className="agenda-stat-icon agenda-stat-blue">
              <Icon name="clock" size={24} />
            </div>

            <div className="agenda-stat-content">
              <span>Próximos compromissos</span>

              <strong>
                {carregando
                  ? "—"
                  : indicadores.proximos}
              </strong>

              <small>Eventos agendados</small>
            </div>
          </div>

          <div className="agenda-stat-card">
            <div className="agenda-stat-icon agenda-stat-green">
              <Icon
                name="checkCircle"
                size={24}
              />
            </div>

            <div className="agenda-stat-content">
              <span>Concluídos</span>

              <strong>
                {carregando
                  ? "—"
                  : indicadores.concluidos}
              </strong>

              <small>Compromissos finalizados</small>
            </div>
          </div>

          <div className="agenda-stat-card">
            <div className="agenda-stat-icon agenda-stat-whatsapp">
              <img src={wppIcon} alt="Ícone WhatsApp" />
            </div>

            <div className="agenda-stat-content">
              <span>Lembretes programados</span>

              <strong>
                {carregando
                  ? "—"
                  : indicadores.lembretes}
              </strong>

              <small>WhatsApp cadastrado</small>
            </div>
          </div>
        </section>

        {/* BARRA DE FERRAMENTAS */}

        <section className="agenda-toolbar">
          <div className="agenda-view-switch">
            <button
              type="button"
              className={
                visualizacao === "calendario"
                  ? "active"
                  : ""
              }
              aria-pressed={
                visualizacao === "calendario"
              }
              onClick={() =>
                setVisualizacao("calendario")
              }
            >
              <Icon name="calendar" size={18} />

              Calendário
            </button>

            <button
              type="button"
              className={
                visualizacao === "lista"
                  ? "active"
                  : ""
              }
              aria-pressed={
                visualizacao === "lista"
              }
              onClick={() =>
                setVisualizacao("lista")
              }
            >
              <Icon name="list" size={18} />

              Lista
            </button>
          </div>

          <div className="agenda-filters">
            <div className="agenda-search">
              <Icon name="search" size={19} />

              <input
                type="search"
                placeholder="Buscar compromisso..."
                aria-label="Buscar compromisso"
                value={busca}
                onChange={(event) =>
                  setBusca(event.target.value)
                }
              />
            </div>

            <select
              className="agenda-filter-select"
              aria-label="Filtrar por status"
              value={filtroStatus}
              onChange={(event) =>
                setFiltroStatus(
                  event.target.value
                )
              }
            >
              <option value="todos">
                Todos os status
              </option>

              <option value="agendado">
                Agendados
              </option>

              <option value="concluido">
                Concluídos
              </option>

              <option value="cancelado">
                Cancelados
              </option>
            </select>
          </div>
        </section>

        {/* CARREGAMENTO */}

        {carregando ? (
          <div
            className="agenda-loading"
            role="status"
          >
            <div className="agenda-spinner" />

            <p>Carregando sua agenda...</p>
          </div>
        ) : (
          <>
            {/* VISUALIZAÇÃO CALENDÁRIO */}

            {visualizacao === "calendario" && (
              <div className="agenda-main-grid">
                <section className="agenda-calendar-panel">
                  <div className="agenda-calendar-header">
                    <div>
                      <span className="agenda-section-label">
                        MEU CALENDÁRIO
                      </span>

                      <h2>
                        {MESES[mesAtual.mes]}{" "}
                        {mesAtual.ano}
                      </h2>
                    </div>

                    <div className="agenda-calendar-navigation">
                      <button
                        type="button"
                        className="agenda-calendar-nav-button"
                        title="Mês anterior"
                        aria-label="Mês anterior"
                        onClick={() =>
                          alterarMes(-1)
                        }
                      >
                        <Icon
                          name="left"
                          size={20}
                        />
                      </button>

                      <button
                        type="button"
                        className="agenda-today-button"
                        onClick={voltarParaHoje}
                      >
                        Hoje
                      </button>

                      <button
                        type="button"
                        className="agenda-calendar-nav-button"
                        title="Próximo mês"
                        aria-label="Próximo mês"
                        onClick={() =>
                          alterarMes(1)
                        }
                      >
                        <Icon
                          name="right"
                          size={20}
                        />
                      </button>
                    </div>
                  </div>

                  {/* DIAS DA SEMANA */}

                  <div className="agenda-weekdays">
                    {DIAS_SEMANA.map((dia) => (
                      <div key={dia}>
                        {dia}
                      </div>
                    ))}
                  </div>

                  {/* DIAS DO CALENDÁRIO */}

                  <div className="agenda-calendar-grid">
                    {diasCalendario.map(
                      (dia) => {
                        const eventos =
                          compromissosPorDia[
                            dia.dataISO
                          ] || [];

                        const selecionado =
                          dia.dataISO ===
                          dataSelecionada;

                        return (
                          <button
                            type="button"
                            key={dia.dataISO}
                            aria-label={
                              formatarDataSelecionada(
                                dia.dataISO
                              ) +
                              `, ${eventos.length} compromissos`
                            }
                            aria-pressed={
                              selecionado
                            }
                            aria-current={
                              dia.hoje
                                ? "date"
                                : undefined
                            }
                            className={[
                              "agenda-calendar-day",

                              !dia.mesAtual
                                ? "agenda-day-outside"
                                : "",

                              dia.hoje
                                ? "agenda-day-today"
                                : "",

                              selecionado
                                ? "agenda-day-selected"
                                : "",

                              eventos.length
                                ? "agenda-day-has-events"
                                : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            onClick={() =>
                              selecionarDia(
                                dia.dataISO
                              )
                            }
                            onDoubleClick={() =>
                              abrirNovoCompromisso(
                                dia.dataISO
                              )
                            }
                          >
                            <span className="agenda-day-number">
                              {dia.dia}
                            </span>

                            <div className="agenda-day-events">
                              {eventos
                                .slice(0, 2)
                                .map((evento) => (
                                  <div
                                    key={evento.id}
                                    className={`agenda-calendar-event agenda-calendar-event-${evento.status}`}
                                    title={
                                      evento.titulo
                                    }
                                  >
                                    <span className="agenda-calendar-event-time">
                                      {formatarHora(
                                        evento.data_hora
                                      )}
                                    </span>

                                    <span className="agenda-calendar-event-title">
                                      {evento.titulo}
                                    </span>
                                  </div>
                                ))}

                              {eventos.length > 2 && (
                                <span className="agenda-calendar-more">
                                  +{eventos.length - 2}
                                </span>
                              )}
                            </div>

                            {eventos.length > 0 && (
                              <div className="agenda-mobile-event-dots">
                                {eventos
                                  .slice(0, 3)
                                  .map((evento) => (
                                    <span
                                      key={evento.id}
                                      className={`agenda-event-dot agenda-dot-${evento.status}`}
                                    />
                                  ))}
                              </div>
                            )}
                          </button>
                        );
                      }
                    )}
                  </div>

                  {/* LEGENDA */}

                  <div className="agenda-calendar-legend">
                    <span>
                      <i className="agenda-legend-dot agenda-dot-agendado" />

                      Agendado
                    </span>

                    <span>
                      <i className="agenda-legend-dot agenda-dot-concluido" />

                      Concluído
                    </span>

                    <span>
                      <i className="agenda-legend-dot agenda-dot-cancelado" />

                      Cancelado
                    </span>
                  </div>
                </section>

                {/* PAINEL LATERAL */}

                <aside className="agenda-sidebar">
                  <section className="agenda-day-panel">
                    <div className="agenda-panel-header">
                      <div>
                        <span className="agenda-section-label">
                          COMPROMISSOS DO DIA
                        </span>

                        <h2>
                          {formatarDataSelecionada(
                            dataSelecionada
                          )}
                        </h2>
                      </div>

                      <button
                        type="button"
                        className="agenda-small-add"
                        title="Adicionar compromisso"
                        aria-label="Adicionar compromisso"
                        onClick={() =>
                          abrirNovoCompromisso()
                        }
                      >
                        <Icon
                          name="plus"
                          size={20}
                        />
                      </button>
                    </div>

                    <div className="agenda-day-list">
                      {compromissosDoDia.length > 0
                        ? compromissosDoDia.map(
                            renderizarCompromisso
                          )
                        : renderizarEstadoVazio(
                            "Nenhum compromisso encontrado",
                            "Não existem compromissos para esta data e os filtros selecionados."
                          )}
                    </div>
                  </section>

                  {/* PRÓXIMOS COMPROMISSOS */}

                  <section className="agenda-upcoming-panel">
                    <div className="agenda-panel-header">
                      <div>
                        <span className="agenda-section-label">
                          ORGANIZE-SE
                        </span>

                        <h2>
                          Próximos compromissos
                        </h2>
                      </div>

                      <Icon
                        name="clock"
                        size={21}
                      />
                    </div>

                    {proximosCompromissos.length ===
                    0 ? (
                      <div className="agenda-upcoming-empty">
                        Nenhum compromisso futuro.
                      </div>
                    ) : (
                      <div className="agenda-upcoming-list">
                        {proximosCompromissos.map(
                          (item) => {
                            const partes =
                              obterPartesData(
                                item.data_hora
                              );

                            return (
                              <button
                                type="button"
                                key={item.id}
                                className="agenda-upcoming-item"
                                onClick={() => {
                                  setBusca("");
                                  setFiltroStatus(
                                    "todos"
                                  );

                                  selecionarDia(
                                    obterDataISO(
                                      item.data_hora
                                    )
                                  );
                                }}
                              >
                                <div className="agenda-upcoming-date">
                                  <strong>
                                    {partes.day}
                                  </strong>

                                  <span>
                                    {MESES[
                                      Number(
                                        partes.month
                                      ) - 1
                                    ]
                                      ?.slice(0, 3)
                                      .toUpperCase()}
                                  </span>
                                </div>

                                <div className="agenda-upcoming-info">
                                  <strong>
                                    {item.titulo}
                                  </strong>

                                  <span>
                                    {formatarHora(
                                      item.data_hora
                                    )}

                                    {item.local
                                      ? ` • ${item.local}`
                                      : ""}
                                  </span>
                                </div>

                                <Icon
                                  name="right"
                                  size={17}
                                />
                              </button>
                            );
                          }
                        )}
                      </div>
                    )}
                  </section>

                  {/* INFORMAÇÕES WHATSAPP */}

                  <section className="agenda-whatsapp-panel">
                    <div className="agenda-whatsapp-icon">
                      <Icon
                        name="whatsapp"
                        size={27}
                      />
                    </div>

                    <div>
                      <h3>
                        Lembretes pelo WhatsApp
                      </h3>

                      <p>
                        Ative o lembrete ao cadastrar
                        um compromisso. O sistema
                        realizará o envio no dia
                        anterior, dentro do período
                        programado.
                      </p>

                      <span className="agenda-whatsapp-notice">
                        Disponível somente para
                        destinatários autorizados.
                      </span>
                    </div>
                  </section>
                </aside>
              </div>
            )}

            {/* VISUALIZAÇÃO LISTA */}

            {visualizacao === "lista" && (
              <section className="agenda-list-panel">
                <div className="agenda-panel-header">
                  <div>
                    <span className="agenda-section-label">
                      MEUS COMPROMISSOS
                    </span>

                    <h2>
                      Todos os compromissos
                    </h2>

                    <p className="agenda-list-count">
                      {compromissosFiltrados.length}{" "}
                      compromisso(s) encontrado(s)
                    </p>
                  </div>
                </div>

                {compromissosFiltrados.length > 0 ? (
                  <div className="agenda-list-grid">
                    {compromissosFiltrados.map(
                      renderizarCompromisso
                    )}
                  </div>
                ) : (
                  renderizarEstadoVazio(
                    "Nenhum compromisso encontrado",
                    "Cadastre um compromisso ou altere os filtros."
                  )
                )}
              </section>
            )}
          </>
        )}

        {/* RODAPÉ */}

        <div className="agenda-footer">
          <span>
            Universidade Synter — Agenda Synter
          </span>

          <span>
            Horário de Brasília
          </span>
        </div>
      </div>

      {/* MODAL DE CADASTRO E EDIÇÃO */}

      {modalAberto && (
        <div
          className="agenda-modal-overlay"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              fecharModal();
            }
          }}
        >
          <section
            className="agenda-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="agenda-modal-title"
          >
            <div className="agenda-modal-header">
              <div className="agenda-modal-heading">
                <div className="agenda-modal-icon">
                  <Icon
                    name={
                      compromissoEditando
                        ? "edit"
                        : "calendar"
                    }
                    size={25}
                  />
                </div>

                <div>
                  <h2 id="agenda-modal-title">
                    {compromissoEditando
                      ? "Editar compromisso"
                      : "Novo compromisso"}
                  </h2>

                  <p>
                    Preencha as informações abaixo.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="agenda-modal-close"
                aria-label="Fechar formulário"
                disabled={salvando}
                onClick={fecharModal}
              >
                <Icon name="close" size={23} />
              </button>
            </div>

            <form
              className="agenda-form"
              onSubmit={salvarCompromisso}
            >
              {erroFormulario && (
                <div
                  className="agenda-form-error"
                  role="alert"
                >
                  <Icon
                    name="alert"
                    size={18}
                  />

                  {erroFormulario}
                </div>
              )}

              <div className="agenda-form-group">
                <label htmlFor="agenda-titulo">
                  Título do compromisso *
                </label>

                <input
                  id="agenda-titulo"
                  type="text"
                  placeholder="Ex.: Reunião comercial"
                  value={formulario.titulo}
                  maxLength={150}
                  required
                  autoFocus
                  disabled={salvando}
                  onChange={(event) =>
                    alterarCampo(
                      "titulo",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="agenda-form-grid">
                <div className="agenda-form-group">
                  <label htmlFor="agenda-data">
                    Data *
                  </label>

                  <input
                    id="agenda-data"
                    type="date"
                    value={formulario.data}
                    required
                    disabled={salvando}
                    onChange={(event) =>
                      alterarCampo(
                        "data",
                        event.target.value
                      )
                    }
                  />
                </div>

                <div className="agenda-form-group">
                  <label htmlFor="agenda-hora">
                    Horário *
                  </label>

                  <input
                    id="agenda-hora"
                    type="time"
                    value={formulario.hora}
                    required
                    disabled={salvando}
                    onChange={(event) =>
                      alterarCampo(
                        "hora",
                        event.target.value
                      )
                    }
                  />
                </div>
              </div>

              <div className="agenda-form-group">
                <label htmlFor="agenda-local">
                  Local
                </label>

                <input
                  id="agenda-local"
                  type="text"
                  placeholder="Ex.: Sala de reuniões"
                  value={formulario.local}
                  maxLength={200}
                  disabled={salvando}
                  onChange={(event) =>
                    alterarCampo(
                      "local",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="agenda-form-group">
                <label htmlFor="agenda-participantes">
                  Participantes
                </label>

                <input
                  id="agenda-participantes"
                  type="text"
                  placeholder="Ex.: Equipe comercial"
                  value={formulario.participantes}
                  maxLength={500}
                  disabled={salvando}
                  onChange={(event) =>
                    alterarCampo(
                      "participantes",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="agenda-form-group">
                <label htmlFor="agenda-descricao">
                  Descrição e observações
                </label>

                <textarea
                  id="agenda-descricao"
                  placeholder="Informações adicionais sobre o compromisso..."
                  value={formulario.descricao}
                  maxLength={2000}
                  rows={4}
                  disabled={salvando}
                  onChange={(event) =>
                    alterarCampo(
                      "descricao",
                      event.target.value
                    )
                  }
                />
              </div>

              {/* CONFIGURAÇÃO DO LEMBRETE */}

              <div
                className={`agenda-reminder-option ${
                  formulario.lembrete_ativo
                    ? "agenda-reminder-option-active"
                    : ""
                }`}
              >
                <div className="agenda-reminder-option-icon">
                  <Icon
                    name="whatsapp"
                    size={27}
                  />
                </div>

                <div className="agenda-reminder-option-text">
                  <label htmlFor="agenda-lembrete">
                    Lembrete pelo WhatsApp
                  </label>

                  <p>
                    Receber um lembrete no dia
                    anterior ao compromisso.
                  </p>
                </div>

                <label className="agenda-switch">
                  <input
                    id="agenda-lembrete"
                    type="checkbox"
                    checked={
                      formulario.lembrete_ativo
                    }
                    disabled={salvando}
                    onChange={(event) =>
                      alterarCampo(
                        "lembrete_ativo",
                        event.target.checked
                      )
                    }
                  />

                  <span className="agenda-switch-slider" />
                </label>
              </div>

              {formulario.lembrete_ativo && (
                <div className="agenda-form-notice">
                  <Icon
                    name="alert"
                    size={17}
                  />

                  <span>
                    O lembrete será enviado somente
                    se seu WhatsApp estiver autorizado
                    e o compromisso estiver dentro
                    do período de envio.
                    Os participantes não receberão
                    mensagens automaticamente.
                  </span>
                </div>
              )}

              {formulario.lembrete_ativo &&
                formulario.data &&
                formulario.data <= obterDataISO() && (
                  <div className="agenda-form-notice">
                    <Icon
                      name="alert"
                      size={17}
                    />

                    <span>
                      Compromissos de hoje ou de
                      datas anteriores estão fora
                      do período de envio automático.
                    </span>
                  </div>
                )}

              {/* BOTÕES DO FORMULÁRIO */}

              <div className="agenda-modal-footer">
                <button
                  type="button"
                  className="agenda-button agenda-button-secondary"
                  disabled={salvando}
                  onClick={fecharModal}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="agenda-button agenda-button-primary"
                  disabled={salvando}
                >
                  {salvando ? (
                    <>
                      <span className="agenda-button-spinner" />

                      Salvando...
                    </>
                  ) : (
                    <>
                      <Icon
                        name="check"
                        size={19}
                      />

                      {compromissoEditando
                        ? "Salvar alterações"
                        : "Criar compromisso"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}

      {confirmacaoExclusao && (
        <div
          className="agenda-modal-overlay"
          onClick={(event) => {
            if (
              event.target ===
                event.currentTarget &&
              !processandoId
            ) {
              setConfirmacaoExclusao(null);
            }
          }}
        >
          <section
            className="agenda-modal agenda-confirm-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="agenda-confirm-title"
          >
            <div className="agenda-confirm-icon">
              <Icon name="trash" size={30} />
            </div>

            <h2 id="agenda-confirm-title">
              Excluir compromisso?
            </h2>

            <p>
              Você está prestes a excluir o
              compromisso:
            </p>

            <strong className="agenda-confirm-title">
              {confirmacaoExclusao.titulo}
            </strong>

            <p>
              Esta ação não poderá ser desfeita.
              Lembretes ainda não processados
              deixarão de ser programados para
              este compromisso.
            </p>

            <div className="agenda-modal-footer">
              <button
                type="button"
                className="agenda-button agenda-button-secondary"
                disabled={Boolean(processandoId)}
                onClick={() =>
                  setConfirmacaoExclusao(null)
                }
              >
                Cancelar
              </button>

              <button
                type="button"
                className="agenda-button agenda-button-danger"
                disabled={Boolean(processandoId)}
                onClick={excluirCompromisso}
              >
                <Icon name="trash" size={18} />

                {processandoId
                  ? "Excluindo..."
                  : "Excluir compromisso"}
              </button>
            </div>
          </section>
        </div>
      )}
      </>
      )}
      </main>
      <Footer />
      {profileOpen && <Profile onClose={() => setProfileOpen(false)} />}
    </div>
  );
}
