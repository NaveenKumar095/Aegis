
type ScoutConsoleProps = {
  logs: string[];
  running: boolean;
};

export default function ScoutConsole({
  logs,
  running,
}: ScoutConsoleProps) {
  return (
    <div
      style={{
        marginTop: "28px",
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
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <strong>Scout Console</strong>

        <span
          style={{
            fontSize: "12px",
            letterSpacing: "0.08em",
            color: running ? "#67E8F9" : "#94A3B8",
          }}
        >
          {running ? "LIVE" : "READY"}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gap: "10px",
          maxHeight: "220px",
          overflowY: "auto",
        }}
      >
        {logs.length === 0 ? (
          <div
            style={{
              color: "#94A3B8",
              fontSize: "14px",
            }}
          >
            Waiting for the next mission.
          </div>
        ) : (
          logs.map((log, index) => (
            <div
              key={index}
              style={{
                color: "#CBD5E1",
                fontSize: "14px",
                borderLeft: "2px solid rgba(103,232,249,0.4)",
                paddingLeft: "12px",
              }}
            >
              {log}
            </div>
          ))
        )}
      </div>
    </div>
  );
}