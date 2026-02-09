//Exercício 01: Variáveis e operações básicas
const nome = "Sibele";
const sobrenome = "Lino Caetano";
const anoNascimento = 1997;

const anoAtual = new Date().getFullYear();
const nomeCompleto = `${nome} ${sobrenome}`;
const idade = anoAtual - anoNascimento;

console.log(`Nome completo: ${nomeCompleto}`);
console.log(`Idade: ${idade} anos`);