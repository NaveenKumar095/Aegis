"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ScoutConsole from "../components/ScoutConsole";
import EvidenceCard from "../components/EvidenceCard";
import { missionList } from "../lib/missions";

export default function HomePage() {
  const [status, setStatus] = useState("Scout ready.");
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const [websiteUrl, setWebsiteUrl] = useState("https://www.saucedemo.com");
  const [selectedMission, setSelectedMission] = useState("verify-checkout");

  const [evidence, setEvidence] = useState<{
    mission?: string;
    screenshot?: string;
  }>({});

  // Background scheduler (checks every minute)
  useEffect(() => {
    const checkScheduler = () => {
      fetch("/api/scheduler").catch(() => {});
    };

    checkScheduler();
    const interval = setInterval(checkScheduler, 60000);

    return () => clearInterval(interval);
  }, []);

  const runMission = async () => {
    setRunning(true);

    const missionName =
      missionList.find((m) => m.id === selectedMission)?.name ?? "Mission";

    setStatus(`Executing ${missionName}`);
    setLogs([
      "Launching browser...",
      "Opening website...",
      "Preparing mission...",
    ]);

    try {
      const response = await fetch("/api/run-mission", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: websiteUrl,
          mission: selectedMission,
        }),
      });

      const text = await response.text();
      const data = text ? JSON.parse(text) : {};

      if (!response.ok) {
        throw new Error(data.error || "Mission failed");
      }

      setLogs([
        ...(data.logs ?? []),
        `Verified page: ${data.pageTitle ?? "Unknown"}`,
        `Navigation: ${data.currentUrl ?? "Unknown"}`,
        `Execution time: ${((data.durationMs ?? 0) / 1000).toFixed(2)} s`,
      ]);

      setEvidence({
        mission: data.mission,
        screenshot: data.screenshot,
      });

      setStatus(`${data.mission} completed`);
    } catch (err) {
      console.error(err);
      setLogs(["Mission failed."]);
      setStatus("Mission failed");
    } finally {
      setRunning(false);
    }
  };

  return (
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
      <div
        style={{
          width: "100%",
          maxWidth: "820px",
          background: "rgba(255,255,255,.06)",
          border: "1px solid rgba(255,255,255,.12)",
          borderRadius: "28px",
          padding: "36px",
          backdropFilter: "blur(18px)",
          boxShadow: "0 20px 60px rgba(0,0,0,.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "24px",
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
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: running ? "#22D3EE" : "#64748B",
                  boxShadow: running ? "0 0 12px #22D3EE" : "none",
                }}
              />
              <span style={{ color: "#CBD5E1" }}>{status}</span>
            </div>

            <h1
              style={{
                fontSize: "44px",
                margin: "20px 0 12px",
              }}
            >
              Mission Control
            </h1>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <Link
              href="/scheduler"
              style={{
                padding: "12px 18px",
                borderRadius: "14px",
                border: "1px solid #22D3EE",
                color: "#67E8F9",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Scheduler
            </Link>

            <Link
              href="/history"
              style={{
                padding: "12px 18px",
                borderRadius: "14px",
                border: "1px solid #22D3EE",
                color: "#67E8F9",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              History
            </Link>
          </div>
        </div>

        <p style={{ color: "#B8C2D9", marginBottom: "28px", lineHeight: 1.6 }}>
          Before your first customer wakes up, your first AI employee has
          already finished work.
        </p>

        <div style={{ display: "grid", gap: "18px" }}>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>
              Website URL
            </label>

            <input
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "14px",
                background: "#10172A",
                color: "white",
                border: "1px solid rgba(255,255,255,.12)",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>
              Mission
            </label>

            <select
              value={selectedMission}
              onChange={(e) => setSelectedMission(e.target.value)}
              disabled={running}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "14px",
                background: "#10172A",
                color: "white",
                border: "1px solid rgba(255,255,255,.12)",
                boxSizing: "border-box",
              }}
            >
              {missionList.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={runMission}
            disabled={running}
            style={{
              padding: "16px",
              borderRadius: "16px",
              border: "none",
              background: running ? "#475569" : "#22D3EE",
              color: running ? "#CBD5E1" : "#07101D",
              fontWeight: 700,
              cursor: running ? "not-allowed" : "pointer",
              boxShadow: running
                ? "none"
                : "0 0 24px rgba(34,211,238,.35)",
            }}
          >
            {running ? "Executing Mission..." : "Run Mission"}
          </button>
        </div>

        <ScoutConsole logs={logs} running={running} />

        <EvidenceCard
          mission={evidence.mission}
          screenshot={evidence.screenshot}
        />
      </div>
    </main>
  );
}