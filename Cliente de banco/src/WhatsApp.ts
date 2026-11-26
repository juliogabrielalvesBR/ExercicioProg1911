import type { CanalNotificacao } from "./CanalNotificacao";
import type { Cliente } from "./Cliente";

export default class WhatsApp implements CanalNotificacao {
  enviar(cliente: Cliente, mensagem: string): void {
    console.log(`[WhatsApp para ${cliente.nome}]: ${mensagem}`);
  }
}
