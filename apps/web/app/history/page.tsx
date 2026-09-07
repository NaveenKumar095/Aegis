"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Run = {
  id: string;
  mission: string;
  status: string;
  durationMs: number;
  timestamp: string;
  screenshot: string;
};

export default function HistoryPage() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const loadHistory = async () => {
    const res = await fetch("/api/history");
    const data = await res.json();
    setRuns(data.reverse());
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const deleteRun = async (id: string) => {
    if (!confirm("Delete this mission?")) return;

    await fetch("/api/history", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    loadHistory();
  };

  const clearHistory = async () => {
    if (!confirm("Clear all mission history?")) return;

    await fetch("/api/history", { method: "DELETE" });

    loadHistory();
  };

  const filters = ["All", "Verify Login", "Verify Checkout"];

  const filteredRuns = useMemo(() => {
    return runs.filter((run) => {
      const matchFilter = filter === "All" || run.mission === filter;
      const matchSearch = run.mission
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchFilter && matchSearch;
    });
  }, [runs, filter, search]);

  return (
    <>
      <main
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at top,#12204A 0%,#0B1020 60%,#060B16 100%)",
          color: "white",
          display: "flex",
          justifyContent: "center",
          padding: "32px 24px",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ width: "100%", maxWidth: "1100px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "32px",
            }}
          >
            <div>
              <p style={{ color: "#67E8F9", margin: 0 }}>Mission Archive</p>
              <h1 style={{ fontSize: "56px", margin: "12px 0 0" }}>
                Mission History
              </h1>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={clearHistory}
                style={{
                  padding: "14px 24px",
                  borderRadius: "16px",
                  border: "1px solid #EF4444",
                  background: "transparent",
                  color: "#FCA5A5",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Clear All
              </button>

              <Link
                href="/"
                style={{
                  padding: "14px 28px",
                  borderRadius: "16px",
                  border: "1px solid #22D3EE",
                  color: "#67E8F9",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Back
              </Link>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "16px",
              marginBottom: "28px",
              flexWrap: "wrap",
            }}
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search missions..."
              style={{
                flex: "1 1 260px",
                padding: "14px 18px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.12)",
                background: "#10172A",
                color: "white",
              }}
            />

            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border:
                    filter === item
                      ? "1px solid #22D3EE"
                      : "1px solid rgba(255,255,255,0.12)",
                  background:
                    filter === item ? "rgba(34,211,238,.12)" : "transparent",
                  color: filter === item ? "#67E8F9" : "#CBD5E1",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredRuns.length === 0 ? (
            <div
              style={{
                padding: "40px",
                textAlign: "center",
                background: "rgba(255,255,255,.05)",
                borderRadius: "24px",
                color: "#94A3B8",
              }}
            >
              No matching missions found.
            </div>
          ) : (
            <div style={{ display: "grid", gap: "28px" }}>
              {filteredRuns.map((run, index) => (
                <div
                  key={run.id}
                  style={{
                    background: "rgba(255,255,255,.06)",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: "26px",
                    overflow: "hidden",
                    backdropFilter: "blur(18px)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "28px",
                      borderBottom: "1px solid rgba(255,255,255,.08)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <h2 style={{ margin: 0, fontSize: "32px" }}>
                          {run.mission}
                        </h2>

                        {index === 0 &&
                          filter === "All" &&
                          search === "" && (
                            <span
                              style={{
                                padding: "4px 10px",
                                borderRadius: "999px",
                                background: "rgba(34,211,238,.15)",
                                color: "#67E8F9",
                                fontSize: "12px",
                                fontWeight: 700,
                              }}
                            >
                              LATEST
                            </span>
                          )}
                      </div>

                      <p style={{ color: "#A5B4C7" }}>
                        {new Date(run.timestamp).toLocaleString()}
                      </p>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          padding: "8px 16px",
                          borderRadius: "999px",
                          background: "rgba(34,197,94,.18)",
                          color: "#86EFAC",
                          fontWeight: 700,
                          display: "inline-block",
                        }}
                      >
                        {run.status}
                      </div>

                      <p style={{ color: "#A5B4C7" }}>
                        {run.durationMs} ms
                      </p>

                      <button
                        onClick={() => deleteRun(run.id)}
                        style={{
                          marginTop: "12px",
                          padding: "8px 14px",
                          borderRadius: "10px",
                          border: "1px solid #EF4444",
                          background: "transparent",
                          color: "#FCA5A5",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div style={{ padding: "28px" }}>
                    <div
                      onClick={() =>
                        setSelectedImage(`/api/evidence/${run.screenshot}`)
                      }
                      style={{
                        borderRadius: "20px",
                        overflow: "hidden",
                        border: "1px solid rgba(255,255,255,.08)",
                        background: "#0F172A",
                        cursor: "zoom-in",
                      }}
                    >
                      <img
                        src={`/api/evidence/${run.screenshot}`}
                        alt={run.mission}
                        style={{ width: "100%", display: "block" }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.88)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px",
            zIndex: 9999,
          }}
        >
          <img
            src={selectedImage}
            alt="Evidence"
            style={{
              maxWidth: "95%",
              maxHeight: "95%",
              borderRadius: "16px",
            }}
          />

          <button
            onClick={() => setSelectedImage(null)}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.2)",
              background: "rgba(255,255,255,.08)",
              color: "white",
              fontSize: "24px",
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}