import type { CanalNotificacao } from "./CanalNotificacao";
import type { Cliente } from "./Cliente";

export default class Sms implements CanalNotificacao {
  enviar(cliente: Cliente, mensagem: string): void {
    console.log(`[SMS para ${cliente.nome}]: ${mensagem}`);
  }
}
