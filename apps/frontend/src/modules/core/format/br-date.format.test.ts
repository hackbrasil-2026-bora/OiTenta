import { describe, expect, it } from "vitest";
import { brDateToIso, isoToBrDate, maskBrDate } from "./br-date.format";

describe("data no formato dia/mês/ano", () => {
  it("ISO → dd/mm/aaaa", () => {
    expect(isoToBrDate("2026-11-24")).toBe("24/11/2026");
    expect(isoToBrDate("")).toBe("");
  });

  it("máscara enquanto digita: só dígitos, com as barras", () => {
    expect(maskBrDate("2")).toBe("2");
    expect(maskBrDate("241")).toBe("24/1");
    expect(maskBrDate("2411")).toBe("24/11");
    expect(maskBrDate("24112026")).toBe("24/11/2026");
    expect(maskBrDate("24/11/2026999")).toBe("24/11/2026");
    expect(maskBrDate("ab24-11")).toBe("24/11");
  });

  it("dd/mm/aaaa → ISO, com dia 24 e mês 11 (não o americano)", () => {
    expect(brDateToIso("24/11/2026")).toBe("2026-11-24");
    expect(brDateToIso("05/03/2027")).toBe("2027-03-05");
  });

  it("vazio é sem prazo; incompleta ou inexistente é inválida", () => {
    expect(brDateToIso("")).toBe("");
    expect(brDateToIso("24/11")).toBeNull();
    expect(brDateToIso("31/02/2026")).toBeNull();
    expect(brDateToIso("11/24/2026")).toBeNull();
    expect(brDateToIso("00/10/2026")).toBeNull();
  });
});
