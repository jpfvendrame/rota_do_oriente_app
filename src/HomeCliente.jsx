import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import PerfilCliente from "./PerfilCliente";
import ChatIA from "./ChatIA";
import imagemSushi from "./assets/imagem_sushi.png";
import fotoSushiGeral from "./assets/foto_sushi_geral.png";
import fotoYakissobaGeral from "./assets/foto_yakissoba_geral.png";
import fotoRamenGeral from "./assets/foto_ramen_geral.png";
import fotoTempuraGeral from "./assets/foto_tempura_geral.png";
import fotoGuiozaGeral from "./assets/foto_guioza_geral.png";
import fotoGenericaGeral from "./assets/foto_generica_geral.png";
import logoTaoSushi from "./assets/logos/tao_sushi_logo.png";
import logoSushiMania from "./assets/logos/sushi_mania_logo.png";
import logoKenkoSushi from "./assets/logos/kenko_sushi_logo.png";
import logoJaponesPar from "./assets/logos/japones_do_parque_logo.png";
import logoOrientalWok from "./assets/logos/oriental_wok_logo.png";
import logoBonsai from "./assets/logos/bonsai_culinaria_oriental_logo.png";
import logoRamenHideo from "./assets/logos/ramen_do_hideo_logo.png";
import logoMitsuki from "./assets/logos/mitsuki_ramen_bar_logo.png";
import logoNikuRamen from "./assets/logos/niku_ramen_logo.png";
import logoGyoza from "./assets/logos/gyoza_e_cia_logo.png";
import logoHanami from "./assets/logos/hanami_dumpling_logo.png";
import logoIzumi from "./assets/logos/izumi_petiscos_logo.png";
import logoTempura from "./assets/logos/tempura_do_mestre_logo.png";
import logoKaraage from "./assets/logos/karaage_sorocaba_logo.png";
import logoFamiliaTanaka from "./assets/logos/familia_tanaka_logo.png";
import logoIzakaya from "./assets/logos/izakaya_sorocaba_logo.png";
import logoTeppan from "./assets/logos/teppan_sorocaba_logo.png";
import logoOnigiri from "./assets/logos/onigiri_sorocaba_logo.png";
import logoRotaDoOriente from "./assets/logo_rota_do_oriente_inteira_branca.png";

const C = {
  bg: "#111111",
  surface: "#1A1A1A",
  surface2: "#222222",
  border: "#2A2A2A",
  orange: "#D4472A",
  white: "#FFFFFF",
  gray: "#888888",
  grayDark: "#555555",
  textPrimary: "#FFFFFF",
  textSecondary: "#AAAAAA",
};

const styles = {
  screenOuter: {
    minHeight: "100vh",
    backgroundColor: "#000",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  screen: {
    minHeight: "100vh",
    backgroundColor: C.bg,
    fontFamily: "'Nunito', sans-serif",
    color: C.textPrimary,
    width: "100%",
    maxWidth: "390px",
    paddingBottom: "80px",
    position: "relative",
    overflowX: "clip",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "52px 20px 12px",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  menuBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  locationArea: {
    display: "flex",
    flexDirection: "column",
  },
  locationCity: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "600",
    color: C.white,
    lineHeight: "1.2",
  },
  locationStreet: {
    fontSize: "12px",
    color: C.textSecondary,
    display: "flex",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
  },
  greeting: {
    padding: "8px 20px 0",
  },
  greetingTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "22px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 4px",
  },
  greetingSub: {
    fontSize: "13px",
    color: C.textSecondary,
    margin: "0 0 0",
  },
  searchArea: {
    padding: "16px 20px",
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  searchWrapper: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: C.surface,
    border: "1px solid " + C.border,
    borderRadius: "12px",
    padding: "12px 14px",
  },
  searchInput: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: C.textPrimary,
    fontFamily: "'Nunito', sans-serif",
    fontSize: "14px",
    width: "100%",
  },
  filterBtn: {
    width: "44px",
    height: "44px",
    backgroundColor: C.orange,
    border: "none",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0,
  },
  bannerArea: {
    padding: "0 20px",
    marginBottom: "28px",
  },
  banner: {
    backgroundColor: C.surface,
    borderRadius: "18px",
    overflow: "hidden",
    display: "flex",
    minHeight: "160px",
    position: "relative",
  },
  bannerLeft: {
    flex: 1,
    padding: "20px 16px 20px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    zIndex: 1,
  },
  bannerTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "11px",
    fontWeight: "700",
    color: C.orange,
    letterSpacing: "0.5px",
    marginBottom: "8px",
  },
  bannerTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "20px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 6px",
    lineHeight: "1.2",
  },
  bannerSub: {
    fontSize: "12px",
    color: C.textSecondary,
    margin: "0 0 16px",
    lineHeight: "1.5",
    maxWidth: "160px",
  },
  bannerCta: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "13px",
    fontWeight: "700",
    color: C.orange,
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    fontFamily: "'Nunito', sans-serif",
  },
  bannerRight: {
    width: "140px",
    flexShrink: 0,
    position: "relative",
    overflow: "hidden",
  },
  bannerImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  bannerDots: {
    display: "flex",
    gap: "5px",
    marginTop: "14px",
  },
  dot: (active) => ({
    width: active ? "18px" : "6px",
    height: "6px",
    borderRadius: "3px",
    backgroundColor: active ? C.orange : C.border,
    transition: "width 0.3s",
  }),
  section: {
    padding: "0 20px",
    marginBottom: "24px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
  },
  sectionTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "16px",
    fontWeight: "700",
    color: C.white,
  },
  sectionLink: {
    fontSize: "13px",
    color: C.orange,
    cursor: "pointer",
    fontWeight: "600",
  },
  categoriasRow: {
    display: "flex",
    gap: "12px",
    overflowX: "auto",
    paddingBottom: "4px",
    scrollbarWidth: "none",
  },
  categoriaItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    flexShrink: 0,
  },
  categoriaIcon: (active) => ({
    width: "56px",
    height: "56px",
    backgroundColor: active ? C.orange : C.surface,
    border: "1px solid " + (active ? C.orange : C.border),
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s",
  }),
  categoriaLabel: (active) => ({
    fontSize: "11px",
    color: active ? C.orange : C.textSecondary,
    fontWeight: active ? "700" : "400",
  }),
  restauranteCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backgroundColor: C.surface,
    border: "1px solid " + C.border,
    borderRadius: "14px",
    padding: "12px",
    marginBottom: "10px",
    cursor: "pointer",
  },
  restauranteImg: {
    width: "70px",
    height: "70px",
    borderRadius: "10px",
    backgroundColor: C.surface2,
    flexShrink: 0,
    overflow: "hidden",
  },
  restauranteImgEl: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  restauranteInfo: {
    flex: 1,
    minWidth: 0,
  },
  restauranteTagRow: {
    marginBottom: "3px",
  },
  restauranteTag: (tipo) => ({
    display: "inline-block",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.5px",
    color: tipo === "EM ALTA" ? C.orange : "#4CAF50",
    backgroundColor: tipo === "EM ALTA" ? C.orange + "18" : "#4CAF5018",
    borderRadius: "4px",
    padding: "2px 6px",
  }),
  restauranteName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "14px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 2px",
  },
  restauranteCuisine: {
    fontSize: "12px",
    color: C.textSecondary,
    margin: "0 0 5px",
  },
  restauranteMeta: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    color: C.textSecondary,
  },
  restauranteRating: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
    color: C.orange,
    fontWeight: "700",
    fontSize: "12px",
  },
  heartBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  bottomNav: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    maxWidth: "390px",
    backgroundColor: C.surface,
    borderTop: "1px solid " + C.border,
    display: "flex",
    justifyContent: "space-around",
    padding: "10px 0 20px",
    zIndex: 100,
  },
  navItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
    flex: 1,
  },
  navLabel: (active) => ({
    fontSize: "10px",
    color: active ? C.orange : C.grayDark,
    fontWeight: active ? "700" : "400",
  }),
};

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2.5" strokeLinecap="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill={C.orange} stroke={C.orange} strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function StarIconLg() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={C.orange} stroke={C.orange} strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill={C.orange} stroke="none">
      <path d="M12 2C12 2 7 8 7 13a5 5 0 0 0 10 0c0-3-2-6-2-6s-.5 2-2 3c0 0 1-4-1-8z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2.5" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function HeartIcon({ filled, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? C.orange : "none"}
      stroke={filled ? C.orange : C.grayDark}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function ImagePlaceholder() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.43 2 2 0 0 1 3.55 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function HomeNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? C.orange : "none"} stroke={active ? C.orange : C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function SearchNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.orange : C.grayDark} strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ChatNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.orange : C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ProfileNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.orange : C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function SushiIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={active ? C.white : C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="12" rx="9" ry="6" />
      <ellipse cx="12" cy="12" rx="5" ry="3" />
      <circle cx="12" cy="12" r="2" fill={active ? C.white : C.grayDark} stroke="none" />
    </svg>
  );
}

function NoodlesIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={active ? C.white : C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11c0 4 3.58 7 8 7s8-3 8-7" />
      <path d="M4 11C4 7 7.58 4 12 4s8 3 8 7" />
      <path d="M8 11c0 2 1.79 4 4 4s4-2 4-4" />
    </svg>
  );
}

function RamenIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={active ? C.white : C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11h18" />
      <path d="M5 11v6a7 7 0 0 0 14 0v-6" />
      <path d="M8 6c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2" />
      <path d="M14 4c0 1.1.9 2 2 2" />
    </svg>
  );
}

function DumplingIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={active ? C.white : C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4C7 4 4 7.5 4 11c0 4.5 3.5 8 8 8s8-3.5 8-8c0-3.5-3-7-8-7z" />
      <path d="M8 11c1-2 6-2 8 0" />
    </svg>
  );
}

function TempuraIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={active ? C.white : C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3c0 0-4 4-4 9a8 8 0 0 0 16 0c0-5-4-9-4-9" />
      <path d="M12 3v5" />
      <path d="M9 8h6" />
    </svg>
  );
}

function MoreIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={active ? C.white : C.grayDark} strokeWidth="1.5" strokeLinecap="round">
      <circle cx="5" cy="12" r="1.5" fill={active ? C.white : C.grayDark} />
      <circle cx="12" cy="12" r="1.5" fill={active ? C.white : C.grayDark} />
      <circle cx="19" cy="12" r="1.5" fill={active ? C.white : C.grayDark} />
    </svg>
  );
}

function HomeDrawerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function HeartDrawerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function MapDrawerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" />
      <line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  );
}

function StarInterativa({ preenchida, tamanho = 28, onClick, onMouseEnter, onMouseLeave }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill={preenchida ? C.orange : "none"}
      stroke={preenchida ? C.orange : C.grayDark}
      strokeWidth="1.5"
      style={{ cursor: "pointer", transition: "fill 0.15s, stroke 0.15s" }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

const restaurantesPorCategoria = {
  sushi: [
    {
      id: "s1",
      nome: "Tao Sushi Sorocaba",
      culinaria: "Japonesa • Sushi",
      rating: "4.7",
      distancia: "1,2 km",
      preco: "$$$",
      tag: "EM ALTA",
      descricao: "Referência em sushi em Sorocaba, o Tao oferece combinados generosos e peças individuais com ingredientes frescos. Ambiente sofisticado no coração do Campolim.",
      horario: "Ter–Dom: 12h às 23h",
      telefone: "(15) 3325-0000",
      endereco: "Av. Independência, 1500 – Campolim, Sorocaba",
      pratosDestaque: ["Combinado especial 20 peças", "Sashimi de salmão", "Hot roll crocante", "Temaki de atum"],
      imagem: logoTaoSushi,
    },
    {
      id: "s2",
      nome: "Sushi Mania Sorocaba",
      culinaria: "Japonesa • Sushi",
      rating: "4.5",
      distancia: "2,0 km",
      preco: "$$",
      tag: "NOVO",
      descricao: "Rodízio de sushi com custo-benefício excelente. Variedade de uramakis, niguiris e temakis servidos em ambiente descontraído no Shopping Iguatemi Sorocaba.",
      horario: "Seg–Dom: 11h30 às 22h30",
      telefone: "(15) 3226-1234",
      endereco: "R. Guilherme Campos, 600 – Jardim Vergueiro, Sorocaba",
      pratosDestaque: ["Rodízio completo", "Uramaki Philadelphia", "Temaki de camarão", "Sunomono"],
      imagem: logoSushiMania,
    },
    {
      id: "s3",
      nome: "Kenko Sushi",
      culinaria: "Japonesa • Sushi",
      rating: "4.6",
      distancia: "3,0 km",
      preco: "$$$",
      tag: null,
      descricao: "Casa tradicional com mais de 15 anos em Sorocaba. Pratos autorais assinados pelo chef Kenji, com harmonização de saquê artesanal e menu omakase sob encomenda.",
      horario: "Ter–Dom: 19h às 23h30",
      telefone: "(15) 3232-5678",
      endereco: "Av. General Carneiro, 280 – Centro, Sorocaba",
      pratosDestaque: ["Omakase do chef", "Niguiri de vieira", "Sashimi misto premium", "Mochi de sobremesa"],
      imagem: logoKenkoSushi,
    },
  ],
  yakissoba: [
    {
      id: "y1",
      nome: "Japonês do Parque",
      culinaria: "Japonesa • Yakissoba",
      rating: "4.8",
      distancia: "1,8 km",
      preco: "$$",
      tag: "EM ALTA",
      descricao: "Ponto gastronômico querido pelos sorocabanos, famoso pelo yakissoba na chapa feito na hora. Porções fartas e molho artesanal da receita da família desde 1998.",
      horario: "Ter–Dom: 11h às 22h",
      telefone: "(15) 3228-9900",
      endereco: "R. São Paulo, 410 – Além Ponte, Sorocaba",
      pratosDestaque: ["Yakissoba de frango caipira", "Yakissoba de frutos do mar", "Yakissoba misto", "Gyoza frito"],
      imagem: logoJaponesPar,
    },
    {
      id: "y2",
      nome: "Oriental Wok",
      culinaria: "Asiática • Yakissoba",
      rating: "4.4",
      distancia: "2,5 km",
      preco: "$$",
      tag: "NOVO",
      descricao: "Fusão de sabores orientais com ingredientes locais do interior paulista. O wok fica no centro do salão e o aroma do prato preparado na hora é irresistível.",
      horario: "Seg–Sáb: 12h às 23h",
      telefone: "(15) 3331-4400",
      endereco: "Av. Itavuvu, 2900 – Jardim Ipanema, Sorocaba",
      pratosDestaque: ["Yakissoba de wagyu", "Macarrão ao curry", "Chow mein de camarão", "Arroz frito especial"],
      imagem: logoOrientalWok,
    },
    {
      id: "y3",
      nome: "Bonsai Culinária Oriental",
      culinaria: "Japonesa • Yakissoba",
      rating: "4.3",
      distancia: "3,5 km",
      preco: "$",
      tag: null,
      descricao: "Opção econômica e aconchegante no bairro Jardim Paulistano. Yakissoba tradicional em porções generosas, ideal para o almoço do dia a dia.",
      horario: "Seg–Sex: 11h às 21h",
      telefone: "(15) 3215-7722",
      endereco: "R. Doutor Braguinha, 155 – Jardim Paulistano, Sorocaba",
      pratosDestaque: ["Yakissoba clássico", "Yakissoba de carne", "Sopa de missô", "Oniguiri de atum"],
      imagem: logoBonsai,
    },
  ],
  ramen: [
    {
      id: "r1",
      nome: "Ramen do Hideo",
      culinaria: "Japonesa • Ramen",
      rating: "4.9",
      distancia: "2,2 km",
      preco: "$$",
      tag: "EM ALTA",
      descricao: "O caldo tonkotsu ferve por 16 horas antes de ser servido. Considerado o melhor ramen de Sorocaba, com fila nos fins de semana que comprova a qualidade.",
      horario: "Ter–Dom: 12h às 22h",
      telefone: "(15) 3229-3311",
      endereco: "R. Álvaro Soares, 88 – Vila Hortência, Sorocaba",
      pratosDestaque: ["Tonkotsu clássico", "Shoyu especial", "Tsukemen", "Chashu extra"],
      imagem: logoRamenHideo,
    },
    {
      id: "r2",
      nome: "Mitsuki Ramen Bar",
      culinaria: "Japonesa • Ramen",
      rating: "4.6",
      distancia: "1,5 km",
      preco: "$$$",
      tag: "NOVO",
      descricao: "Ramen contemporâneo num espaço moderno no Campolim. O menu muda mensalmente com criações autorais do chef, que usa ingredientes da região de Sorocaba.",
      horario: "Qua–Dom: 18h30 às 23h",
      telefone: "(15) 3327-8800",
      endereco: "Av. Independência, 3300 – Campolim, Sorocaba",
      pratosDestaque: ["Ramen de missô com pancetta", "Ramen de coco e gengibre", "Mazemen trufado", "Ovo marinado"],
      imagem: logoMitsuki,
    },
    {
      id: "r3",
      nome: "Niku Ramen",
      culinaria: "Japonesa • Ramen",
      rating: "4.4",
      distancia: "2,8 km",
      preco: "$$",
      tag: null,
      descricao: "Especialidade em ramen de carne com caldos escuros e encorpados. Localizado na Vila Jardini, é pedida certa para os dias frios do inverno sorocabano.",
      horario: "Ter–Sáb: 12h às 21h30",
      telefone: "(15) 3224-6600",
      endereco: "R. Padre Luís Rodrigues, 320 – Vila Jardini, Sorocaba",
      pratosDestaque: ["Ramen de costela bovina", "Ramen de frango defumado", "Gyoza de frango", "Chahan"],
      imagem: logoNikuRamen,
    },
  ],
  guioza: [
    {
      id: "g1",
      nome: "Gyoza & Cia Sorocaba",
      culinaria: "Asiática • Guioza",
      rating: "4.7",
      distancia: "1,6 km",
      preco: "$$",
      tag: "EM ALTA",
      descricao: "Especializada exclusivamente em guioza artesanal, com mais de 12 recheios diferentes. Fica no Shopping Pátio Cianê e é sucesso entre o público jovem de Sorocaba.",
      horario: "Seg–Dom: 12h às 22h",
      telefone: "(15) 3228-5500",
      endereco: "R. General Carneiro, 500 – Centro, Sorocaba",
      pratosDestaque: ["Guioza de porco e gengibre", "Guioza de camarão", "Guioza de cogumelo", "Guioza de cream cheese"],
      imagem: logoGyoza,
    },
    {
      id: "g2",
      nome: "Hanabi Dumpling",
      culinaria: "Asiática • Guioza",
      rating: "4.5",
      distancia: "3,1 km",
      preco: "$$",
      tag: "NOVO",
      descricao: "Dumplings e guiozas feitos à mão diariamente com molhos artesanais. Espaço descolado no bairro Jardim Vergueiro com cardápio de bebidas orientais.",
      horario: "Ter–Dom: 12h às 22h",
      telefone: "(15) 3331-9900",
      endereco: "Av. Dom Aguirre, 1800 – Jardim Vergueiro, Sorocaba",
      pratosDestaque: ["Xiao long bao", "Guioza de carne com trufa", "Edamame temperado", "Molho de amendoim"],
      imagem: logoHanami,
    },
    {
      id: "g3",
      nome: "Izumi Petiscos",
      culinaria: "Japonesa • Guioza",
      rating: "4.3",
      distancia: "1,0 km",
      preco: "$",
      tag: null,
      descricao: "Bar informal próximo à UNIP Sorocaba onde o guioza crocante é a estrela. Ótimo para petiscar com amigos acompanhado de chope ou saquê gelado.",
      horario: "Seg–Dom: 17h às 00h",
      telefone: "(15) 3216-3300",
      endereco: "R. Comendador Oetterer, 450 – Cerrado, Sorocaba",
      pratosDestaque: ["Guioza frito crocante", "Guioza de queijo e bacon", "Pan-fried gyoza", "Caldo de guioza"],
      imagem: logoIzumi,
    },
  ],
  tempura: [
    {
      id: "t1",
      nome: "Tempurá do Mestre",
      culinaria: "Japonesa • Tempurá",
      rating: "4.8",
      distancia: "2,4 km",
      preco: "$$$",
      tag: "EM ALTA",
      descricao: "Alta gastronomia japonesa em Sorocaba com foco em tempurá. A massa é preparada na hora com água gelada importada, garantindo leveza e crocância excepcionais.",
      horario: "Ter–Dom: 12h às 23h",
      telefone: "(15) 3325-7700",
      endereco: "Av. Independência, 2200 – Campolim, Sorocaba",
      pratosDestaque: ["Tempurá de camarão tigre", "Tempurá de legumes da estação", "Tendon sobre arroz", "Tempurá de sorvete"],
      imagem: logoTempura,
    },
    {
      id: "t2",
      nome: "Karaage Sorocaba",
      culinaria: "Japonesa • Tempurá",
      rating: "4.5",
      distancia: "1,7 km",
      preco: "$$",
      tag: "NOVO",
      descricao: "Especialidade em frituras japonesas no coração da Vila Hortência. O frango karaage marinado por 24h virou febre nas redes sociais de Sorocaba.",
      horario: "Seg–Sáb: 11h30 às 22h",
      telefone: "(15) 3229-4455",
      endereco: "R. Paraná, 700 – Vila Hortência, Sorocaba",
      pratosDestaque: ["Karaage de frango", "Katsu de porco", "Tempurá misto", "Curry japonês com katsu"],
      imagem: logoKaraage,
    },
    {
      id: "t3",
      nome: "Família Tanaka",
      culinaria: "Japonesa • Tempurá",
      rating: "4.4",
      distancia: "3,3 km",
      preco: "$$",
      tag: null,
      descricao: "Restaurante familiar com décadas de tradição em Sorocaba. As receitas de tempurá são passadas de geração em geração pela família Tanaka, da colônia japonesa local.",
      horario: "Qua–Dom: 12h às 21h",
      telefone: "(15) 3233-8811",
      endereco: "R. São Bento, 90 – Além Ponte, Sorocaba",
      pratosDestaque: ["Tempurá udon", "Ebi tempurá", "Kakiage misto", "Chawanmushi"],
      imagem: logoFamiliaTanaka,
    },
  ],
  mais: [
    {
      id: "m1",
      nome: "Izakaya Sorocaba",
      culinaria: "Japonesa • Izakaya",
      rating: "4.8",
      distancia: "1,9 km",
      preco: "$$$",
      tag: "EM ALTA",
      descricao: "O melhor izakaya do interior paulista fica em Sorocaba. Ambiente animado, cardápio amplo de petiscos japoneses e carta de saquês e coquetéis orientais.",
      horario: "Ter–Dom: 18h às 01h",
      telefone: "(15) 3325-2200",
      endereco: "Av. Independência, 4100 – Campolim, Sorocaba",
      pratosDestaque: ["Karaage de frango", "Edamame", "Takoyaki", "Highball de saquê"],
      imagem: logoIzakaya,
    },
    {
      id: "m2",
      nome: "Teppan Sorocaba",
      culinaria: "Japonesa • Teppanyaki",
      rating: "4.7",
      distancia: "2,6 km",
      preco: "$$$",
      tag: "NOVO",
      descricao: "Experiência gastronômica única onde o chef prepara tudo na chapa quente diante dos convidados. Wagyu, frutos do mar e legumes no ponto perfeito.",
      horario: "Qua–Dom: 19h às 23h30",
      telefone: "(15) 3327-1100",
      endereco: "Av. Dr. Eugênio Salerno, 800 – Jardim Paulistano, Sorocaba",
      pratosDestaque: ["Wagyu na chapa", "Teppan de frutos do mar", "Sobremesa flamejada", "Saquê premium"],
      imagem: logoTeppan,
    },
    {
      id: "m3",
      nome: "Onigiri Sorocaba",
      culinaria: "Japonesa • Onigiri",
      rating: "4.3",
      distancia: "0,6 km",
      preco: "$",
      tag: null,
      descricao: "Lanchonete estilo konbini japonês no centro de Sorocaba, especializada em onigiris artesanais. Rápido, saboroso e ideal para uma refeição leve entre reuniões.",
      horario: "Seg–Dom: 09h às 20h",
      telefone: "(15) 3232-0077",
      endereco: "R. Barão de Piracicaba, 120 – Centro, Sorocaba",
      pratosDestaque: ["Onigiri de atum com maionese", "Onigiri de salmão grelhado", "Onigiri de umeboshi", "Miso soup"],
      imagem: logoOnigiri,
    },
  ],
};

const categorias = [
  { id: "sushi",     label: "Sushi",     Icon: SushiIcon    },
  { id: "yakissoba", label: "Yakissoba", Icon: NoodlesIcon  },
  { id: "ramen",     label: "Ramen",     Icon: RamenIcon    },
  { id: "guioza",    label: "Guioza",    Icon: DumplingIcon },
  { id: "tempura",   label: "Tempurá",   Icon: TempuraIcon  },
  { id: "mais",      label: "Mais",      Icon: MoreIcon     },
];

const fotoPorCategoria = {
  sushi:     fotoSushiGeral,
  yakissoba: fotoYakissobaGeral,
  ramen:     fotoRamenGeral,
  tempura:   fotoTempuraGeral,
  guioza:    fotoGuiozaGeral,
  mais:      fotoGenericaGeral,
};

const todosRestaurantes = Object.entries(restaurantesPorCategoria).flatMap(
  ([cat, lista]) => lista.map((r) => ({ ...r, categoria: cat }))
);

function RestauranteCard({ r, favoritos, onSelect, onToggleFavorito }) {
  return (
    <div style={styles.restauranteCard} onClick={() => onSelect(r)}>
      <div style={styles.restauranteImg}>
        {r.imagem ? (
          <img src={r.imagem} alt={r.nome} style={styles.restauranteImgEl} />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ImagePlaceholder />
          </div>
        )}
      </div>
      <div style={styles.restauranteInfo}>
        {r.tag && (
          <div style={styles.restauranteTagRow}>
            <span style={styles.restauranteTag(r.tag)}>{r.tag}</span>
          </div>
        )}
        <p style={styles.restauranteName}>{r.nome}</p>
        <p style={styles.restauranteCuisine}>{r.culinaria}</p>
        <div style={styles.restauranteMeta}>
          <span style={styles.restauranteRating}><StarIcon /> {r.rating}</span>
          <span>·</span>
          <span>{r.distancia}</span>
          <span>·</span>
          <span>{r.preco}</span>
        </div>
      </div>
      <button
        style={styles.heartBtn}
        onClick={(e) => { e.stopPropagation(); onToggleFavorito(r.id); }}
      >
        <HeartIcon filled={favoritos.includes(r.id)} />
      </button>
    </div>
  );
}

function BuscaVazia() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 32px 40px", gap: "20px" }}>
      <img src={logoRotaDoOriente} alt="Rota do Oriente" style={{ width: "180px", opacity: 0.07, userSelect: "none", pointerEvents: "none", filter: "brightness(10)" }} />
      <div style={{ textAlign: "center", marginTop: "-12px" }}>
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "15px", fontWeight: "600", color: C.grayDark, margin: "0 0 8px", lineHeight: "1.5" }}>
          Pesquise sua categoria
        </p>
        <p style={{ fontSize: "13px", color: C.grayDark, margin: 0, lineHeight: "1.6", maxWidth: "220px" }}>
          e encontre a sua opção ideal
        </p>
      </div>
    </div>
  );
}

function SeletorEstrelas({ nota, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarInterativa
          key={n}
          preenchida={n <= (hover || nota)}
          tamanho={30}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
        />
      ))}
      {nota > 0 && (
        <span style={{ fontSize: "13px", color: C.orange, fontWeight: "700", marginLeft: "4px" }}>
          {nota}/5
        </span>
      )}
    </div>
  );
}

function ModalRestaurante({ restaurante, favoritado, onToggleFavorito, onFechar, avaliacoes, onSalvarAvaliacao }) {
  const avaliacaoExistente = restaurante ? avaliacoes[restaurante.id] : null;

  const [modoEdicao,  setModoEdicao]  = useState(!avaliacaoExistente);
  const [notaTemp,    setNotaTemp]    = useState(avaliacaoExistente?.nota  || 0);
  const [textoTemp,   setTextoTemp]   = useState(avaliacaoExistente?.texto || "");
  const [salvou,      setSalvou]      = useState(false);

  useEffect(() => {
    if (!restaurante) return;
    const av = avaliacoes[restaurante.id];
    setModoEdicao(!av);
    setNotaTemp(av?.nota  || 0);
    setTextoTemp(av?.texto || "");
    setSalvou(false);
  }, [restaurante?.id]);

  if (!restaurante) return null;

  function handleSalvar() {
    if (notaTemp === 0) return;
    onSalvarAvaliacao(restaurante.id, { nota: notaTemp, texto: textoTemp.trim() });
    setModoEdicao(false);
    setSalvou(true);
    setTimeout(() => setSalvou(false), 2000);
  }

  function handleEditar() {
    setModoEdicao(true);
    setSalvou(false);
  }

  const cat = Object.entries(restaurantesPorCategoria).find(([, lista]) =>
    lista.some((r) => r.id === restaurante.id)
  )?.[0];
  const foto = fotoPorCategoria[cat] ?? fotoGenericaGeral;

  return createPortal(
    <>
      <div onClick={onFechar} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.75)", zIndex: 400 }} />
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "390px", backgroundColor: C.surface, borderRadius: "24px 24px 0 0", zIndex: 401, maxHeight: "90vh", overflowY: "auto", paddingBottom: "32px" }}>

        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 0" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: C.border }} />
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "16px 20px 0" }}>
          <div style={{ flex: 1, paddingRight: 12 }}>
            {restaurante.tag && (
              <span style={{ display: "inline-block", fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px", color: restaurante.tag === "EM ALTA" ? C.orange : "#4CAF50", backgroundColor: restaurante.tag === "EM ALTA" ? C.orange + "18" : "#4CAF5018", borderRadius: "4px", padding: "2px 6px", marginBottom: "6px" }}>
                {restaurante.tag}
              </span>
            )}
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "20px", fontWeight: "700", color: C.white, margin: "0 0 2px" }}>
              {restaurante.nome}
            </p>
            <p style={{ fontSize: "13px", color: C.textSecondary, margin: 0 }}>
              {restaurante.culinaria}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button onClick={(e) => { e.stopPropagation(); onToggleFavorito(restaurante.id); }} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
              <HeartIcon filled={favoritado} />
            </button>
            <button onClick={onFechar} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
              <CloseIcon />
            </button>
          </div>
        </div>

        <div style={{ margin: "16px 20px", height: "160px", backgroundColor: C.surface2, borderRadius: "14px", border: "1px solid " + C.border, overflow: "hidden" }}>
          <img src={foto} alt={restaurante.nome} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>

        <div style={{ display: "flex", gap: "10px", padding: "0 20px", marginBottom: "20px" }}>
          {[
            { label: "Avaliação", value: restaurante.rating, icon: <StarIconLg /> },
            { label: "Distância", value: restaurante.distancia },
            { label: "Preço",     value: restaurante.preco },
          ].map(({ label, value, icon }) => (
            <div key={label} style={{ flex: 1, backgroundColor: C.surface2, border: "1px solid " + C.border, borderRadius: "12px", padding: "10px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                {icon}
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: "700", color: C.white }}>{value}</span>
              </div>
              <span style={{ fontSize: "11px", color: C.textSecondary }}>{label}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: "0 20px", marginBottom: "20px" }}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "700", color: C.white, marginBottom: "6px" }}>Sobre o restaurante</p>
          <p style={{ fontSize: "13px", color: C.textSecondary, lineHeight: "1.6", margin: 0 }}>{restaurante.descricao}</p>
        </div>

        <div style={{ padding: "0 20px", marginBottom: "20px" }}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "700", color: C.white, marginBottom: "10px" }}>Pratos em destaque</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {restaurante.pratosDestaque.map((prato) => (
              <span key={prato} style={{ fontSize: "12px", color: C.textSecondary, backgroundColor: C.surface2, border: "1px solid " + C.border, borderRadius: "8px", padding: "6px 10px" }}>
                {prato}
              </span>
            ))}
          </div>
        </div>

        <div style={{ padding: "0 20px", marginBottom: "20px" }}>
          <div style={{ backgroundColor: C.surface2, border: "1px solid " + C.border, borderRadius: "14px", padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "700", color: C.white, margin: 0 }}>
                Sua avaliação
              </p>
              {!modoEdicao && avaliacaoExistente && (
                <button
                  onClick={handleEditar}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: C.orange, fontWeight: "700", fontFamily: "'Nunito', sans-serif", padding: 0 }}
                >
                  Editar
                </button>
              )}
            </div>

            {!modoEdicao && avaliacaoExistente && (
              <div>
                <div style={{ display: "flex", gap: "4px", marginBottom: "10px" }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <svg key={n} width="20" height="20" viewBox="0 0 24 24" fill={n <= avaliacaoExistente.nota ? C.orange : "none"} stroke={n <= avaliacaoExistente.nota ? C.orange : C.grayDark} strokeWidth="1.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                  <span style={{ fontSize: "13px", color: C.orange, fontWeight: "700", marginLeft: "6px" }}>
                    {avaliacaoExistente.nota}/5
                  </span>
                </div>
                {avaliacaoExistente.texto ? (
                  <p style={{ fontSize: "13px", color: C.textSecondary, lineHeight: "1.6", margin: 0, fontStyle: "italic" }}>
                    "{avaliacaoExistente.texto}"
                  </p>
                ) : (
                  <p style={{ fontSize: "12px", color: C.grayDark, margin: 0 }}>Sem comentário.</p>
                )}
              </div>
            )}

            {modoEdicao && (
              <div>
                <div style={{ marginBottom: "14px" }}>
                  <p style={{ fontSize: "12px", color: C.textSecondary, margin: "0 0 10px" }}>
                    Toque nas estrelas para avaliar:
                  </p>
                  <SeletorEstrelas nota={notaTemp} onChange={setNotaTemp} />
                </div>

                <div style={{ marginBottom: "14px" }}>
                  <p style={{ fontSize: "12px", color: C.textSecondary, margin: "0 0 8px" }}>
                    Comentário (opcional):
                  </p>
                  <textarea
                    value={textoTemp}
                    onChange={(e) => setTextoTemp(e.target.value)}
                    placeholder="Conte como foi sua experiência..."
                    maxLength={300}
                    rows={3}
                    style={{
                      width: "100%",
                      backgroundColor: C.surface,
                      border: "1px solid " + C.border,
                      borderRadius: "10px",
                      padding: "10px 12px",
                      color: C.textPrimary,
                      fontSize: "13px",
                      fontFamily: "'Nunito', sans-serif",
                      resize: "none",
                      outline: "none",
                      boxSizing: "border-box",
                      lineHeight: "1.5",
                    }}
                  />
                  <p style={{ fontSize: "11px", color: C.grayDark, margin: "4px 0 0", textAlign: "right" }}>
                    {textoTemp.length}/300
                  </p>
                </div>

                <button
                  onClick={handleSalvar}
                  disabled={notaTemp === 0}
                  style={{
                    width: "100%",
                    padding: "12px",
                    backgroundColor: notaTemp === 0 ? C.surface : C.orange,
                    border: "none",
                    borderRadius: "10px",
                    color: notaTemp === 0 ? C.grayDark : C.white,
                    fontSize: "14px",
                    fontWeight: "700",
                    fontFamily: "'Nunito', sans-serif",
                    cursor: notaTemp === 0 ? "not-allowed" : "pointer",
                    transition: "background 0.2s",
                  }}
                >
                  {salvou ? "✓ Avaliação salva!" : "Salvar avaliação"}
                </button>

                {notaTemp === 0 && (
                  <p style={{ fontSize: "11px", color: C.grayDark, textAlign: "center", margin: "8px 0 0" }}>
                    Selecione pelo menos 1 estrela
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div style={{ padding: "0 20px" }}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "700", color: C.white, marginBottom: "10px" }}>Informações</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { icon: <ClockIcon />,  text: restaurante.horario  },
              { icon: <PhoneIcon />,  text: restaurante.telefone },
              { icon: <MapPinIcon />, text: restaurante.endereco },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {icon}
                <span style={{ fontSize: "13px", color: C.textSecondary }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>,
    document.body
  );
}

// ─── Componente Principal ──────────────────────────────────────────────────────

export default function HomeCliente({ usuario, onSair }) {
  const [categoriaAtiva,         setCategoriaAtiva]         = useState("sushi");
  const [navAtiva,               setNavAtiva]               = useState("inicio");
  const [favoritos,              setFavoritos]              = useState([]);
  const [drawerAberto,           setDrawerAberto]           = useState(false);
  const [restauranteSelecionado, setRestauranteSelecionado] = useState(null);
  const [avaliacoes,             setAvaliacoes]             = useState({});
  const [buscaTexto,             setBuscaTexto]             = useState("");
  const [categoriaFiltro,        setCategoriaFiltro]        = useState(null);
  const [painelFiltroAberto,     setPainelFiltroAberto]     = useState(false);

  // destino de scroll para o PerfilCliente
  const [perfilScrollTo, setPerfilScrollTo] = useState(null);

  const categoriasRef = useRef(null);
  const [popupCategoriasAberto, setPopupCategoriasAberto] = useState(false);

  function salvarAvaliacao(id, avaliacao) {
    setAvaliacoes((prev) => ({ ...prev, [id]: avaliacao }));
  }

  const drawerItens = [
    {
      label: "Início",
      icon: <HomeDrawerIcon />,
      acao: () => { setNavAtiva("inicio"); setDrawerAberto(false); },
    },
    {
      label: "Favoritos",
      icon: <HeartDrawerIcon />,
      acao: () => {
        setPerfilScrollTo("favoritos");
        setNavAtiva("perfil");
        setDrawerAberto(false);
      },
    },
    {
      label: "Endereços",
      icon: <MapDrawerIcon />,
      acao: () => {
        setPerfilScrollTo("endereco");
        setNavAtiva("perfil");
        setDrawerAberto(false);
      },
    },
  ];

  useEffect(() => {
    if (navAtiva === "buscar") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [navAtiva]);

  // Limpa o destino de scroll após ele ser consumido pelo PerfilCliente
  function handlePerfilScrollConsumed() {
    setPerfilScrollTo(null);
  }

  function handleExplorar() {
    setCategoriaAtiva("sushi");
    setTimeout(() => {
      categoriasRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  const nome         = usuario?.nome?.split(" ")[0] || "Usuário";
  const nomeCompleto = usuario?.nome || nome;
  const email        = usuario?.email || "";
  const cidade       = usuario?.cidade || "";
  const estado       = usuario?.estado || "";
  const rua          = usuario?.rua || "";
  const numero       = usuario?.numero || "";
  const inicial      = nomeCompleto.charAt(0).toUpperCase();

  const enderecoLabel = [rua, numero].filter(Boolean).join(", ") || "Seu endereço";
  const cidadeLabel   = [cidade, estado].filter(Boolean).join(", ");

  const restaurantesAtivos = restaurantesPorCategoria[categoriaAtiva] || [];

  const restaurantesFiltrados = todosRestaurantes.filter((r) => {
    const passaCategoria = !categoriaFiltro || r.categoria === categoriaFiltro;
    const query = buscaTexto.trim().toLowerCase();
    const labelCategoria = categorias.find((c) => c.id === r.categoria)?.label.toLowerCase() ?? "";
    const passaBusca = !query || r.categoria.toLowerCase().includes(query) || labelCategoria.includes(query) || r.nome.toLowerCase().includes(query);
    return passaCategoria && passaBusca;
  });

  const buscaVazia = !buscaTexto.trim() && !categoriaFiltro;

  function toggleFavorito(id) {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  return (
    <div style={styles.screenOuter}>
      <div style={styles.screen}>

        {/* ── ABA: CHAT ── */}
        <div style={{ display: navAtiva === "chat" ? "flex" : "none", flexDirection: "column", minHeight: "100vh" }}>
          <ChatIA onVoltar={() => setNavAtiva("inicio")} usuario={usuario} inlineMode />
        </div>

        {/* ── ABA: PERFIL ── */}
        <div style={{ display: navAtiva === "perfil" ? "block" : "none" }}>
          <PerfilCliente
            usuario={usuario}
            navAtiva={navAtiva}
            onNavegar={setNavAtiva}
            onSair={onSair}
            favoritos={favoritos}
            onToggleFavorito={toggleFavorito}
            avaliacoes={avaliacoes}
            onSelecionarRestaurante={(r) => {
              const completo = todosRestaurantes.find((t) => t.id === r.id) ?? r;
              setRestauranteSelecionado(completo);
            }}
            scrollTo={perfilScrollTo}
            onScrollConsumed={handlePerfilScrollConsumed}
          />
        </div>

        {/* ── ABA: BUSCAR ── */}
        {navAtiva === "buscar" && (
          <>
            {painelFiltroAberto && (
              <>
                <div onClick={() => setPainelFiltroAberto(false)} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.6)", zIndex: 400 }} />
                <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "390px", backgroundColor: C.surface, borderRadius: "24px 24px 0 0", zIndex: 401, padding: "20px 20px 44px" }}>
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                    <div style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: C.border }} />
                  </div>
                  <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, fontWeight: 700, color: C.white, margin: "0 0 16px" }}>
                    Filtrar por categoria
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {[{ id: null, label: "Todas" }, ...categorias].map(({ id, label }) => {
                      const ativo = categoriaFiltro === id;
                      return (
                        <button
                          key={String(id)}
                          onClick={() => { setCategoriaFiltro(id); setPainelFiltroAberto(false); }}
                          style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid " + (ativo ? C.orange : C.border), backgroundColor: ativo ? C.orange : C.surface2, color: ativo ? C.white : C.textSecondary, fontSize: 13, fontWeight: ativo ? 700 : 400, cursor: "pointer", fontFamily: "'Nunito', sans-serif", transition: "all 0.15s" }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div style={{ padding: "52px 20px 0" }}>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 22, fontWeight: 700, color: C.white, margin: "0 0 16px" }}>
                Buscar
              </p>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={styles.searchWrapper}>
                  <SearchIcon />
                  <input
                    style={styles.searchInput}
                    placeholder="Ex: sushi, ramen, guioza…"
                    value={buscaTexto}
                    onChange={(e) => setBuscaTexto(e.target.value)}
                    autoFocus
                  />
                  {buscaTexto && (
                    <button onClick={() => setBuscaTexto("")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center" }}>
                      <CloseIcon />
                    </button>
                  )}
                </div>
                <button
                  onClick={() => setPainelFiltroAberto(true)}
                  style={{ ...styles.filterBtn, backgroundColor: categoriaFiltro ? C.orange : C.surface, border: "1px solid " + (categoriaFiltro ? C.orange : C.border) }}
                >
                  <FilterIcon />
                </button>
              </div>

              {categoriaFiltro && (
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 8, backgroundColor: C.orange + "22", border: "1px solid " + C.orange, fontSize: 12, color: C.orange, fontWeight: 700 }}>
                    {categorias.find((c) => c.id === categoriaFiltro)?.label}
                    <button onClick={() => setCategoriaFiltro(null)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", lineHeight: 1 }}>
                      <CloseIcon />
                    </button>
                  </span>
                </div>
              )}
            </div>

            {buscaVazia ? (
              <BuscaVazia />
            ) : (
              <div style={{ padding: "16px 20px 0" }}>
                <p style={{ fontSize: 13, color: C.textSecondary, margin: "0 0 14px" }}>
                  {restaurantesFiltrados.length}{" "}
                  {restaurantesFiltrados.length === 1 ? "restaurante encontrado" : "restaurantes encontrados"}
                  {categoriaFiltro ? ` em ${categorias.find((c) => c.id === categoriaFiltro)?.label}` : ""}
                </p>
                {restaurantesFiltrados.length === 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "60px 0" }}>
                    <SearchNavIcon active={false} />
                    <p style={{ fontSize: 14, color: C.grayDark, margin: 0 }}>Nenhum restaurante encontrado</p>
                    <p style={{ fontSize: 12, color: C.grayDark, margin: 0 }}>Tente outra categoria ou palavra-chave</p>
                  </div>
                ) : (
                  restaurantesFiltrados.map((r) => (
                    <RestauranteCard
                      key={r.id}
                      r={r}
                      favoritos={favoritos}
                      onSelect={setRestauranteSelecionado}
                      onToggleFavorito={toggleFavorito}
                    />
                  ))
                )}
              </div>
            )}
          </>
        )}

        {/* ── ABA: INÍCIO ── */}
        <div style={{ display: navAtiva === "chat" || navAtiva === "buscar" || navAtiva === "perfil" ? "none" : "block" }}>

          {drawerAberto && (
            <div onClick={() => setDrawerAberto(false)} style={{ position: "absolute", inset: 0, minHeight: "100vh", backgroundColor: "rgba(0,0,0,0.65)", zIndex: 200 }} />
          )}

          <div style={{ position: "fixed", top: 0, left: "50%", marginLeft: "-195px", height: "100vh", width: "260px", backgroundColor: C.surface, borderRight: "1px solid " + C.border, zIndex: 300, display: "flex", flexDirection: "column", transform: drawerAberto ? "translateX(0)" : "translateX(-260px)", transition: "transform 0.28s cubic-bezier(.4,0,.2,1)" }}>
            <div style={{ backgroundColor: C.bg, padding: "48px 20px 20px", borderBottom: "1px solid " + C.border, flexShrink: 0 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: C.orange + "22", border: "2px solid " + C.orange, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: C.orange, marginBottom: 12, fontFamily: "'Poppins', sans-serif" }}>
                {inicial}
              </div>
              <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: C.white, margin: "0 0 2px" }}>{nomeCompleto}</p>
              <p style={{ fontSize: 12, color: C.textSecondary, margin: 0 }}>{email}</p>
            </div>
            <nav style={{ flex: 1, padding: "12px 0", overflowY: "auto" }}>
              {drawerItens.map(({ label, icon, acao }) => (
                <button
                  key={label}
                  onClick={acao}
                  style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 20px", background: "none", border: "none", width: "100%", textAlign: "left", color: C.textSecondary, fontSize: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </nav>
            <div style={{ borderTop: "1px solid " + C.border, padding: "12px 0 32px", flexShrink: 0 }}>
              <button onClick={onSair} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 20px", background: "none", border: "none", width: "100%", textAlign: "left", color: C.orange, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                <LogoutIcon />
                Sair da conta
              </button>
            </div>
          </div>

          <div style={styles.header}>
            <div style={styles.headerLeft}>
              <button style={styles.menuBtn} onClick={() => setDrawerAberto(true)}>
                <MenuIcon />
                <div style={styles.locationArea}>
                  <span style={styles.locationCity}>{cidadeLabel}</span>
                  <span style={styles.locationStreet}>{enderecoLabel} <ChevronDownIcon /></span>
                </div>
              </button>
            </div>
          </div>

          <div style={styles.greeting}>
            <p style={styles.greetingTitle}>Olá, {nome}! 👋</p>
            <p style={styles.greetingSub}>Descubra os melhores restaurantes do oriente.</p>
          </div>

          <div style={styles.bannerArea}>
            <div style={styles.banner}>
              <div style={styles.bannerLeft}>
                <div>
                  <div style={styles.bannerTag}><FlameIcon /> EM ALTA</div>
                  <p style={styles.bannerTitle}>Sushi que é{"\n"}pura arte</p>
                  <p style={styles.bannerSub}>Os restaurantes japoneses mais bem avaliados de Sorocaba.</p>
                </div>
                <div>
                  <button style={styles.bannerCta} onClick={handleExplorar}>Explorar agora <ArrowRightIcon /></button>
                </div>
              </div>
              <div style={styles.bannerRight}>
                <img src={imagemSushi} alt="Sushi" style={styles.bannerImg} />
              </div>
            </div>
          </div>

          <div ref={categoriasRef} style={styles.section}>
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>Categorias</span>
              <span style={styles.sectionLink} onClick={() => setPopupCategoriasAberto(true)}>Ver todas</span>
            </div>
            <div style={styles.categoriasRow}>
              {categorias.map(({ id, label, Icon }) => (
                <div key={id} style={styles.categoriaItem} onClick={() => setCategoriaAtiva(id)}>
                  <div style={styles.categoriaIcon(categoriaAtiva === id)}>
                    <Icon active={categoriaAtiva === id} />
                  </div>
                  <span style={styles.categoriaLabel(categoriaAtiva === id)}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>Recomendações para você</span>
            </div>
            {restaurantesAtivos.map((r) => (
              <RestauranteCard
                key={r.id}
                r={r}
                favoritos={favoritos}
                onSelect={setRestauranteSelecionado}
                onToggleFavorito={toggleFavorito}
              />
            ))}
          </div>

        </div>

        {/* Bottom sheet — Todas as categorias */}
        {popupCategoriasAberto && (
          <>
            <div onClick={() => setPopupCategoriasAberto(false)} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.75)", zIndex: 400 }} />
            <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "390px", backgroundColor: C.surface, borderRadius: "24px 24px 0 0", zIndex: 401, paddingBottom: "36px" }}>
              <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 0" }}>
                <div style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: C.border }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px 12px" }}>
                <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 700, color: C.white, margin: 0 }}>Categorias</p>
                <button onClick={() => setPopupCategoriasAberto(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex" }}>
                  <CloseIcon />
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "0 20px" }}>
                {categorias.map(({ id, label, Icon }) => {
                  const ativo = categoriaAtiva === id;
                  return (
                    <button
                      key={id}
                      onClick={() => { setCategoriaAtiva(id); setPopupCategoriasAberto(false); }}
                      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "14px 8px", backgroundColor: ativo ? C.orange + "18" : C.surface2, border: "1px solid " + (ativo ? C.orange : C.border), borderRadius: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}
                    >
                      <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: ativo ? C.orange : C.surface, border: "1px solid " + (ativo ? C.orange : C.border), display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon active={ativo} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: ativo ? 700 : 400, color: ativo ? C.orange : C.textSecondary }}>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Bottom Nav */}
        <div style={styles.bottomNav}>
          {[
            { id: "inicio", label: "Início", Icon: HomeNavIcon    },
            { id: "buscar", label: "Buscar", Icon: SearchNavIcon  },
            { id: "chat",   label: "Chat",   Icon: ChatNavIcon    },
            { id: "perfil", label: "Perfil", Icon: ProfileNavIcon },
          ].map(({ id, label, Icon }) => (
            <div key={id} style={styles.navItem} onClick={() => setNavAtiva(id)}>
              <Icon active={navAtiva === id} />
              <span style={styles.navLabel(navAtiva === id)}>{label}</span>
            </div>
          ))}
        </div>

      </div>

      <ModalRestaurante
        restaurante={restauranteSelecionado}
        favoritado={favoritos.includes(restauranteSelecionado?.id)}
        onToggleFavorito={toggleFavorito}
        onFechar={() => setRestauranteSelecionado(null)}
        avaliacoes={avaliacoes}
        onSalvarAvaliacao={salvarAvaliacao}
      />

    </div>
  );
}