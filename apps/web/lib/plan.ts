export type SkillStep =
  | { type: "type"; selector: string; value: string }
  | { type: "click"; selector: string }
  | { type: "wait-url"; value: string };

export type MissionPlan = {
  missionId: string;
  steps: SkillStep[];
};

export const plans: Record<string, MissionPlan> = {
  "verify-login": {
    missionId: "verify-login",
    steps: [
      {
        type: "type",
        selector: "#user-name",
        value: "standard_user",
      },
      {
        type: "type",
        selector: "#password",
        value: "secret_sauce",
      },
      {
        type: "click",
        selector: "#login-button",
      },
      {
        type: "wait-url",
        value: "/inventory.html",
      },
    ],
  },

  "verify-checkout": {
    missionId: "verify-checkout",
    steps: [],
  },
};