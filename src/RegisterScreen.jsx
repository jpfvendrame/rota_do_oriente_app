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

const WEBHOOK_CADASTRO = "https://n8n-n8n.yypjz6.easypanel.host/webhook/RO_cadastro";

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
    marginBottom: "32px",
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
    fontSize: "24px",
    fontWeight: "700",
    color: C.white,
    margin: "0 0 4px",
    alignSelf: "flex-start",
  },
  sub: {
    fontSize: "14px",
    color: C.textSecondary,
    margin: "0 0 24px",
    alignSelf: "flex-start",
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
  eyeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  youAre: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "16px",
    fontWeight: "700",
    color: C.white,
    alignSelf: "flex-start",
    marginBottom: "12px",
  },
  typeRow: {
    display: "flex",
    gap: "12px",
    width: "100%",
    marginBottom: "28px",
  },
  typeCard: (selected) => ({
    flex: 1,
    backgroundColor: C.surface,
    border: `1.5px solid ${selected ? C.orange : C.border}`,
    borderRadius: "14px",
    padding: "20px 12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    position: "relative",
    transition: "border-color 0.2s",
  }),
  checkBadge: {
    position: "absolute",
    top: "10px",
    right: "10px",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: C.orange,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  typeLabel: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "15px",
    fontWeight: "700",
    color: C.white,
  },
  typeDesc: {
    fontSize: "12px",
    color: C.textSecondary,
    textAlign: "center",
    lineHeight: "1.4",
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
    marginBottom: "20px",
    transition: "opacity 0.2s",
    position: "relative",
    zIndex: 1,
  },
  loginRow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
  },
  loginText: {
    fontSize: "13px",
    color: C.textSecondary,
  },
  loginLink: {
    fontSize: "14px",
    fontWeight: "700",
    color: C.orange,
    cursor: "pointer",
    textDecoration: "none",
    fontFamily: "'Poppins', sans-serif",
  },
  feedbackMsg: (tipo) => ({
    fontSize: "13px",
    color: tipo === "erro" ? "#E53935" : tipo === "sucesso" ? "#4CAF50" : C.textSecondary,
    textAlign: "center",
    marginTop: "-8px",
    marginBottom: "4px",
  }),
};

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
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

function KeyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="M21 2l-9.6 9.6" />
      <path d="M15.5 7.5l3 3" />
      <path d="M18 5l2 2" />
    </svg>
  );
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.gray} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function ClienteIcon({ color }) {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function RestauranteIcon({ color }) {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function formatTelefone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 11) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  return value;
}

export default function RegisterScreen({ onNavigateToLogin, onNavigateToPostRegister, onNavigateToPostRegisterRestaurante }) {
  const [tipo, setTipo] = useState("cliente");
  const [hover, setHover] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function handleTelefone(e) {
    setTelefone(formatTelefone(e.target.value));
  }

  async function handleContinuar() {
    if (!nome || !email || !telefone || !senha || !confirmarSenha) {
      setFeedback({ tipo: "erro", msg: "Preencha todos os campos." });
      return;
    }
    if (senha !== confirmarSenha) {
      setFeedback({ tipo: "erro", msg: "As senhas não coincidem." });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch(WEBHOOK_CADASTRO, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, telefone, senha, tipo }),
      });

      if (response.ok) {
        if (tipo === "cliente") {
          onNavigateToPostRegister({ nome, email, telefone, tipo });
        } else {
          onNavigateToPostRegisterRestaurante({ nome, email, telefone, tipo });
        }
      } else {
        setFeedback({ tipo: "erro", msg: "Erro ao cadastrar. Tente novamente." });
      }
    } catch (err) {
      setFeedback({ tipo: "erro", msg: "Não foi possível conectar ao servidor." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.screen}>
      <div style={styles.container}>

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

          <div style={styles.logoArea}>
            <img src={logoImg} alt="Rota do Oriente" style={{ width: 110, marginBottom: 8 }} />
            <div style={styles.brandName}>
              ROTA DO <span style={styles.brandAccent}>ORIENTE</span>
            </div>
          </div>

          <p style={styles.title}>Vamos começar!</p>
          <p style={styles.sub}>Crie sua conta para continuar.</p>

          <div style={styles.form}>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}><UserIcon /></span>
              <input
                style={styles.input}
                type="text"
                placeholder="Nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}><MailIcon /></span>
              <input
                style={styles.input}
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}><PhoneIcon /></span>
              <input
                style={styles.input}
                type="tel"
                placeholder="(XX) XXXXX-XXXX"
                value={telefone}
                onChange={handleTelefone}
                maxLength={16}
              />
            </div>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}><KeyIcon /></span>
              <input
                style={styles.input}
                type={mostrarSenha ? "text" : "password"}
                placeholder="Senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
              <button style={styles.eyeBtn} onClick={() => setMostrarSenha((v) => !v)} tabIndex={-1} type="button">
                <EyeIcon visible={mostrarSenha} />
              </button>
            </div>
            <div style={{
              ...styles.inputWrapper,
              border: `1px solid ${
                confirmarSenha === "" ? C.border : senha === confirmarSenha ? "#2A7A2A" : "#7A2A2A"
              }`,
            }}>
              <span style={styles.inputIcon}><KeyIcon /></span>
              <input
                style={styles.input}
                type={mostrarConfirmar ? "text" : "password"}
                placeholder="Confirmar senha"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
              />
              <button style={styles.eyeBtn} onClick={() => setMostrarConfirmar((v) => !v)} tabIndex={-1} type="button">
                <EyeIcon visible={mostrarConfirmar} />
              </button>
              {confirmarSenha !== "" && (
                <span style={{ marginLeft: 6, display: "flex", alignItems: "center" }}>
                  {senha === confirmarSenha
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  }
                </span>
              )}
            </div>
          </div>

          <p style={styles.youAre}>Você é:</p>
          <div style={styles.typeRow}>
            <div style={styles.typeCard(tipo === "cliente")} onClick={() => setTipo("cliente")}>
              {tipo === "cliente" && <div style={styles.checkBadge}><CheckIcon /></div>}
              <ClienteIcon color={tipo === "cliente" ? C.orange : C.grayDark} />
              <span style={styles.typeLabel}>Cliente</span>
              <span style={styles.typeDesc}>Quero fazer pedidos e saborear</span>
            </div>
            <div style={styles.typeCard(tipo === "restaurante")} onClick={() => setTipo("restaurante")}>
              {tipo === "restaurante" && <div style={styles.checkBadge}><CheckIcon /></div>}
              <RestauranteIcon color={tipo === "restaurante" ? C.orange : C.grayDark} />
              <span style={styles.typeLabel}>Restaurante</span>
              <span style={styles.typeDesc}>Quero vender e alcançar mais clientes</span>
            </div>
          </div>

          {feedback && (
            <p style={styles.feedbackMsg(feedback.tipo)}>{feedback.msg}</p>
          )}

          <button
            style={{ ...styles.btnPrimary, opacity: loading ? 0.6 : hover ? 0.88 : 1, cursor: loading ? "not-allowed" : "pointer" }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={handleContinuar}
            disabled={loading}
          >
            {loading ? "ENVIANDO..." : "CONTINUAR"}
          </button>

          <div style={styles.loginRow}>
            <span style={styles.loginText}>Já tem uma conta?</span>
            <a href="#" style={styles.loginLink} onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }}>
              Fazer login
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}