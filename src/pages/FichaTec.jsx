
import { useEffect, useState } from "react";
import Header from "../components/Header";
import UserProfileButton from "../components/UserProfileButton";
import Profile from "../components/Profile";
import CardsDashboard from "../components/CardsDashboard";
import Footer from "../components/Footer";
import "../styles/Manuals.css";
import "../styles/FichaTecHero.css";
// ==========================================
// IMAGENS — PRODUTOS DIGITAIS
// ==========================================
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
import BOTSAIMETEMB42 from "../assets/BOTSAIMETEMB42.png";
import TERACCTOUCH from "../assets/TERACCTOUCH.png";
import LEITPROXRFID from "../assets/LEITPROXRFID.png";
import MODRECRFIP from "../assets/MODRECRFIP.png";
import TAGCHRFID from "../assets/TAGCHRFID.png";
import FECELETMAG180KG from "../assets/FECELETMAG180KG.png";
import BOTSAIMETSOB from "../assets/BOTSAIMETSOB.png";
// ==========================================
// IMAGENS — PRODUTOS MECÂNICOS
// ==========================================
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
// ==========================================
// IMAGENS — FERRAGENS
// ==========================================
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
import F29 from "../assets/f29.png";
import F30 from "../assets/f30.png";
import F31 from "../assets/f31.png"; // :

// IMAGENS — DOBRADIÇAS
import DOB304_1 from "../assets/image(20261209-191835).png";
import DOB304_2 from "../assets/image(20261209-192203).png";
import DOB304_3 from "../assets/image(20261209-194717).png";
import DOB304_4 from "../assets/image(20261209-194843).png";
import DOB304_5 from "../assets/image(20261209-194923).png";
import DOB304_6 from "../assets/image(20261209-195047).png";
import DOB304_7 from "../assets/image(20261209-195140).png";
import DOB201_1 from "../assets/image(20261211-132734).png";
import DOB201_2 from "../assets/image(20261211-132812).png";
import DOB201_3 from "../assets/image(20261211-132835).png";
import DOBBASIC_1 from "../assets/image(20261211-134815).png";
import DOBBASIC_2 from "../assets/image(20261211-135035).png";
import DOBBASIC_3 from "../assets/image(20261211-135143).png";
import DOBBASIC_4 from "../assets/image(20261211-135238).png";
import DOBBASIC_5 from "../assets/image(20261211-135434).png";
import DOBBASIC_6 from "../assets/image(20261211-135538).png";
import DOBBASIC_7 from "../assets/image(20261211-135702).png";
import DOBBASIC_8 from "../assets/image(20261211-135933).png";
// ==========================================
// PDFS — NAVIS
// ==========================================
import navisPdf0155 from "../assets/fichas-tecnicas/navis/FT_Navis_Roseta_01_55mm.pdf";
import navisPdf0440 from "../assets/fichas-tecnicas/navis/FT_Navis_Roseta_04_40mm.pdf";
import navisPdf0455 from "../assets/fichas-tecnicas/navis/FT_Navis_Roseta_04_55mm.pdf";
import navisPdf0740 from "../assets/fichas-tecnicas/navis/FT_Navis_Roseta_07_40mm.pdf";
import navisPdf0755 from "../assets/fichas-tecnicas/navis/FT_Navis_Roseta_07_55mm.pdf";
import navisPdf0955 from "../assets/fichas-tecnicas/navis/FT_Navis_Roseta_09_55mm.pdf";
// ==========================================
// PDFS — GLORIAN
// ==========================================
import glorianPdf0155 from "../assets/fichas-tecnicas/glorian/FT_Glorian_Roseta_01_55mm.pdf";
import glorianPdf0440 from "../assets/fichas-tecnicas/glorian/FT_Glorian_Roseta_04_40mm.pdf";
import glorianPdf0455 from "../assets/fichas-tecnicas/glorian/FT_Glorian_Roseta_04_55mm.pdf";
// ==========================================
// PDFS — GOL
// ==========================================
import golEspelho0540 from "../assets/fichas-tecnicas/gol/FT_Gol_Espelho_05_40mm.pdf";
import golRoseta0440 from "../assets/fichas-tecnicas/gol/FT_Gol_Roseta_04_40mm.pdf";
import golRoseta0640 from "../assets/fichas-tecnicas/gol/FT_Gol_Roseta_06_40mm.pdf";
// ==========================================
// PDFS — STILLUS
// ==========================================
import stillusEspelho0540 from "../assets/fichas-tecnicas/stillus/FT_Stillus_Espelho_05_40mm.pdf";
import stillusRoseta0440 from "../assets/fichas-tecnicas/stillus/FT_Stillus_Roseta_04_40mm.pdf";
import stillusRoseta0455 from "../assets/fichas-tecnicas/stillus/FT_Stillus_Roseta_04_55mm.pdf";
import stillusRoseta0740 from "../assets/fichas-tecnicas/stillus/FT_Stillus_Roseta_07_40mm.pdf";
import stillusRoseta0755 from "../assets/fichas-tecnicas/stillus/FT_Stillus_Roseta_07_55mm.pdf";
// ==========================================
// PDFS — ACQUA MAX
// ==========================================
import acquaMaxRoseta0855 from "../assets/fichas-tecnicas/acquamax/FT_Acqua_Max_Roseta_08_55mm.pdf";
// ==========================================
// PDFS — CECI
// ==========================================
import ceciRoseta0155 from "../assets/fichas-tecnicas/ceci/FT_Ceci_Roseta_01_55mm.pdf";
import ceciRoseta1055 from "../assets/fichas-tecnicas/ceci/FT_Ceci_Roseta_10_55mm.pdf";
// ==========================================
// MAPEAMENTO DE FICHAS
// ==========================================
import luckRoseta0155 from "../assets/fichas-tecnicas/luck/FT_Luck_Roseta_01_55mm.pdf";
import luckRoseta0955 from "../assets/fichas-tecnicas/luck/FT_Luck_Roseta_09_55mm.pdf";
import marineRoseta0155 from "../assets/fichas-tecnicas/marine/FT_Marine_Roseta_01_55mm.pdf";
import marineRoseta0440 from "../assets/fichas-tecnicas/marine/FT_Marine_Roseta_04_40mm.pdf";
import marineRoseta0455 from "../assets/fichas-tecnicas/marine/FT_Marine_Roseta_04_55mm.pdf";
import marineRoseta0740 from "../assets/fichas-tecnicas/marine/FT_Marine_Roseta_07_40mm.pdf";
import marineRoseta0755 from "../assets/fichas-tecnicas/marine/FT_Marine_Roseta_07_55mm.pdf";
import marineRoseta0955 from "../assets/fichas-tecnicas/marine/FT_Marine_Roseta_09_55mm.pdf";
import marineIIRoseta0155 from "../assets/fichas-tecnicas/marineii/FT_Marine_II_Roseta_01_55mm.pdf";
import marineIIRoseta0440 from "../assets/fichas-tecnicas/marineii/FT_Marine_II_Roseta_04_40mm.pdf";
import marineIIRoseta0455 from "../assets/fichas-tecnicas/marineii/FT_Marine_II_Roseta_04_55mm.pdf";
import marineIIRoseta0740 from "../assets/fichas-tecnicas/marineii/FT_Marine_II_Roseta_07_40mm.pdf";
import marineIIRoseta0755 from "../assets/fichas-tecnicas/marineii/FT_Marine_II_Roseta_07_55mm.pdf";
import marineIIRoseta0955 from "../assets/fichas-tecnicas/marineii/FT_Marine_II_Roseta_09_55mm.pdf";
const FICHAS_MARINEII = {
  "Roseta 01": { "55": marineIIRoseta0155 },
  "Roseta 04": { "40": marineIIRoseta0440, "55": marineIIRoseta0455 },
  "Roseta 07": { "40": marineIIRoseta0740, "55": marineIIRoseta0755 },
  "Roseta 09": { "55": marineIIRoseta0955 },
};
import navisIIRoseta0155 from "../assets/fichas-tecnicas/navisii/FT_Navis_II_Roseta_01_55mm.pdf";
import navisIIRoseta0440 from "../assets/fichas-tecnicas/navisii/FT_Navis_II_Roseta_04_40mm.pdf";
import navisIIRoseta0455 from "../assets/fichas-tecnicas/navisii/FT_Navis_II_Roseta_04_55mm.pdf";
import navisIIRoseta0740 from "../assets/fichas-tecnicas/navisii/FT_Navis_II_Roseta_07_40mm.pdf";
import navisIIRoseta0755 from "../assets/fichas-tecnicas/navisii/FT_Navis_II_Roseta_07_55mm.pdf";
import navisIIRoseta0955 from "../assets/fichas-tecnicas/navisii/FT_Navis_II_Roseta_09_55mm.pdf";
const FICHAS_NAVISII = {
  "Roseta 01": { "55": navisIIRoseta0155 },
  "Roseta 04": { "40": navisIIRoseta0440, "55": navisIIRoseta0455 },
  "Roseta 07": { "40": navisIIRoseta0740, "55": navisIIRoseta0755 },
  "Roseta 09": { "55": navisIIRoseta0955 },
};
import poloMaxRoseta1555 from "../assets/fichas-tecnicas/polomax/FT_Polo_Max_Roseta_15_55mm.pdf";
import olympiaRoseta0740 from "../assets/fichas-tecnicas/olympia/FT_Olympia_Roseta_07_40mm.pdf";
import olympiaRoseta0955 from "../assets/fichas-tecnicas/olympia/FT_Olympia_Roseta_09_55mm.pdf";
import starRoseta0740 from "../assets/fichas-tecnicas/star/FT_Star_Roseta_07_40mm.pdf";
import starRoseta0755 from "../assets/fichas-tecnicas/star/FT_Star_Roseta_07_55mm.pdf";
import starRoseta0955 from "../assets/fichas-tecnicas/star/FT_Star_Roseta_09_55mm.pdf";
import starMaxRoseta1455 from "../assets/fichas-tecnicas/starmax/FT_Star_Max_Roseta_14_55mm.pdf";
const FICHAS_STARMAX = {
  "Roseta 14": { "55": starMaxRoseta1455 },
};
const FICHAS_STAR = {
  "Roseta 07": { "40": starRoseta0740, "55": starRoseta0755 },
  "Roseta 09": { "55": starRoseta0955 },
};
const FICHAS_POLOMAX = {
  "Roseta 15": { "55": poloMaxRoseta1555 },
};
const FICHAS_OLYMPIA = {
  "Roseta 07": { "40": olympiaRoseta0740 },
  "Roseta 09": { "55": olympiaRoseta0955 },
};
const FICHAS_MARINE = {
  "Roseta 01": { "55": marineRoseta0155 },
  "Roseta 04": { "40": marineRoseta0440, "55": marineRoseta0455 },
  "Roseta 07": { "40": marineRoseta0740, "55": marineRoseta0755 },
  "Roseta 09": { "55": marineRoseta0955 },
};
const FICHAS_LUCK = {
  "Roseta 01": { "55": luckRoseta0155 },
  "Roseta 09": { "55": luckRoseta0955 },
};
const FICHAS_NAVIS = {
  "Roseta 01": {
    "55": navisPdf0155,
  },
  "Roseta 04": {
    "40": navisPdf0440,
    "55": navisPdf0455,
  },
  "Roseta 07": {
    "40": navisPdf0740,
    "55": navisPdf0755,
  },
  "Roseta 09": {
    "55": navisPdf0955,
  },
};
const FICHAS_GLORIAN = {
  "Roseta 01": {
    "55": glorianPdf0155,
  },
  "Roseta 04": {
    "40": glorianPdf0440,
    "55": glorianPdf0455,
  },
};
const FICHAS_GOL = {
  "Espelho 05": {
    "40": golEspelho0540,
  },
  "Roseta 04": {
    "40": golRoseta0440,
  },
  "Roseta 06": {
    "40": golRoseta0640,
  },
};
const FICHAS_STILLUS = {
  "Espelho 05": {
    "40": stillusEspelho0540,
  },
  "Roseta 04": {
    "40": stillusRoseta0440,
    "55": stillusRoseta0455,
  },
  "Roseta 07": {
    "40": stillusRoseta0740,
    "55": stillusRoseta0755,
  },
};
const FICHAS_ACQUAMAX = {
  "Roseta 08": {
    "55": acquaMaxRoseta0855,
  },
};
import championRoseta0740 from "../assets/fichas-tecnicas/champion/FT_Champion_Roseta_07_40mm.pdf";
import championRoseta0755 from "../assets/fichas-tecnicas/champion/FT_Champion_Roseta_07_55mm.pdf";
import championRoseta0955 from "../assets/fichas-tecnicas/champion/FT_Champion_Roseta_09_55mm.pdf";
import crispusMaxRoseta1355 from "../assets/fichas-tecnicas/crispusmax/FT_Crispus_Max_Roseta_13_55mm.pdf";
const FICHAS_CRISPUSMAX = {
  "Roseta 13": { "55": crispusMaxRoseta1355 },
};
const FICHAS_CHAMPION = {
  "Roseta 07": { "40": championRoseta0740, "55": championRoseta0755 },
  "Roseta 09": { "55": championRoseta0955 },
};
const FICHAS_CECI = {
  "Roseta 01": {
    "55": ceciRoseta0155,
  },
  "Roseta 10": {
    "55": ceciRoseta1055,
  },
};

import BOTSAIMETEMB42PDF from "../assets/fichas-tecnicas/digital/BOTSAIMETEMB42PDF.pdf"
import TERACCTOUCHPDF from "../assets/fichas-tecnicas/digital/TERACCTOUCH.pdf"
import LEITPROXRFIDPDF from "../assets/fichas-tecnicas/digital/LEITPROXRFID.pdf"
import MODRECRFIPPDF from "../assets/fichas-tecnicas/digital/MODRECRFIP.pdf";
import TAGCHRFIDPDF from "../assets/fichas-tecnicas/digital/TAGCHRFID.pdf";
import MODPORTARS485PDF from "../assets/fichas-tecnicas/digital/MODPORTARS485.pdf";
import FECELETMAG180KGPDF from "../assets/fichas-tecnicas/digital/FECELETMAG180KG.pdf";
import MODPGMRS485PDF from "../assets/fichas-tecnicas/digital/MODPGMRS485.pdf";
import BOTSAIMETSOBPDF from "../assets/fichas-tecnicas/digital/BOTSAIMETSOB.pdf";
// ==========================================
// PRODUTOS DIGITAIS
// ==========================================
const PRODUTOS_DIGITAIS = [
  { image: VENUS3, title: "Venus S3 PRO" },
  { image: VENUSS2, title: "Venus S2 PRO" },
  { image: SYRIUSS1, title: "Syrius S1" },
  { image: SYRIUSS1, title: "Syrius S1 Pro" },
  { image: SYRIUSS2PRO, title: "Syrius S2 Pro" },
  {
    image: SYRIUSS2PRONEO,
    title: "Syrius S2 Pro Neo",
  },
  { image: SYRIUSS2MAX, title: "Syrius S2 Max" },
  { image: SYRIUSS3PRO, title: "Syrius S3 Pro" },
  { image: SYRIUSS3MAX, title: "Syrius S3 Max" },
  { image: ERISS2FACEID, title: "Eris S2 Face Id" },
  { image: VEGAFACEID, title: "Vega Face Id" },
  { image: MARSIMG, title: "Mars S2 Pro" },
  { image: NEXUSIMG, title: "Nexus S1" },
  { image: NEXUSIMG, title: "Nexus S1 Pro" },
  { image: DALASS2PRO, title: "Dallas S2 Pro" },
  { image: DALASS3PRO, title: "Dallas S3 Pro" },
  { image: DOMOUSS1, title: "Domus S1" },
  { image: DOMOUSS1, title: "Domus S1 Pro" },
  { image: LYRAPRO, title: "Lyra Pro" },
  {
    image: S2PRO,
    title: "Controladora de Acesso S2 Pro",
  },
  {
    image: S2QR,
    title: "Controladora de Acesso S2 QR",
  },
  {
    image: S2FACEID,
    title: "Controladora de Acesso S2 Face Id",
  },
  {
    image: BOTSAIMETEMB42,
    title: "Botoeira de Saída Metálica Embutir 4x2",
    pdf: BOTSAIMETEMB42PDF,
  },
  {
    image: TERACCTOUCH,
    title: "TERMINAL DE ACESSO TOUCH",
    pdf: TERACCTOUCHPDF,
  },
  {
    image: LEITPROXRFID,
    title: "LEITOR DE PROXIMIDADE RFID ",
    pdf: LEITPROXRFIDPDF,
  },
  {
    image: MODRECRFIP,
    title: "MÓDULO RECEPTOR RF IP",
    pdf: MODRECRFIPPDF,
  },
  {
    image:TAGCHRFID,
    title: "TAG CHAVEIRO RFID ",
    pdf: TAGCHRFIDPDF,
  },
  {
    title: "MÓDULO PORTA RS-485",
    pdf: MODPORTARS485PDF,
  },
  {
    image: FECELETMAG180KG,
    title: "FECHADURA ELETROMAGNÉTICA 180KG",
    pdf: FECELETMAG180KGPDF,
  },
  {
    title: "MÓDULO PGM RS-485",
    pdf: MODPGMRS485PDF,
  },
  {
    imagem: BOTSAIMETSOB,
    title: "BOTOEIRA DE SAÍDA METÁLICA SOBREPOR",
    pdf: BOTSAIMETSOBPDF,
  }
];
// ==========================================
// PRODUTOS MECÂNICOS
// ==========================================
const PRODUTOS_MECANICOS = [
  {
    image: STILLUS,
    title: "Stillus",
    ficha: "stillus",
  },
  { image: STARMAX, title: "Star Max", ficha: "starmax" },
  { image: STAR, title: "Star", ficha: "star" },
  { image: POLOMAX, title: "Polo Max", ficha: "polomax" },
  { image: OLYMPIA, title: "Olympia", ficha: "olympia" },
  { image: NAVISII, title: "Navis II", ficha: "navisii" },
  {
    image: NAVIS,
    title: "Navis",
    ficha: "navis",
  },
  { image: MARINEII, title: "Marine II", ficha: "marineii" },
  { image: MARINE, title: "Marine", ficha: "marine" },
  { image: LUCK, title: "Luck", ficha: "luck" },
  {
    image: GOL,
    title: "Gol",
    ficha: "gol",
  },
  {
    image: GLORIAN,
    title: "Glorian",
    ficha: "glorian",
  },
  { image: CRISPUSMAX, title: "Crispus Max", ficha: "crispusmax" },
  { image: CHAMPION, title: "Champion", ficha: "champion" },
  { image: CECI, title: "Ceci", ficha: "ceci" },
  { image: ACQUAMAX, title: "Acqua Max", ficha: "acquamax" },
  { image: BARRAAPOIO, title: "Barra de Apoio" },
  {
    image: FECPCORRER,
    title: "Fechadura de Banheiro para Porta de Correr",
  },
  {
    image: FECIPCORRER,
    title: "Fechadura Interna para Porta de Correr",
  },
  {
    image: FECPC,
    title: "Fechadura para Porta de Correr",
  },
  {
    image: CHAVED,
    title: "Fechadura Porta de Correr c/ Chave Dobrável e Concha",
  },
  { image: FECROLETE, title: "Fechadura Rolete" },
];
// ==========================================
// FERRAGENS
// ==========================================
import premium304RCR43PO from "../assets/fichas-tecnicas/dobradicas/premium/304RCR43PO.pdf";
import premium304RCR353POES from "../assets/fichas-tecnicas/dobradicas/premium/304RCR353POES.pdf";
import premium304RCR325POES from "../assets/fichas-tecnicas/dobradicas/premium/304RCR325POES.pdf";
import premium304RR16353POES from "../assets/fichas-tecnicas/dobradicas/premium/304RR16353POES.pdf";
import premium304RR16325POES from "../assets/fichas-tecnicas/dobradicas/premium/304RR16325POES.pdf";
import premium304PSCR25PE from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR25PE.pdf";
import premium304PSCR30PP from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR30PP.pdf";
import premium304PSCR35PEP from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR35PEP.pdf";

import premium304PSCR3025P from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR3025P.pdf";

import premium304PSCR3030P from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR3030P.pdf";

import premium304PSR16325POES from "../assets/fichas-tecnicas/dobradicas/premium/304PSR16325POES.pdf";

import premium304PSCR05P from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR05P.pdf";

import premium304PSCR2PO from "../assets/fichas-tecnicas/dobradicas/premium/304PSCR2PO.pdf";
import premium304PP150300ESPT from "../assets/fichas-tecnicas/dobradicas/premium/304PP150300ESPT.pdf";

import SYNZPPMQE from "../assets/fichas-tecnicas/ferragens/SYNZPPMQE.pdf"
import SYN201PPME from "../assets/fichas-tecnicas/ferragens/SYN201PPME.pdf"
import SYN304FPCP from "../assets/fichas-tecnicas/ferragens/SYN304FPCP.pdf"
import SYN304NPP from "../assets/fichas-tecnicas/ferragens/SYN304NPP.pdf"
import SYN304NDFP from "../assets/fichas-tecnicas/ferragens/SYN304NDFP.pdf"
import SYN304LGP from "../assets/fichas-tecnicas/ferragens/SYN304LGP.pdf"
import SYN304GRP from "../assets/fichas-tecnicas/ferragens/SYN304GRP.pdf"
import SYN304PCP from "../assets/fichas-tecnicas/ferragens/SYN304PCP.pdf"
import SYN304FPBP from "../assets/fichas-tecnicas/ferragens/SYN304FPBP.pdf"
import SYN304FJCPP from "../assets/fichas-tecnicas/ferragens/SYN304FJCPP.pdf"
import SYN304FFRP from "../assets/fichas-tecnicas/ferragens/SYN304FFRP.pdf"
import SYN304FCTP from "../assets/fichas-tecnicas/ferragens/SYN304FCTP.pdf"
import SYN304CRP from "../assets/fichas-tecnicas/ferragens/SYN304CRP.pdf"
import SYN304FCCSF from "../assets/fichas-tecnicas/ferragens/SYN304FCCSF.pdf"
import SYN304FCCSP from "../assets/fichas-tecnicas/ferragens/SYN304FCCSP.pdf"
import SYN304BGP from "../assets/fichas-tecnicas/ferragens/SYN304BGP.pdf"
import SYNZAPDP from "../assets/fichas-tecnicas/ferragens/SYNZAPDP.pdf"
import SYN304ALP from "../assets/fichas-tecnicas/ferragens/SYN304ALP.pdf"
import SYN304VCP from "../assets/fichas-tecnicas/ferragens/SYN304VCP.pdf"
import SYN304TGP from "../assets/fichas-tecnicas/ferragens/SYN304TGP.pdf"
import SYN304PPVP from "../assets/fichas-tecnicas/ferragens/SYN304PPVP.pdf"
import SYN304DLP from "../assets/fichas-tecnicas/ferragens/SYN304DLP.pdf"
import SYN304DBGP from "../assets/fichas-tecnicas/ferragens/SYN304DBGP.pdf"
import SYN304DBGFP from "../assets/fichas-tecnicas/ferragens/SYN304DBGFP.pdf"

import BASPLR163025CR from "../assets/fichas-tecnicas/dobradicas/acobasic/BASPLR163025CR.pdf";
import BASPSCR3ZN from "../assets/fichas-tecnicas/dobradicas/acobasic/BASPSCR3ZN.pdf";
import BASPSCR3025ZN from "../assets/fichas-tecnicas/dobradicas/acobasic/BASPSCR3025ZN.pdf";
import BASPLCR3025CR from "../assets/fichas-tecnicas/dobradicas/acobasic/BASPLCR3025CR.pdf";
import BASPSR163025ZN from "../assets/fichas-tecnicas/dobradicas/acobasic/BASPSR163025ZN.pdf";
import BASP2R163025ZN from "../assets/fichas-tecnicas/dobradicas/acobasic/BASP2R163025ZN.pdf";
import BASACR3025CR from "../assets/fichas-tecnicas/dobradicas/acobasic/BASACR3025CR.pdf";
import BASAR163025CR from "../assets/fichas-tecnicas/dobradicas/acobasic/BASAR163025CR.pdf";
import BASSCR4030CR from "../assets/fichas-tecnicas/dobradicas/acobasic/BASSCR4030CR.pdf"

const DOBRADICAS = [
  { linha: "INOX 304 PREMIUM", image: DOB304_1, pdf: premium304RCR43PO, title: "Com rolamento, canto reto — 4″ × 3″", acabamento: "Polido / Escovado" },
  { linha: "INOX 304 PREMIUM", image: DOB304_2, pdf: premium304RCR353POES, title: "Com rolamento, canto reto — 3½″ × 3″", acabamento: "Polido / Escovado" },
  { linha: "INOX 304 PREMIUM", image: DOB304_2, pdf: premium304RCR325POES, title: "Com rolamento, canto reto — 3″ × 2½″", acabamento: "Polido / Escovado" },
  { linha: "INOX 304 PREMIUM", image: DOB304_3, pdf: premium304RR16353POES, title: "Com rolamento, raio 16 — 3½″ × 3″", acabamento: "Polido / Escovado" },
  { linha: "INOX 304 PREMIUM", image: DOB304_3, pdf: premium304RR16325POES, title: "Com rolamento, raio 16 — 3″ × 2½″", acabamento: "Polido / Escovado" },
  { linha: "INOX 304 PREMIUM", image: DOB304_4, pdf: premium304PSCR25PE, title: "Pino simples, canto reto — 2½″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_4, pdf: premium304PSCR30PP, title: "Pino simples, canto reto — 3″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_4, pdf: premium304PSCR35PEP, title: "Pino simples, canto reto — 3½″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_4, pdf: premium304PSCR3025P, title: "Pino simples, canto reto — 3″ × 2½″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_4, pdf: premium304PSCR3030P, title: "Pino simples, canto reto — 3″ × 3″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_5, pdf: premium304PSR16325POES, title: "Pino simples, raio 16 — 3″ × 2½″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_6, pdf: premium304PSCR05P, title: "Pino simples, canto reto — ½″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_6, pdf: premium304PSCR2PO, title: "Pino simples, canto reto — 2″", acabamento: "Polido / Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_7, pdf: premium304PP150300ESPT, title: "Pino pivotante — 150 kg", acabamento: "Escovado / Preto" },
  { linha: "INOX 304 PREMIUM", image: DOB304_7, pdf: premium304PP150300ESPT, title: "Pino pivotante — 300 kg", acabamento: "Escovado / Preto" },
  { linha: "MÁXIMA INOX", image: DOB201_1, title: "Com rolamento, canto reto — 3″ × 2½″", acabamento: "Polido / Escovado", material: "Inox 201" },
  { linha: "MÁXIMA INOX", image: DOB201_1, title: "Com rolamento, canto reto — 3½″ × 3″", acabamento: "Polido / Escovado", material: "Inox 201" },
  { linha: "MÁXIMA INOX", image: DOB201_2, title: "Com rolamento, raio 16 — 3″ × 2½″", acabamento: "Polido / Escovado", material: "Inox 201" },
  { linha: "MÁXIMA INOX", image: DOB201_2, title: "Com rolamento, raio 16 — 3½″ × 3″", acabamento: "Polido / Escovado", material: "Inox 201" },
  { linha: "MÁXIMA INOX", image: DOB201_3, title: "Sobrepor, canto reto — 4″ × 3″", acabamento: "Polido / Escovado", material: "Inox 201" },
  {
    linha: "AÇO BASIC",
    image: DOBBASIC_1,
    title: "Com anéis, canto reto — 3″ × 2½″",
    acabamento: "Cromado",
    material: "Aço cromado",
    pdf: BASACR3025CR,
  },
  { linha: "AÇO BASIC", 
    image: DOBBASIC_2, title: "Com anéis, raio 16 — 3″ × 2½″", 
    acabamento: "Cromado", 
    material: "Aço cromado",
  pdf: BASAR163025CR },
  {
    linha: "AÇO BASIC",
    image: DOBBASIC_3,
    title: "Pino luxo, canto reto — 3″ × 2½″",
    acabamento: "Cromado",
    material: "Aço cromado",
    pdf: BASPLCR3025CR,
  },

  {
    linha: "AÇO BASIC",
    image: DOBBASIC_4,
    title: "Pino luxo, raio 16 — 3″ × 2½″",
    acabamento: "Cromado",
    material: "Aço cromado",
    pdf: BASPLR163025CR,
  },

  {
    linha: "AÇO BASIC",
    image: DOBBASIC_5,
    title: "Sobrepor, canto reto — 4″ × 3″",
    acabamento: "Cromado",
    material: "Aço cromado",
    disponibilidade: "Sob consulta",
    pdf: BASSCR4030CR,
  },
  {
    linha: "AÇO BASIC",
    image: DOBBASIC_6,
    title: "Pino simples, canto reto — 3″",
    acabamento: "Zincado",
    material: "Aço zincado",
    pdf: BASPSCR3ZN,
  },
  {
    linha: "AÇO BASIC",
    image: DOBBASIC_6,
    title: "Pino simples, canto reto — 3″ × 2½″",
    acabamento: "Zincado",
    material: "Aço zincado",
    pdf: BASPSCR3025ZN,
  },
  {
    linha: "AÇO BASIC",
    image: DOBBASIC_7,
    title: "Pino simples, raio 16 — 3″ × 2½″",
    acabamento: "Zincado",
    material: "Aço zincado",
    pdf: BASPSR163025ZN,
  },
  {
    linha: "AÇO BASIC",
    image: DOBBASIC_8,
    title: "Linha pesada – 2 mm, raio 16 — 3″ × 2½″",
    acabamento: "Zincado",
    material: "Aço zincado",
    pdf: BASP2R163025ZN,
  },
];

const FERRAGENS = [
  {
    image: F1,
    title: "Prendedor para Porta Magnético (fixação no piso)",
    acabamento: "Escovado",
    material: "Zamac",
    pdf: SYNZPPMQE,
  },
  {
    image: F2,
    title: "Prendedor para Porta Magnético (fixação no piso ou parede)",
    acabamento: "Escovado",
    material: "Zamac",
    pdf: SYN201PPME,
  },
  {
    image: F3,
    title: "Porta Cadeado",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FPCP,
  },
  {
    image: F4,
    title: "Números (fixação com parafuso)",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304NPP,
  },
  {
    image: F5,
    title: "Números (fixação com dupla face)",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304NDFP,
  },
  {
    image: F6,
    title: "Levantador de Guilhotina",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304LGP
  },
  {
    image: F7,
    title: "Gancho de Rede",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304GRP,
  },
  {
    image: F8,
    title: "Fecho Porta Cadeado",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304PCP,
  },
  {
    image: F9,
    title: "Fecho Pino Bola",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FPBP,
  },
  {
    image: F10,
    title: "Fecho para Janela de Correr",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FJCPP,
  },
  {
    image: F11,
    title: "Fecho Fio Redondo",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FFRP,
  },

  { image: F12, title: "Fecho Fio Chato" },

  {
    image: F13,
    title: "Fecho Concha Trava",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FCTP,
  },
  {
    image: F14,
    title: "Cremona",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304CRP,
  },
  {
    image: F15,
    title: "Concha Stand com Furo",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FCCSF
  },
  {
    image: F16,
    title: "Concha Stand",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304FCCSP,
  },
  {
    image: F17,
    title: "Borboleta para Guilhotina",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304BGP,
  },
  {
    image: F18,
    title: "Amortecedor de Porta (fixação no piso)",
    acabamento: "Escovado",
    material: "Zamak",
    pdf: SYNZAPDP,
  },
  {
    image: F19,
    title: "Alça",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304ALP,
  },
  { image: F20, title: "Quartzo" },
  { image: F21, title: "Opala" },
  { image: F22, title: "Jaspe (com furo)" },
  { image: F23, title: "Jaspe" },
  { image: F24, title: "Jade Max" },
  { image: F25, title: "Jade" },
  {
    image: F26,
    title: "Vara de Cremona",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304VCP,
  },
  {
    image: F27,
    title: "Tarjeta",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304TGP
  },
  {
    image: F28,
    title: "Prendedor para Veneziana",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304PPVP,
  },
  {
    image: F29,
    title: "Dobradiça Leme",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304DLP
  },
  {
    image: F30,
    title: "Basculante Gonzo",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304DBGP,
  },
  {
    image: F31,
    title: "Basculante Gonzo com Furo",
    acabamento: "Polido",
    material: "Inox 304",
    pdf: SYN304DBGFP,
  },
];
// ==========================================
// AGRUPAR PRODUTOS
// ==========================================
function agruparEmLinhas(produtos, quantidade = 4) {
  const linhas = [];
  for (
    let indice = 0;
    indice < produtos.length;
    indice += quantidade
  ) {
    linhas.push(
      produtos.slice(indice, indice + quantidade)
    );
  }
  return linhas;
}
// ==========================================
// ÍCONE DE SETA
// ==========================================
function IconeSeta() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
      <path d="m12 8 4 4-4 4" />
    </svg>
  );
}
// ==========================================
// CARTÃO COM FICHA DISPONÍVEL
// ==========================================
function CartaoFichaDisponivel({
  produto,
  onClick,
}) {
  return (
    <button
      type="button"
      className="cads-container"
      onClick={onClick}
      aria-label={`Selecionar ficha técnica ${produto.title}`}
    >
      <div className="card-image">
        <img
          src={produto.image}
          alt=""
          loading="lazy"
        />
      </div>
      <div className="content-text-cards">
        <h3>{produto.title}</h3>
        <p>{produto.pdf ? "Visualizar ficha técnica (PDF)" : "Selecione a ficha técnica desejada"}</p>
      </div>
      <span
        className="card-arrow"
        aria-hidden="true"
      >
        <IconeSeta />
      </span>
    </button>
  );
}
// ==========================================
// SEÇÃO DE PRODUTOS
// ==========================================
function SecaoProdutos({
  titulo,
  classe,
  produtos,
  abrirFicha,
}) {
  const grupos = titulo === "Dobradiças"
    ? [...new Set(produtos.map(p => p.linha))].map(nome => ({ nome, produtos: produtos.filter(p => p.linha === nome) }))
    : [{ nome: null, produtos }];
  return (
    <div className={classe}>
      <div className="title"><h4>{titulo}</h4></div>
      <div className="line" />
      {grupos.map(grupo => (
        <div key={grupo.nome || classe}>
          {grupo.nome && <h5 className="manuals-hinge-line" style={{ margin: "20px 0 16px" }}>LINHA {grupo.nome}</h5>}
          <div className="cards-manuals">
            {agruparEmLinhas(grupo.produtos).map((linha, indiceLinha) => (
              <div key={`${classe}-${indiceLinha}`} className={`cards-manuals-${indiceLinha + 1}`}>
                {linha.map(produto => (produto.ficha || produto.pdf) ? (
                  <CartaoFichaDisponivel key={produto.title} produto={produto} onClick={() => {
                    if (produto.pdf) {
                      const link = document.createElement("a");
                      link.href = produto.pdf;
                      link.download = "";
                      link.click();
                    } else {
                      abrirFicha(produto.ficha);
                    }
                  }} />
                ) : (
                  <CardsDashboard key={produto.title} image={produto.image} title={produto.title} desc="Ficha técnica em breve" />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
// ==========================================
// MODAL DE SELEÇÃO DE FICHA
// ==========================================
function ModalFichaTecnica({
  modelo,
  fichas,
  onClose,
}) {
  const [acabamento, setAcabamento] =
    useState("");
  const [maquina, setMaquina] =
    useState("");
  const pdfSelecionado =
    fichas[acabamento]?.[maquina] || null;
  const nomeArquivo =
    `FT_${modelo}_${acabamento}_${maquina}mm.pdf`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9._-]/g, "_");
  // ========================================
  // FECHAR COM ESC
  // ========================================
  useEffect(() => {
    function fecharComEsc(evento) {
      if (evento.key === "Escape") {
        onClose();
      }
    }
    const overflowAnterior =
      document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener(
      "keydown",
      fecharComEsc
    );
    return () => {
      window.removeEventListener(
        "keydown",
        fecharComEsc
      );
      document.body.style.overflow =
        overflowAnterior;
    };
  }, [onClose]);
  // ========================================
  // ESTILOS DO MODAL
  // ========================================
  const estiloCampo = {
    display: "block",
    width: "100%",
    padding: "12px 14px",
    background: "#191919",
    color: "#ffffff",
    border: "1px solid #444444",
    borderRadius: 9,
    fontSize: 14,
    fontFamily: "inherit",
    boxSizing: "border-box",
  };
  const estiloBotao = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    minHeight: 44,
    padding: "12px 14px",
    borderRadius: 9,
    fontSize: 13,
    fontWeight: 700,
    textDecoration: "none",
    boxSizing: "border-box",
    cursor: "pointer",
  };
  // ========================================
  // INTERFACE DO MODAL
  // ========================================
  return (
    <div
      role="presentation"
      onMouseDown={(evento) => {
        if (
          evento.target ===
          evento.currentTarget
        ) {
          onClose();
        }
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        background: "rgba(0,0,0,.8)",
        backdropFilter: "blur(7px)",
        overflowY: "auto",
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`Selecionar ficha técnica ${modelo}`}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 480,
          maxHeight: "calc(100dvh - 40px)",
          overflowY: "auto",
          margin: "auto",
          padding: 28,
          background: "#101010",
          color: "#ffffff",
          border: "1px solid #333333",
          borderRadius: 16,
          boxShadow:
            "0 20px 70px rgba(0,0,0,.55)",
          boxSizing: "border-box",
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 15,
          }}
        >
          <div>
            <span
              style={{
                color: "#999999",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              UNIVERSIDADE SYNTER
            </span>
            <h2
              style={{
                margin: "9px 0 0",
                fontSize: 23,
                fontWeight: 750,
                lineHeight: 1.25,
              }}
            >
              Ficha Técnica — {modelo}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seleção"
            style={{
              flex: "0 0 34px",
              width: 34,
              height: 34,
              background: "#1e1e1e",
              color: "#ffffff",
              border: "1px solid #393939",
              borderRadius: 9,
              fontSize: 23,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
        <p
          style={{
            margin: "16px 0 24px",
            color: "#aaaaaa",
            fontSize: 13,
            lineHeight: 1.7,
          }}
        >
          Selecione a configuração desejada
          para visualizar ou baixar a ficha
          técnica em PDF.
        </p>

        <label
          htmlFor="ficha-acabamento"
          style={{
            display: "block",
            marginBottom: 9,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Tipo de roseta ou espelho
        </label>
        <select
          id="ficha-acabamento"
          value={acabamento}
          onChange={(evento) => {
            setAcabamento(
              evento.target.value
            );
            setMaquina("");
          }}
          style={{
            ...estiloCampo,
            marginBottom: 20,
          }}
        >
          <option value="">
            Selecione uma opção
          </option>
          {Object.keys(fichas).map(
            (tipo) => (
              <option
                key={tipo}
                value={tipo}
              >
                {tipo}
              </option>
            )
          )}
        </select>

        <label
          htmlFor="ficha-maquina"
          style={{
            display: "block",
            marginBottom: 9,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Tamanho da máquina
        </label>
        <select
          id="ficha-maquina"
          value={maquina}
          disabled={!acabamento}
          onChange={(evento) =>
            setMaquina(
              evento.target.value
            )
          }
          style={{
            ...estiloCampo,
            marginBottom: 24,
            opacity: acabamento ? 1 : 0.55,
            cursor: acabamento
              ? "pointer"
              : "not-allowed",
          }}
        >
          <option value="">
            Selecione o tamanho
          </option>
          {Object.keys(
            fichas[acabamento] || {}
          ).map((tamanho) => (
            <option
              key={tamanho}
              value={tamanho}
            >
              {tamanho} mm
            </option>
          ))}
        </select>

        {pdfSelecionado ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 11,
            }}
          >
            <a
              href={pdfSelecionado}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...estiloBotao,
                color: "#111111",
                background: "#ffffff",
                border: "1px solid #ffffff",
              }}
            >
              Visualizar ficha técnica
            </a>
            <a
              href={pdfSelecionado}
              download={nomeArquivo}
              style={{
                ...estiloBotao,
                color: "#ffffff",
                background: "#202020",
                border: "1px solid #444444",
              }}
            >
              Baixar ficha técnica (PDF)
            </a>
            <p
              style={{
                margin: "4px 0 0",
                color: "#999999",
                fontSize: 11,
                textAlign: "center",
              }}
            >
              {modelo} — {acabamento}
              {" • "}
              {maquina} mm
            </p>
          </div>
        ) : (
          <p
            style={{
              margin: 0,
              color: "#aaaaaa",
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            Selecione as opções acima
            para visualizar ou baixar
            o documento disponível.
          </p>
        )}
      </section>
    </div>
  );
}
// ==========================================
// ÍCONE DO HERO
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
// CATÁLOGO MOBILE — FILTROS E RESULTADOS
// ==========================================
const CATALOGO_FICHAS = [
  ...PRODUTOS_DIGITAIS.map((produto) => ({ ...produto, categoria: "digitais" })),
  ...PRODUTOS_MECANICOS.map((produto) => ({ ...produto, categoria: "mecanicos" })),
  ...DOBRADICAS.map((produto) => ({ ...produto, categoria: "dobradicas" })),
  ...FERRAGENS.map((produto) => ({ ...produto, categoria: "ferragens" })),
];
function normalizarFiltro(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
function descobrirLinha(produto) {
  if (produto.linha) return produto.linha;
  if (produto.categoria === "ferragens") return "Ferragens";
  const nome = produto.title;
  if (/^Controladora/i.test(nome)) return "Controladoras";
  if (/^Fechadura/i.test(nome)) return "Fechaduras especiais";
  if (/^Barra/i.test(nome)) return "Barras de apoio";
  return nome.split(" ")[0];
}
function FiltroFichasMobile({ abrirFicha }) {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [linha, setLinha] = useState("todas");
  const [disponibilidade, setDisponibilidade] = useState("todas");
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(3);
  const listaCategoria = CATALOGO_FICHAS.filter(
    (produto) => categoria === "todas" || produto.categoria === categoria
  );
  const linhas = [...new Set(listaCategoria.map(descobrirLinha))]
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
  const produtosFiltrados = listaCategoria.filter((produto) => {
    if (linha !== "todas" && descobrirLinha(produto) !== linha) return false;
    if (disponibilidade === "pdf" && !(produto.ficha || produto.pdf)) return false;
    if (disponibilidade === "breve" && (produto.ficha || produto.pdf)) return false;
    if (busca.trim() && !normalizarFiltro([produto.title, produto.linha, produto.acabamento, produto.material, produto.categoria].filter(Boolean).join(" ")).includes(normalizarFiltro(busca.trim()))) return false;
    return true;
  });
  function reiniciarResultados() { setQuantidadeVisivel(3); }
  function limparFiltros() {
    setBusca("");
    setCategoria("todas");
    setLinha("todas");
    setDisponibilidade("todas");
    reiniciarResultados();
  }
  return (
    <section className="ficha-mobile" aria-label="Pesquisar fichas técnicas">
      <div className="ficha-mobile-cabecalho">
        <span className="ficha-mobile-marcador" />
        <div>
          <h2>ENCONTRE SUA FICHA TÉCNICA</h2>
          <p>Filtre por modelo, categoria, linha ou disponibilidade.</p>
        </div>
      </div>
      <label className="ficha-mobile-busca">
        <span className="ficha-mobile-sr">Pesquisar por nome</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" />
        </svg>
        <input
          type="search"
          value={busca}
          onChange={(evento) => { setBusca(evento.target.value); reiniciarResultados(); }}
          placeholder="Pesquisar produto ou modelo..."
        />
      </label>
      <div className="ficha-mobile-categorias" aria-label="Categoria de produtos">
        {[
          ["todas", "Todas"],
          ["digitais", "Digitais"],
          ["mecanicos", "Mecânicos"],
          ["dobradicas", "Dobradiças"],
          ["ferragens", "Ferragens"],
        ].map(([valor, nome]) => (
          <button
            key={valor}
            type="button"
            className={categoria === valor ? "is-selected" : ""}
            aria-pressed={categoria === valor}
            onClick={() => {
              setCategoria(valor);
              setLinha("todas");
              reiniciarResultados();
            }}
          >
            {nome}
          </button>
        ))}
      </div>
      <div className="ficha-mobile-filtros">
        <label>
          <span>Linha ou família</span>
          <select value={linha} onChange={(evento) => { setLinha(evento.target.value); reiniciarResultados(); }}>
            <option value="todas">Todas as linhas</option>
            {linhas.map((nome) => <option key={nome} value={nome}>{nome}</option>)}
          </select>
        </label>
        <label>
          <span>Disponibilidade</span>
          <select value={disponibilidade} onChange={(evento) => { setDisponibilidade(evento.target.value); reiniciarResultados(); }}>
            <option value="todas">Todos</option>
            <option value="pdf">Com PDF</option>
            <option value="breve">Em breve</option>
          </select>
        </label>
      </div>
      <div className="ficha-mobile-contador" aria-live="polite">
        <span>{produtosFiltrados.length} {produtosFiltrados.length === 1 ? "resultado" : "resultados"}</span>
        <button type="button" onClick={limparFiltros}>Limpar filtros</button>
      </div>
      <div className="ficha-desktop-lista">
        {[
          ["digitais", "Produtos Digitais", "digials-products"],
          ["mecanicos", "Produtos Mecânicos", "mechanical-products"],
          ["dobradicas", "Dobradiças", "mechanical-products"],
          ["ferragens", "Ferragens", "ironwork"],
        ].map(([id, titulo, classe]) => {
          const produtos = produtosFiltrados.filter(p => p.categoria === id);
          return produtos.length ? <SecaoProdutos key={id} titulo={titulo} classe={classe} produtos={produtos} abrirFicha={abrirFicha} /> : null;
        })}
        {!produtosFiltrados.length && <p className="ficha-mobile-vazio">Nenhum produto encontrado. Tente alterar os filtros.</p>}
      </div>
      <div className="ficha-mobile-lista">
        {produtosFiltrados.slice(0, quantidadeVisivel).map((produto) => {
          const disponivel = Boolean(produto.ficha || produto.pdf);
          return (
            <div key={`${produto.categoria}-${produto.linha || ""}-${produto.title}`} className="ficha-mobile-item">
              <span className="ficha-mobile-foto"><img src={produto.image} alt="" loading="lazy" /></span>
              <span className="ficha-mobile-item-texto">
                <strong>{produto.title}</strong>
                <small>{descobrirLinha(produto)} · {disponivel ? "PDF disponível" : "Ficha em breve"}</small>
              </span>
              {disponivel ? (
                <button type="button" className="ficha-mobile-abrir" onClick={() => produto.pdf ? window.open(produto.pdf, "_blank", "noopener,noreferrer") : abrirFicha(produto.ficha)} aria-label={`Selecionar ficha de ${produto.title}`}>
                  <IconeSeta />
                </button>
              ) : <span className="ficha-mobile-indisponivel" aria-label="Ficha indisponível">Em breve</span>}
            </div>
          );
        })}
        {!produtosFiltrados.length && (
          <div className="ficha-mobile-vazio">
            <strong>Nenhum produto encontrado.</strong>
            <p>Tente alterar os filtros ou limpar a pesquisa.</p>
          </div>
        )}
      </div>
      {quantidadeVisivel < produtosFiltrados.length && (
        <button type="button" className="ficha-mobile-ver-mais" onClick={() => setQuantidadeVisivel((atual) => atual + 3)}>
          Ver mais produtos ({produtosFiltrados.length - quantidadeVisivel} restantes)
        </button>
      )}
      {quantidadeVisivel > 3 && (
        <button type="button" className="ficha-mobile-mostrar-menos" onClick={() => reiniciarResultados()}>
          Mostrar menos
        </button>
      )}
    </section>
  );
}
// ==========================================
// PÁGINA FICHAS TÉCNICAS
// ==========================================
function FichaTec() {
  const [profileOpen, setProfileOpen] =
    useState(false);
  const [
    modalSelecionado,
    setModalSelecionado,
  ] = useState(null);
  const configuracoes = {
    marineii: { modelo: "Marine II", fichas: FICHAS_MARINEII },
    starmax: { modelo: "Star Max", fichas: FICHAS_STARMAX },
    star: { modelo: "Star", fichas: FICHAS_STAR },
    polomax: { modelo: "Polo Max", fichas: FICHAS_POLOMAX },
    olympia: { modelo: "Olympia", fichas: FICHAS_OLYMPIA },
    navisii: { modelo: "Navis II", fichas: FICHAS_NAVISII },
    marine: { modelo: "Marine", fichas: FICHAS_MARINE },
    luck: { modelo: "Luck", fichas: FICHAS_LUCK },
    crispusmax: { modelo: "Crispus Max", fichas: FICHAS_CRISPUSMAX },
    champion: { modelo: "Champion", fichas: FICHAS_CHAMPION },
    ceci: {
      modelo: "Ceci",
      fichas: FICHAS_CECI,
    },
    acquamax: {
      modelo: "Acqua Max",
      fichas: FICHAS_ACQUAMAX,
    },
    navis: {
      modelo: "Navis",
      fichas: FICHAS_NAVIS,
    },
    glorian: {
      modelo: "Glorian",
      fichas: FICHAS_GLORIAN,
    },
    gol: {
      modelo: "Gol",
      fichas: FICHAS_GOL,
    },
    stillus: {
      modelo: "Stillus",
      fichas: FICHAS_STILLUS,
    },
  };
  const configuracaoAtiva =
    configuracoes[modalSelecionado] || null;
  function fecharFicha() {
    setModalSelecionado(null);
  }
  return (
    <div className="ficha-tec-page">
      <Header />

      <section className="ficha-tec-hero">
        <div className="ficha-tec-hero-container">
          <div className="ficha-tec-profile">
            <UserProfileButton
              onClick={() =>
                setProfileOpen(true)
              }
            />
          </div>
          <div className="ficha-tec-hero-content">
            <div className="ficha-tec-eyebrow">
              <IconeSynter />
              <span>
                CENTRAL DE DOCUMENTAÇÃO
              </span>
            </div>
            <h1 className="ficha-tec-title">
              Fichas Técnicas
            </h1>
            <p className="ficha-tec-description">
              Consulte e baixe as fichas
              técnicas e especificações
              dos produtos Synter.
            </p>
          </div>
        </div>
      </section>

      <main>
        <div className="manuals-container">
          <FiltroFichasMobile abrirFicha={setModalSelecionado} />

        </div>
      </main>
      <Footer />

      {configuracaoAtiva && (
        <ModalFichaTecnica
          key={modalSelecionado}
          modelo={
            configuracaoAtiva.modelo
          }
          fichas={
            configuracaoAtiva.fichas
          }
          onClose={fecharFicha}
        />
      )}

      {profileOpen && (
        <Profile
          onClose={() =>
            setProfileOpen(false)
          }
        />
      )}
    </div>
  );
}
export default FichaTec;
