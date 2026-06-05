import { useState, useRef, useEffect } from "react";
import hashIAImg from "./assets/hashIA.png";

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

// ─── Ícones ────────────────────────────────────────────────────────────────────

function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

function DotsMenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={C.textSecondary} stroke="none">
      <circle cx="5" cy="12" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="19" cy="12" r="1.8" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2.2" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" fill={C.white} stroke="none" />
    </svg>
  );
}

// ─── Avatar pequeno (mensagens e header) ───────────────────────────────────────

function BotAvatar() {
  return (
    <div style={{
      width: 36,
      height: 36,
      borderRadius: "50%",
      overflow: "hidden",
      flexShrink: 0,
    }}>
      <img
        src={hashIAImg}
        alt="HashIA"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

// ─── Typing dots ───────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <>
      <style>{`
        @keyframes blink {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.85); }
          40% { opacity: 1; transform: scale(1); }
        }
        .dot-1 { animation: blink 1.2s infinite 0s; }
        .dot-2 { animation: blink 1.2s infinite 0.2s; }
        .dot-3 { animation: blink 1.2s infinite 0.4s; }
      `}</style>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 5,
        padding: "14px 16px",
      }}>
        {["dot-1", "dot-2", "dot-3"].map((cls) => (
          <div
            key={cls}
            className={cls}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: C.textSecondary,
            }}
          />
        ))}
      </div>
    </>
  );
}

// ─── Bolha de mensagem ─────────────────────────────────────────────────────────

// Converte markdown básico em elementos React
function renderMarkdown(text) {
  const lines = text.split("\n");

  function parseInline(line, keyPrefix) {
    const parts = [];
    const regex = /\*\*(.+?)\*\*/g;
    let last = 0, match;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > last) parts.push(line.slice(last, match.index));
      parts.push(<strong key={keyPrefix + match.index}>{match[1]}</strong>);
      last = match.index + match[0].length;
    }
    if (last < line.length) parts.push(line.slice(last));
    return parts;
  }

  return lines.map((line, li) => {
    if (line.trim() === "") return <div key={li} style={{ height: 6 }} />;

    // ### Heading 3
    if (line.startsWith("### ")) {
      return (
        <div key={li} style={{ fontWeight: 700, fontSize: 15, marginTop: 8, marginBottom: 2 }}>
          {parseInline(line.slice(4), li + "-")}
        </div>
      );
    }
    // ## Heading 2
    if (line.startsWith("## ")) {
      return (
        <div key={li} style={{ fontWeight: 700, fontSize: 16, marginTop: 10, marginBottom: 2 }}>
          {parseInline(line.slice(3), li + "-")}
        </div>
      );
    }
    // # Heading 1
    if (line.startsWith("# ")) {
      return (
        <div key={li} style={{ fontWeight: 700, fontSize: 17, marginTop: 10, marginBottom: 4 }}>
          {parseInline(line.slice(2), li + "-")}
        </div>
      );
    }
    // - item de lista
    if (line.startsWith("- ") || line.startsWith("* ")) {
      return (
        <div key={li} style={{ display: "flex", gap: 6, marginBottom: 2 }}>
          <span style={{ color: C.orange, flexShrink: 0 }}>•</span>
          <span>{parseInline(line.slice(2), li + "-")}</span>
        </div>
      );
    }

    return <div key={li}>{parseInline(line, li + "-")}</div>;
  });
}

function Bubble({ msg }) {
  const isUser = msg.role === "user";

  return (
    <div style={{
      display: "flex",
      flexDirection: isUser ? "row-reverse" : "row",
      alignItems: "flex-end",
      gap: 8,
      marginBottom: 12,
    }}>
      {!isUser && <BotAvatar />}

      <div style={{
        maxWidth: "72%",
        display: "flex",
        flexDirection: "column",
        alignItems: isUser ? "flex-end" : "flex-start",
        gap: 4,
      }}>
        <div style={{
          backgroundColor: isUser ? C.orange : C.surface,
          border: isUser ? "none" : `1px solid ${C.border}`,
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          padding: "12px 15px",
          color: C.white,
          fontSize: 14,
          lineHeight: "1.55",
          fontFamily: "'Nunito', sans-serif",
          wordBreak: "break-word",
        }}>
          {isUser ? msg.text : renderMarkdown(msg.text)}
        </div>
        <span style={{ fontSize: 11, color: C.grayDark }}>
          {msg.time}
        </span>
      </div>
    </div>
  );
}

// ─── Sugestões rápidas ─────────────────────────────────────────────────────────

const sugestoes = [
  "🍜 Ramen perto de mim",
  "⭐ Melhor avaliado",
  "💰 Até R$ 50",
  "🌙 Aberto agora",
];

// ─── Componente principal ──────────────────────────────────────────────────────

export default function ChatIA({ onVoltar, usuario, inlineMode = false }) {
  const [mensagens, setMensagens] = useState([]);
  const [input, setInput] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [mostrarBoas, setMostrarBoas] = useState(true);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  function horaAtual() {
    return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens, carregando]);

  // Rola para o fim sempre que a aba do chat for ativada
  useEffect(() => {
    if (inlineMode) {
      setTimeout(() => {
        endRef.current?.scrollIntoView({ behavior: "instant" });
      }, 50);
    }
  }, [inlineMode]);

  async function enviar(texto) {
    const msg = texto || input.trim();
    if (!msg || carregando) return;

    setInput("");
    setMostrarBoas(false);

    const novaMensagem = { role: "user", text: msg, time: horaAtual() };
    const historicoAtual = [...mensagens, novaMensagem];
    setMensagens(historicoAtual);
    setCarregando(true);

    try {
      const response = await fetch("https://n8n-n8n.yypjz6.easypanel.host/webhook/rota_IA", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: usuario?.email || "",
          mensagem: msg,
          historico: historicoAtual.map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });

      const data = await response.json();
      // Aceita { resposta: "..." }, { output: "..." }, { message: "..." } ou string direta
      const resposta =
        data?.resposta ||
        data?.output ||
        data?.message ||
        (typeof data === "string" ? data : null) ||
        "Desculpe, não consegui processar sua mensagem.";

      setMensagens((prev) => [
        ...prev,
        { role: "assistant", text: resposta, time: horaAtual() },
      ]);
    } catch {
      setMensagens((prev) => [
        ...prev,
        { role: "assistant", text: "Ops! Tive um problema de conexão. Tente novamente. 😕", time: horaAtual() },
      ]);
    } finally {
      setCarregando(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      enviar();
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#000",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
    }}>
      <div style={{
        minHeight: "100vh",
        backgroundColor: C.bg,
        fontFamily: "'Nunito', sans-serif",
        color: C.textPrimary,
        width: "100%",
        maxWidth: "390px",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        paddingTop: inlineMode ? "52px" : "0px",
      }}>

        {/* ── Header ── oculto em inlineMode */}
        <div style={{
          display: inlineMode ? "none" : "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "52px 20px 14px",
          borderBottom: `1px solid ${C.border}`,
          backgroundColor: C.bg,
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={onVoltar}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}
            >
              <BackIcon />
            </button>

            {/* Avatar + info */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ position: "relative" }}>
                <BotAvatar />
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: "#4CAF50",
                  border: `2px solid ${C.bg}`,
                }} />
              </div>
              <div>
                <p style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 14,
                  fontWeight: 700,
                  color: C.white,
                  margin: 0,
                  lineHeight: "1.2",
                }}>HashIA</p>
                <p style={{ fontSize: 11, color: "#4CAF50", margin: 0, fontWeight: 600 }}>
                  Online agora
                </p>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
              <ClockIcon />
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
              <DotsMenuIcon />
            </button>
          </div>
        </div>

        {/* ── Área de mensagens ── */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 16px",
          paddingBottom: inlineMode ? "140px" : "100px",
          scrollbarWidth: "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: mostrarBoas ? "center" : "flex-end",
        }}>

          {/* Boas-vindas */}
          {mostrarBoas && (
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingBottom: 16,
              gap: 12,
              textAlign: "center",
            }}>
              {/* Avatar grande */}
              <div style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                overflow: "hidden",
                marginBottom: 4,
              }}>
                <img
                  src={hashIAImg}
                  alt="HashIA"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <p style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: C.white,
                margin: 0,
              }}>
                Olá! 👋
              </p>
              <p style={{
                fontSize: 14,
                color: C.textSecondary,
                margin: 0,
                lineHeight: 1.6,
                maxWidth: 260,
              }}>
                Sou a HashIA, seu guia gastronômico. Como posso te ajudar hoje?
              </p>

              {/* Sugestões */}
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                justifyContent: "center",
                marginTop: 8,
              }}>
                {sugestoes.map((s) => (
                  <button
                    key={s}
                    onClick={() => enviar(s)}
                    style={{
                      backgroundColor: C.surface,
                      border: `1px solid ${C.border}`,
                      borderRadius: 20,
                      padding: "8px 14px",
                      color: C.textSecondary,
                      fontSize: 12,
                      fontFamily: "'Nunito', sans-serif",
                      cursor: "pointer",
                      transition: "border-color 0.2s, color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = C.orange;
                      e.currentTarget.style.color = C.orange;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = C.border;
                      e.currentTarget.style.color = C.textSecondary;
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Mensagens */}
          {mensagens.map((msg, i) => (
            <Bubble key={i} msg={msg} />
          ))}

          {/* Digitando */}
          {carregando && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginBottom: 12 }}>
              <BotAvatar />
              <div style={{
                backgroundColor: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: "18px 18px 18px 4px",
              }}>
                <TypingDots />
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* ── Input bar ── */}
        <div style={{
          position: inlineMode ? "fixed" : "sticky",
          bottom: inlineMode ? "70px" : 0,
          left: inlineMode ? "50%" : "auto",
          transform: inlineMode ? "translateX(-50%)" : "none",
          width: inlineMode ? "min(100%, 390px)" : "auto",
          maxWidth: "390px",
          boxSizing: "border-box",
          backgroundColor: C.bg,
          borderTop: `1px solid ${C.border}`,
          padding: "12px 16px 12px",
          zIndex: 99,
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}>
            <div style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              backgroundColor: C.surface,
              border: `1px solid ${C.border}`,
              borderRadius: 24,
              padding: "10px 16px",
              gap: 8,
            }}>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Digite sua mensagem..."
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: C.textPrimary,
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: 14,
                }}
              />
            </div>

            <button
              onClick={() => enviar()}
              disabled={!input.trim() || carregando}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                backgroundColor: input.trim() && !carregando ? C.orange : C.surface,
                border: `1px solid ${input.trim() && !carregando ? C.orange : C.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: input.trim() && !carregando ? "pointer" : "default",
                flexShrink: 0,
                transition: "background 0.2s, border-color 0.2s",
              }}
            >
              <SendIcon />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}