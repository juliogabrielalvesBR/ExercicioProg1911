export default class LimiteDiarioError extends Error {
  constructor(readonly limite: number) {
    super(`Limite diário excedido. O limite é R$ ${limite.toFixed(2)}.`);
    this.name = "LimiteDiarioError";
  }
}
