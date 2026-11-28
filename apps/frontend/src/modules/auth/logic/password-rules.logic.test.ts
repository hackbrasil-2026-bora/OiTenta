import { describe, expect, it } from "vitest";
import { PASSWORD_RULES, missingPasswordRules, passwordErrorMessage } from "./password-rules.logic";

// Espelha a StrongPasswordRule do shared (packages/shared/src/validation/rules/strong-password.rule.ts).
describe("regras da senha do cadastro", () => {
  it("lista as 5 regras do backend, na ordem", () => {
    expect(PASSWORD_RULES.map((r) => r.label)).toEqual([
      "Pelo menos 8 caracteres",
      "Uma letra maiúscula",
      "Uma letra minúscula",
      "Um número",
      "Um caractere especial (ex.: ! @ # $)",
    ]);
  });

  it("senha vazia deixa todas faltando", () => {
    expect(missingPasswordRules("")).toHaveLength(5);
  });

  it("só \"a\": faltam tamanho, maiúscula, número e especial", () => {
    expect(missingPasswordRules("a").map((r) => r.id)).toEqual(["length", "upper", "digit", "special"]);
  });

  it("só \"A\": faltam tamanho, minúscula, número e especial", () => {
    expect(missingPasswordRules("A").map((r) => r.id)).toEqual(["length", "lower", "digit", "special"]);
  });

  it("\"Senha1234\": falta só o especial", () => {
    expect(missingPasswordRules("Senha1234").map((r) => r.id)).toEqual(["special"]);
  });

  it("\"Senha123!\" cumpre todas", () => {
    expect(missingPasswordRules("Senha123!")).toEqual([]);
  });

  it("a mensagem diz exatamente o que falta", () => {
    expect(passwordErrorMessage(missingPasswordRules("a"))).toBe(
      "Sua senha ainda precisa ter: pelo menos 8 caracteres, uma letra maiúscula, um número e um caractere especial (ex.: ! @ # $).",
    );
    expect(passwordErrorMessage(missingPasswordRules("Senha1234"))).toBe(
      "Sua senha ainda precisa ter: um caractere especial (ex.: ! @ # $).",
    );
  });
});
