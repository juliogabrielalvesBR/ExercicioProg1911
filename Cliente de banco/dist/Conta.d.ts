import type { Cliente } from "./Cliente";
export declare class Conta {
    private readonly _titular;
    private readonly _numero;
    private readonly _agencia;
    private _limiteDiario;
    private readonly _dataAbertura;
    private _saldo;
    private _bloqueada;
    private _sacadoHoje;
    constructor(_titular: Cliente, _numero: string, _agencia: string, saldoInicial: number, _limiteDiario: number, _dataAbertura?: Date);
    get titular(): Cliente;
    get numero(): string;
    get agencia(): string;
    get dataAbertura(): Date;
    get saldo(): number;
    get bloqueada(): boolean;
    get limiteDiario(): number;
    set limiteDiario(novo: number);
    get sacadoHoje(): number;
    sacar(valor: number): void;
    depositar(valor: number): void;
    consultarSaldo(): number;
    bloquear(): void;
    desbloquear(): void;
    reiniciarLimiteDiario(): void;
    private validarLimite;
}
//# sourceMappingURL=Conta.d.ts.map