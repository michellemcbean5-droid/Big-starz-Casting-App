// Big Starz Media design tokens — from Michelle's reference designs
export const COLORS = {
  bg: "#0a0a12",
  bgCard: "#15152a",
  purple: "#8A2BE2",
  purpleDeep: "#6A0DAD",
  pink: "#FF1493",
  cyan: "#00FFFF",
  gold: "#FFD700",
  white: "#FFFFFF",
  gray: "#8899bb",
} as const;

export const SLOGANS = {
  primary: "DREAM PERFORM SHINE REPEAT",
  moment: "YOUR MOMENT IS NOW",
} as const;

export const TABS = ["Feed", "Create", "Live", "Earn", "Profile"] as const;
export type Tab = (typeof TABS)[number];
