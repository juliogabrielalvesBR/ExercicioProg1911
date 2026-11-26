"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cliente = void 0;
const ErroBanco_1 = require("./ErroBanco");
const Conta_1 = require("./Conta");
class Cliente {
    _nome;
    _cpf;
    _endereco;
    _renda;
    _canalPreferido;
    _contas = [];
    constructor(_nome, _cpf, _endereco, _renda, _canalPreferido) {
        this._nome = _nome;
        this._cpf = _cpf;
        this._endereco = _endereco;
        this._renda = _renda;
        this._canalPreferido = _canalPreferido;
        if (!_nome.trim())
            throw new Error("Nome não pode ser vazio.");
        if (!_cpf.trim())
            throw new Error("CPF não pode ser vazio.");
        this.endereco = _endereco;
        this.renda = _renda;
    }
    get nome() {
        return this._nome;
    }
    get cpf() {
        return this._cpf;
    }
    get endereco() {
        return this._endereco;
    }
    set endereco(novo) {
        if (!novo.trim())
            throw new Error("Endereço não pode ser vazio.");
        this._endereco = novo;
    }
    get renda() {
        return this._renda;
    }
    set renda(nova) {
        if (!Number.isFinite(nova) || nova < 0) {
            throw new ErroBanco_1.ValorInvalidoError(nova);
        }
        this._renda = nova;
    }
    get canalPreferido() {
        return this._canalPreferido;
    }
    set canalPreferido(novo) {
        this._canalPreferido = novo;
    }
    get contas() {
        return [...this._contas];
    }
    abrirConta(numero, agencia, saldoInicial = 0, limiteDiario = 1000) {
        const conta = new Conta_1.Conta(this, numero, agencia, saldoInicial, limiteDiario);
        this._contas.push(conta);
        return conta;
    }
    notificar(mensagem) {
        this._canalPreferido.enviar(this, mensagem);
    }
}
exports.Cliente = Cliente;
//# sourceMappingURL=Cliente.js.map