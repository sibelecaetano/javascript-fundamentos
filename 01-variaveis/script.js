//Exercício 01: Variáveis e operações básicas
const nome = "Sibele";
const sobrenome = "Lino Caetano";
const anoNascimento = 1997;

const anoAtual = new Date().getFullYear(); //obtém o ano atual usando o objeto Date
const nomeCompleto = `${nome} ${sobrenome}`; //concatenação de strings usando template literals
const idade = anoAtual - anoNascimento; 

console.log(`Nome completo: ${nomeCompleto}`);
console.log(`Idade: ${idade} anos`);