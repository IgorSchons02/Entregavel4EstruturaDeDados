import promptSync from "prompt-sync";
import { binarySearch } from "./search/binary-search.js";
import { linearSearch } from "./search/linear-search.js";
import { sentinelSearch } from "./search/sentinel-search.js";
import { bubbleSort } from "./sort/bubble-sort.js";
import { insertionSort } from "./sort/insertion-sort.js";
import { HashTable } from "./structs/hash-table.js";
import { Queue } from "./structs/queue.js";
import { Stack } from "./structs/stack.js";

const prompt = promptSync();

const enun = `
O que você quer fazer?
[rc] Registrar cliente na fila
[ac] Atender o próximo cliente
[mc] Mostrar clientes atendidos (a-z)
[pc] Procurar cliente da fila pelo nome
[uc] Ver último cliente atendido
[rq] Mostrar relatório e sair
`.trim();

const clientesFila = new Queue(); // inicia a fila de clientes
const clientesAtendidos = new Stack(); //inicia a pilha de clientes atendidos
let totalAtendidos = 0; // inicia o contador de clientes atendidos

while (true) {
  console.log(enun);
  const acao = prompt("Ação: ").toLowerCase();

  if (acao === "rc") {
    // coloca o cliente na fila
    const nome = prompt("Nome do cliente: ");
    clientesFila.enqueue(nome); // registra o cliente na fila
    console.log(`Cliente ${nome} adicionado à fila.`);
  } else if (acao === "ac") {
    // atende o cliente
    if (clientesFila.isEmpty()) {
      console.log("Não há clientes na fila."); //para se a fila estiver vazia
    } else {
      const cliente = clientesFila.dequeue(); // remove o cliente da fila
      clientesAtendidos.push(cliente); // adiciona o cliente na pilha de atendidos
      totalAtendidos++; // aumenta o contador de atendidos
      console.log(`Cliente ${cliente} atendido.`);
    }
  } else if (acao === "mc") {
    const atendidos = clientesAtendidos.toArray(); // pega os clientes atendidos e coloca em um array
    if (atendidos.length === 0) {
      console.log("Nenhum cliente foi atendido ainda.");
    } else {
      const sorted = bubbleSort([...atendidos]); // ordena os clientes atendidos em ordem alfabética
      console.log("Clientes atendidos (em ordem alfabética):");
      sorted.forEach((cliente) => console.log(cliente)); // mostra os clientes atendidos
    }
  } else if (acao === "pc") {
    const nome = prompt("Nome do cliente para buscar: ");
    const fila = clientesFila.toArray(); // pega os clientes da fila e coloca em um array
    const index = binarySearch(bubbleSort([...fila]), nome); // ordena a fila e busca o cliente com busca binária
    if (index !== -1) {
      console.log(`Cliente ${nome} está na fila.`);
    } else {
      console.log(`Cliente ${nome} não está na fila.`);
    }
  } else if (acao === "uc") {
    const ultimoCliente = clientesAtendidos.peek(); // pega o último da pilha de atendidos
    if (ultimoCliente) {
      console.log(`Último cliente atendido: ${ultimoCliente}`);
    } else {
      console.log("Nenhum cliente foi atendido ainda.");
    }
  } else if (acao === "rq") {
    console.log("\n=== Relatório Final ===");
    console.log(`Total de clientes atendidos: ${totalAtendidos}`);
    console.log("Clientes ainda na fila:");
    clientesFila.print();
    console.log("Saindo!");
    process.exit();
  } else {
    console.log("Ação inválida!");
  }
  console.log("");
}
