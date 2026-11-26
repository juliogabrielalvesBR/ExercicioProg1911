import App from "./App";
import Cliente from "./Cliente";
import Email from "./Email";
import Sms from "./Sms";
import WhatsApp from "./WhatsApp";
import ContaBloqueadaError from "./exceptions/ContaBloqueadaError";
import LimiteDiarioError from "./exceptions/LimiteDiarioError";
import SaldoInsuficienteError from "./exceptions/SaldoInsuficienteError";
import ValorInvalidoError from "./exceptions/ValorInvalidoError";
import type { CanalNotificacao } from "./CanalNotificacao";
import type Conta from "./Conta";

function criarCliente(
  nome: string,
  canal: CanalNotificacao,
  numeroConta: string,
  saldo: number,
  limiteDiario: number
): { cliente: Cliente; conta: Conta } {
  const cliente = new Cliente(
    nome,
    `${numeroConta}-CPF`,
    `Rua ${nome}`,
    3000,
    canal
  );
  const conta = cliente.abrirConta(numeroConta, "001", saldo, limiteDiario);
  return { cliente, conta };
}

function tentarSaque(conta: Conta, valor: number): void {
  try {
    conta.sacar(valor);
    console.log(
      `Saque de R$ ${valor.toFixed(2)} realizado. ` +
      `Saldo atual: R$ ${conta.consultarSaldo().toFixed(2)}.`
    );
  } catch (erro) {
    if (
      erro instanceof ValorInvalidoError ||
      erro instanceof ContaBloqueadaError ||
      erro instanceof SaldoInsuficienteError ||
      erro instanceof LimiteDiarioError
    ) {
      conta.titular.notificar(erro.message);
      return;
    }
    throw erro;
  }
}

console.log("\n1) Valor inválido (dois exemplos)");
const invalido1 = criarCliente("Ana", new Sms(), "0001", 500, 300);
const invalido2 = criarCliente("Bruno", new Email(), "0002", 500, 300);
tentarSaque(invalido1.conta, 0);
tentarSaque(invalido2.conta, -50);

console.log("\n2) Conta bloqueada (dois exemplos)");
const bloqueada1 = criarCliente("Carla", new App(), "0003", 500, 300);
const bloqueada2 = criarCliente("Diego", new WhatsApp(), "0004", 500, 300);
bloqueada1.conta.bloquear();
bloqueada2.conta.bloquear();
tentarSaque(bloqueada1.conta, 50);
tentarSaque(bloqueada2.conta, 100);

console.log("\n3) Saldo insuficiente (dois exemplos)");
const insuficiente1 = criarCliente("Eva", new Sms(), "0005", 100, 500);
const insuficiente2 = criarCliente("Fabio", new Email(), "0006", 40, 500);
tentarSaque(insuficiente1.conta, 150);
tentarSaque(insuficiente2.conta, 75);

console.log("\n4) Limite diário excedido (dois exemplos)");
const limite1 = criarCliente("Gabi", new App(), "0007", 500, 100);
const limite2 = criarCliente("Heitor", new WhatsApp(), "0008", 500, 200);
tentarSaque(limite1.conta, 80);
tentarSaque(limite1.conta, 30);
tentarSaque(limite2.conta, 150);
tentarSaque(limite2.conta, 60);

console.log("\n5) Saque realizado (dois exemplos)");
const sucesso1 = criarCliente("Iara", new Sms(), "0009", 500, 300);
const sucesso2 = criarCliente("Joao", new Email(), "0010", 400, 300);
tentarSaque(sucesso1.conta, 100);
tentarSaque(sucesso2.conta, 200);

console.log("\n6) Depósito e consulta de saldo");
sucesso1.conta.depositar(50);
sucesso2.conta.depositar(25);
for (const exemplo of [sucesso1, sucesso2]) {
  console.log(
    `Saldo de ${exemplo.cliente.nome}: ` +
    `R$ ${exemplo.conta.consultarSaldo().toFixed(2)}.`
  );
}
