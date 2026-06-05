import { useState } from "react";
import gradienteRestaurante from "./assets/gradiente_restaurante.png";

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
  green: "#4CAF50",
};

const avaliacoesMock = [
  { id: 1,  nome: "João Silva",      inicial: "J", cor: "#D4472A", estrelas: 5, texto: "Melhor sushi que já comi! Peças frescas e atendimento impecável.", quando: "Hoje" },
  { id: 2,  nome: "Mariana Costa",   inicial: "M", cor: "#1976D2", estrelas: 4, texto: "Ambiente incrível e comida deliciosa! Voltarei com certeza.", quando: "Ontem" },
  { id: 3,  nome: "Lucas Ferreira",  inicial: "L", cor: "#388E3C", estrelas: 5, texto: "Experiência perfeita do início ao fim. Super recomendo!", quando: "2 dias atrás" },
  { id: 4,  nome: "Ana Beatriz",     inicial: "A", cor: "#8E24AA", estrelas: 4, texto: "Atendimento muito atencioso e pratos bem apresentados. Gostei bastante!", quando: "3 dias atrás" },
  { id: 5,  nome: "Carlos Eduardo",  inicial: "C", cor: "#E64A19", estrelas: 3, texto: "Comida boa, mas o tempo de espera foi um pouco longo. Vale a visita.", quando: "4 dias atrás" },
  { id: 6,  nome: "Fernanda Lopes",  inicial: "F", cor: "#00897B", estrelas: 5, texto: "Simplesmente incrível! Cada detalhe foi pensado com cuidado. Voltarei sempre.", quando: "5 dias atrás" },
  { id: 7,  nome: "Rafael Mendes",   inicial: "R", cor: "#F4511E", estrelas: 4, texto: "Ótimas opções no cardápio e preços justos. Recomendo o combinado especial.", quando: "6 dias atrás" },
  { id: 8,  nome: "Juliana Ramos",   inicial: "J", cor: "#3949AB", estrelas: 5, texto: "Fui com minha família e todos adoraram. Ambiente aconchegante e comida fresquíssima.", quando: "1 sem. atrás" },
  { id: 9,  nome: "Pedro Alves",     inicial: "P", cor: "#6D4C41", estrelas: 2, texto: "Esperava mais pela reputação do lugar. O peixe estava um pouco sem tempero.", quando: "1 sem. atrás" },
  { id: 10, nome: "Tatiane Souza",   inicial: "T", cor: "#00ACC1", estrelas: 5, texto: "Melhor experiência gastronômica que tive em Sorocaba. Parabéns à equipe!", quando: "2 sem. atrás" },
  { id: 11, nome: "Bruno Oliveira",  inicial: "B", cor: "#43A047", estrelas: 4, texto: "Sushi de qualidade e sashimi fresquíssimo. Só achei o ambiente um pouco barulhento.", quando: "2 sem. atrás" },
  { id: 12, nome: "Camila Freitas",  inicial: "C", cor: "#D81B60", estrelas: 5, texto: "Pedi delivery e chegou rápido, embalado com cuidado e muito gostoso!", quando: "3 sem. atrás" },
];

const detalhesData = {
  mesAtual: {
    label: "Maio 2025",
    media: 4.3,
    total: 12,
    visualizacoes: 267,
    distribuicao: { 5: 7, 4: 3, 3: 1, 2: 1, 1: 0 },
  },
  mesPassado: {
    label: "Abril 2025",
    media: 3.8,
    total: 9,
    visualizacoes: 198,
    distribuicao: { 5: 3, 4: 3, 3: 2, 2: 1, 1: 0 },
  },
};

function parseJSON(val, fallback = []) {
  if (Array.isArray(val)) return val;
  if (!val || typeof val !== "string") return fallback;
  const trimmed = val.trim();
  if (!trimmed || trimmed === "null" || trimmed === "undefined") return fallback;
  try {
    const parsed = JSON.parse(trimmed);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

const DIAS_LABEL = {
  seg: "Seg", ter: "Ter", qua: "Qua",
  qui: "Qui", sex: "Sex", sab: "Sáb", dom: "Dom",
};

const DIAS_ORDEM = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];

const MODALIDADE_LABEL = {
  delivery: "Delivery",
  presencial: "Presencial",
  retirada: "Retirada",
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

function StarIcon({ size = 14, filled = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? C.orange : "none"} stroke={C.orange} strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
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

function DrawerUserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function DrawerSettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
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

function ProfileNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.orange : C.grayDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconCulinaria() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}

function IconHorario() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function IconDias() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function IconModalidade() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="2" />
      <path d="M16 8h4l3 5v3h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function IconEndereco() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function IconTelefone() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.43 2 2 0 0 1 3.55 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function TagPill({ label }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      backgroundColor: C.orange + "20",
      border: "1px solid " + C.orange + "55",
      borderRadius: "20px",
      fontSize: "11px",
      color: C.orange,
      fontWeight: "600",
      fontFamily: "'Nunito', sans-serif",
      textTransform: "capitalize",
    }}>
      {label}
    </span>
  );
}

function DiaPill({ label, ativo }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "34px",
      height: "28px",
      backgroundColor: ativo ? C.orange : C.surface2,
      border: "1px solid " + (ativo ? C.orange : C.border),
      borderRadius: "8px",
      fontSize: "10px",
      fontWeight: "700",
      color: ativo ? C.white : C.grayDark,
      fontFamily: "'Poppins', sans-serif",
    }}>
      {label}
    </span>
  );
}

function LinhaInfo({ icon, label, children }) {
  return (
    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
      <div style={{
        width: "32px",
        height: "32px",
        borderRadius: "9px",
        backgroundColor: C.orange + "18",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginTop: "1px",
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: "10px", color: C.grayDark, margin: "0 0 5px", fontFamily: "'Nunito', sans-serif", textTransform: "uppercase", letterSpacing: "0.6px" }}>
          {label}
        </p>
        {children}
      </div>
    </div>
  );
}

function SobreRestaurante({ usuario }) {
  const [aberto, setAberto] = useState(false);

  const culinarias  = parseJSON(usuario?.culinaria_do_restaurante);
  const modalidades = parseJSON(usuario?.modalidade_entrega_restaurante);
  const diasAbertos = parseJSON(usuario?.dias_funcionamento_restaurante);

  const abertura   = usuario?.horario_abertura_restaurante || "";
  const fechamento = usuario?.horario_fechamento_restaurante || "";
  const instagram  = usuario?.site_ou_instagram_restaurante || "";
  const telefone   = usuario?.telefone || "";

  const rua         = usuario?.rua || "";
  const numero      = usuario?.numero || "";
  const complemento = usuario?.complemento || "";
  const bairro      = usuario?.bairro || "";
  const cidade      = usuario?.cidade || "";
  const estado      = usuario?.estado || "";
  const cep         = usuario?.cep || "";

  const enderecoLinha1 = [rua, numero].filter(Boolean).join(", ");
  const enderecoLinha2 = [complemento, bairro].filter(Boolean).join(" – ");
  const enderecoLinha3 = [cidade && estado ? `${cidade} – ${estado}` : cidade || estado, cep].filter(Boolean).join(", ");

  const temAlgo = culinarias.length || modalidades.length || diasAbertos.length || abertura || instagram || telefone || rua;
  if (!temAlgo) return null;

  const instagramFormatado = instagram
    ? instagram.startsWith("@") ? instagram : `@${instagram}`
    : "";

  return (
    <div style={{ padding: "0 20px", marginBottom: "28px" }}>
      <div style={{
        backgroundColor: C.surface,
        border: "1px solid " + C.border,
        borderRadius: "16px",
        overflow: "hidden",
      }}>

        {/* Cabeçalho clicável */}
        <div
          onClick={() => setAberto((v) => !v)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 18px",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <span style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "16px",
            fontWeight: "700",
            color: C.white,
          }}>
            Sobre o restaurante
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{
              fontSize: "11px",
              color: C.gray,
              backgroundColor: C.surface2,
              border: "1px solid " + C.border,
              borderRadius: "20px",
              padding: "2px 10px",
            }}>
              {aberto ? "Fechar" : "Ver mais"}
            </span>
            <svg
              width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke={C.grayDark} strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round"
              style={{
                transform: aberto ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.28s ease",
                flexShrink: 0,
              }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

        {/* Corpo expansível */}
        <div style={{
          overflow: "hidden",
          maxHeight: aberto ? "800px" : "0px",
          opacity: aberto ? 1 : 0,
          transition: "max-height 0.38s cubic-bezier(.4,0,.2,1), opacity 0.28s ease",
        }}>
          <div style={{ padding: "4px 16px 16px" }}>

            {culinarias.length > 0 && (
              <LinhaInfo icon={<IconCulinaria />} label="Culinária">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {culinarias.map((c) => <TagPill key={c} label={c} />)}
                </div>
              </LinhaInfo>
            )}

            {(abertura || fechamento) && (
              <LinhaInfo icon={<IconHorario />} label="Horário de funcionamento">
                <p style={{ fontSize: "13px", color: C.white, margin: 0, fontFamily: "'Nunito', sans-serif", fontWeight: "600" }}>
                  {abertura && fechamento ? `${abertura} – ${fechamento}` : abertura || fechamento}
                </p>
              </LinhaInfo>
            )}

            {diasAbertos.length > 0 && (
              <LinhaInfo icon={<IconDias />} label="Dias de funcionamento">
                <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                  {DIAS_ORDEM.map((d) => (
                    <DiaPill key={d} label={DIAS_LABEL[d]} ativo={diasAbertos.includes(d)} />
                  ))}
                </div>
              </LinhaInfo>
            )}

            {modalidades.length > 0 && (
              <LinhaInfo icon={<IconModalidade />} label="Modalidade de entrega">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {modalidades.map((m) => <TagPill key={m} label={MODALIDADE_LABEL[m] || m} />)}
                </div>
              </LinhaInfo>
            )}

            {telefone && (
              <LinhaInfo icon={<IconTelefone />} label="Telefone">
                <p style={{ fontSize: "13px", color: C.white, margin: 0, fontFamily: "'Nunito', sans-serif", fontWeight: "600" }}>
                  {telefone}
                </p>
              </LinhaInfo>
            )}

            {rua && (
              <LinhaInfo icon={<IconEndereco />} label="Endereço">
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  {enderecoLinha1 && <p style={{ fontSize: "13px", color: C.white, margin: 0, fontFamily: "'Nunito', sans-serif", fontWeight: "600" }}>{enderecoLinha1}</p>}
                  {enderecoLinha2 && <p style={{ fontSize: "12px", color: C.textSecondary, margin: 0, fontFamily: "'Nunito', sans-serif" }}>{enderecoLinha2}</p>}
                  {enderecoLinha3 && <p style={{ fontSize: "12px", color: C.textSecondary, margin: 0, fontFamily: "'Nunito', sans-serif" }}>{enderecoLinha3}</p>}
                </div>
              </LinhaInfo>
            )}

            {instagramFormatado && (
              <LinhaInfo icon={<IconInstagram />} label="Instagram / Site">
                <p style={{ fontSize: "13px", color: C.orange, margin: 0, fontFamily: "'Nunito', sans-serif", fontWeight: "600" }}>
                  {instagramFormatado}
                </p>
              </LinhaInfo>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

const drawerItens = [
  { label: "Meu perfil",    Icon: DrawerUserIcon,     acao: "perfil" },
];

function Estrelas({ quantidade }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} filled={i <= quantidade} />
      ))}
    </div>
  );
}

function AcaoRapida({ icon, label, onClick }) {
  return (
    <div onClick={onClick} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", cursor: "pointer", flex: "1", minWidth: 0 }}>
      <div style={{ width: "52px", height: "52px", backgroundColor: C.surface2, border: "1px solid " + C.border, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {icon}
      </div>
      <span style={{ fontSize: "11px", color: C.textSecondary, textAlign: "center", lineHeight: "1.3", fontFamily: "'Nunito', sans-serif" }}>
        {label}
      </span>
    </div>
  );
}

function CardAvaliacao({ av }) {
  const [expandido, setExpandido] = useState(false);
  const [respondendo, setRespondendo] = useState(false);
  const [resposta, setResposta] = useState("");
  const [respostaSalva, setRespostaSalva] = useState("");

  function salvarResposta() {
    if (resposta.trim()) setRespostaSalva(resposta.trim());
    setRespondendo(false);
  }

  function excluirResposta() {
    setRespostaSalva("");
    setResposta("");
  }

  return (
    <div style={{ backgroundColor: C.surface, border: "1px solid " + C.border, borderRadius: "14px", padding: "14px", marginBottom: "10px" }}>
      <div onClick={() => setExpandido((v) => !v)} style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: av.cor + "22", border: "1.5px solid " + av.cor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "'Poppins', sans-serif", fontSize: "15px", fontWeight: "700", color: av.cor }}>
          {av.inicial}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "700", color: C.white, margin: 0 }}>{av.nome}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
              <span style={{ fontSize: "11px", color: C.textSecondary }}>{av.quando}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.grayDark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: expandido ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.22s ease", flexShrink: 0 }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <Estrelas quantidade={av.estrelas} />
        </div>
      </div>

      <div style={{ overflow: "hidden", maxHeight: expandido ? "600px" : "0px", opacity: expandido ? 1 : 0, transition: "max-height 0.35s ease, opacity 0.25s ease" }}>
        <p style={{ fontSize: "12px", color: C.textSecondary, margin: "10px 0 12px", lineHeight: "1.5", paddingLeft: "50px" }}>
          {av.texto}
        </p>

        {respostaSalva && !respondendo && (
          <div style={{ marginLeft: "50px", backgroundColor: C.orange + "18", border: "1px solid " + C.orange + "44", borderRadius: "10px", padding: "10px 12px", marginBottom: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: C.orange }}>Sua resposta</span>
              <div style={{ display: "flex", gap: "10px" }}>
                <span onClick={() => { setResposta(respostaSalva); setRespondendo(true); }} style={{ fontSize: "11px", color: C.textSecondary, cursor: "pointer" }}>Editar</span>
                <span onClick={excluirResposta} style={{ fontSize: "11px", color: "#E53935", cursor: "pointer" }}>Excluir</span>
              </div>
            </div>
            <p style={{ fontSize: "12px", color: C.textSecondary, margin: 0, lineHeight: "1.5" }}>{respostaSalva}</p>
          </div>
        )}

        {respondendo && (
          <div style={{ marginLeft: "50px", marginBottom: "10px" }}>
            <textarea
              value={resposta}
              onChange={(e) => setResposta(e.target.value)}
              placeholder="Escreva sua resposta..."
              rows={3}
              style={{ width: "100%", backgroundColor: C.surface2, border: "1px solid " + C.border, borderRadius: "10px", padding: "10px", fontSize: "12px", color: C.white, resize: "none", outline: "none", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", lineHeight: "1.5" }}
            />
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => { setRespondendo(false); setResposta(respostaSalva); }} style={{ padding: "6px 14px", backgroundColor: "transparent", border: "1px solid " + C.border, borderRadius: "8px", color: C.textSecondary, fontSize: "12px", cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                Cancelar
              </button>
              <button onClick={salvarResposta} style={{ padding: "6px 14px", backgroundColor: C.orange, border: "none", borderRadius: "8px", color: C.white, fontSize: "12px", fontWeight: "700", cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                Salvar
              </button>
            </div>
          </div>
        )}

        {!respondendo && !respostaSalva && (
          <div style={{ paddingLeft: "50px" }}>
            <button onClick={() => setRespondendo(true)} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", backgroundColor: "transparent", border: "1px solid " + C.orange + "66", borderRadius: "8px", color: C.orange, fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Responder
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ModalAvaliacoes({ onFechar }) {
  const media = (avaliacoesMock.reduce((acc, av) => acc + av.estrelas, 0) / avaliacoesMock.length).toFixed(1);
  return (
    <>
      <div onClick={onFechar} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.72)", zIndex: 400 }} />
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "390px", height: "88vh", backgroundColor: C.bg, borderRadius: "20px 20px 0 0", zIndex: 500, display: "flex", flexDirection: "column", overflow: "hidden", border: "1px solid " + C.border, borderBottom: "none" }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px", flexShrink: 0 }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: C.border }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px 16px", borderBottom: "1px solid " + C.border, flexShrink: 0 }}>
          <div>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 17, fontWeight: 700, color: C.white, margin: "0 0 3px" }}>Avaliações</p>
            <p style={{ fontSize: 12, color: C.textSecondary, margin: 0 }}>{avaliacoesMock.length} avaliações recebidas</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 30, fontWeight: 700, color: C.white, lineHeight: 1 }}>{media}</span>
            <Estrelas quantidade={Math.round(parseFloat(media))} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 20px 32px" }}>
          {avaliacoesMock.map((av) => <CardAvaliacao key={av.id} av={av} />)}
        </div>
      </div>
    </>
  );
}

function BarraEstrela({ estrela, qtdAtual, qtdPassado, maxVal }) {
  const pctAtual   = maxVal > 0 ? (qtdAtual  / maxVal) * 100 : 0;
  const pctPassado = maxVal > 0 ? (qtdPassado / maxVal) * 100 : 0;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "3px", width: "28px", flexShrink: 0 }}>
        <span style={{ fontSize: "12px", color: C.textSecondary, fontFamily: "'Poppins', sans-serif" }}>{estrela}</span>
        <StarIcon size={11} filled />
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
        <div style={{ position: "relative", height: "8px", backgroundColor: C.surface2, borderRadius: "4px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: pctAtual + "%", backgroundColor: C.orange, borderRadius: "4px", transition: "width 0.6s ease" }} />
        </div>
        <div style={{ position: "relative", height: "8px", backgroundColor: C.surface2, borderRadius: "4px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: pctPassado + "%", backgroundColor: "#555555", borderRadius: "4px", transition: "width 0.6s ease" }} />
        </div>
      </div>
      <div style={{ width: "32px", flexShrink: 0, textAlign: "right" }}>
        <span style={{ fontSize: "12px", color: C.white, fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>{qtdAtual}</span>
        <span style={{ fontSize: "11px", color: C.grayDark, fontFamily: "'Nunito', sans-serif" }}> / {qtdPassado}</span>
      </div>
    </div>
  );
}

function DeltaBadge({ atual, passado, unidade = "" }) {
  const diff = atual - passado;
  const subiu = diff >= 0;
  const cor = subiu ? "#4CAF50" : "#E53935";
  const seta = subiu ? "↑" : "↓";
  return (
    <span style={{ fontSize: "11px", color: cor, fontWeight: "700", marginLeft: "6px" }}>
      {seta} {Math.abs(diff).toFixed(unidade === "%" ? 1 : 0)}{unidade}
    </span>
  );
}

function ModalDetalhes({ onFechar }) {
  const { mesAtual, mesPassado } = detalhesData;
  const maxVal = Math.max(
    ...Object.values(mesAtual.distribuicao),
    ...Object.values(mesPassado.distribuicao)
  );

  return (
    <>
      <div onClick={onFechar} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.75)", zIndex: 400 }} />
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "390px", height: "82vh", backgroundColor: C.bg, borderRadius: "20px 20px 0 0", zIndex: 500, display: "flex", flexDirection: "column", overflow: "hidden", border: "1px solid " + C.border, borderBottom: "none" }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 4px", flexShrink: 0 }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: C.border }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px 16px", borderBottom: "1px solid " + C.border, flexShrink: 0 }}>
          <div>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 17, fontWeight: 700, color: C.white, margin: "0 0 2px" }}>Desempenho do mês</p>
            <p style={{ fontSize: 12, color: C.textSecondary, margin: 0 }}>{mesAtual.label} vs {mesPassado.label}</p>
          </div>
          <button onClick={onFechar} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px 36px" }}>
          <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
            {[
              { label: "Nota média",    atual: mesAtual.media,         passado: mesPassado.media,         fmt: (v) => v.toFixed(1), unidade: "" },
              { label: "Avaliações",    atual: mesAtual.total,         passado: mesPassado.total,         fmt: (v) => v,            unidade: "" },
              { label: "Visualizações", atual: mesAtual.visualizacoes, passado: mesPassado.visualizacoes, fmt: (v) => v,            unidade: "" },
            ].map(({ label, atual, passado, fmt, unidade }) => (
              <div key={label} style={{ flex: 1, backgroundColor: C.surface, border: "1px solid " + C.border, borderRadius: "14px", padding: "12px 10px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "10px", color: C.textSecondary, fontFamily: "'Nunito', sans-serif" }}>{label}</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "20px", fontWeight: "700", color: C.white, lineHeight: 1 }}>{fmt(atual)}</span>
                <DeltaBadge atual={atual} passado={passado} unidade={unidade} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "16px", marginBottom: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "12px", height: "6px", borderRadius: "3px", backgroundColor: C.orange }} />
              <span style={{ fontSize: "11px", color: C.textSecondary }}>{mesAtual.label}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "12px", height: "6px", borderRadius: "3px", backgroundColor: "#555555" }} />
              <span style={{ fontSize: "11px", color: C.textSecondary }}>{mesPassado.label}</span>
            </div>
          </div>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: "700", color: C.white, margin: "0 0 14px" }}>
            Distribuição de estrelas
          </p>
          {[5, 4, 3, 2, 1].map((estrela) => (
            <BarraEstrela key={estrela} estrela={estrela} qtdAtual={mesAtual.distribuicao[estrela]} qtdPassado={mesPassado.distribuicao[estrela]} maxVal={maxVal} />
          ))}
          <p style={{ fontSize: "11px", color: C.grayDark, margin: "18px 0 0", lineHeight: "1.5", textAlign: "center" }}>
            Coluna laranja = mês atual · cinza = mês passado
          </p>
        </div>
      </div>
    </>
  );
}

function PerfilRestaurante({ usuario, onAbrirModal, onAbrirDrawer }) {
  const nomeRestaurante = usuario?.nome_do_restaurante || usuario?.nome || "Meu Restaurante";
  const cidade          = usuario?.cidade || "";
  const estado          = usuario?.estado || "";
  const telefone        = usuario?.telefone || "";
  const inicial         = nomeRestaurante.charAt(0).toUpperCase();
  const localizacao     = [cidade, estado].filter(Boolean).join(", ") || "";

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "52px 20px 16px", position: "relative", zIndex: 1 }}>
        <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center" }} onClick={onAbrirDrawer}>
          <MenuIcon />
        </button>
        <div style={{ textAlign: "center", flex: 1 }}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "22px", fontWeight: "700", color: C.white, margin: 0 }}>Meu perfil</p>
          <p style={{ fontSize: "12px", color: C.textSecondary, margin: "2px 0 0" }}>Seu espaço, sua identidade.</p>
        </div>
        <div style={{ width: 22 }} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "0 20px 20px", position: "relative", zIndex: 1 }}>
        <div style={{ width: "76px", height: "76px", borderRadius: "50%", backgroundColor: C.surface2, border: "2.5px solid " + C.orange, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: "700", fontFamily: "'Poppins', sans-serif", color: C.orange, userSelect: "none", flexShrink: 0 }}>
          {inicial}
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "18px", fontWeight: "700", color: C.white, margin: "0 0 4px" }}>{nomeRestaurante}</p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "4px", backgroundColor: C.surface2, border: "1px solid " + C.border, borderRadius: "20px", padding: "3px 10px", fontSize: "11px", color: C.textSecondary, marginBottom: "6px" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Restaurante
          </div>
          {localizacao && (
            <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: C.textSecondary, marginBottom: "3px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span>{localizacao}</span>
            </div>
          )}
          {telefone && (
            <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: C.textSecondary }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.43 2 2 0 0 1 3.55 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{telefone}</span>
            </div>
          )}
        </div>
      </div>

      <div style={{ margin: "0 20px 24px", backgroundColor: C.surface, border: "1px solid " + C.border, borderRadius: "16px", padding: "16px 0", display: "flex" }}>
        {[
          { value: "4.3", label: "Avaliação média" },
          { value: "12",  label: "Avaliações"      },
          { value: "267", label: "Visualizações"   },
        ].map(({ value, label }, i, arr) => (
          <div key={label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", position: "relative" }}>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "20px", fontWeight: "700", color: C.white }}>{value}</span>
            <span style={{ fontSize: "10px", color: C.textSecondary, textAlign: "center", lineHeight: "1.3" }}>{label}</span>
            {i < arr.length - 1 && <div style={{ position: "absolute", right: 0, top: "10%", height: "80%", width: "1px", backgroundColor: C.border }} />}
          </div>
        ))}
      </div>

      <div style={{ padding: "0 20px", marginBottom: "28px" }}>
        <div style={{ marginBottom: "14px" }}>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "16px", fontWeight: "700", color: C.white }}>Ações rápidas</span>
        </div>
        <div style={{ display: "flex", gap: "8px", justifyContent: "flex-start" }}>
          <AcaoRapida icon={<MessageIcon />} label="Avaliações" onClick={onAbrirModal} />
        </div>
      </div>

      <SobreRestaurante usuario={usuario} />

      <div style={{ padding: "0 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "16px", fontWeight: "700", color: C.white }}>Avaliações recentes</span>
          <span onClick={onAbrirModal} style={{ fontSize: "13px", color: C.orange, cursor: "pointer", fontWeight: "600" }}>Ver todas</span>
        </div>
        {avaliacoesMock.slice(0, 3).map((av) => <CardAvaliacao key={av.id} av={av} />)}
      </div>
    </div>
  );
}

export default function HomeRestaurante({ usuario, onSair }) {
  const [drawerAberto,   setDrawerAberto]   = useState(false);
  const [navAtiva,       setNavAtiva]       = useState("inicio");
  const [modalAberta,    setModalAberta]    = useState(false);
  const [detalhesAberto, setDetalhesAberto] = useState(false);

  const nomeRestaurante = usuario?.nome_do_restaurante || usuario?.nome || "Meu Restaurante";
  const email           = usuario?.email || "";
  const cidade          = usuario?.cidade || "Sorocaba, SP";
  const inicial         = nomeRestaurante.charAt(0).toUpperCase();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#000", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
      <div style={{ minHeight: "100vh", backgroundColor: C.bg, fontFamily: "'Nunito', sans-serif", color: C.textPrimary, width: "100%", maxWidth: "390px", paddingBottom: "80px", position: "relative", overflowX: "clip" }}>

        {modalAberta    && <ModalAvaliacoes onFechar={() => setModalAberta(false)} />}
        {detalhesAberto && <ModalDetalhes   onFechar={() => setDetalhesAberto(false)} />}

        {drawerAberto && (
          <div onClick={() => setDrawerAberto(false)} style={{ position: "absolute", inset: 0, minHeight: "100vh", backgroundColor: "rgba(0,0,0,0.65)", zIndex: 200 }} />
        )}

        <div style={{ position: "fixed", top: 0, left: "50%", marginLeft: "-195px", height: "100vh", width: "260px", backgroundColor: C.surface, borderRight: "1px solid " + C.border, zIndex: 300, display: "flex", flexDirection: "column", transform: drawerAberto ? "translateX(0)" : "translateX(-260px)", transition: "transform 0.28s cubic-bezier(.4,0,.2,1)" }}>
          <div style={{ backgroundColor: C.bg, padding: "48px 20px 20px", borderBottom: "1px solid " + C.border, flexShrink: 0 }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: C.orange + "22", border: "2px solid " + C.orange, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: C.orange, marginBottom: 12, fontFamily: "'Poppins', sans-serif" }}>
              {inicial}
            </div>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: C.white, margin: "0 0 2px" }}>{nomeRestaurante}</p>
            <p style={{ fontSize: 12, color: C.textSecondary, margin: 0 }}>{email}</p>
          </div>
          <nav style={{ flex: 1, padding: "12px 0", overflowY: "auto" }}>
            {drawerItens.map(({ label, Icon, acao }) => (
              <button key={label} onClick={() => { if (acao) setNavAtiva(acao); setDrawerAberto(false); }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 20px", background: "none", border: "none", width: "100%", textAlign: "left", color: C.textSecondary, fontSize: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                <Icon /> {label}
              </button>
            ))}
          </nav>
          <div style={{ borderTop: "1px solid " + C.border, padding: "12px 0 32px", flexShrink: 0 }}>
            <button onClick={onSair} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 20px", background: "none", border: "none", width: "100%", textAlign: "left", color: C.orange, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
              <LogoutIcon /> Sair da conta
            </button>
          </div>
        </div>

        {/* ── ABA PERFIL ── */}
        <div style={{ display: navAtiva === "perfil" ? "block" : "none" }}>
          <PerfilRestaurante usuario={usuario} onAbrirModal={() => setModalAberta(true)} onAbrirDrawer={() => setDrawerAberto(true)} />
        </div>

        {/* ── ABA INÍCIO ── */}
        <div style={{ display: navAtiva === "inicio" ? "block" : "none" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "52px 20px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button onClick={() => setDrawerAberto(true)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
                <MenuIcon />
              </button>
              <div>
                <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: "600", color: C.white, margin: 0, lineHeight: "1.2" }}>{nomeRestaurante}</p>
                <p style={{ fontSize: "12px", color: C.textSecondary, margin: 0 }}>{cidade}</p>
              </div>
            </div>
          </div>

          <div style={{ padding: "8px 20px 0" }}>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "22px", fontWeight: "700", color: C.white, margin: "0 0 4px" }}>
              Olá, {nomeRestaurante}! 👋
            </p>
            <p style={{ fontSize: "13px", color: C.textSecondary, margin: "0 0 20px" }}>
              Aqui está o desempenho do seu restaurante e tudo que você precisa saber hoje.
            </p>
          </div>

          <div style={{ padding: "0 20px", marginBottom: "24px" }}>
            <div style={{ borderRadius: "18px", padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", backgroundImage: `url(${gradienteRestaurante})`, backgroundSize: "cover", backgroundPosition: "center", overflow: "hidden" }}>
              <div style={{ flex: 1 }}>
                <span style={{ display: "inline-block", fontSize: "10px", fontWeight: "700", letterSpacing: "0.8px", color: C.orange, marginBottom: "8px" }}>
                  Destaque do mês
                </span>
                <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "16px", fontWeight: "700", color: C.white, margin: "0 0 6px" }}>
                  Seu restaurante está em alta! 🔥
                </p>
                <p style={{ fontSize: "13px", color: C.textSecondary, margin: "0 0 14px", lineHeight: "1.5" }}>
                  Você teve mais visualizações que no mês passado.
                </p>
                <button
                  onClick={() => setDetalhesAberto(true)}
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "8px 16px", backgroundColor: "transparent", border: "1px solid " + C.orange, borderRadius: "8px", color: C.orange, fontSize: "12px", fontWeight: "700", cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}
                >
                  Ver detalhes
                </button>
              </div>
            </div>
          </div>

          <div style={{ padding: "0 20px", marginBottom: "28px" }}>
            <div style={{ marginBottom: "14px" }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "16px", fontWeight: "700", color: C.white }}>Ações rápidas</span>
            </div>
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-start" }}>
              <AcaoRapida icon={<MessageIcon />} label="Avaliações" onClick={() => setModalAberta(true)} />
            </div>
          </div>

          <div style={{ padding: "0 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "16px", fontWeight: "700", color: C.white }}>Avaliações recentes</span>
              <span onClick={() => setModalAberta(true)} style={{ fontSize: "13px", color: C.orange, cursor: "pointer", fontWeight: "600" }}>Ver todas</span>
            </div>
            {avaliacoesMock.slice(0, 3).map((av) => <CardAvaliacao key={av.id} av={av} />)}
          </div>
        </div>

        {/* ── NAV BAR ── */}
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "390px", backgroundColor: C.surface, borderTop: "1px solid " + C.border, display: "flex", justifyContent: "space-around", padding: "10px 0 20px", zIndex: 100 }}>
          {[
            { id: "inicio", label: "Início", Icon: HomeNavIcon    },
            { id: "perfil", label: "Perfil", Icon: ProfileNavIcon },
          ].map(({ id, label, Icon }) => (
            <div key={id} onClick={() => setNavAtiva(id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", cursor: "pointer", flex: 1 }}>
              <Icon active={navAtiva === id} />
              <span style={{ fontSize: "10px", color: navAtiva === id ? C.orange : C.grayDark, fontWeight: navAtiva === id ? "700" : "400" }}>{label}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}