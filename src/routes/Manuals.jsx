import { useMemo, useState } from "react";
import Header from "../components/Header";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import Hero from "../components/Hero";
import CardsDashboard from "../components/CardsDashboard";
import Footer from "../components/Footer";
import "../styles/Manuals.css";
import "../styles/ManualsMobile.css";
/* ==========================================
   IMAGENS — PRODUTOS DIGITAIS
========================================== */
import VENUSS2 from "../assets/venuss2pro.png";
import VENUS3 from "../assets/venuss3.png";
import VEGAFACEID from "../assets/vegafaceid.png";
import SYRIUSS3PRO from "../assets/syriuss3pro.png";
import SYRIUSS3MAX from "../assets/syriuss3max.png";
import SYRIUSS2PRONEO from "../assets/syriuss2proneo.png";
import LYRAPRO from "../assets/lyrapro.png";
import ERISS2FACEID from "../assets/eriss2faceid.png";
import S2QR from "../assets/s2qr.png";
import S2PRO from "../assets/s2pro.png";
import S2FACEID from "../assets/s2faceid.png";
import MARSIMG from "../assets/mars.png";
import NEXUSIMG from "../assets/nexuss1.png";
import SYRIUSS2PRO from "../assets/SYRIUSS2PRO.png";
import SYRIUSS1 from "../assets/syriuss1.png";
import SYRIUSS2MAX from "../assets/syriuss2max.png";
import DALASS2PRO from "../assets/dallas2pro.png";
import DALASS3PRO from "../assets/dallass3pro.png";
import DOMOUSS1 from "../assets/domuss1.png";
/* ==========================================
   IMAGENS — PRODUTOS MECÂNICOS
========================================== */
import STILLUS from "../assets/stillus.png";
import STARMAX from "../assets/starmax.png";
import STAR from "../assets/star.png";
import POLOMAX from "../assets/polomax.png";
import OLYMPIA from "../assets/olympia.png";
import NAVISII from "../assets/navisii.png";
import NAVIS from "../assets/navis.png";
import MARINEII from "../assets/marineii.png";
import MARINE from "../assets/marine.png";
import LUCK from "../assets/luck.png";
import GOL from "../assets/gol.png";
import GLORIAN from "../assets/glorian.png";
import CRISPUSMAX from "../assets/crispusmax.png";
import CHAMPION from "../assets/champion.png";
import CECI from "../assets/ceci.png";
import ACQUAMAX from "../assets/acquamax.png";
import BARRAAPOIO from "../assets/barraapoio.png";
import FECPCORRER from "../assets/fecpcorrer.png";
import FECIPCORRER from "../assets/fecipcorrer.png";
import FECPC from "../assets/fecpc.png";
import CHAVED from "../assets/chaved.png";
import FECROLETE from "../assets/fecrolete.png";
/* ==========================================
   IMAGENS — FERRAGENS
========================================== */
import F1 from "../assets/f1.png";
import F2 from "../assets/f2.png";
import F3 from "../assets/f3.png";
import F4 from "../assets/f4.png";
import F5 from "../assets/f5.png";
import F6 from "../assets/f6.png";
import F7 from "../assets/f7.png";
import F8 from "../assets/f8.png";
import F9 from "../assets/f9.png";
import F10 from "../assets/f10.png";
import F11 from "../assets/f11.png";
import F12 from "../assets/f12.png";
import F13 from "../assets/f13.png";
import F14 from "../assets/f14.png";
import F15 from "../assets/f15.png";
import F16 from "../assets/f16.png";
import F17 from "../assets/f17.png";
import F18 from "../assets/f18.png";
import F19 from "../assets/f19.png";
import F20 from "../assets/f20.png";
import F21 from "../assets/f21.png";
import F22 from "../assets/f22.png";
import F23 from "../assets/f23.png";
import F24 from "../assets/f24.png";
import F25 from "../assets/f25.png";
import F26 from "../assets/f26.png";
import F27 from "../assets/f27.png";
import F28 from "../assets/f28.png";
import DOB304_1 from "../assets/image(20261209-183329).webp";
import DOB304_2 from "../assets/image(20261209-183753).webp";
import DOB304_3 from "../assets/image(20261209-184119).webp";
import DOB304_4 from "../assets/image(20261209-184141).webp";
import DOB304_5 from "../assets/image(20261209-184355).webp";
import DOB304_6 from "../assets/image(20261209-184547).webp";
import DOB304_7 from "../assets/image(20261209-184719).webp";
/* ==========================================
   MANUAIS PDF
========================================== */
import VENUSS3PRO from "../assets/MANUAL_VENUS_S3_PRO.pdf";
import VENUSS2PRO from "../assets/MANUAL_VENUS_S2_PRO.pdf";
import MARS from "../assets/MANUAL_MARS.pdf";
import NEXUS from "../assets/MANUAL_NEXUS.pdf";
import VEGA from "../assets/MANUAL_VEGA.pdf";
import SYRIUSS2PROPDF from "../assets/MANUAL_SYRIUS_S2_PRO.pdf";
import SYRIUSS3MAXPDF from "../assets/MANUAL_SYRIUS_S3_MAX.pdf";
import SYRIUSS3PROPDF from "../assets/MANUAL_SYRIUS_S3_PRO.pdf";
import SYRIUSS1PRO from "../assets/MANUAL_SYRIUS_S1.pdf";
import SYRIUSS2MAXPDF from "../assets/MANUAL_SYRIUS_S2_MAX.pdf";
import SYRIUSS2PRONEOPDF from "../assets/MANUAL_SYRIUS_S2_PRO_NEO.pdf";
import DALLASS2PROPDF from "../assets/MANUAL_DALLAS_S2_PRO.pdf";
import DALLASS3PROPDF from "../assets/MANUAL_DALLAS_S3_PRO.pdf";
import DOMUSS1PDF from "../assets/MANUAL_DOMUS_S1_E_DOMUS_S1_PRO.pdf";
import ERISPDF from "../assets/MANUAL_ERIS_S2_FACE_ID.pdf";
import LYRAPDF from "../assets/MANUAL_LYRA_PRO.pdf";
import QRPDF from "../assets/MANUAL_CONTROLADORA_DE_ACESSO_S2_PRO_QR.pdf";
import FACEIDPDF from "../assets/MANUAL_DE_INSTALAÇÃO_CONTROLADORA_DE_ACESSO_FACE_ID.pdf";
import PROS2PDF from "../assets/PROS2.pdf";
import MECPDF from "../assets/MANUAL_FECHADURAS_MECÂNICAS_2026.pdf";
/* ==========================================
   CATÁLOGO COMPLETO DE PRODUTOS
========================================== */
const PRODUTOS = [
  /* PRODUTOS DIGITAIS */
  {
    categoria: "digitais",
    image: VENUS3,
    title: "Venus S3 PRO",
    pdf: VENUSS3PRO,
  },
  {
    categoria: "digitais",
    image: VENUSS2,
    title: "Venus S2 PRO",
    pdf: VENUSS2PRO,
  },
  {
    categoria: "digitais",
    image: SYRIUSS1,
    title: "Syrius S1",
    pdf: SYRIUSS1PRO,
  },
  {
    categoria: "digitais",
    image: SYRIUSS1,
    title: "Syrius S1 Pro",
    pdf: SYRIUSS1PRO,
  },
  {
    categoria: "digitais",
    image: SYRIUSS2PRO,
    title: "Syrius S2 Pro",
    pdf: SYRIUSS2PROPDF,
  },
  {
    categoria: "digitais",
    image: SYRIUSS2PRONEO,
    title: "Syrius S2 Pro Neo",
    pdf: SYRIUSS2PRONEOPDF,
  },
  {
    categoria: "digitais",
    image: SYRIUSS2MAX,
    title: "Syrius S2 Max",
    pdf: SYRIUSS2MAXPDF,
  },
  {
    categoria: "digitais",
    image: SYRIUSS3PRO,
    title: "Syrius S3 Pro",
    pdf: SYRIUSS3PROPDF,
  },
  {
    categoria: "digitais",
    image: SYRIUSS3MAX,
    title: "Syrius S3 Max",
    pdf: SYRIUSS3MAXPDF,
  },
  {
    categoria: "digitais",
    image: ERISS2FACEID,
    title: "Eris S2 Face Id",
    pdf: ERISPDF,
  },
  {
    categoria: "digitais",
    image: VEGAFACEID,
    title: "Vega Face Id",
    pdf: VEGA,
  },
  {
    categoria: "digitais",
    image: MARSIMG,
    title: "Mars S2 Pro",
    pdf: MARS,
  },
  {
    categoria: "digitais",
    image: NEXUSIMG,
    title: "Nexus S1",
    pdf: NEXUS,
  },
  {
    categoria: "digitais",
    image: NEXUSIMG,
    title: "Nexus S1 Pro",
    pdf: NEXUS,
  },
  {
    categoria: "digitais",
    image: DALASS2PRO,
    title: "Dallas S2 Pro",
    pdf: DALLASS2PROPDF,
  },
  {
    categoria: "digitais",
    image: DALASS3PRO,
    title: "Dallas S3 Pro",
    pdf: DALLASS3PROPDF,
  },
  {
    categoria: "digitais",
    image: DOMOUSS1,
    title: "Domus S1",
    pdf: DOMUSS1PDF,
  },
  {
    categoria: "digitais",
    image: DOMOUSS1,
    title: "Domus S1 Pro",
    pdf: DOMUSS1PDF,
  },
  {
    categoria: "digitais",
    image: LYRAPRO,
    title: "Lyra Pro",
    pdf: LYRAPDF,
  },
  {
    categoria: "digitais",
    image: S2PRO,
    title: "Controladora de Acesso S2 Pro",
    pdf: PROS2PDF,
  },
  {
    categoria: "digitais",
    image: S2QR,
    title: "Controladora de Acesso S2 QR",
    pdf: QRPDF,
  },
  {
    categoria: "digitais",
    image: S2FACEID,
    title: "Controladora de Acesso S2 Face Id",
    pdf: FACEIDPDF,
  },
  /* PRODUTOS MECÂNICOS */
  {
    categoria: "mecanicos",
    image: STILLUS,
    title: "Stillus",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: STARMAX,
    title: "Star Max",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: STAR,
    title: "Star",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: POLOMAX,
    title: "Polo Max",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: OLYMPIA,
    title: "Olympia",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: NAVISII,
    title: "Navis II",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: NAVIS,
    title: "Navis",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: MARINEII,
    title: "Marine II",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: MARINE,
    title: "Marine",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: LUCK,
    title: "Luck",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: GOL,
    title: "Gol",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: GLORIAN,
    title: "Glorian",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: CRISPUSMAX,
    title: "Crispus Max",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: CHAMPION,
    title: "Champion",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: CECI,
    title: "Ceci",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: ACQUAMAX,
    title: "Acqua Max",
    pdf: MECPDF,
  },
  {
    categoria: "mecanicos",
    image: BARRAAPOIO,
    title: "Barra de Apoio",
    pdf: null,
  },
  {
    categoria: "mecanicos",
    image: FECPCORRER,
    title: "Fechadura de Banheiro para Porta de Correr",
    pdf: null,
  },
  {
    categoria: "mecanicos",
    image: FECIPCORRER,
    title: "Fechadura Interna para Porta de Correr",
    pdf: null,
  },
  {
    categoria: "mecanicos",
    image: FECPC,
    title: "Fechadura para Porta de Correr",
    pdf: null,
  },
  {
    categoria: "mecanicos",
    image: CHAVED,
    title: "Fechadura Porta de Correr c/ Chave Dobrável e Concha",
    pdf: null,
  },
  {
    categoria: "mecanicos",
    image: FECROLETE,
    title: "Fechadura Rolete",
    pdf: null,
  },
  /* DOBRADIÇAS — INOX 304 PREMIUM */
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_1, title: "Com rolamento, canto reto — 4″ × 3″", acabamento: "Polido / Escovado", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_2, title: "Com rolamento, canto reto — 3½″ × 3″", acabamento: "Polido / Escovado", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_2, title: "Com rolamento, canto reto — 3″ × 2½″", acabamento: "Polido / Escovado", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_3, title: "Com rolamento, raio 16 — 3½″ × 3″", acabamento: "Polido / Escovado", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_3, title: "Com rolamento, raio 16 — 3″ × 2½″", acabamento: "Polido / Escovado", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_4, title: "Pino simples, canto reto — 2½″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_4, title: "Pino simples, canto reto — 3″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_4, title: "Pino simples, canto reto — 3½″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_4, title: "Pino simples, canto reto — 3″ × 2½″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_4, title: "Pino simples, canto reto — 3″ × 3″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_5, title: "Pino simples, raio 16 — 3″ × 2½″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_6, title: "Pino simples, canto reto — ½″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_6, title: "Pino simples, canto reto — 2″", acabamento: "Polido / Escovado / Preto", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_7, title: "Pino pivotante — 150 kg", acabamento: "Escovado / Preto (sob consulta)", pdf: null },
  { categoria: "dobradicas", linha: "INOX 304 PREMIUM", image: DOB304_7, title: "Pino pivotante — 300 kg", acabamento: "Escovado / Preto (sob consulta)", pdf: null },
  /* FERRAGENS */
  {
    categoria: "ferragens",
    image: F1,
    title: "Prendedor para Porta Magnético (fixação no piso)",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F2,
    title: "Prendedor para Porta Magnético (fixação no piso ou parede)",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F3,
    title: "Porta Cadeado",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F4,
    title: "Números (fixação com parafuso)",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F5,
    title: "Números (fixação com dupla face)",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F6,
    title: "Levantador de Guilhotina",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F7,
    title: "Gancho de Rede",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F8,
    title: "Fecho Porta Cadeado",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F9,
    title: "Fecho Pino Bola",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F10,
    title: "Fecho para Janela de Correr",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F11,
    title: "Fecho Fio Redondo",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F12,
    title: "Fecho Fio Chato",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F13,
    title: "Fecho Concha Trava",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F14,
    title: "Cremona",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F15,
    title: "Concha Stand com Furo",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F16,
    title: "Concha Stand",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F17,
    title: "Borboleta para Guilhotina",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F18,
    title: "Amortecedor de Porta (fixação no piso)",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F19,
    title: "Alça",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F20,
    title: "Quartzo",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F21,
    title: "Opala",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F22,
    title: "Jaspe (com furo)",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F23,
    title: "Jaspe",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F24,
    title: "Jade Max",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F25,
    title: "Jade",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F26,
    title: "Vara de Cremona",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F27,
    title: "Tarjeta",
    pdf: null,
  },
  {
    categoria: "ferragens",
    image: F28,
    title: "Prendedor para Veneziana",
    pdf: null,
  },
];
/* ==========================================
   CATEGORIAS
========================================== */
const CATEGORIAS = [
  { id: "todos", nome: "Todos" },
  { id: "digitais", nome: "Digitais" },
  { id: "mecanicos", nome: "Mecânicos" },
  { id: "dobradicas", nome: "Dobradiças" },
  { id: "ferragens", nome: "Ferragens" },
];
const NOMES_CATEGORIAS = {
  digitais: "Produtos Digitais",
  mecanicos: "Produtos Mecânicos",
  dobradicas: "Dobradiças",
  ferragens: "Ferragens",
};
/* ==========================================
   NORMALIZAÇÃO DA PESQUISA
========================================== */
function normalizar(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
/* ==========================================
   IDENTIFICAÇÃO DA LINHA
========================================== */
function identificarLinha(nome) {
  const titulo = normalizar(nome);
  if (titulo.startsWith("controladora")) {
    return "Controladoras";
  }
  if (titulo.startsWith("fechadura ")) {
    return "Fechaduras para Correr / Rolete";
  }
  const linhas = [
    "Venus",
    "Syrius",
    "Eris",
    "Vega",
    "Mars",
    "Nexus",
    "Dallas",
    "Domus",
    "Lyra",
    "Stillus",
    "Star",
    "Polo",
    "Olympia",
    "Navis",
    "Marine",
    "Luck",
    "Gol",
    "Glorian",
    "Crispus",
    "Champion",
    "Ceci",
    "Acqua",
  ];
  return (
    linhas.find((linha) =>
      titulo.startsWith(normalizar(linha))
    ) || "Outros"
  );
}
/* ==========================================
   CARD MOBILE
========================================== */
function BotaoManualMobile({ produto }) {
  return (
    <article className="manual-mobile-item">
      <span className="manual-mobile-item-image">
        <img
          src={produto.image}
          alt=""
          loading="lazy"
        />
      </span>
      <span className="manual-mobile-item-info">
        <strong>{produto.title}</strong>
        {produto.linha && <small>{produto.linha}</small>}
        <small>
          {produto.pdf
            ? "Manual disponível"
            : "Manual em breve"}
        </small>
      </span>
      {produto.pdf ? (
        <a
          className="manual-mobile-open"
          href={produto.pdf}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visualizar manual de ${produto.title}`}
        >
          Abrir PDF <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <span
          className="manual-mobile-soon"
          aria-label="Manual indisponível"
        >
          Em breve
        </span>
      )}
    </article>
  );
}
/* ==========================================
   PÁGINA PRINCIPAL
========================================== */
function Manuals() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todos");
  const [linha, setLinha] = useState("todas");
  const [disponibilidade, setDisponibilidade] =
    useState("todos");
  const [mostrarTodos, setMostrarTodos] =
    useState(false);
  /* ========================================
     LINHAS DISPONÍVEIS — MOBILE
  ======================================== */
  const linhasDisponiveis = useMemo(() => {
    return [
      ...new Set(
        PRODUTOS
          .filter(
            (item) =>
              categoria === "todos" ||
              item.categoria === categoria
          )
          .map((item) => (item.linha || identificarLinha(item.title)))
      ),
    ].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [categoria]);
  /* ========================================
     PESQUISA DESKTOP
  ======================================== */
  const produtosDesktop = useMemo(() => {
    const termo = normalizar(busca.trim());
    return PRODUTOS.filter((item) =>
      normalizar([item.title, item.linha, item.acabamento, item.categoria].filter(Boolean).join(" ")).includes(termo)
    );
  }, [busca]);
  /* ========================================
     FILTROS MOBILE
  ======================================== */
  const filtrados = useMemo(() => {
    return produtosDesktop.filter((item) => {
      if (
        categoria !== "todos" &&
        item.categoria !== categoria
      ) {
        return false;
      }
      if (
        linha !== "todas" &&
        (item.linha || identificarLinha(item.title)) !== linha
      ) {
        return false;
      }
      if (
        disponibilidade === "disponivel" &&
        !item.pdf
      ) {
        return false;
      }
      if (
        disponibilidade === "breve" &&
        item.pdf
      ) {
        return false;
      }
      return true;
    });
  }, [
    produtosDesktop,
    categoria,
    linha,
    disponibilidade,
  ]);
  const visiveis = mostrarTodos
    ? filtrados
    : filtrados.slice(0, 3);
  /* ========================================
     ALTERAR PESQUISA
  ======================================== */
  function alterarBusca(valor) {
    setBusca(valor);
    setMostrarTodos(false);
  }
  function limparPesquisa() {
    setBusca("");
    setMostrarTodos(false);
  }
  /* ========================================
     ALTERAR CATEGORIA
  ======================================== */
  function alterarCategoria(valor) {
    setCategoria(valor);
    setLinha("todas");
    setMostrarTodos(false);
  }
  /* ========================================
     LIMPAR FILTROS
  ======================================== */
  function limparFiltros() {
    setBusca("");
    setCategoria("todos");
    setLinha("todas");
    setDisponibilidade("todos");
    setMostrarTodos(false);
  }
  /* ========================================
     RENDERIZAÇÃO
  ======================================== */
  return (
    <div className="manuals-page manuals-catalog-page">
      <Header />
      {/* ====================================
          HERO PRINCIPAL
      ==================================== */}
      <section className="videos-hero-area">
        <div className="videos-profile">
          <UserProfileButton
            onClick={() => setProfileOpen(true)}
          />
        </div>
        <div className="videos-hero-content">
          <Hero
            variant="dashboard"
            one="Central de Documentação"
            two="Manuais Técnicos"
            three="Consulte e baixe manuais de instalação, configuração e utilização dos produtos Synter."
          />
        </div>
      </section>
      {/* ====================================
          CATÁLOGO MOBILE
      ==================================== */}
      <main className="manual-mobile-catalog">
        <div className="manual-mobile-head">
          <h2>ENCONTRE SEU MANUAL</h2>
          <p>
            Use os filtros e abra o PDF do produto desejado.
          </p>
        </div>
        {/* PESQUISA MOBILE */}
        <label className="manual-mobile-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            aria-label="Pesquisar modelo"
            placeholder="Pesquisar produto ou modelo..."
            value={busca}
            onChange={(e) =>
              alterarBusca(e.target.value)
            }
          />
        </label>
        {/* CATEGORIAS MOBILE */}
        <div
          className="manual-mobile-tabs"
          role="group"
          aria-label="Categoria do produto"
        >
          {CATEGORIAS.map((opcao) => (
            <button
              key={opcao.id}
              type="button"
              className={
                categoria === opcao.id
                  ? "is-selected"
                  : ""
              }
              aria-pressed={categoria === opcao.id}
              onClick={() =>
                alterarCategoria(opcao.id)
              }
            >
              {opcao.nome}
            </button>
          ))}
        </div>
        {/* FILTROS MOBILE */}
        <div className="manual-mobile-filter-grid">
          <label>
            <span>Linha / Modelo</span>
            <select
              value={linha}
              onChange={(e) => {
                setLinha(e.target.value);
                setMostrarTodos(false);
              }}
            >
              <option value="todas">
                Todas as linhas
              </option>
              {linhasDisponiveis.map((nome) => (
                <option key={nome} value={nome}>
                  {nome}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Disponibilidade</span>
            <select
              value={disponibilidade}
              onChange={(e) => {
                setDisponibilidade(e.target.value);
                setMostrarTodos(false);
              }}
            >
              <option value="todos">
                Todos
              </option>
              <option value="disponivel">
                Com manual
              </option>
              <option value="breve">
                Em breve
              </option>
            </select>
          </label>
        </div>
        {/* RESULTADOS MOBILE */}
        <div className="manual-mobile-resultbar">
          <span aria-live="polite">
            {filtrados.length}{" "}
            {filtrados.length === 1
              ? "produto encontrado"
              : "produtos encontrados"}
          </span>
          <button
            type="button"
            onClick={limparFiltros}
          >
            Limpar filtros
          </button>
        </div>
        {/* LISTA MOBILE */}
        <div className="manual-mobile-list">
          {visiveis.map((produto) => (
            <BotaoManualMobile
              key={`${produto.categoria}-${produto.title}`}
              produto={produto}
            />
          ))}
          {filtrados.length === 0 && (
            <div className="manual-mobile-empty">
              Nenhum produto encontrado. Ajuste os
              filtros para pesquisar novamente.
            </div>
          )}
        </div>
        {/* MOSTRAR MAIS PRODUTOS */}
        {filtrados.length > 3 && (
          <button
            type="button"
            className="manual-mobile-more"
            onClick={() =>
              setMostrarTodos((atual) => !atual)
            }
          >
            {mostrarTodos
              ? "Mostrar apenas 3"
              : `Ver mais ${filtrados.length - 3} produtos`}
          </button>
        )}
      </main>
      {/* ====================================
          CATÁLOGO DESKTOP
      ==================================== */}
      <main className="manuals-container manuals-desktop-catalog">
        {/* ==================================
            NOVA BARRA DE PESQUISA
        ================================== */}

        {/* ==================================
            PRODUTOS FILTRADOS POR CATEGORIA
        ================================== */}
        {CATEGORIAS
          .filter((item) => item.id !== "todos")
          .map((grupo) => {
            const produtosGrupo =
              produtosDesktop.filter(
                (item) =>
                  item.categoria === grupo.id
              );
            /* OCULTA CATEGORIAS SEM RESULTADOS */
            if (produtosGrupo.length === 0 && grupo.id !== "digitais") {
              return null;
            }
            return (
              <section
                key={grupo.id}
                className={
                  grupo.id === "digitais"
                    ? "digials-products"
                    : grupo.id === "mecanicos"
                    ? "mechanical-products"
                    : grupo.id === "dobradicas"
                    ? "hinge-products"
                    : "ironwork"
                }
              >
                <div className="title">
                  <h4>
                    {NOMES_CATEGORIAS[grupo.id]}
                  </h4>
                </div>
                <div className="line" />
                {grupo.id === "digitais" && (
                  <div className="manuals-desktop-search">
                    <input
                      type="text"
                      placeholder="Pesquisar manual, produto ou modelo..."
                      aria-label="Pesquisar manuais"
                      value={busca}
                      onChange={(e) =>
                        alterarBusca(e.target.value)
                      }
                    />
                    {busca && (
                      <button
                        type="button"
                        className="manuals-search-clear"
                        aria-label="Limpar pesquisa"
                        title="Limpar pesquisa"
                        onClick={limparPesquisa}
                      >
                        ×
                      </button>
                    )}
                  </div>
                )}
                {grupo.id === "dobradicas" && <h5 className="manuals-hinge-line">LINHA INOX 304 PREMIUM</h5>}
                <div className="cards-manuals">
                  {produtosGrupo.map((produto) => (
                    <CardsDashboard
                      key={produto.title}
                      image={produto.image}
                      title={produto.title}
                      desc={
                        produto.pdf
                          ? "Clique aqui para baixar o manual!"
                          : "Manual em breve"
                      }
                      {...(
                        produto.pdf
                          ? { pdf: produto.pdf }
                          : {}
                      )}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        {/* ==================================
            NENHUM RESULTADO ENCONTRADO
        ================================== */}
        {produtosDesktop.length === 0 && (
          <div
            className="manuals-search-empty"
            role="status"
          >
            <h3>Nenhum produto encontrado</h3>
            <p>
              Tente pesquisar outro produto ou modelo.
            </p>
            <button
              type="button"
              onClick={limparPesquisa}
            >
              Limpar pesquisa
            </button>
          </div>
        )}
      </main>
      {/* ====================================
          RODAPÉ
      ==================================== */}
      <Footer />
      {/* ====================================
          PERFIL DO USUÁRIO
      ==================================== */}
      {profileOpen && (
        <Profile
          onClose={() => setProfileOpen(false)}
        />
      )}
    </div>
  );
}
export default Manuals;
