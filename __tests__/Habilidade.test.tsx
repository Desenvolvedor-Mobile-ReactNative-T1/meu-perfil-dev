import { fireEvent, render, screen } from "@testing-library/react-native";
import { Habilidade } from "../src/components/Habilidade";

describe("Habilidade", () => {
  test("mostra nome e nível", async () => {
    await render(<Habilidade nome="JavaScript" nivel="Avançado" />);

    expect(screen.getByText("JavaScript")).toBeOnTheScreen();
    expect(screen.getByText("Avançado")).toBeOnTheScreen();
  });

  test("favorita mostra a estrela", async () => {
    await render(<Habilidade nome="JavaScript" nivel="Avançado" favorita />);

    expect(screen.getByText("⭐")).toBeOnTheScreen();
  });

  test("sem favorita não mostra a estrela", async () => {
    await render(<Habilidade nome="JavaScript" nivel="Básico" />);

    expect(screen.queryByText("⭐")).toBeNull();
  });

  test("tocar chama o onPress", async () => {
    const aoTocar = jest.fn();

    await render(
      <Habilidade nome="JavaScript" nivel="Avançado" onPress={aoTocar} />,
    );

    await fireEvent.press(screen.getByText("JavaScript"));

    expect(aoTocar).toHaveBeenCalledTimes(1);
  });
});
