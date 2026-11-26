import type { CanalNotificacao } from "./CanalNotificacao";
import type { Cliente } from "./Cliente";
export declare class Sms implements CanalNotificacao {
    enviar(cliente: Cliente, mensagem: string): void;
}
//# sourceMappingURL=Sms.d.ts.map