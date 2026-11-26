export default class ValorInvalidoError extends Error {
  constructor(valor: number) {
    super(`Valor inválido: ${valor}. Informe um valor maior que zero.`);
    this.name = "ValorInvalidoError";
  }
}
