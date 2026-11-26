import type { CanalNotificacao } from "./CanalNotificacao";
import { Conta } from "./Conta";
export declare class Cliente {
    private readonly _nome;
    private readonly _cpf;
    private _endereco;
    private _renda;
    private _canalPreferido;
    private readonly _contas;
    constructor(_nome: string, _cpf: string, _endereco: string, _renda: number, _canalPreferido: CanalNotificacao);
    get nome(): string;
    get cpf(): string;
    get endereco(): string;
    set endereco(novo: string);
    get renda(): number;
    set renda(nova: number);
    get canalPreferido(): CanalNotificacao;
    set canalPreferido(novo: CanalNotificacao);
    get contas(): readonly Conta[];
    abrirConta(numero: string, agencia: string, saldoInicial?: number, limiteDiario?: number): Conta;
    notificar(mensagem: string): void;
}
//# sourceMappingURL=Cliente.d.ts.map