export default class SaldoInsuficienteError extends Error {
  constructor(readonly falta: number) {
    super(`Saldo insuficiente. Faltam R$ ${falta.toFixed(2)} para o saque.`);
    this.name = "SaldoInsuficienteError";
  }
}
