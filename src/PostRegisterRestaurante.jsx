import { useState } from "react";
import logoImg from "./assets/logo_rota_do_oriente_branca.png";
import bambooImg from "./assets/bamboo_image.png";

const C = {
  bg: "#111111",
  surface: "#1A1A1A",
  border: "#2A2A2A",
  orange: "#D4472A",
  white: "#FFFFFF",
  gray: "#888888",
  grayDark: "#555555",
  textPrimary: "#FFFFFF",
  textSecondary: "#AAAAAA",
};

const WEBHOOK_PERFIL_RESTAURANTE = "https://n8n-n8n.yypjz6.easypanel.host/webhook/RO_perfil_restaurante";

const CULINARIAS = [
  { id: "japonesa",    label: "Japonesa",   emoji: "🍣" },
  { id: "chinesa",     label: "Chinesa",    emoji: "🥟" },
  { id: "coreana",     label: "Coreana",    emoji: "🍜" },
  { id: "tailandesa",  label: "Tailandesa", emoji: "🍛" },
  { id: "vietnamita",  label: "Vietnamita", emoji: "🥗" },
  { id: "indiana",     label: "Indiana",    emoji: "🍲" },
  { id: "filipina",    label: "Filipina",   emoji: "🍚" },
  { id: "indonesia",   label: "Indonésia",  emoji: "🥘" },
];

const MODALIDADES = [
  { id: "delivery",   label: "Delivery",   emoji: "🛵" },
  { id: "retirada",   label: "Retirada",   emoji: "🛍️" },
  { id: "presencial", label: "Presencial", emoji: "🪑" },
];

const FAIXAS_PRECO = [
  { id: "economico",   label: "Econômico",   desc: "Até R$ 30",      simbolo: "💴" },
  { id: "moderado",    label: "Moderado",    desc: "R$ 30 – R$ 70",  simbolo: "💴💴" },
  { id: "sofisticado", label: "Sofisticado", desc: "Acima de R$ 70", simbolo: "💴💴💴" },
];

const ESTADOS_BR = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG",
  "PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];

const DIAS_SEMANA = [
  { id: "seg", label: "Seg" },
  { id: "ter", label: "Ter" },
  { id: "qua", label: "Qua" },
  { id: "qui", label: "Qui" },
  { id: "sex", label: "Sex" },
  { id: "sab", label: "Sáb" },
  { id: "dom", label: "Dom" },
];

const styles = {
  screen: {
    minHeight: "100vh",
    backgroundColor: C.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Nunito', sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: "390px",
    minHeight: "100vh",
    backgroundColor: C.bg,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "48px 32px 40px",
    position: "relative",
    overflow: "hidden",
  },
  logoArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "28px",
    width: "100%",
  },
  brandName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "4px",
    color: C.white,
    marginTop: "8px",
  },
  brandAccent: { color: C.orange },
  title: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "22px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 4px",
    alignSelf: "flex-start",
  },
  sub: {
    fontSize: "13px",
    color: C.textSecondary,
    margin: "0 0 24px",
    alignSelf: "flex-start",
    lineHeight: "1.5",
  },
  form: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "24px",
  },
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: "14px",
    padding: "15px 16px",
  },
  inputIcon: {
    color: C.orange,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
  },
  input: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: C.textPrimary,
    fontFamily: "'Nunito', sans-serif",
    fontSize: "15px",
    width: "100%",
  },
  select: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: C.textPrimary,
    fontFamily: "'Nunito', sans-serif",
    fontSize: "15px",
    width: "100%",
    cursor: "pointer",
    appearance: "none",
    WebkitAppearance: "none",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
    width: "100%",
  },
  btnPrimary: {
    width: "100%",
    padding: "16px",
    background: C.orange,
    border: "none",
    borderRadius: "14px",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "14px",
    fontWeight: "700",
    letterSpacing: "2px",
    color: C.white,
    cursor: "pointer",
    marginBottom: "12px",
    transition: "opacity 0.2s",
    position: "relative",
    zIndex: 1,
  },
  btnSecondary: {
    width: "100%",
    padding: "14px",
    background: "transparent",
    border: `1px solid ${C.border}`,
    borderRadius: "14px",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "600",
    letterSpacing: "1px",
    color: C.textSecondary,
    cursor: "pointer",
    transition: "opacity 0.2s",
    zIndex: 1,
  },
  feedbackMsg: (tipo) => ({
    fontSize: "13px",
    color: tipo === "erro" ? "#E53935" : tipo === "sucesso" ? "#4CAF50" : C.textSecondary,
    textAlign: "center",
    marginTop: "-8px",
    marginBottom: "4px",
  }),
  progressBar: {
    width: "100%",
    marginBottom: "28px",
    zIndex: 1,
  },
  progressTrack: {
    width: "100%",
    height: "4px",
    backgroundColor: C.surface,
    borderRadius: "99px",
    overflow: "hidden",
    marginBottom: "6px",
  },
  progressFill: (pct) => ({
    height: "100%",
    width: `${pct}%`,
    backgroundColor: C.orange,
    borderRadius: "99px",
    transition: "width 0.4s ease",
  }),
  progressLabel: {
    fontSize: "12px",
    color: C.textSecondary,
    textAlign: "right",
  },
  sectionLabel: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "600",
    color: C.orange,
    letterSpacing: "1.5px",
    alignSelf: "flex-start",
    marginBottom: "10px",
    marginTop: "4px",
    textTransform: "uppercase",
  },
  divider: {
    width: "100%",
    height: "1px",
    backgroundColor: C.border,
    margin: "4px 0 18px",
  },
  tagGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    width: "100%",
    marginBottom: "24px",
  },
  tag: (selected) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "13px 14px",
    backgroundColor: selected ? "rgba(212,71,42,0.12)" : C.surface,
    border: `1.5px solid ${selected ? C.orange : C.border}`,
    borderRadius: "14px",
    cursor: "pointer",
    transition: "border-color 0.2s, background-color 0.2s",
    position: "relative",
  }),
  tagEmoji: {
    fontSize: "22px",
    lineHeight: 1,
    flexShrink: 0,
  },
  tagLabel: (selected) => ({
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "600",
    color: selected ? C.white : C.textSecondary,
    transition: "color 0.2s",
  }),
  tagCheck: {
    position: "absolute",
    top: "6px",
    right: "8px",
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    backgroundColor: C.orange,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  priceCard: (selected) => ({
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 16px",
    backgroundColor: selected ? "rgba(212,71,42,0.12)" : C.surface,
    border: `1.5px solid ${selected ? C.orange : C.border}`,
    borderRadius: "14px",
    cursor: "pointer",
    transition: "border-color 0.2s, background-color 0.2s",
    position: "relative",
    width: "100%",
    marginBottom: "10px",
    boxSizing: "border-box",
  }),
  priceSimbol: {
    fontSize: "20px",
    lineHeight: 1,
    flexShrink: 0,
    minWidth: "52px",
  },
  priceInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  priceLabel: (selected) => ({
    fontFamily: "'Poppins', sans-serif",
    fontSize: "14px",
    fontWeight: "700",
    color: selected ? C.white : C.textSecondary,
  }),
  priceDesc: {
    fontSize: "12px",
    color: C.gray,
  },
  priceCheck: {
    position: "absolute",
    top: "50%",
    right: "14px",
    transform: "translateY(-50%)",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    backgroundColor: C.orange,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  diasRow: {
    display: "flex",
    gap: "8px",
    width: "100%",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
  diaBtn: (selected) => ({
    flex: "1 1 calc(14% - 8px)",
    minWidth: "38px",
    padding: "10px 4px",
    backgroundColor: selected ? "rgba(212,71,42,0.12)" : C.surface,
    border: `1.5px solid ${selected ? C.orange : C.border}`,
    borderRadius: "10px",
    cursor: "pointer",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "12px",
    fontWeight: "600",
    color: selected ? C.white : C.textSecondary,
    textAlign: "center",
    transition: "border-color 0.2s, background-color 0.2s, color 0.2s",
  }),
  // CORRIGIDO: horarioRow agora centraliza e equilibra os dois lados
  horarioRow: {
    display: "flex",
    gap: "10px",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "24px",
  },
  horarioLabel: {
    fontSize: "13px",
    color: C.textSecondary,
    flexShrink: 0,
    textAlign: "center",
    padding: "0 4px",
  },
};

// ── Ícones ──────────────────────────────────────────────

function StoreIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function CnpjIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="12" y2="14" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.13 6.13l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function HashIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="9" x2="20" y2="9" />
      <line x1="4" y1="15" x2="20" y2="15" />
      <line x1="10" y1="3" x2="8" y2="21" />
      <line x1="16" y1="3" x2="14" y2="21" />
    </svg>
  );
}

function CityIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="22" x2="21" y2="22" />
      <rect x="2" y="9" width="7" height="13" />
      <path d="M9 22V6l7-4v20" />
      <rect x="16" y="13" width="6" height="9" />
      <line x1="5" y1="12" x2="5" y2="12.01" />
      <line x1="5" y1="16" x2="5" y2="16.01" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function SmallCheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ── Helpers ─────────────────────────────────────────────

function formatCNPJ(value) {
  const d = value.replace(/\D/g, "").slice(0, 14);
  if (d.length <= 2) return d;
  if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`;
  if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`;
  if (d.length <= 12) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`;
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

function formatTelefone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 11) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  return value;
}

function formatCEP(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

// ── Componente principal ─────────────────────────────────

export default function PostRegisterRestaurante({ userData, onFinish }) {
  const TOTAL_STEPS = 3;
  const [step, setStep] = useState(1);

  // Etapa 1 — Dados do estabelecimento
  const [nomeEstabelecimento, setNomeEstabelecimento] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [telefoneComercial, setTelefoneComercial] = useState("");
  const [siteOuInstagram, setSiteOuInstagram] = useState("");

  // Etapa 2 — Endereço
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);

  // Etapa 3 — Perfil gastronômico
  const [culinarias, setCulinarias] = useState([]);
  const [modalidades, setModalidades] = useState([]);
  const [faixaPreco, setFaixaPreco] = useState(null);
  const [diasFuncionamento, setDiasFuncionamento] = useState([]);
  const [horarioAbertura, setHorarioAbertura] = useState("11:00");
  const [horarioFechamento, setHorarioFechamento] = useState("22:00");

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // ── CEP ─────────────────────────────────────────────────
  async function buscarCEP(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length !== 8) return;
    setLoadingCep(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      const data = await res.json();
      if (!data.erro) {
        setRua(data.logradouro || "");
        setBairro(data.bairro || "");
        setCidade(data.localidade || "");
        setEstado(data.uf || "");
      }
    } catch (_) {}
    setLoadingCep(false);
  }

  function handleCEP(e) {
    const formatted = formatCEP(e.target.value);
    setCep(formatted);
    if (formatted.replace(/\D/g, "").length === 8) buscarCEP(formatted);
  }

  // ── Toggles ──────────────────────────────────────────────
  function toggleCulinaria(id) {
    setCulinarias((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }
  function toggleModalidade(id) {
    setModalidades((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }
  function toggleDia(id) {
    setDiasFuncionamento((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }

  // ── Validações por etapa ─────────────────────────────────
  function handleStep1() {
    if (!nomeEstabelecimento || !telefoneComercial) {
      setFeedback({ tipo: "erro", msg: "Preencha pelo menos o nome e o telefone comercial." });
      return;
    }
    setFeedback(null);
    setStep(2);
  }

  function handleStep2() {
    if (!cep || !rua || !numero || !bairro || !cidade || !estado) {
      setFeedback({ tipo: "erro", msg: "Preencha todos os campos de endereço." });
      return;
    }
    setFeedback(null);
    setStep(3);
  }

  async function handleFinish() {
    if (culinarias.length === 0) {
      setFeedback({ tipo: "erro", msg: "Selecione ao menos uma culinária." });
      return;
    }
    if (modalidades.length === 0) {
      setFeedback({ tipo: "erro", msg: "Selecione ao menos uma modalidade de atendimento." });
      return;
    }
    if (!faixaPreco) {
      setFeedback({ tipo: "erro", msg: "Selecione a faixa de preço do seu restaurante." });
      return;
    }
    if (diasFuncionamento.length === 0) {
      setFeedback({ tipo: "erro", msg: "Selecione os dias de funcionamento." });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      const payload = {
        ...userData,
        estabelecimento: {
          nome: nomeEstabelecimento,
          cnpj,
          telefoneComercial,
          siteOuInstagram,
        },
        endereco: { cep, rua, numero, complemento, bairro, cidade, estado },
        perfil: {
          culinarias,
          modalidades,
          faixaPreco,
          horario: {
            dias: diasFuncionamento,
            abertura: horarioAbertura,
            fechamento: horarioFechamento,
          },
        },
      };

      const response = await fetch(WEBHOOK_PERFIL_RESTAURANTE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setFeedback({ tipo: "sucesso", msg: "Restaurante cadastrado! Bem-vindo(a) à Rota do Oriente 🎉" });
        setTimeout(() => onFinish && onFinish(), 1800);
      } else {
        setFeedback({ tipo: "erro", msg: "Erro ao salvar. Tente novamente." });
      }
    } catch (_) {
      setFeedback({ tipo: "erro", msg: "Não foi possível conectar ao servidor." });
    } finally {
      setLoading(false);
    }
  }

  function voltar() {
    setFeedback(null);
    setStep((s) => s - 1);
  }

  const progressPct = (step / TOTAL_STEPS) * 100;

  return (
    <div style={styles.screen}>
      <div style={styles.container}>

        {/* Bamboo */}
        <img
          src={bambooImg}
          alt=""
          style={{
            position: "absolute",
            top: "-40px",
            right: "-60px",
            width: "340px",
            opacity: 0.80,
            filter: "brightness(1.8)",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 0,
          }}
        />

        {/* Glow rodapé */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "220px",
          background: "linear-gradient(to top, rgba(212,71,42,0.13) 0%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }} />

        <div style={{ position: "relative", zIndex: 1, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>

          {/* Logo */}
          <div style={styles.logoArea}>
            <img src={logoImg} alt="Rota do Oriente" style={{ width: 90, marginBottom: 8 }} />
            <div style={styles.brandName}>
              ROTA DO <span style={styles.brandAccent}>ORIENTE</span>
            </div>
          </div>

          {/* Barra de progresso */}
          <div style={{ ...styles.progressBar, position: "relative", zIndex: 1 }}>
            <div style={styles.progressTrack}>
              <div style={styles.progressFill(progressPct)} />
            </div>
            <span style={styles.progressLabel}>Etapa {step} de {TOTAL_STEPS}</span>
          </div>

          {/* ── ETAPA 1: DADOS DO ESTABELECIMENTO ── */}
          {step === 1 && (
            <>
              <p style={styles.title}>Seu restaurante</p>
              <p style={styles.sub}>Conte-nos um pouco sobre o seu estabelecimento.</p>

              <div style={styles.form}>
                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}><StoreIcon /></span>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Nome do estabelecimento"
                    value={nomeEstabelecimento}
                    onChange={(e) => setNomeEstabelecimento(e.target.value)}
                  />
                </div>

                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}><CnpjIcon /></span>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="CNPJ (opcional)"
                    value={cnpj}
                    onChange={(e) => setCnpj(formatCNPJ(e.target.value))}
                    maxLength={18}
                  />
                </div>

                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}><PhoneIcon /></span>
                  <input
                    style={styles.input}
                    type="tel"
                    placeholder="Telefone comercial"
                    value={telefoneComercial}
                    onChange={(e) => setTelefoneComercial(formatTelefone(e.target.value))}
                    maxLength={16}
                  />
                </div>

                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}><LinkIcon /></span>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Site ou Instagram (opcional)"
                    value={siteOuInstagram}
                    onChange={(e) => setSiteOuInstagram(e.target.value)}
                  />
                </div>
              </div>

              {feedback && <p style={styles.feedbackMsg(feedback.tipo)}>{feedback.msg}</p>}

              <button style={styles.btnPrimary} onClick={handleStep1}>
                CONTINUAR
              </button>
            </>
          )}

          {/* ── ETAPA 2: ENDEREÇO ── */}
          {step === 2 && (
            <>
              <p style={styles.title}>Onde fica?</p>
              <p style={styles.sub}>Informe o endereço do seu restaurante para que os clientes possam te encontrar.</p>

              <div style={styles.form}>
                <div style={{ ...styles.inputWrapper, opacity: loadingCep ? 0.7 : 1 }}>
                  <span style={styles.inputIcon}><HashIcon /></span>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="CEP"
                    value={cep}
                    onChange={handleCEP}
                    maxLength={9}
                  />
                  {loadingCep && (
                    <span style={{ fontSize: "12px", color: C.orange, flexShrink: 0 }}>buscando...</span>
                  )}
                </div>

                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}><MapPinIcon /></span>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Rua / Avenida"
                    value={rua}
                    onChange={(e) => setRua(e.target.value)}
                  />
                </div>

                <div style={styles.inputRow}>
                  <div style={{ ...styles.inputWrapper, flex: "0 0 110px" }}>
                    <span style={styles.inputIcon}><HomeIcon /></span>
                    <input
                      style={styles.input}
                      type="text"
                      placeholder="Nº"
                      value={numero}
                      onChange={(e) => setNumero(e.target.value)}
                    />
                  </div>
                  <div style={{ ...styles.inputWrapper, flex: 1 }}>
                    <input
                      style={styles.input}
                      type="text"
                      placeholder="Complemento (opcional)"
                      value={complemento}
                      onChange={(e) => setComplemento(e.target.value)}
                    />
                  </div>
                </div>

                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}><MapPinIcon /></span>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Bairro"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                  />
                </div>

                <div style={styles.inputRow}>
                  <div style={{ ...styles.inputWrapper, flex: 1 }}>
                    <span style={styles.inputIcon}><CityIcon /></span>
                    <input
                      style={styles.input}
                      type="text"
                      placeholder="Cidade"
                      value={cidade}
                      onChange={(e) => setCidade(e.target.value)}
                    />
                  </div>
                  <div style={{ ...styles.inputWrapper, flex: "0 0 100px", position: "relative" }}>
                    <select
                      style={styles.select}
                      value={estado}
                      onChange={(e) => setEstado(e.target.value)}
                    >
                      <option value="" style={{ backgroundColor: C.surface }}>UF</option>
                      {ESTADOS_BR.map((uf) => (
                        <option key={uf} value={uf} style={{ backgroundColor: C.surface }}>{uf}</option>
                      ))}
                    </select>
                    <ChevronIcon />
                  </div>
                </div>
              </div>

              {feedback && <p style={styles.feedbackMsg(feedback.tipo)}>{feedback.msg}</p>}

              <button style={styles.btnPrimary} onClick={handleStep2}>
                CONTINUAR
              </button>
              <button style={styles.btnSecondary} onClick={voltar}>
                Voltar
              </button>
            </>
          )}

          {/* ── ETAPA 3: PERFIL GASTRONÔMICO ── */}
          {step === 3 && (
            <>
              <p style={styles.title}>Perfil do restaurante</p>
              <p style={styles.sub}>Essas informações ajudam os clientes a te encontrar mais facilmente.</p>

              {/* Culinárias */}
              <p style={styles.sectionLabel}>Tipo de culinária</p>
              <div style={styles.tagGrid}>
                {CULINARIAS.map((item) => {
                  const selected = culinarias.includes(item.id);
                  return (
                    <div key={item.id} style={styles.tag(selected)} onClick={() => toggleCulinaria(item.id)}>
                      {selected && <div style={styles.tagCheck}><SmallCheckIcon /></div>}
                      <span style={styles.tagEmoji}>{item.emoji}</span>
                      <span style={styles.tagLabel(selected)}>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div style={styles.divider} />

              {/* CORRIGIDO: Modalidades — flexbox com flex:1 em cada card */}
              <p style={styles.sectionLabel}>Modalidades de atendimento</p>
              <div style={{
                display: "flex",
                gap: "10px",
                width: "100%",
                marginBottom: "24px",
              }}>
                {MODALIDADES.map((item) => {
                  const selected = modalidades.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      style={{
                        ...styles.tag(selected),
                        flex: 1,
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        padding: "14px 8px",
                      }}
                      onClick={() => toggleModalidade(item.id)}
                    >
                      {selected && <div style={styles.tagCheck}><SmallCheckIcon /></div>}
                      <span style={{ fontSize: "22px", lineHeight: 1 }}>{item.emoji}</span>
                      <span style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: selected ? C.white : C.textSecondary,
                        textAlign: "center",
                        transition: "color 0.2s",
                      }}>
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div style={styles.divider} />

              {/* Faixa de preço */}
              <p style={styles.sectionLabel}>Faixa de preço média</p>
              <div style={{ width: "100%", marginBottom: "8px" }}>
                {FAIXAS_PRECO.map((item) => {
                  const selected = faixaPreco === item.id;
                  return (
                    <div key={item.id} style={styles.priceCard(selected)} onClick={() => setFaixaPreco(item.id)}>
                      <span style={styles.priceSimbol}>{item.simbolo}</span>
                      <div style={styles.priceInfo}>
                        <span style={styles.priceLabel(selected)}>{item.label}</span>
                        <span style={styles.priceDesc}>{item.desc}</span>
                      </div>
                      {selected && (
                        <div style={styles.priceCheck}><SmallCheckIcon /></div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={styles.divider} />

              {/* Dias de funcionamento */}
              <p style={styles.sectionLabel}>Dias de funcionamento</p>
              <div style={styles.diasRow}>
                {DIAS_SEMANA.map((d) => {
                  const selected = diasFuncionamento.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      style={styles.diaBtn(selected)}
                      onClick={() => toggleDia(d.id)}
                      type="button"
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>

              {/* CORRIGIDO: Horário — dois inputs simétricos com flex:1 */}
              <p style={{ ...styles.sectionLabel, marginBottom: "12px" }}>Horário de funcionamento</p>
              <div style={styles.horarioRow}>
                <div style={{ ...styles.inputWrapper, flex: 1, justifyContent: "center" }}>
                  <span style={styles.inputIcon}><ClockIcon /></span>
                  <input
                    style={{ ...styles.input, textAlign: "center" }}
                    type="time"
                    value={horarioAbertura}
                    onChange={(e) => setHorarioAbertura(e.target.value)}
                  />
                </div>
                <span style={styles.horarioLabel}>até</span>
                <div style={{ ...styles.inputWrapper, flex: 1, justifyContent: "center" }}>
                  <span style={styles.inputIcon}><ClockIcon /></span>
                  <input
                    style={{ ...styles.input, textAlign: "center" }}
                    type="time"
                    value={horarioFechamento}
                    onChange={(e) => setHorarioFechamento(e.target.value)}
                  />
                </div>
              </div>

              {feedback && <p style={styles.feedbackMsg(feedback.tipo)}>{feedback.msg}</p>}

              <button
                style={{ ...styles.btnPrimary, opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}
                onClick={handleFinish}
                disabled={loading}
              >
                {loading ? "SALVANDO..." : "CONCLUIR CADASTRO"}
              </button>

              <button style={styles.btnSecondary} onClick={voltar}>
                Voltar
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}