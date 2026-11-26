"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Conta = void 0;
const ErroBanco_1 = require("./ErroBanco");
class Conta {
    _titular;
    _numero;
    _agencia;
    _limiteDiario;
    _dataAbertura;
    _saldo;
    _bloqueada = false;
    _sacadoHoje = 0;
    constructor(_titular, _numero, _agencia, saldoInicial, _limiteDiario, _dataAbertura = new Date()) {
        this._titular = _titular;
        this._numero = _numero;
        this._agencia = _agencia;
        this._limiteDiario = _limiteDiario;
        this._dataAbertura = _dataAbertura;
        if (!_numero.trim() || !_agencia.trim()) {
            throw new Error("Número e agência são obrigatórios.");
        }
        if (!Number.isFinite(saldoInicial) || saldoInicial < 0) {
            throw new ErroBanco_1.ValorInvalidoError(saldoInicial);
        }
        this.validarLimite(_limiteDiario);
        this._saldo = saldoInicial;
    }
    get titular() {
        return this._titular;
    }
    get numero() {
        return this._numero;
    }
    get agencia() {
        return this._agencia;
    }
    get dataAbertura() {
        return new Date(this._dataAbertura);
    }
    get saldo() {
        return this._saldo;
    }
    get bloqueada() {
        return this._bloqueada;
    }
    get limiteDiario() {
        return this._limiteDiario;
    }
    set limiteDiario(novo) {
        this.validarLimite(novo);
        this._limiteDiario = novo;
    }
    get sacadoHoje() {
        return this._sacadoHoje;
    }
    sacar(valor) {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ErroBanco_1.ValorInvalidoError(valor);
        }
        if (this._bloqueada) {
            throw new ErroBanco_1.ContaBloqueadaError(this._numero);
        }
        if (valor > this._saldo) {
            throw new ErroBanco_1.SaldoInsuficienteError(valor - this._saldo);
        }
        if (this._sacadoHoje + valor > this._limiteDiario) {
            throw new ErroBanco_1.LimiteDiarioError(this._limiteDiario);
        }
        this._saldo -= valor;
        this._sacadoHoje += valor;
    }
    depositar(valor) {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ErroBanco_1.ValorInvalidoError(valor);
        }
        this._saldo += valor;
    }
    consultarSaldo() {
        return this._saldo;
    }
    bloquear() {
        this._bloqueada = true;
    }
    desbloquear() {
        this._bloqueada = false;
    }
    reiniciarLimiteDiario() {
        this._sacadoHoje = 0;
    }
    validarLimite(limite) {
        if (!Number.isFinite(limite) || limite <= 0) {
            throw new ErroBanco_1.ValorInvalidoError(limite);
        }
    }
}
exports.Conta = Conta;
//# sourceMappingURL=Conta.js.map