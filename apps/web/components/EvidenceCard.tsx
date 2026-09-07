type Props = {
  mission?: string;
  screenshot?: string;
};

export default function EvidenceCard({ mission, screenshot }: Props) {
  if (!screenshot) return null;

  return (
    <div
      style={{
        marginTop: "24px",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
        padding: "18px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "12px",
        }}
      >
        <strong>Latest Evidence</strong>
        <span style={{ color: "#94A3B8", fontSize: 12 }}>{mission}</span>
      </div>

      <img
        src={`/evidence/${screenshot}`}
        alt="Mission Evidence"
        style={{
          width: "100%",
          borderRadius: "12px",
          display: "block",
        }}
      />
    </div>
  );
}