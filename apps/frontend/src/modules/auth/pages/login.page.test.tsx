import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { authRepository } from "../data";
import LoginPage from "./login.page";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, replace: push }) }));
afterEach(() => { cleanup(); push.mockReset(); vi.restoreAllMocks(); });

describe("W03 login", () => {
  it("mostra o login do protótipo", () => {
    render(<LoginPage mode="login" />);
    expect(screen.getByRole("heading", { name: "Que bom te ver de novo" })).toBeTruthy();
    expect(screen.getByText("Bora começar pelo degrau mais fácil?")).toBeTruthy();
  });

  it("não mostra a opção de demo (versão do hackathon, 28/11/2026)", () => {
    render(<LoginPage mode="login" />);
    expect(screen.queryByRole("button", { name: /demo/i })).toBeNull();
  });

  it("começa com os campos vazios e com placeholders (sem os valores do protótipo, 28/11/2026)", () => {
    render(<LoginPage mode="login" />);
    const email = screen.getByLabelText("E-mail") as HTMLInputElement;
    const senha = screen.getByLabelText("Senha") as HTMLInputElement;
    expect([email.value, senha.value]).toEqual(["", ""]);
    expect([email.placeholder, senha.placeholder]).toEqual(["voce@faculdade.edu.br", "••••••••"]);
  });

  it("Entrar envia e-mail e senha", async () => {
    const login = vi.spyOn(authRepository, "login");
    render(<LoginPage mode="login" />);
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "arthur@faculdade.edu.br" } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "bora1234" } });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Entrar" })));
    expect(login).toHaveBeenCalledWith({ email: "arthur@faculdade.edu.br", password: "bora1234" });
  });

  it("senha errada mostra o erro e não navega", async () => {
    render(<LoginPage mode="login" />);
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "x" } });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Entrar" })));
    expect(screen.getByRole("alert").textContent).toBe("E-mail ou senha inválidos");
    expect(push).not.toHaveBeenCalled();
  });
});

describe("W04 cadastro", () => {
  it("mostra o cadastro com o campo de nome", () => {
    render(<LoginPage mode="cadastro" />);
    expect(screen.getByRole("heading", { name: "Criar sua conta" })).toBeTruthy();
    expect(screen.getByLabelText("Como você quer ser chamado?")).toBeTruthy();
  });

  it("começa com os campos vazios e com placeholders", () => {
    render(<LoginPage mode="cadastro" />);
    const nome = screen.getByLabelText("Como você quer ser chamado?") as HTMLInputElement;
    const email = screen.getByLabelText("E-mail") as HTMLInputElement;
    const senha = screen.getByLabelText("Senha") as HTMLInputElement;
    expect([nome.value, email.value, senha.value]).toEqual(["", "", ""]);
    expect([nome.placeholder, email.placeholder, senha.placeholder]).toEqual(["Arthur", "voce@faculdade.edu.br", "••••••••"]);
  });

  it("Criar conta cadastra, entra e vai para o onboarding", async () => {
    const register = vi.spyOn(authRepository, "register");
    render(<LoginPage mode="cadastro" />);
    fireEvent.change(screen.getByLabelText("Como você quer ser chamado?"), { target: { value: "Arthur" } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "Senha123!" } });
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "nova@faculdade.edu.br" } });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Criar conta" })));
    expect(register).toHaveBeenCalledWith(expect.objectContaining({ name: "Arthur", email: "nova@faculdade.edu.br" }));
    expect(push).toHaveBeenCalledWith("/onboarding");
  });

  it("não mostra a opção de demo (versão do hackathon, 28/11/2026)", () => {
    render(<LoginPage mode="cadastro" />);
    expect(screen.queryByRole("button", { name: /demo/i })).toBeNull();
  });
});

describe("login sem dados de exemplo importados", () => {
  it("a tela não importa core/data/example-data (os valores do protótipo ficam na própria tela)", () => {
    const src = readFileSync(`${process.cwd()}/src/modules/auth/pages/login.page.tsx`, "utf8");
    expect(src).not.toContain("example-data");
  });
});

describe("W04 cadastro: termos (28/11/2026)", () => {
  it("avisa que criar a conta aceita os Termos e a Política, com os links", () => {
    render(<LoginPage mode="cadastro" />);
    expect(screen.getByText(/Ao criar a conta, você aceita os/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Termos de uso" }).getAttribute("href")).toBe("/termos");
    expect(screen.getByRole("link", { name: "Política de privacidade" }).getAttribute("href")).toBe("/privacidade");
  });

  it("o login não mostra o aviso", () => {
    render(<LoginPage mode="login" />);
    expect(screen.queryByText(/Ao criar a conta/)).toBeNull();
  });
});


describe("W04 cadastro: requisitos da senha (28/11/2026)", () => {
  const items = () => within(screen.getByRole("list", { name: "Requisitos da senha" })).getAllByRole("listitem");
  const pending = () => items().filter((li) => li.getAttribute("data-ok") === "false").map((li) => li.textContent);

  it("mostra a lista de requisitos e atualiza enquanto digita", () => {
    render(<LoginPage mode="cadastro" />);
    expect(pending()).toHaveLength(5);
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "A" } });
    expect(pending()).toEqual(["Pelo menos 8 caracteres", "Uma letra minúscula", "Um número", "Um caractere especial (ex.: ! @ # $)"]);
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "Senha123!" } });
    expect(pending()).toEqual([]);
  });

  it("Criar conta com senha fraca diz o que falta e não cadastra", async () => {
    const register = vi.spyOn(authRepository, "register");
    render(<LoginPage mode="cadastro" />);
    fireEvent.change(screen.getByLabelText("Como você quer ser chamado?"), { target: { value: "Arthur" } });
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "nova@faculdade.edu.br" } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "a" } });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Criar conta" })));
    expect(screen.getByRole("alert").textContent).toBe(
      "Sua senha ainda precisa ter: pelo menos 8 caracteres, uma letra maiúscula, um número e um caractere especial (ex.: ! @ # $).",
    );
    expect(register).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });

  it("depois do aviso, a mensagem acompanha a senha e some quando ela fica completa", async () => {
    render(<LoginPage mode="cadastro" />);
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "a" } });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Criar conta" })));
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "Abcdefgh1" } });
    expect(screen.getByRole("alert").textContent).toBe("Sua senha ainda precisa ter: um caractere especial (ex.: ! @ # $).");
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "Abcdefgh1!" } });
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("o login não mostra os requisitos", () => {
    render(<LoginPage mode="login" />);
    expect(screen.queryByLabelText("Requisitos da senha")).toBeNull();
  });
});
