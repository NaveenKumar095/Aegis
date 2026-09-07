
export type Mission = {
  id: string;
  name: string;
  description: string;
  startUrl: string;
};

export const missions = {
  verifyCheckout: {
    id: "verify-checkout",
    name: "Verify Checkout",
    description: "Verify that customers can complete checkout.",
    startUrl: "https://www.saucedemo.com",
  },

  verifyLogin: {
    id: "verify-login",
    name: "Verify Login",
    description: "Verify that customers can log in successfully.",
    startUrl: "https://www.saucedemo.com",
  },
} as const;

export const missionList = Object.values(missions);