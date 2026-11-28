// Regras da senha no cadastro (W04). Espelham a StrongPasswordRule do shared
// (packages/shared/src/validation/rules/strong-password.rule.ts), que o backend aplica no registro.
export interface PasswordRule {
  id: "length" | "upper" | "lower" | "digit" | "special";
  label: string;
  ok: (password: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "Pelo menos 8 caracteres", ok: (p) => p.length >= 8 },
  { id: "upper", label: "Uma letra maiúscula", ok: (p) => /[A-Z]/.test(p) },
  { id: "lower", label: "Uma letra minúscula", ok: (p) => /[a-z]/.test(p) },
  { id: "digit", label: "Um número", ok: (p) => /\d/.test(p) },
  { id: "special", label: "Um caractere especial (ex.: ! @ # $)", ok: (p) => /[^A-Za-z0-9]/.test(p) },
];

export const missingPasswordRules = (password: string) => PASSWORD_RULES.filter((r) => !r.ok(password));

/** "Sua senha ainda precisa ter: pelo menos 8 caracteres, um número e um caractere especial (…)." */
export function passwordErrorMessage(missing: PasswordRule[]): string {
  const items = missing.map((r) => r.label.charAt(0).toLowerCase() + r.label.slice(1));
  const list = items.length > 1 ? `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}` : items[0];
  return `Sua senha ainda precisa ter: ${list}.`;
}
