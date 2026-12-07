import { recadoSchema } from "../src/schemas/recado";

const recadoValido = {
  nome: "Ana",
  tipo: "Elogio" as const,
  mensagem: "Gostei do seu perfil",
  querResposta: false,
  email: "",
};

describe("recadoSchema", () => {
  test("recado válido passa", () => {
    expect(recadoSchema.safeParse(recadoValido).success).toBe(true);
  });

  test("nome curto não passa", () => {
    const resultado = recadoSchema.safeParse({
      ...recadoValido,
      nome: "An",
    });

    expect(resultado.success).toBe(false);
  });

  test("mensagem curta não passa", () => {
    const resultado = recadoSchema.safeParse({
      ...recadoValido,
      mensagem: "Oi",
    });

    expect(resultado.success).toBe(false);
  });

  test("e-mail é obrigatório quando quer resposta", () => {
    const resultado = recadoSchema.safeParse({
      ...recadoValido,
      querResposta: true,
      email: "",
    });

    expect(resultado.success).toBe(false);
  });

  test("sem resposta o e-mail vazio passa", () => {
    expect(recadoSchema.safeParse(recadoValido).success).toBe(true);
  });
});
