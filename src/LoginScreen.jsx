import { useState } from "react";
import logoImg from "./assets/logo_rota_do_oriente_branca.png";
import bambooImg from "./assets/bamboo_image.png";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Nunito:wght@400;500;600&display=swap";
document.head.appendChild(fontLink);

const WEBHOOK_LOGIN = "https://n8n-n8n.yypjz6.easypanel.host/webhook/RO_login";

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

const styles = {
  screen: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: C.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Nunito', sans-serif",
    padding: "0",
    boxSizing: "border-box",
  },
  container: {
    width: "100%",
    maxWidth: "390px",
    minHeight: "100vh",
    backgroundColor: C.bg,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px clamp(16px, 8vw, 32px) 48px",
    position: "relative",
    overflow: "hidden",
    boxSizing: "border-box",
  },
  logoArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "36px",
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
  welcome: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "22px",
    fontWeight: "700",
    color: C.orange,
    margin: "0 0 4px",
    alignSelf: "flex-start",
  },
  sub: {
    fontSize: "14px",
    color: C.textSecondary,
    margin: "0 0 28px",
    alignSelf: "flex-start",
  },
  form: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "8px",
  },
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    padding: "13px 16px",
    boxSizing: "border-box",
  },
  inputIcon: {
    color: C.grayDark,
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
    fontSize: "14px",
    width: "100%",
    minWidth: 0,
  },
  eyeIcon: {
    color: C.grayDark,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    marginLeft: "auto",
    flexShrink: 0,
  },
  forgot: {
    alignSelf: "flex-end",
    fontSize: "12px",
    color: C.gray,
    cursor: "pointer",
    marginTop: "-4px",
    marginBottom: "8px",
    textDecoration: "none",
    fontFamily: "'Nunito', sans-serif",
  },
  btnPrimary: {
    width: "100%",
    padding: "15px",
    background: C.orange,
    border: "none",
    borderRadius: "12px",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "700",
    letterSpacing: "2.5px",
    color: C.white,
    cursor: "pointer",
    marginBottom: "10px",
    transition: "opacity 0.2s, transform 0.1s",
    position: "relative",
    zIndex: 1,
    boxSizing: "border-box",
  },
  btnOutline: {
    width: "100%",
    padding: "14px",
    background: "transparent",
    border: `1.5px solid ${C.orange}`,
    borderRadius: "12px",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "13px",
    fontWeight: "700",
    letterSpacing: "2.5px",
    color: C.orange,
    cursor: "pointer",
    marginBottom: "0px",
    transition: "background 0.2s",
    position: "relative",
    zIndex: 1,
    boxSizing: "border-box",
  },
  feedbackMsg: (tipo) => ({
    fontSize: "13px",
    color: tipo === "erro" ? "#E53935" : "#4CAF50",
    textAlign: "center",
    marginBottom: "10px",
    width: "100%",
  }),
};

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeIcon({ open }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

export default function LoginScreen({ onNavigateToRegister, onLoginSucesso }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [btnPrimaryHover, setBtnPrimaryHover] = useState(false);
  const [btnOutlineHover, setBtnOutlineHover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleEntrar() {
    if (!email || !senha) {
      setFeedback({ tipo: "erro", msg: "Preencha e-mail e senha." });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch(WEBHOOK_LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();
      const payload = Array.isArray(data) ? data[0] : data;

      if (payload.sucesso) {
        setFeedback({ tipo: "sucesso", msg: "Login realizado! Entrando..." });
        setTimeout(() => onLoginSucesso(payload), 1500);
      } else {
        setFeedback({ tipo: "erro", msg: payload.mensagem || "E-mail ou senha inválidos." });
      }
    } catch (err) {
      setFeedback({ tipo: "erro", msg: "Conta não encontrada ou senha inválida." });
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
            <img src={logoImg} alt="Rota do Oriente" style={{ width: 130, marginBottom: 8 }} />
            <div style={styles.brandName}>
              ROTA DO <span style={styles.brandAccent}>ORIENTE</span>
            </div>
          </div>

          <p style={styles.welcome}>Bem-vindo!</p>
          <p style={styles.sub}>Entre na sua conta para continuar.</p>

          <div style={styles.form}>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}><UserIcon /></span>
              <input
                style={styles.input}
                type="text"
                placeholder="E-mail ou telefone"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}><LockIcon /></span>
              <input
                style={styles.input}
                type={showPassword ? "text" : "password"}
                placeholder="Senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEntrar()}
              />
              <span style={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                <EyeIcon open={showPassword} />
              </span>
            </div>
          </div>

          <a href="#" style={styles.forgot}></a>

          {feedback && (
            <p style={styles.feedbackMsg(feedback.tipo)}>{feedback.msg}</p>
          )}

          <button
            style={{
              ...styles.btnPrimary,
              opacity: loading ? 0.6 : btnPrimaryHover ? 0.88 : 1,
              transform: btnPrimaryHover ? "scale(0.99)" : "scale(1)",
              cursor: loading ? "not-allowed" : "pointer",
            }}
            onMouseEnter={() => setBtnPrimaryHover(true)}
            onMouseLeave={() => setBtnPrimaryHover(false)}
            onClick={handleEntrar}
            disabled={loading}
          >
            {loading ? "ENTRANDO..." : "ENTRAR"}
          </button>

          <button
            style={{
              ...styles.btnOutline,
              background: btnOutlineHover ? "rgba(212,71,42,0.08)" : "transparent",
            }}
            onMouseEnter={() => setBtnOutlineHover(true)}
            onMouseLeave={() => setBtnOutlineHover(false)}
            onClick={onNavigateToRegister}
          >
            CRIAR CONTA
          </button>

        </div>
      </div>
    </div>
  );
}