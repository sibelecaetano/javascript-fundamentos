//Exercício 02 - Tipos de Dados Essenciais

//Tipos de dados primitivos

//1. Dados básicos
const nome = "Sibele"; //string
const idade = 27; //number (inteiro)
const altura = 1.65; //number (float)
const temHabilitacao = true; //boolean

// 2. Valores especiais

let indefinido; //undefined
const resposta = null; //null

// 3. Datas

const anoAtual = new Date().getFullYear(); //number (obtém o ano atual usando o objeto Date)
const anoNascimento = anoAtual - idade; //number (calculando o ano de nascimento)

//4. Conversões de tipos
const alturaString = String(altura); //string (convertendo number para string)
const idadeString = String(idade); //string (convertendo number para string)
const temResposta = Boolean(resposta); //boolean (convertendo null para boolean)

//5. Exibindo os resultados no console (verificação)

console.log(typeof altura); //number
console.log(typeof alturaString); //string
console.log(temResposta); //false (em null é considerado falsy)

if (idade >= 18) {
    console.log("Você é maior de idade.");
} else {
    console.log("Você é menor de idade.");
}