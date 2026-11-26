import type { CanalNotificacao } from "./CanalNotificacao";
import ValorInvalidoError from "./exceptions/ValorInvalidoError";
import Conta from "./Conta";

export default class Cliente {
  private readonly _contas: Conta[] = [];

  constructor(
    private readonly _nome: string,
    private readonly _cpf: string,
    private _endereco: string,
    private _renda: number,
    private _canalPreferido: CanalNotificacao
  ) {
    if (!_nome.trim()) throw new Error("Nome não pode ser vazio.");
    if (!_cpf.trim()) throw new Error("CPF não pode ser vazio.");
    this.endereco = _endereco;
    this.renda = _renda;
  }

  get nome(): string {
    return this._nome;
  }

  get cpf(): string {
    return this._cpf;
  }

  get endereco(): string {
    return this._endereco;
  }

  set endereco(novo: string) {
    if (!novo.trim()) throw new Error("Endereço não pode ser vazio.");
    this._endereco = novo;
  }

  get renda(): number {
    return this._renda;
  }

  set renda(nova: number) {
    if (!Number.isFinite(nova) || nova < 0) {
      throw new ValorInvalidoError(nova);
    }
    this._renda = nova;
  }

  get canalPreferido(): CanalNotificacao {
    return this._canalPreferido;
  }

  set canalPreferido(novo: CanalNotificacao) {
    this._canalPreferido = novo;
  }

  get contas(): readonly Conta[] {
    return [...this._contas];
  }

  abrirConta(
    numero: string,
    agencia: string,
    saldoInicial = 0,
    limiteDiario = 1000
  ): Conta {
    const conta = new Conta(this, numero, agencia, saldoInicial, limiteDiario);
    this._contas.push(conta);
    return conta;
  }

  notificar(mensagem: string): void {
    this._canalPreferido.enviar(this, mensagem);
  }
}
