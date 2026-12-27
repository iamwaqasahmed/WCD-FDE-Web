export const themeKey = "fde-theme";
export const typeKey = "fde-type-step";

export type SiteTheme = "paper" | "night";
export type TypeStep = 0 | 1 | 2 | 3;

export const appearanceBoot = `try{var t=localStorage.getItem("${themeKey}");document.documentElement.dataset.theme=t==="night"?"night":"paper";var s=localStorage.getItem("${typeKey}");document.documentElement.dataset.type=(s==="0"||s==="2"||s==="3")?s:"1"}catch(e){document.documentElement.dataset.theme="paper";document.documentElement.dataset.type="1"}`;

export function readTheme(): SiteTheme {
  if (typeof document === "undefined") return "paper";
  return document.documentElement.dataset.theme === "night" ? "night" : "paper";
}

export function readTypeStep(): TypeStep {
  if (typeof document === "undefined") return 1;
  const value = document.documentElement.dataset.type;
  if (value === "0" || value === "2" || value === "3") return Number(value) as TypeStep;
  return 1;
}

export function writeTheme(theme: SiteTheme) {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(themeKey, theme);
}

export function writeTypeStep(step: TypeStep) {
  document.documentElement.dataset.type = String(step);
  window.localStorage.setItem(typeKey, String(step));
}

export function clampTypeStep(step: number): TypeStep {
  if (step <= 0) return 0;
  if (step >= 3) return 3;
  return step as TypeStep;
}
