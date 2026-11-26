import type Cliente from "./Cliente";
import ValorInvalidoError from "./exceptions/ValorInvalidoError";
import ContaBloqueadaError from "./exceptions/ContaBloqueadaError";
import SaldoInsuficienteError from "./exceptions/SaldoInsuficienteError";
import LimiteDiarioError from "./exceptions/LimiteDiarioError";

export default class Conta {
  private saldo: number;
  private bloqueada = false;
  private sacadoHoje = 0;

  constructor(
    public titular: Cliente,
    public numero: string,
    public agencia: string,
    saldoInicial: number,
    private limiteDiario: number,
    public dataAbertura = new Date(),
  ) {
    if (!Number.isFinite(saldoInicial) || saldoInicial < 0) {
      throw new ValorInvalidoError(saldoInicial);
    }
    if (!Number.isFinite(limiteDiario) || limiteDiario <= 0) {
      throw new ValorInvalidoError(limiteDiario);
    }
    this.saldo = saldoInicial;
  }

  sacar(valor: number): void {
    if (!Number.isFinite(valor) || valor <= 0) throw new ValorInvalidoError(valor);
    if (this.bloqueada) throw new ContaBloqueadaError(this.numero);
    if (valor > this.saldo) throw new SaldoInsuficienteError(valor - this.saldo);
    if (this.sacadoHoje + valor > this.limiteDiario) throw new LimiteDiarioError(this.limiteDiario);
    this.saldo -= valor;
    this.sacadoHoje += valor;
  }

  depositar(valor: number): void {
    if (!Number.isFinite(valor) || valor <= 0) throw new ValorInvalidoError(valor);
    this.saldo += valor;
  }

  consultarSaldo(): number { return this.saldo; }
  bloquear(): void { this.bloqueada = true; }
  desbloquear(): void { this.bloqueada = false; }
}