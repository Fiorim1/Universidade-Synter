
import { useEffect, useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import CardsDashboard from "../components/CardsDashboard";

import { useAuth } from "../context/AuthContext";
import { tecnicosClient } from "../lib/tecnicosClient";

// ==========================================
// ÍCONES
// ==========================================

import ManualIcon from "../assets/manual-icon.png";
import YtIcon from "../assets/Yt-Icon.png";
import TabelaIcon from "../assets/tabela-icon.png";
import FtIcon from "../assets/Ft-icon.png";
import ImgIcon from "../assets/img-icon.png";
import TcIcon from "../assets/tc-icon.png";
import MktIcon from "../assets/mkt-icon.png";
import AppIcon from "../assets/app-icon.png";
import QuestionIcon from "../assets/perguntas-icon.png";
import SeletorIcon from "../assets/seletor-icon.svg";
import CredenciadosIcon from "../assets/rede-credenciados-icon.svg";

// ==========================================
// ÍCONE AGENDA SYNTER
// ==========================================

const AgendaIcon = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    stroke="#ffffff"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <rect x="7" y="10" width="34" height="32" rx="4"/>
    <path d="M15 6v9"/>
    <path d="M33 6v9"/>
    <path d="M7 20h34"/>
    <rect x="13" y="25" width="4" height="4" rx="0.6"/>
    <rect x="22" y="25" width="4" height="4" rx="0.6"/>
    <rect x="31" y="25" width="4" height="4" rx="0.6"/>
    <rect x="13" y="33" width="4" height="4" rx="0.6"/>
    <path d="m23 35 3 3 8-6"/>
  </svg>
`)}`;

// ==========================================
// ESTILOS
// ==========================================

import "../styles/Dashboard.css";
import "../styles/DashboardHero.css";
import "../styles/DashboardGrid.css";

// ==========================================
// ÍCONE PADRÃO SYNTER
// ==========================================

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

// ==========================================
// ÍCONES DO HERO
// ==========================================

function IconeAtualizado() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2 3 2 3.5.3.7 3.5L21 11l-1.8 3.2-.7 3.5-3.5.3-3 2-3-2-3.5-.3-.7-3.5L3 11l1.8-3.2.7-3.5L9 4l3-2Z" />
      <path d="m9 11 2 2 4-4" />
    </svg>
  );
}

function IconeTreinamento() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 6 4-6 4V8Z" />
    </svg>
  );
}

function IconeAcesso() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m13 2-8 11h6l-1 9 9-12h-6V2Z" />
    </svg>
  );
}

// ==========================================
// DESTAQUES DO HERO
// ==========================================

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

// ==========================================
// DASHBOARD PRINCIPAL
// ==========================================

function Dashboard() {
  const { user } = useAuth();

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [perfil, setPerfil] = useState({
    userId: null,
    role: null,
  });

  // ========================================
  // VERIFICAR SE O USUÁRIO É ADM
  // ========================================

  useEffect(() => {
    let ativo = true;

    async function carregarPerfil() {
      if (!user?.id) {
        setPerfil({
          userId: null,
          role: null,
        });

        return;
      }

      setPerfil({
        userId: user.id,
        role: null,
      });

      try {
        const { data, error } =
          await tecnicosClient
            .from("profiles")
            .select("role")
            .eq("id", user.id)
            .maybeSingle();

        if (error) {
          throw error;
        }

        if (ativo) {
          setPerfil({
            userId: user.id,
            role: String(
              data?.role || ""
            ).trim().toLowerCase(),
          });
        }
      } catch (erro) {
        console.error(
          "Erro ao consultar perfil:",
          erro
        );

        if (ativo) {
          setPerfil({
            userId: user.id,
            role: null,
          });
        }
      }
    }

    carregarPerfil();

    return () => {
      ativo = false;
    };
  }, [user?.id]);

  const isAdm =
    Boolean(user?.id) &&
    perfil.userId === user.id &&
    perfil.role === "adm";

  const isSat =
    Boolean(user?.id) &&
    perfil.userId === user.id &&
    perfil.role === "sat";

  // ========================================
  // INTERFACE
  // ========================================

  return (
    <div className="dashboard-page synter-dashboard">

      <Header />

      {/* =====================================
          HERO
      ===================================== */}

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
                PLATAFORMA DE CONHECIMENTO
              </span>
            </div>

            <h1 className="synter-db-title">
              Universidade Synter
            </h1>

            <p className="synter-db-description">
              Aqui você encontra tudo sobre nossos
              produtos, treinamentos e materiais de
              apoio para o seu dia a dia.
            </p>

            <div className="synter-db-features">

              <DestaqueDashboard
                icone={<IconeAtualizado />}
                titulo="Conteúdo Atualizado"
                descricao="Materiais sempre disponíveis"
              />

              <DestaqueDashboard
                icone={<IconeTreinamento />}
                titulo="Treinamentos"
                descricao="Conteúdo técnico e comercial"
              />

              <DestaqueDashboard
                icone={<IconeAcesso />}
                titulo="Acesso Rápido"
                descricao="Tudo em um único lugar"
              />

            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          ACESSO RÁPIDO
      ===================================== */}

      <main className="dashboard-content">

        <div className="dashboard-section-title">
          <div className="dashboard-section-bar" />
          <h4>ACESSO RÁPIDO</h4>
        </div>

        <div className="cards">

          {/* APLICATIVO SYNTER */}

          <CardsDashboard
            image={AppIcon}
            title="Aplicativo Synter"
            desc="Aprenda a utilizar o aplicativo Synter Smart"
            route="/aplicativo-synter"
            enabled={true}
          />

          {/* =================================
              ASSISTÊNCIA / SUPORTE TÉCNICO
              ADM E SAT
          ================================= */}

          {(isAdm || isSat) && (
            <CardsDashboard
              image={FtIcon}
              title="Assistência / Suporte Técnico"
              desc="Acesse nosso SAC"
              route="/dashsac"
              enabled={true}
            />
          )}

          {/* FICHAS TÉCNICAS */}

          <CardsDashboard
            image={FtIcon}
            title="Fichas Técnicas"
            desc="Acesse as fichas técnicas dos nossos produtos"
            route="/fichas-tecnicas"
          />

          {/* ORÇAMENTOS */}

          <CardsDashboard
            image={ImgIcon}
            title="Orçamentos"
            desc="Crie e acompanhe seus orçamentos"
            route="/orcamentos"
          />

          {/* MANUAIS */}

          <CardsDashboard
            image={ManualIcon}
            title="Manual de Produtos"
            desc="Acesse os manuais dos nossos produtos"
            route="/manuals"
          />

          {/* MARKETING */}

          <CardsDashboard
            image={MktIcon}
            title="Materiais de Marketing"
            desc="Acesse nossos materiais de marketing"
            route="/marketing"
          />

          {/* SELETOR DE FECHADURAS */}

          <CardsDashboard
            image={SeletorIcon}
            title="Seletor de Fechaduras"
            desc="Encontre modelos Synter conforme a necessidade do cliente."
            route="/seletor-fechaduras"
            enabled={true}
          />

          {/* PERGUNTAS FREQUENTES */}

          <CardsDashboard
            image={QuestionIcon}
            title="Perguntas Frequentes"
            desc="Encontre respostas e orientações sobre os produtos Synter."
            route="/perguntas-frequentes"
          />

          {/* TABELA DE PREÇOS */}

          <CardsDashboard
            image={TabelaIcon}
            title="Tabela de Preços"
            desc="Acesse nossa tabela de preços"
            route="/tabela-precos"
          />

          {/* TREINAMENTO COMERCIAL */}

          <CardsDashboard
            image={TcIcon}
            title="Ferramentas Comerciais"
            desc="Acesse nossos treinamentos comerciais"
            route="/treinamento-comercial"
            enabled={true}
          />

          {/* REDE DE CREDENCIADOS */}

          <CardsDashboard
            image={CredenciadosIcon}
            title="Rede de Credenciados"
            desc="Encontre profissionais credenciados Synter próximos ao endereço informado."
            route="/tecnicos-homologados"
            enabled={true}
          />

          {/* VÍDEOS DE INSTALAÇÃO */}

          <CardsDashboard
            image={YtIcon}
            title="Vídeos de Instalação"
            desc="Acesse nossos vídeos de instalação"
            route="/videos"
          />

          {/* =================================
              AGENDA SYNTER
          ================================= */}

          <CardsDashboard
            image={AgendaIcon}
            title="Agenda Synter"
            desc="Organize seus compromissos e receba lembretes pelo WhatsApp."
            route="/agenda"
            enabled={true}
          />

        </div>
      </main>

      <Footer />

      {/* PERFIL */}

      {profileOpen && (
        <Profile
          onClose={() => setProfileOpen(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;
