//Exercício 03 - Estruturas Condicionais

const nome = "Sibele";
const idade = 28;
const inscrita = true;

// Verificando se a pessoa é maior de idade
if (!inscrita) {
    console.log (`${nome}, o acesso foi negado. Inscreva-se para ter acesso.`);
}   else if ( idade < 18 ) {
    console.log (`${nome}, o acesso foi negado. Você precisa ser maior de idade para ter acesso.`);}
    else {
    console.log (`${nome}, o acesso foi concedido. Seja bem-vinda!`);
}

function verificarAcesso (nome, idade, inscrita) {
    if (!inscrita) {
        return `${nome}, o acesso foi negado. Inscreva-se para ter acesso. `;
    }
    if (idade < 18) {
        return `${nome}, o acesso foi negado. Você precisa ser maior de idade para ter acesso. `;
    }

    return `${nome}, o acesso foi concedido. Seja bem-vinda!`;
}

console.log(verificarAcesso(nome, idade, inscrita));

// combinando mais de uma condição usando operadores lógicos

