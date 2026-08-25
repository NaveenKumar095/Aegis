"use client";


export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #12204A 0%, #0B1020 60%, #060B16 100%)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "650px",
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "28px",
          padding: "36px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#22D3EE",
              boxShadow: "0 0 12px #22D3EE",
            }}
          />
          <span style={{ color: "#67E8F9", fontSize: "14px" }}>
            Scout is standing by.
          </span>
        </div>

        <h1
          style={{
            fontSize: "46px",
            margin: "16px 0 12px",
            fontWeight: 700,
          }}
        >
          Mission Control
        </h1>

        <p style={{ color: "#B8C2D9", lineHeight: 1.6, marginBottom: "32px" }}>
          Before your first customer wakes up, your first AI employee has
          already finished work.
        </p>

        <div style={{ display: "grid", gap: "18px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px" }}>
              Website URL
            </label>
            <input
              placeholder="https://example.com"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(0,0,0,0.25)",
                color: "white",
                fontSize: "15px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px" }}>
              Mission
            </label>
            <select
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(0,0,0,0.25)",
                color: "white",
                fontSize: "15px",
                boxSizing: "border-box",
              }}
            >
              <option>Verify Checkout</option>
            </select>
          </div>

          <button
              onClick={async () => {
              await fetch("/api/run-mission", {
                 method: "POST",
              });
            }}
            style={{
              marginTop: "8px",
              padding: "16px",
              border: "none",
              borderRadius: "16px",
              background: "#22D3EE",
              color: "#07101D",
              fontWeight: 700,
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(34,211,238,0.35)",
              }}
        >
           Run Mission
        </button>
        </div>
      </div>
    </main>
  );
}