import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// O /favicon.ico também é o Broto (28/11/2026): sem ele, o /favicon.ico dava 404 e o navegador
// continuava mostrando na aba o ícone do Next que tinha guardado em cache.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47];

describe("ícone da aba", () => {
  it("src/app/favicon.ico existe, é um ICO com imagens PNG de 16, 32 e 48 px", () => {
    const ico = readFileSync(`${process.cwd()}/src/app/favicon.ico`);
    expect([ico.readUInt16LE(0), ico.readUInt16LE(2)]).toEqual([0, 1]);
    const count = ico.readUInt16LE(4);
    const sizes: number[] = [];
    for (let i = 0; i < count; i++) {
      const entry = 6 + i * 16;
      sizes.push(ico[entry] || 256);
      const offset = ico.readUInt32LE(entry + 12);
      expect([...ico.subarray(offset, offset + 4)]).toEqual(PNG_SIGNATURE);
      // O Next só aceita PNG RGBA (tipo de cor 6, 8 bits) dentro do ICO; com RGB, a página dá 500.
      expect([ico[offset + 24], ico[offset + 25]]).toEqual([8, 6]);
    }
    expect(sizes).toEqual([16, 32, 48]);
  });

  it("o favicon.ico é bem menor que o icon.png de 512 px", () => {
    const ico = readFileSync(`${process.cwd()}/src/app/favicon.ico`);
    const png = readFileSync(`${process.cwd()}/src/app/icon.png`);
    expect(png.subarray(0, 4).equals(Buffer.from(PNG_SIGNATURE))).toBe(true);
    expect(ico.length).toBeLessThan(png.length);
  });
});
