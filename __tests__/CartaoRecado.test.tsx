import { fireEvent, render, screen } from "@testing-library/react-native";
import { CartaoRecado, type RecadoCard } from "../src/components/CartaoRecado";

const recado: RecadoCard = {
  nome: "Bia",
  tipo: "Elogio",
  mensagem: "Seu perfil ficou ótimo!",
};

describe("CartaoRecado", () => {
  test("mostra nome, tipo e mensagem", async () => {
    await render(<CartaoRecado recado={recado} />);

    expect(screen.getByText("Bia · Elogio")).toBeOnTheScreen();
    expect(screen.getByText("Seu perfil ficou ótimo!")).toBeOnTheScreen();
  });

  test("visitante: não aparece o ✕", async () => {
    await render(<CartaoRecado recado={recado} />);

    expect(screen.queryByText("✕")).toBeNull();
  });

  test("dono: o ✕ aparece e chama o onRemover", async () => {
    const remover = jest.fn();

    await render(<CartaoRecado recado={recado} onRemover={remover} />);

    await fireEvent.press(screen.getByText("✕"));

    expect(remover).toHaveBeenCalledTimes(1);
  });

  test("pendente mostra aguardando envio", async () => {
    await render(<CartaoRecado recado={{ ...recado, pendente: true }} />);

    expect(screen.getByText("⏳ aguardando envio")).toBeOnTheScreen();
  });

  test("enviado não mostra aguardando envio", async () => {
    await render(<CartaoRecado recado={recado} />);

    expect(screen.queryByText("⏳ aguardando envio")).toBeNull();
  });
});
