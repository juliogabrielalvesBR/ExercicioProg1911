"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LimiteDiarioError = exports.SaldoInsuficienteError = exports.ContaBloqueadaError = exports.ValorInvalidoError = exports.ErroBanco = void 0;
class ErroBanco extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = new.target.name;
    }
}
exports.ErroBanco = ErroBanco;
class ValorInvalidoError extends ErroBanco {
    constructor(valor) {
        super(`Valor inválido: ${valor}. Informe um valor maior que zero.`);
    }
}
exports.ValorInvalidoError = ValorInvalidoError;
class ContaBloqueadaError extends ErroBanco {
    constructor(numero) {
        super(`Conta ${numero} bloqueada. Saque não realizado.`);
    }
}
exports.ContaBloqueadaError = ContaBloqueadaError;
class SaldoInsuficienteError extends ErroBanco {
    falta;
    constructor(falta) {
        super(`Saldo insuficiente. Faltam R$ ${falta.toFixed(2)} para o saque.`);
        this.falta = falta;
    }
}
exports.SaldoInsuficienteError = SaldoInsuficienteError;
class LimiteDiarioError extends ErroBanco {
    limite;
    constructor(limite) {
        super(`Limite diário excedido. O limite é R$ ${limite.toFixed(2)}.`);
        this.limite = limite;
    }
}
exports.LimiteDiarioError = LimiteDiarioError;
//# sourceMappingURL=ErroBanco.js.map