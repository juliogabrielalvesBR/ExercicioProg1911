import type { CanalNotificacao } from "./CanalNotificacao";
import type { Cliente } from "./Cliente";

export default class Email implements CanalNotificacao {
  enviar(cliente: Cliente, mensagem: string): void {
    console.log(`[E-mail para ${cliente.nome}]: ${mensagem}`);
  }
}
