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

const WEBHOOK_PERFIL = "https://n8n-n8n.yypjz6.easypanel.host/webhook/RO_perfil_cliente";

const CULINARIAS = [
  { id: "japonesa", label: "Japonesa", emoji: "🍣" },
  { id: "chinesa", label: "Chinesa", emoji: "🥟" },
  { id: "coreana", label: "Coreana", emoji: "🍜" },
  { id: "tailandesa", label: "Tailandesa", emoji: "🍛" },
  { id: "vietnamita", label: "Vietnamita", emoji: "🥗" },
  { id: "indiana", label: "Indiana", emoji: "🍲" },
  { id: "filipina", label: "Filipina", emoji: "🍚" },
  { id: "indonésia", label: "Indonésia", emoji: "🥘" },
];

const PREFERENCIAS = [
  { id: "vegetariano", label: "Vegetariano", emoji: "🥬" },
  { id: "vegano", label: "Vegano", emoji: "🌱" },
  { id: "sem_gluten", label: "Sem glúten", emoji: "🌾" },
  { id: "picante", label: "Picante", emoji: "🌶️" },
  { id: "frutos_mar", label: "Frutos do mar", emoji: "🦐" },
  { id: "carne", label: "Carne", emoji: "🥩" },
  { id: "leve", label: "Leve / Saudável", emoji: "🥗" },
  { id: "sobremesas", label: "Sobremesas", emoji: "🧁" },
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
};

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

const ESTADOS_BR = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG",
  "PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"
];

function formatCEP(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export default function PostRegisterCliente({ userData, onFinish }) {
  const [step, setStep] = useState(1);
  const TOTAL_STEPS = 2;

  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);

  const [culinarias, setCulinarias] = useState([]);
  const [preferencias, setPreferencias] = useState([]);

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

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
    if (formatted.replace(/\D/g, "").length === 8) {
      buscarCEP(formatted);
    }
  }

  function toggleCulinaria(id) {
    setCulinarias((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function togglePreferencia(id) {
    setPreferencias((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleStep1() {
    if (!cep || !rua || !numero || !bairro || !cidade || !estado) {
      setFeedback({ tipo: "erro", msg: "Preencha todos os campos obrigatórios." });
      return;
    }
    setFeedback(null);
    setStep(2);
  }

  async function handleFinish() {
    if (culinarias.length === 0) {
      setFeedback({ tipo: "erro", msg: "Selecione ao menos uma culinária." });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      const payload = {
        ...userData,
        endereco: { cep, rua, numero, complemento, bairro, cidade, estado },
        gostos: { culinarias, preferencias },
      };

      const response = await fetch(WEBHOOK_PERFIL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setFeedback({ tipo: "sucesso", msg: "Perfil salvo! Bem-vindo(a) à Rota do Oriente 🎉" });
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

          {/* Progresso */}
          <div style={{ ...styles.progressBar, position: "relative", zIndex: 1 }}>
            <div style={styles.progressTrack}>
              <div style={styles.progressFill(progressPct)} />
            </div>
            <span style={styles.progressLabel}>Etapa {step} de {TOTAL_STEPS}</span>
          </div>

          {/* ── ETAPA 1: ENDEREÇO ── */}
          {step === 1 && (
            <>
              <p style={styles.title}>Onde você está?</p>
              <p style={styles.sub}>Usaremos seu endereço para encontrar os melhores restaurantes perto de você.</p>

              <div style={styles.form}>

                {/* CEP */}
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

                {/* Rua */}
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

                {/* Número + Complemento */}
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

                {/* Bairro */}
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

                {/* Cidade + Estado */}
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

              <button style={styles.btnPrimary} onClick={handleStep1}>
                CONTINUAR
              </button>
            </>
          )}

          {/* ── ETAPA 2: GOSTOS ── */}
          {step === 2 && (
            <>
              <p style={styles.title}>Seus gostos</p>
              <p style={styles.sub}>Selecione o que você mais curte. Quanto mais escolher, mais personalizadas serão suas recomendações.</p>

              <p style={styles.sectionLabel}>Culinárias favoritas</p>
              <div style={styles.tagGrid}>
                {CULINARIAS.map((item) => {
                  const selected = culinarias.includes(item.id);
                  return (
                    <div key={item.id} style={styles.tag(selected)} onClick={() => toggleCulinaria(item.id)}>
                      {selected && (
                        <div style={styles.tagCheck}><SmallCheckIcon /></div>
                      )}
                      <span style={styles.tagEmoji}>{item.emoji}</span>
                      <span style={styles.tagLabel(selected)}>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div style={styles.divider} />
              <p style={styles.sectionLabel}>Preferências alimentares</p>
              <div style={styles.tagGrid}>
                {PREFERENCIAS.map((item) => {
                  const selected = preferencias.includes(item.id);
                  return (
                    <div key={item.id} style={styles.tag(selected)} onClick={() => togglePreferencia(item.id)}>
                      {selected && (
                        <div style={styles.tagCheck}><SmallCheckIcon /></div>
                      )}
                      <span style={styles.tagEmoji}>{item.emoji}</span>
                      <span style={styles.tagLabel(selected)}>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              {feedback && <p style={styles.feedbackMsg(feedback.tipo)}>{feedback.msg}</p>}

              <button
                style={{ ...styles.btnPrimary, opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}
                onClick={handleFinish}
                disabled={loading}
              >
                {loading ? "SALVANDO..." : "CONCLUIR CADASTRO"}
              </button>

              <button style={styles.btnSecondary} onClick={() => { setFeedback(null); setStep(1); }}>
                Voltar
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
