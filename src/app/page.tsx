export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background:
          "radial-gradient(circle at 50% 20%, var(--accent-glow), transparent 55%), var(--bg-canvas)",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "40rem",
          padding: "2rem",
          borderRadius: "1rem",
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
        }}
      >
        <p style={{ margin: 0, color: "var(--accent-node)", fontSize: "0.875rem" }}>
          Guia Agiliza
        </p>
        <h1 style={{ margin: "0.5rem 0 0.75rem", fontSize: "2rem", lineHeight: 1.15 }}>
          Base pronta
        </h1>
        <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.6 }}>
          Estrutura inicial configurada com tema escuro e variáveis globais ativas.
        </p>
      </section>
    </main>
  );
}
