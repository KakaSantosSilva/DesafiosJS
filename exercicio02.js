//2) Faça um programa que receba N (Quantidade  de números) e seus respectivos valores
//imprima o maior número par e o menor número ímpar


const { gets, print } = require('./funcoes_auxiliares02')

const conjunto = gets();

//Crie array para separar os conjuntos impares e pares

const numerosPares = [];
const numerosImpares = []

//For para separar impar de Par

for (let i = 0; i < conjunto; i++) {
    const numeroSorteado = gets()
    if (numeroSorteado % 2 === 0) {
        numerosPares.push(numeroSorteado);
    } else {
        numerosImpares.push(numeroSorteado)
    }

}

//For para descobrir o maior número par

let maiorNumeroPar = numerosPares[0];

for (let i = 1; i < numerosPares.length; i++) {
    if (numerosPares[i] > maiorNumeroPar) {
        maiorNumeroPar = numerosPares[i];

    }

}


//For para descobrir o menor número ímpar
//recebe o primeiro valor do array para fazer a verificação

let menorNumeroImpar = numerosImpares[0]

for (let i = 1; i < numerosImpares.length; i++) {
    if(numerosImpares[i] < menorNumeroImpar){
        menorNumeroImpar = numerosImpares[i]
    }
}

print(maiorNumeroPar)
print(menorNumeroImpar)