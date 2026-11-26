export declare class ErroBanco extends Error {
    constructor(mensagem: string);
}
export declare class ValorInvalidoError extends ErroBanco {
    constructor(valor: number);
}
export declare class ContaBloqueadaError extends ErroBanco {
    constructor(numero: string);
}
export declare class SaldoInsuficienteError extends ErroBanco {
    readonly falta: number;
    constructor(falta: number);
}
export declare class LimiteDiarioError extends ErroBanco {
    readonly limite: number;
    constructor(limite: number);
}
//# sourceMappingURL=ErroBanco.d.ts.map