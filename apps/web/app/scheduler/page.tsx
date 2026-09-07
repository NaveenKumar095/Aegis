"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { missionList } from "../../lib/missions";

type Schedule = {
  id: string;
  mission: string;
  recurrence: "Once" | "Hourly" | "Daily" | "Weekly";
  time: string;
  active: boolean;
};

export default function SchedulerPage() {
  const [mission, setMission] = useState("verify-login");
  const [recurrence, setRecurrence] = useState<
    "Once" | "Hourly" | "Daily" | "Weekly"
  >("Daily");
  const [time, setTime] = useState("08:00");
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const loadSchedules = async () => {
    const res = await fetch("/api/schedules");
    const data = await res.json();
    setSchedules(data);
  };

  useEffect(() => {
    loadSchedules();
  }, []);

  const addSchedule = async () => {
    const selected =
      missionList.find((m) => m.id === mission)?.name ?? mission;

    await fetch("/api/schedules", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mission: selected,
        recurrence,
        time: recurrence === "Hourly" ? "Every hour" : time,
      }),
    });

    loadSchedules();
  };

  const toggleSchedule = async (id: string) => {
    await fetch("/api/schedules", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadSchedules();
  };

  const deleteSchedule = async (id: string) => {
    await fetch("/api/schedules", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadSchedules();
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top,#12204A 0%,#0B1020 60%,#060B16 100%)",
        color: "white",
        padding: "32px 24px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "36px",
          }}
        >
          <div>
            <p style={{ color: "#67E8F9", margin: 0 }}>Automation Center</p>
            <h1 style={{ fontSize: "52px", marginTop: "12px" }}>
              Scheduler
            </h1>
          </div>

          <Link
            href="/"
            style={{
              padding: "14px 24px",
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

        <div
          style={{
            background: "rgba(255,255,255,.06)",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: "24px",
            padding: "28px",
            backdropFilter: "blur(18px)",
            marginBottom: "30px",
          }}
        >
          <h2>Create Schedule</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "18px",
            }}
          >
            <select
              value={mission}
              onChange={(e) => setMission(e.target.value)}
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: "#10172A",
                color: "white",
              }}
            >
              {missionList.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>

            <select
              value={recurrence}
              onChange={(e) =>
                setRecurrence(
                  e.target.value as
                    | "Once"
                    | "Hourly"
                    | "Daily"
                    | "Weekly"
                )
              }
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: "#10172A",
                color: "white",
              }}
            >
              <option>Once</option>
              <option>Hourly</option>
              <option>Daily</option>
              <option>Weekly</option>
            </select>

            <input
              type="time"
              value={time}
              disabled={recurrence === "Hourly"}
              onChange={(e) => setTime(e.target.value)}
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: "#10172A",
                color: "white",
              }}
            />
          </div>

          <button
            onClick={addSchedule}
            style={{
              marginTop: "22px",
              padding: "14px 22px",
              borderRadius: "14px",
              border: "none",
              background: "#22D3EE",
              color: "#07101D",
              fontWeight: 700,
            }}
          >
            Create Schedule
          </button>
        </div>

        <div style={{ display: "grid", gap: "18px" }}>
          {schedules.map((schedule) => (
            <div
              key={schedule.id}
              style={{
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: "22px",
                padding: "24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3 style={{ margin: 0 }}>{schedule.mission}</h3>
                <p style={{ color: "#A5B4C7" }}>
                  {schedule.recurrence} • {schedule.time}
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => toggleSchedule(schedule.id)}
                  style={{
                    padding: "10px 18px",
                    borderRadius: "999px",
                    border: "1px solid",
                    borderColor: schedule.active ? "#22C55E" : "#64748B",
                    background: schedule.active
                      ? "rgba(34,197,94,.15)"
                      : "rgba(100,116,139,.15)",
                    color: schedule.active ? "#86EFAC" : "#CBD5E1",
                  }}
                >
                  {schedule.active ? "Active" : "Paused"}
                </button>

                <button
                  onClick={() => deleteSchedule(schedule.id)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border: "1px solid #EF4444",
                    background: "rgba(239,68,68,.12)",
                    color: "#FCA5A5",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}