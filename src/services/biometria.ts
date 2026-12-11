import * as LocalAuthentication from "expo-local-authentication";

// regra 3: os textos moram num objeto só
const MOTIVOS: Record<string, string> = {
  user_cancel: "Você cancelou.",
  not_enrolled: "Cadastre uma digital.",
  lockout: "Muitas tentativas. Espere.",
  passcode_not_set: "O celular não tem nem PIN.",
  authentication_failed: "A digital não bateu.",
  not_available: "A digital não está disponível.",
};

export type ResultadoDigital = { ok: true } | { ok: false; motivo: string };

const MOTIVO_DESCONHECIDO = "Não deu para confirmar a digital.";

export function explicarErro(codigo: string) {
  return MOTIVOS[codigo] ?? MOTIVO_DESCONHECIDO;
}

export const validarBiometria = async () => {
  // 1. Tem o sensor? (leitor de digital, câmera do rosto)
  const temLeitor = await LocalAuthentication.hasHardwareAsync();

  if (!temLeitor) return false;

  return await LocalAuthentication.isEnrolledAsync();
};

export async function pedirDigital(
  mensagem: string,
): Promise<ResultadoDigital> {
  const resultado = await LocalAuthentication.authenticateAsync({
    promptMessage: mensagem,
    cancelLabel: "Cancelar",
  });

  if (resultado.success) return { ok: true };

  return { ok: false, motivo: explicarErro(resultado.error) };
}
