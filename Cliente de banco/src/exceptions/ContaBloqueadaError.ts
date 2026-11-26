export default class ContaBloqueadaError extends Error {
  constructor(numero: string) {
    super(`Conta ${numero} bloqueada. Saque não realizado.`);
    this.name = "ContaBloqueadaError";
  }
}
