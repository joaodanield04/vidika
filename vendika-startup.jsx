import { useState, useEffect, useRef } from "react";

const METRICS = [
  { value: "6M+", label: "Vendedores Informais em Angola" },
  { value: "60%", label: "PIB vem da Economia Informal" },
  { value: "0%", label: "Acesso a Ferramentas Digitais" },
  { value: "$4B", label: "Mercado Endereçável" },
];

const FEATURES = [
  {
    icon: "📲",
    title: "Loja Digital Instantânea",
    desc: "Cada vendedor tem a sua loja online em 3 minutos. Sem código, sem computador — só o telemóvel.",
    color: "#F5A623",
  },
  {
    icon: "💳",
    title: "Pagamentos Integrados",
    desc: "Aceita multicaixa, transferências, e carteira digital. O dinheiro chega na hora.",
    color: "#4ECDC4",
  },
  {
    icon: "🚀",
    title: "Entrega Express",
    desc: "Rede de mototaxistas parceiros para entregas em Luanda em menos de 60 minutos.",
    color: "#FF6B6B",
  },
  {
    icon: "📊",
    title: "Gestão de Negócio",
    desc: "Dashboard simples para controlar stock, vendas e lucros — o primeiro relatório financeiro do vendedor.",
    color: "#A8E6CF",
  },
  {
    icon: "🤝",
    title: "Crédito Inteligente",
    desc: "Com base no histórico de vendas, acesso a micro-crédito sem fiador e sem burocracia.",
    color: "#DDA0DD",
  },
  {
    icon: "🌍",
    title: "Expansão Nacional",
    desc: "De Luanda para Benguela, Huambo e além. Uma plataforma para todo o comércio angolano.",
    color: "#98D8C8",
  },
];

const STEPS = [
  { n: "01", title: "Regista-te em 3 min", desc: "Foto do BI, número de telemóvel, e já tens a tua loja." },
  { n: "02", title: "Adiciona os teus produtos", desc: "Foto + preço. Os teus clientes já te encontram online." },
  { n: "03", title: "Recebe pedidos", desc: "Notificação no telemóvel. Confirma e prepara o produto." },
  { n: "04", title: "Entrega & Recebe", desc: "Mototaxi parceiro faz a entrega. Dinheiro na tua carteira." },
];

const TEAM = [
  { name: "Ana Kiluanje", role: "CEO & Co-Fundadora", emoji: "👩🏾‍💼", bg: "#F5A623" },
  { name: "Carlos Mbundu", role: "CTO & Co-Fundador", emoji: "👨🏾‍💻", bg: "#4ECDC4" },
  { name: "Sofia Neto", role: "Head de Produto", emoji: "👩🏾‍🎨", bg: "#FF6B6B" },
  { name: "Pedro Luvualu", role: "Head de Operações", emoji: "👨🏾‍🔧", bg: "#A8E6CF" },
];

const TRACTION = [
  { val: "2,400", label: "Vendedores Activos", icon: "🏪" },
  { val: "18K", label: "Pedidos / Mês", icon: "📦" },
  { val: "98%", label: "Taxa de Satisfação", icon: "⭐" },
  { val: "AOA 45M", label: "Volume de Vendas / Mês", icon: "💰" },
];

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function AnimSection({ children, delay = 0 }) {
  const ref = useRef();
  const vis = useInView(ref);
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function VendikaApp() {
  const [activeTab, setActiveTab] = useState("vendedor");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCount(c => (c + 1) % METRICS.length), 3000);
    return () => clearInterval(t);
  }, []);

  const styles = {
    root: {
      fontFamily: "'Outfit', sans-serif",
      background: "#0A0A0A",
      color: "#F0EDE8",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "18px 40px",
      background: "rgba(10,10,10,0.92)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(245,166,35,0.15)",
    },
    logo: {
      fontSize: "26px", fontWeight: 900, letterSpacing: "-1px",
      background: "linear-gradient(135deg, #F5A623, #FF6B35)",
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    },
    badge: {
      background: "rgba(245,166,35,0.15)", border: "1px solid rgba(245,166,35,0.4)",
      color: "#F5A623", padding: "6px 14px", borderRadius: "20px",
      fontSize: "12px", fontWeight: 600, letterSpacing: "1px",
    },
    hero: {
      minHeight: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "120px 24px 80px",
      position: "relative", overflow: "hidden",
    },
    heroGlow: {
      position: "absolute", top: "50%", left: "50%",
      transform: "translate(-50%,-50%)",
      width: "700px", height: "700px",
      background: "radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 70%)",
      pointerEvents: "none",
    },
    heroPill: {
      display: "inline-flex", alignItems: "center", gap: "8px",
      background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.3)",
      color: "#F5A623", padding: "8px 20px", borderRadius: "30px",
      fontSize: "13px", fontWeight: 600, marginBottom: "32px",
      letterSpacing: "0.5px",
    },
    heroTitle: {
      fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 900,
      lineHeight: 0.95, letterSpacing: "-3px",
      marginBottom: "24px",
    },
    heroSub: {
      fontSize: "clamp(16px, 2.5vw, 22px)", color: "#9B9490",
      maxWidth: "580px", lineHeight: 1.6, marginBottom: "48px",
    },
    ctaRow: { display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" },
    ctaPrimary: {
      background: "linear-gradient(135deg, #F5A623, #FF6B35)",
      color: "#000", padding: "16px 36px", borderRadius: "8px",
      fontSize: "16px", fontWeight: 700, border: "none",
      cursor: "pointer", letterSpacing: "0.3px",
    },
    ctaSecondary: {
      background: "transparent", color: "#F0EDE8",
      border: "1px solid rgba(240,237,232,0.25)",
      padding: "16px 36px", borderRadius: "8px",
      fontSize: "16px", fontWeight: 600, cursor: "pointer",
    },
    section: { padding: "100px 24px", maxWidth: "1100px", margin: "0 auto" },
    sectionLabel: {
      fontSize: "11px", fontWeight: 700, letterSpacing: "3px",
      color: "#F5A623", textTransform: "uppercase", marginBottom: "16px",
    },
    sectionTitle: {
      fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900,
      letterSpacing: "-2px", lineHeight: 1.05, marginBottom: "20px",
    },
    divider: { height: "1px", background: "rgba(240,237,232,0.08)", margin: "0" },
    problemBox: {
      background: "rgba(255,107,107,0.06)", border: "1px solid rgba(255,107,107,0.2)",
      borderRadius: "16px", padding: "40px",
    },
    featureGrid: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px", marginTop: "60px",
    },
    featureCard: {
      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px", padding: "32px",
      transition: "transform 0.3s, border-color 0.3s",
      cursor: "default",
    },
    metricGrid: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "16px",
      overflow: "hidden", marginTop: "60px",
    },
    metricItem: {
      background: "#0A0A0A", padding: "40px 32px", textAlign: "center",
    },
    stepsRow: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "0", marginTop: "60px", position: "relative",
    },
    stepCard: {
      padding: "32px 24px", borderRight: "1px solid rgba(255,255,255,0.06)",
      position: "relative",
    },
    teamGrid: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "20px", marginTop: "60px",
    },
    teamCard: {
      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px", padding: "32px", textAlign: "center",
    },
    tractionGrid: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px", marginTop: "60px",
    },
    tractionCard: {
      background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.2)",
      borderRadius: "16px", padding: "32px", textAlign: "center",
    },
    tabRow: {
      display: "flex", gap: "4px",
      background: "rgba(255,255,255,0.06)", borderRadius: "12px",
      padding: "4px", width: "fit-content", marginBottom: "40px",
    },
    tab: (active) => ({
      padding: "10px 24px", borderRadius: "8px", fontSize: "14px", fontWeight: 600,
      border: "none", cursor: "pointer",
      background: active ? "linear-gradient(135deg,#F5A623,#FF6B35)" : "transparent",
      color: active ? "#000" : "#9B9490",
      transition: "all 0.2s",
    }),
    modelCard: {
      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px", padding: "40px",
    },
    footer: {
      textAlign: "center", padding: "60px 24px",
      borderTop: "1px solid rgba(240,237,232,0.08)",
    },
    accentText: {
      background: "linear-gradient(135deg, #F5A623, #FF6B35)",
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    },
  };

  return (
    <div style={styles.root}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;900&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logo}>VENDIKA</div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          <span style={{ color: "#9B9490", fontSize: "14px", cursor: "pointer" }}>Produto</span>
          <span style={{ color: "#9B9490", fontSize: "14px", cursor: "pointer" }}>Sobre</span>
          <span style={{ color: "#9B9490", fontSize: "14px", cursor: "pointer" }}>Investidores</span>
          <button style={{ ...styles.ctaPrimary, padding: "10px 22px", fontSize: "14px", borderRadius: "6px" }}>
            Juntar-me →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroGlow} />
        <div style={styles.heroPill}>
          <span>🇦🇴</span>
          <span>Construído para Angola. Escalado para África.</span>
        </div>
        <h1 style={styles.heroTitle}>
          O futuro do<br />
          <span style={styles.accentText}>comércio angolano</span><br />
          está aqui.
        </h1>
        <p style={styles.heroSub}>
          VENDIKA digitaliza os milhões de vendedores informais de Angola — 
          dando-lhes uma loja online, pagamentos digitais e acesso a crédito 
          pelo simples preço de um SMS.
        </p>
        <div style={styles.ctaRow}>
          <button style={styles.ctaPrimary}>Começar Grátis →</button>
          <button style={styles.ctaSecondary}>Ver Demo ▶</button>
        </div>

        {/* Floating metric */}
        <div style={{
          marginTop: "80px",
          display: "flex", gap: "48px", flexWrap: "wrap", justifyContent: "center",
        }}>
          {METRICS.map((m, i) => (
            <div key={i} style={{ textAlign: "center", opacity: i === count ? 1 : 0.35, transition: "opacity 0.5s" }}>
              <div style={{ fontSize: "32px", fontWeight: 900, color: "#F5A623" }}>{m.value}</div>
              <div style={{ fontSize: "12px", color: "#9B9490", marginTop: "4px" }}>{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div style={styles.divider} />

      {/* PROBLEMA */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>O Problema</div>
          <h2 style={styles.sectionTitle}>Angola tem um gigante<br /><span style={styles.accentText}>adormecido.</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={styles.problemBox}>
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>😔</div>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "#FF6B6B" }}>O que existe hoje</h3>
              <ul style={{ color: "#9B9490", lineHeight: 2, paddingLeft: "20px" }}>
                <li>Vendedores com cadernos em papel</li>
                <li>Pagamentos apenas em dinheiro vivo</li>
                <li>Sem acesso a crédito formal</li>
                <li>Clientes apenas no bairro</li>
                <li>Perdas por falta de controlo de stock</li>
              </ul>
            </div>
            <div style={{ background: "rgba(78,205,196,0.06)", border: "1px solid rgba(78,205,196,0.2)", borderRadius: "16px", padding: "40px" }}>
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>🚀</div>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "#4ECDC4" }}>Com VENDIKA</h3>
              <ul style={{ color: "#9B9490", lineHeight: 2, paddingLeft: "20px" }}>
                <li>Loja digital activa em 3 minutos</li>
                <li>Multicaixa, transferência, carteira</li>
                <li>Crédito baseado em histórico de vendas</li>
                <li>Clientes em toda Angola</li>
                <li>Dashboard inteligente de gestão</li>
              </ul>
            </div>
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* FEATURES */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>A Plataforma</div>
          <h2 style={styles.sectionTitle}>Tudo o que um vendedor<br /><span style={styles.accentText}>precisa, num só lugar.</span></h2>
          <div style={styles.featureGrid}>
            {FEATURES.map((f, i) => (
              <AnimSection delay={i * 80} key={i}>
                <div style={styles.featureCard}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = f.color + "44"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={{ fontSize: "36px", marginBottom: "16px" }}>{f.icon}</div>
                  <div style={{ width: "36px", height: "3px", background: f.color, borderRadius: "2px", marginBottom: "16px" }} />
                  <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "12px" }}>{f.title}</h3>
                  <p style={{ color: "#9B9490", lineHeight: 1.7, fontSize: "14px" }}>{f.desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* COMO FUNCIONA */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>Como Funciona</div>
          <h2 style={styles.sectionTitle}>De zero a vendedor digital<br /><span style={styles.accentText}>em 4 passos.</span></h2>
          <div style={styles.stepsRow}>
            {STEPS.map((s, i) => (
              <div key={i} style={{ ...styles.stepCard, borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <div style={{ fontSize: "48px", fontWeight: 900, color: "rgba(245,166,35,0.2)", marginBottom: "16px" }}>{s.n}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "12px" }}>{s.title}</h3>
                <p style={{ color: "#9B9490", fontSize: "14px", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* TRAÇÃO */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>Tração — Beta em Luanda</div>
          <h2 style={styles.sectionTitle}>Os números falam<br /><span style={styles.accentText}>por si.</span></h2>
          <div style={styles.tractionGrid}>
            {TRACTION.map((t, i) => (
              <AnimSection delay={i * 100} key={i}>
                <div style={styles.tractionCard}>
                  <div style={{ fontSize: "32px", marginBottom: "12px" }}>{t.icon}</div>
                  <div style={{ fontSize: "36px", fontWeight: 900, color: "#F5A623", marginBottom: "8px" }}>{t.val}</div>
                  <div style={{ color: "#9B9490", fontSize: "13px" }}>{t.label}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* MODELO DE NEGÓCIO */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>Modelo de Negócio</div>
          <h2 style={styles.sectionTitle}>Como <span style={styles.accentText}>ganhamos dinheiro.</span></h2>
          <div style={styles.tabRow}>
            {["vendedor", "comprador", "financeiro"].map(t => (
              <button key={t} style={styles.tab(activeTab === t)} onClick={() => setActiveTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div style={styles.modelCard}>
            {activeTab === "vendedor" && (
              <div>
                <div style={{ fontSize: "40px", marginBottom: "20px" }}>🏪</div>
                <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px" }}>Subscrição do Vendedor</h3>
                <p style={{ color: "#9B9490", lineHeight: 1.8, maxWidth: "600px" }}>
                  Plano gratuito para começar + <strong style={{ color: "#F5A623" }}>AOA 2.500/mês</strong> para funcionalidades avançadas 
                  (analytics, integração multicaixa, crédito, multi-produtos). Modelo freemium que converte 30% dos utilizadores.
                </p>
                <div style={{ display: "flex", gap: "20px", marginTop: "24px", flexWrap: "wrap" }}>
                  <div style={{ background: "rgba(245,166,35,0.1)", borderRadius: "8px", padding: "16px 24px" }}>
                    <div style={{ color: "#F5A623", fontWeight: 700 }}>Grátis</div>
                    <div style={{ color: "#9B9490", fontSize: "13px" }}>Loja básica + 10 produtos</div>
                  </div>
                  <div style={{ background: "rgba(245,166,35,0.15)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: "8px", padding: "16px 24px" }}>
                    <div style={{ color: "#F5A623", fontWeight: 700 }}>Pro — AOA 2.500/mês</div>
                    <div style={{ color: "#9B9490", fontSize: "13px" }}>Produtos ilimitados + Analytics + Crédito</div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "comprador" && (
              <div>
                <div style={{ fontSize: "40px", marginBottom: "20px" }}>🛒</div>
                <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px" }}>Comissão por Transação</h3>
                <p style={{ color: "#9B9490", lineHeight: 1.8, maxWidth: "600px" }}>
                  <strong style={{ color: "#4ECDC4" }}>2.5% por transação</strong> pago pelo vendedor sobre cada venda realizada via plataforma. 
                  Para o comprador, totalmente gratuito. Modelo escalável que cresce com o volume.
                </p>
              </div>
            )}
            {activeTab === "financeiro" && (
              <div>
                <div style={{ fontSize: "40px", marginBottom: "20px" }}>🏦</div>
                <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px" }}>Spread em Micro-Crédito</h3>
                <p style={{ color: "#9B9490", lineHeight: 1.8, maxWidth: "600px" }}>
                  Parcerias com bancos angolanos (BFA, BAI, BIC) para oferecer micro-crédito com <strong style={{ color: "#A8E6CF" }}>spread de 3-5%</strong>.
                  VENDIKA actua como intermediário usando dados de vendas como score de crédito.
                </p>
              </div>
            )}
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* EQUIPA */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>A Equipa</div>
          <h2 style={styles.sectionTitle}>Angolanos a<br /><span style={styles.accentText}>construir Angola.</span></h2>
          <div style={styles.teamGrid}>
            {TEAM.map((m, i) => (
              <AnimSection delay={i * 100} key={i}>
                <div style={styles.teamCard}>
                  <div style={{
                    width: "72px", height: "72px", borderRadius: "50%",
                    background: `${m.bg}22`, border: `2px solid ${m.bg}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "32px", margin: "0 auto 20px",
                  }}>{m.emoji}</div>
                  <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "8px" }}>{m.name}</div>
                  <div style={{ color: "#9B9490", fontSize: "13px" }}>{m.role}</div>
                  <div style={{ width: "32px", height: "2px", background: m.bg, margin: "16px auto 0", borderRadius: "2px" }} />
                </div>
              </AnimSection>
            ))}
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* ROADMAP */}
      <section style={styles.section}>
        <AnimSection>
          <div style={styles.sectionLabel}>Roadmap</div>
          <h2 style={styles.sectionTitle}>De Luanda para<br /><span style={styles.accentText}>o continente.</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "16px", overflow: "hidden", marginTop: "60px" }}>
            {[
              { phase: "Fase 1", time: "2024 ✅", desc: "Beta em Luanda · 2.400 vendedores · Produto validado" },
              { phase: "Fase 2", time: "2025 🔄", desc: "Expansão a Benguela e Huambo · 20K vendedores · Crédito activo" },
              { phase: "Fase 3", time: "2026 🎯", desc: "Angola completa · 100K vendedores · Série A" },
              { phase: "Fase 4", time: "2027 🌍", desc: "Moçambique, Cabo Verde, DRC · Pan-africano" },
            ].map((r, i) => (
              <div key={i} style={{ background: "#0A0A0A", padding: "40px 28px", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <div style={{ color: "#F5A623", fontWeight: 700, fontSize: "12px", letterSpacing: "2px", marginBottom: "8px" }}>{r.phase}</div>
                <div style={{ fontWeight: 700, fontSize: "18px", marginBottom: "12px" }}>{r.time}</div>
                <div style={{ color: "#9B9490", fontSize: "13px", lineHeight: 1.7 }}>{r.desc}</div>
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      <div style={styles.divider} />

      {/* CTA FINAL */}
      <section style={{ textAlign: "center", padding: "120px 24px" }}>
        <AnimSection>
          <div style={{ ...styles.heroPill, margin: "0 auto 32px" }}>
            <span>💼</span><span>Ronda Seed Aberta — USD 500K</span>
          </div>
          <h2 style={{ ...styles.sectionTitle, marginBottom: "24px" }}>
            Junta-te a nós.<br />
            <span style={styles.accentText}>Angola precisa disto.</span>
          </h2>
          <p style={{ color: "#9B9490", fontSize: "18px", maxWidth: "500px", margin: "0 auto 48px", lineHeight: 1.7 }}>
            Procuramos investidores e parceiros que acreditam 
            que a próxima grande história tech vem de África.
          </p>
          <div style={styles.ctaRow}>
            <button style={{ ...styles.ctaPrimary, fontSize: "18px", padding: "20px 48px" }}>
              Investe no VENDIKA →
            </button>
            <button style={styles.ctaSecondary}>
              Parceria Estratégica
            </button>
          </div>
        </AnimSection>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={{ ...styles.logo, fontSize: "32px", display: "block", marginBottom: "12px" }}>VENDIKA</div>
        <p style={{ color: "#9B9490", fontSize: "14px" }}>
          O comércio informal de Angola, digitalizado. 🇦🇴
        </p>
        <p style={{ color: "#4A4A4A", fontSize: "12px", marginTop: "32px" }}>
          © 2024 VENDIKA Technologies, Lda. · Luanda, Angola
        </p>
      </footer>
    </div>
  );
}
