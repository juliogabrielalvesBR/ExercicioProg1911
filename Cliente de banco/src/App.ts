import type { CanalNotificacao } from "./CanalNotificacao";
import type Cliente from "./Cliente";

export default class App implements CanalNotificacao {
  enviar(cliente: Cliente, mensagem: string): void {
    console.log(`[Notificação do app para ${cliente.nome}]: ${mensagem}`);
  }
}
