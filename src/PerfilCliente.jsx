import { useState, useRef, useEffect } from "react";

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

import logoTaoSushi       from "./assets/logos/tao_sushi_logo.png";
import logoSushiMania     from "./assets/logos/sushi_mania_logo.png";
import logoKenkoSushi     from "./assets/logos/kenko_sushi_logo.png";
import logoJaponesPar     from "./assets/logos/japones_do_parque_logo.png";
import logoOrientalWok    from "./assets/logos/oriental_wok_logo.png";
import logoBonsai         from "./assets/logos/bonsai_culinaria_oriental_logo.png";
import logoRamenHideo     from "./assets/logos/ramen_do_hideo_logo.png";
import logoMitsuki        from "./assets/logos/mitsuki_ramen_bar_logo.png";
import logoNikuRamen      from "./assets/logos/niku_ramen_logo.png";
import logoGyoza          from "./assets/logos/gyoza_e_cia_logo.png";
import logoHanami         from "./assets/logos/hanami_dumpling_logo.png";
import logoIzumi          from "./assets/logos/izumi_petiscos_logo.png";
import logoTempura        from "./assets/logos/tempura_do_mestre_logo.png";
import logoKaraage        from "./assets/logos/karaage_sorocaba_logo.png";
import logoFamiliaTanaka  from "./assets/logos/familia_tanaka_logo.png";
import logoIzakaya        from "./assets/logos/izakaya_sorocaba_logo.png";
import logoTeppan         from "./assets/logos/teppan_sorocaba_logo.png";
import logoOnigiri        from "./assets/logos/onigiri_sorocaba_logo.png";
import logoRotaDoOriente  from "./assets/logo_rota_do_oriente_inteira_branca.png";

const todosRestaurantes = [
  { id: "s1", nome: "Tao Sushi Sorocaba",    culinaria: "Japonesa • Sushi",      rating: "4.7", distancia: "1,2 km", preco: "$$$", tag: "EM ALTA", imagem: logoTaoSushi      },
  { id: "s2", nome: "Sushi Mania Sorocaba",  culinaria: "Japonesa • Sushi",      rating: "4.5", distancia: "2,0 km", preco: "$$",  tag: "NOVO",    imagem: logoSushiMania    },
  { id: "s3", nome: "Kenko Sushi",           culinaria: "Japonesa • Sushi",      rating: "4.6", distancia: "3,0 km", preco: "$$$", tag: null,      imagem: logoKenkoSushi    },
  { id: "y1", nome: "Japonês do Parque",     culinaria: "Japonesa • Yakissoba",  rating: "4.8", distancia: "1,8 km", preco: "$$",  tag: "EM ALTA", imagem: logoJaponesPar    },
  { id: "y2", nome: "Oriental Wok",          culinaria: "Asiática • Yakissoba",  rating: "4.4", distancia: "2,5 km", preco: "$$",  tag: "NOVO",    imagem: logoOrientalWok   },
  { id: "y3", nome: "Bonsai Culinária",      culinaria: "Japonesa • Yakissoba",  rating: "4.3", distancia: "3,5 km", preco: "$",   tag: null,      imagem: logoBonsai        },
  { id: "r1", nome: "Ramen do Hideo",        culinaria: "Japonesa • Ramen",      rating: "4.9", distancia: "2,2 km", preco: "$$",  tag: "EM ALTA", imagem: logoRamenHideo    },
  { id: "r2", nome: "Mitsuki Ramen Bar",     culinaria: "Japonesa • Ramen",      rating: "4.6", distancia: "1,5 km", preco: "$$$", tag: "NOVO",    imagem: logoMitsuki       },
  { id: "r3", nome: "Niku Ramen",            culinaria: "Japonesa • Ramen",      rating: "4.4", distancia: "2,8 km", preco: "$$",  tag: null,      imagem: logoNikuRamen     },
  { id: "g1", nome: "Gyoza & Cia Sorocaba",  culinaria: "Asiática • Guioza",     rating: "4.7", distancia: "1,6 km", preco: "$$",  tag: "EM ALTA", imagem: logoGyoza         },
  { id: "g2", nome: "Hanabi Dumpling",       culinaria: "Asiática • Guioza",     rating: "4.5", distancia: "3,1 km", preco: "$$",  tag: "NOVO",    imagem: logoHanami        },
  { id: "g3", nome: "Izumi Petiscos",        culinaria: "Japonesa • Guioza",     rating: "4.3", distancia: "1,0 km", preco: "$",   tag: null,      imagem: logoIzumi         },
  { id: "t1", nome: "Tempurá do Mestre",     culinaria: "Japonesa • Tempurá",    rating: "4.8", distancia: "2,4 km", preco: "$$$", tag: "EM ALTA", imagem: logoTempura       },
  { id: "t2", nome: "Karaage Sorocaba",      culinaria: "Japonesa • Tempurá",    rating: "4.5", distancia: "1,7 km", preco: "$$",  tag: "NOVO",    imagem: logoKaraage       },
  { id: "t3", nome: "Família Tanaka",        culinaria: "Japonesa • Tempurá",    rating: "4.4", distancia: "3,3 km", preco: "$$",  tag: null,      imagem: logoFamiliaTanaka },
  { id: "m1", nome: "Izakaya Sorocaba",      culinaria: "Japonesa • Izakaya",    rating: "4.8", distancia: "1,9 km", preco: "$$$", tag: "EM ALTA", imagem: logoIzakaya       },
  { id: "m2", nome: "Teppan Sorocaba",       culinaria: "Japonesa • Teppanyaki", rating: "4.7", distancia: "2,6 km", preco: "$$$", tag: "NOVO",    imagem: logoTeppan        },
  { id: "m3", nome: "Onigiri Sorocaba",      culinaria: "Japonesa • Onigiri",    rating: "4.3", distancia: "0,6 km", preco: "$",   tag: null,      imagem: logoOnigiri       },
];

const labelCulinaria = {
  japonesa:    "Japonesa",
  chinesa:     "Chinesa",
  coreana:     "Coreana",
  tailandesa:  "Tailandesa",
  indiana:     "Indiana",
  vietnamita:  "Vietnamita",
  thai:        "Thai",
  italiana:    "Italiana",
  mexicana:    "Mexicana",
  brasileira:  "Brasileira",
  arabe:       "Árabe",
  mediterranea:"Mediterrânea",
  frutos_mar:  "Frutos do Mar",
  churrasco:   "Churrasco",
  pizza:       "Pizza",
  hamburguer:  "Hambúrguer",
  saudavel:    "Saudável",
};

const labelPreferencia = {
  vegetariano: "Vegetariano",
  vegano:      "Vegano",
  sem_gluten:  "Sem Glúten",
  sem_lactose: "Sem Lactose",
  halal:       "Halal",
  kosher:      "Kosher",
  frutos_mar:  "Frutos do Mar",
  organico:    "Orgânico",
  low_carb:    "Low Carb",
  sem_acucar:  "Sem Açúcar",
  picante:     "Picante",
};

function parseJsonField(field) {
  if (!field) return [];
  if (Array.isArray(field)) return field;
  try { return JSON.parse(field); } catch { return []; }
}

const S = {
  screen: {
    minHeight: "100vh",
    backgroundColor: C.bg,
    fontFamily: "'Nunito', sans-serif",
    color: C.textPrimary,
    width: "100%",
    maxWidth: "390px",
    paddingBottom: "90px",
    position: "relative",
    overflowX: "clip",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "52px 20px 16px",
  },
  headerTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "22px",
    fontWeight: "700",
    color: C.white,
    margin: 0,
  },
  headerSub: {
    fontSize: "12px",
    color: C.textSecondary,
    margin: "2px 0 0",
  },
  profileHero: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "0 20px 20px",
  },
  avatarCircle: {
    width: "76px",
    height: "76px",
    borderRadius: "50%",
    backgroundColor: C.surface2,
    border: "2.5px solid " + C.orange,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "700",
    fontFamily: "'Poppins', sans-serif",
    color: C.orange,
    userSelect: "none",
    flexShrink: 0,
  },
  profileInfo: { flex: 1 },
  profileName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "18px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 4px",
  },
  clienteBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    backgroundColor: C.surface2,
    border: "1px solid " + C.border,
    borderRadius: "20px",
    padding: "3px 10px",
    fontSize: "11px",
    color: C.textSecondary,
    marginBottom: "6px",
  },
  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "12px",
    color: C.textSecondary,
    marginBottom: "3px",
  },
  statsCard: {
    margin: "0 20px 24px",
    backgroundColor: C.surface,
    border: "1px solid " + C.border,
    borderRadius: "16px",
    padding: "16px 0",
    display: "flex",
  },
  statItem: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    position: "relative",
  },
  statDivider: {
    position: "absolute",
    right: 0,
    top: "10%",
    height: "80%",
    width: "1px",
    backgroundColor: C.border,
  },
  statValue: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "20px",
    fontWeight: "700",
    color: C.white,
  },
  statLabel: {
    fontSize: "10px",
    color: C.textSecondary,
    textAlign: "center",
    lineHeight: "1.3",
  },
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
  favsRow: {
    display: "flex",
    gap: "10px",
    overflowX: "auto",
    paddingBottom: "4px",
    scrollbarWidth: "none",
  },
  favCard: {
    flexShrink: 0,
    width: "130px",
    borderRadius: "14px",
    overflow: "hidden",
    backgroundColor: C.surface,
    border: "1px solid " + C.border,
    cursor: "pointer",
    position: "relative",
  },
  favImgArea: {
    width: "100%",
    height: "82px",
    backgroundColor: C.surface2,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  favHeartBtn: {
    position: "absolute",
    top: "6px",
    right: "6px",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "rgba(0,0,0,0.55)",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
  favInfo: { padding: "8px 8px 10px" },
  favName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "12px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 3px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  favMeta: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "10px",
    color: C.textSecondary,
  },
  favRating: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    color: C.orange,
    fontWeight: "700",
    fontSize: "10px",
  },
  recentCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    paddingBottom: "14px",
    marginBottom: "14px",
    borderBottom: "1px solid " + C.border,
    cursor: "pointer",
  },
  recentImgWrap: {
    width: "56px",
    height: "56px",
    borderRadius: "12px",
    backgroundColor: C.surface2,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    border: "1px solid " + C.border,
  },
  recentInfo: { flex: 1 },
  recentNameRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "2px",
  },
  recentName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "700",
    color: C.white,
  },
  tagBadge: (tipo) => ({
    backgroundColor: tipo === "EM ALTA" ? C.orange + "22" : "#4CAF5022",
    border: "1px solid " + (tipo === "EM ALTA" ? C.orange + "44" : "#4CAF5044"),
    borderRadius: "6px",
    padding: "1px 6px",
    fontSize: "10px",
    color: tipo === "EM ALTA" ? C.orange : "#4CAF50",
    fontWeight: "700",
  }),
  recentCuisine: {
    fontSize: "11px",
    color: C.textSecondary,
    margin: "0 0 4px",
  },
  recentMeta: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "11px",
    color: C.textSecondary,
  },
  recentRating: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
    color: C.orange,
    fontWeight: "700",
    fontSize: "11px",
  },
  heartBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
  },
  tagsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  tagCulinaria: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: C.orange + "18",
    border: "1px solid " + C.orange + "44",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "13px",
    color: C.orange,
    fontWeight: "600",
  },
  tagPreferencia: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: C.surface,
    border: "1px solid " + C.border,
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "13px",
    color: C.textSecondary,
  },
  enderecoCard: {
    backgroundColor: C.surface,
    border: "1px solid " + C.border,
    borderRadius: "14px",
    padding: "14px 16px",
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  enderecoTexto: { flex: 1 },
  enderecoTitulo: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 4px",
  },
  enderecoSub: {
    fontSize: "12px",
    color: C.textSecondary,
    lineHeight: "1.5",
    margin: 0,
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

function LogoutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function StarIcon({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={C.orange} stroke={C.orange} strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function HeartIcon({ filled, size = 12 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? C.orange : "none"}
      stroke={filled ? C.orange : C.white}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function HeartIconLg({ filled }) {
  return (
    <svg
      width="18"
      height="18"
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

function PinIcon({ color = C.orange }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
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

function PersonIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ImagePlaceholder() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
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

function EstrelasMini({ nota, tamanho = 13 }) {
  return (
    <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={tamanho} height={tamanho} viewBox="0 0 24 24" fill={n <= nota ? C.orange : "none"} stroke={n <= nota ? C.orange : C.grayDark} strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function PerfilCliente({
  usuario,
  navAtiva,
  onNavegar,
  onSair,
  favoritos,
  onToggleFavorito,
  avaliacoes = {},
  onSelecionarRestaurante,
  scrollTo,
  onScrollConsumed,
}) {
  const nomeCompleto = usuario?.nome  || "Usuário";
  const email        = usuario?.email || "";
  const telefone     = usuario?.telefone || "";
  const cidade       = usuario?.cidade || "";
  const estado       = usuario?.estado || "";
  const rua          = usuario?.rua || "";
  const numero       = usuario?.numero || "";
  const complemento  = usuario?.complemento || "";
  const bairro       = usuario?.bairro || "";
  const cep          = usuario?.cep || "";
  const inicial      = nomeCompleto.charAt(0).toUpperCase();

  const culinarias   = parseJsonField(usuario?.culinaria);
  const preferencias = parseJsonField(usuario?.preferencia);

  const idsAvaliados = Object.keys(avaliacoes);
  const mediaAvaliacao = idsAvaliados.length > 0
    ? (idsAvaliados.reduce((acc, id) => acc + avaliacoes[id].nota, 0) / idsAvaliados.length).toFixed(1)
    : "—";

  const restaurantesAvaliados = idsAvaliados
    .map((id) => {
      const rest = todosRestaurantes.find((r) => r.id === id);
      if (!rest) return null;
      return { ...rest, avaliacao: avaliacoes[id] };
    })
    .filter(Boolean)
    .sort((a, b) => b.avaliacao.nota - a.avaliacao.nota);

  const favs = todosRestaurantes.filter((r) => favoritos.includes(r.id));

  const recs = todosRestaurantes.filter((r) => r.tag).slice(0, 3);

  const [drawerAberto, setDrawerAberto] = useState(false);

  const favoritosRef = useRef(null);
  const enderecoRef  = useRef(null);

  useEffect(() => {
    if (!scrollTo) return;
    const timer = setTimeout(() => {
      if (scrollTo === "favoritos" && favoritosRef.current) {
        favoritosRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (scrollTo === "endereco") {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }
      onScrollConsumed?.();
    }, 80);
    return () => clearTimeout(timer);
  }, [scrollTo]);

  const drawerItens = [
    {
      label: "Início",
      icon: <HomeDrawerIcon />,
      acao: () => { onNavegar("inicio"); setDrawerAberto(false); },
    },
    {
      label: "Favoritos",
      icon: <HeartDrawerIcon />,
      acao: () => { onNavegar("perfil"); setDrawerAberto(false); },
    },
    {
      label: "Endereços",
      icon: <MapDrawerIcon />,
      acao: () => { onNavegar("perfil"); setDrawerAberto(false); },
    },
  ];

  const localizacao = [cidade, estado].filter(Boolean).join(", ") || "—";
  const enderecoCompleto = [rua, numero, complemento].filter(Boolean).join(", ");
  const enderecoSub = [bairro, cidade, estado].filter(Boolean).join(", ");

  return (
    <>
      {drawerAberto && (
        <div
          onClick={() => setDrawerAberto(false)}
          style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.65)", zIndex: 200 }}
        />
      )}

      <div
        style={{
          position: "fixed",
          top: 0,
          left: "50%",
          marginLeft: "-195px",
          height: "100vh",
          width: "260px",
          backgroundColor: C.surface,
          borderRight: "1px solid " + C.border,
          zIndex: 300,
          display: "flex",
          flexDirection: "column",
          transform: drawerAberto ? "translateX(0)" : "translateX(-260px)",
          transition: "transform 0.28s cubic-bezier(.4,0,.2,1)",
        }}
      >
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
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "13px 20px",
                background: "none",
                border: "none",
                width: "100%",
                textAlign: "left",
                color: C.textSecondary,
                fontSize: 14,
                cursor: "pointer",
                fontFamily: "'Nunito', sans-serif",
              }}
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

      {/* Header */}
      <div style={{ ...S.header, position: "relative", zIndex: 1 }}>
        <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center" }} onClick={() => setDrawerAberto(true)}>
          <MenuIcon />
        </button>
        <div style={{ textAlign: "center", flex: 1 }}>
          <p style={S.headerTitle}>Meu perfil</p>
          <p style={S.headerSub}>Sua rota, suas descobertas.</p>
        </div>
        <div style={{ width: 22 }} />
      </div>

      {/* Avatar + Info */}
      <div style={{ ...S.profileHero, position: "relative", zIndex: 1 }}>
        <div style={S.avatarCircle}>{inicial}</div>
        <div style={S.profileInfo}>
          <p style={S.profileName}>{nomeCompleto}</p>
          <div style={S.clienteBadge}>
            <PersonIcon />
            Cliente
          </div>
          {localizacao !== "—" && (
            <div style={S.infoRow}>
              <PinIcon />
              <span>{localizacao}</span>
            </div>
          )}
          {telefone && (
            <div style={S.infoRow}>
              <PhoneIcon />
              <span>{telefone}</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={S.statsCard}>
        {[
          { icon: <HeartIcon filled size={18} />, value: favoritos.length.toString(), label: "Favoritos" },
          { icon: <StarIcon size={16} />, value: idsAvaliados.length.toString(), label: "Avaliações" },
          { icon: <StarIcon size={16} />, value: mediaAvaliacao, label: "Média" },
        ].map(({ icon, value, label }, i, arr) => (
          <div key={label} style={S.statItem}>
            {icon}
            <span style={S.statValue}>{value}</span>
            <span style={S.statLabel}>{label}</span>
            {i < arr.length - 1 && <div style={S.statDivider} />}
          </div>
        ))}
      </div>

      {/* Suas avaliações */}
      {restaurantesAvaliados.length > 0 && (
        <div style={S.section}>
          <div style={S.sectionHeader}>
            <span style={S.sectionTitle}>Suas avaliações</span>
            <span style={{ fontSize: "12px", color: C.textSecondary }}>
              {restaurantesAvaliados.length} {restaurantesAvaliados.length === 1 ? "restaurante" : "restaurantes"}
            </span>
          </div>
          {restaurantesAvaliados.map((r) => (
            <div
              key={r.id}
              onClick={() => onSelecionarRestaurante(r)}
              style={{ backgroundColor: C.surface, border: "1px solid " + C.border, borderRadius: "14px", padding: "12px", marginBottom: "10px", cursor: "pointer" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: r.avaliacao.texto ? "10px" : "0" }}>
                <div style={{ width: 44, height: 44, borderRadius: "10px", backgroundColor: C.surface2, flexShrink: 0, overflow: "hidden", border: "1px solid " + C.border }}>
                  {r.imagem
                    ? <img src={r.imagem} alt={r.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><ImagePlaceholder /></div>
                  }
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "700", color: C.white, margin: "0 0 4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {r.nome}
                  </p>
                  <EstrelasMini nota={r.avaliacao.nota} />
                </div>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "18px", fontWeight: "700", color: C.orange, flexShrink: 0 }}>
                  {r.avaliacao.nota}/5
                </span>
              </div>
              {r.avaliacao.texto && (
                <p style={{ fontSize: "12px", color: C.textSecondary, lineHeight: "1.5", margin: 0, fontStyle: "italic", paddingLeft: "54px" }}>
                  "{r.avaliacao.texto}"
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── Favoritos ── */}
      <div ref={favoritosRef} style={S.section}>
        <div style={S.sectionHeader}>
          <span style={S.sectionTitle}>Favoritos</span>
          {favs.length > 0 && (
            <span style={{ fontSize: "12px", color: C.textSecondary }}>
              {favs.length} {favs.length === 1 ? "restaurante" : "restaurantes"}
            </span>
          )}
        </div>

        {favs.length === 0 ? (
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "28px 20px 20px",
            gap: "14px",
          }}>
            <img
              src={logoRotaDoOriente}
              alt="Rota do Oriente"
              style={{
                width: "150px",
                opacity: 0.07,
                userSelect: "none",
                pointerEvents: "none",
                filter: "brightness(10)",
              }}
            />
            <div style={{ textAlign: "center", marginTop: "-6px" }}>
              <p style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "14px",
                fontWeight: "600",
                color: C.grayDark,
                margin: "0 0 6px",
                lineHeight: "1.5",
              }}>
                Nada por aqui ainda
              </p>
              <p style={{
                fontSize: "12px",
                color: C.grayDark,
                margin: 0,
                lineHeight: "1.6",
                maxWidth: "200px",
              }}>
                Que tal explorar os restaurantes e curtir os seus favoritos? ♡
              </p>
            </div>
          </div>
        ) : (
          <div style={S.favsRow}>
            {favs.map((f) => (
              <div key={f.id} style={S.favCard} onClick={() => onSelecionarRestaurante(f)}>
                <div style={S.favImgArea}>
                  {f.imagem
                    ? <img src={f.imagem} alt={f.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    : <ImagePlaceholder />
                  }
                  <button
                    style={S.favHeartBtn}
                    onClick={(e) => { e.stopPropagation(); onToggleFavorito(f.id); }}
                  >
                    <HeartIcon filled size={11} />
                  </button>
                </div>
                <div style={S.favInfo}>
                  <p style={S.favName}>{f.nome}</p>
                  <div style={S.favMeta}>
                    <span style={S.favRating}><StarIcon /> {f.rating}</span>
                    <span>·</span>
                    <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "60px" }}>
                      {f.culinaria.split(" • ")[1]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Em alta pra você */}
      <div style={S.section}>
        <div style={S.sectionHeader}>
          <span style={S.sectionTitle}>Em alta pra você</span>
        </div>
        {recs.map((r, i) => (
          <div
            key={r.id}
            style={{
              ...S.recentCard,
              ...(i === recs.length - 1 ? { borderBottom: "none", marginBottom: 0, paddingBottom: 0 } : {}),
            }}
            onClick={() => onSelecionarRestaurante(r)}
          >
            <div style={S.recentImgWrap}>
              {r.imagem
                ? <img src={r.imagem} alt={r.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : <ImagePlaceholder />
              }
            </div>
            <div style={S.recentInfo}>
              <div style={S.recentNameRow}>
                <span style={S.recentName}>{r.nome}</span>
                {r.tag && <span style={S.tagBadge(r.tag)}>{r.tag}</span>}
              </div>
              <p style={S.recentCuisine}>{r.culinaria}</p>
              <div style={S.recentMeta}>
                <span style={S.recentRating}><StarIcon /> {r.rating}</span>
                <span>·</span>
                <span>{r.distancia}</span>
                <span>·</span>
                <span>{r.preco}</span>
              </div>
            </div>
            <button
              style={S.heartBtn}
              onClick={(e) => { e.stopPropagation(); onToggleFavorito(r.id); }}
            >
              <HeartIconLg filled={favoritos.includes(r.id)} />
            </button>
          </div>
        ))}
      </div>

      {/* Preferências culinárias */}
      {(culinarias.length > 0 || preferencias.length > 0) && (
        <div style={S.section}>
          <div style={S.sectionHeader}>
            <span style={S.sectionTitle}>Suas preferências</span>
          </div>
          <div style={S.tagsRow}>
            {culinarias.map((c) => (
              <div key={c} style={S.tagCulinaria}>{labelCulinaria[c] ?? c}</div>
            ))}
            {preferencias.map((p) => (
              <div key={p} style={S.tagPreferencia}>{labelPreferencia[p] ?? p}</div>
            ))}
          </div>
        </div>
      )}

      {/* ── Endereço cadastrado ── */}
      {(rua || cidade) && (
        <div ref={enderecoRef} style={S.section}>
          <div style={S.sectionHeader}>
            <span style={S.sectionTitle}>Endereço cadastrado</span>
          </div>
          <div style={S.enderecoCard}>
            <PinIcon color={C.orange} />
            <div style={S.enderecoTexto}>
              {enderecoCompleto && <p style={S.enderecoTitulo}>{enderecoCompleto}</p>}
              <p style={S.enderecoSub}>{[enderecoSub, cep].filter(Boolean).join(" • ")}</p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <div style={S.bottomNav}>
        {[
          { id: "inicio", label: "Início", Icon: HomeNavIcon    },
          { id: "buscar", label: "Buscar", Icon: SearchNavIcon  },
          { id: "chat",   label: "Chat",   Icon: ChatNavIcon    },
          { id: "perfil", label: "Perfil", Icon: ProfileNavIcon },
        ].map(({ id, label, Icon }) => (
          <div key={id} style={S.navItem} onClick={() => onNavegar(id)}>
            <Icon active={navAtiva === id} />
            <span style={S.navLabel(navAtiva === id)}>{label}</span>
          </div>
        ))}
      </div>
    </>
  );
}