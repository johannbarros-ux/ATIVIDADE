// PARTE 1 — Preparação
console.log("JavaScript carregado!");


// PARTE 2 — Variáveis e tipos
const nomeAluno = "João";
let idadeAluno = 16;
const matriculado = true;

console.log("Nome:", nomeAluno);
console.log("Idade:", idadeAluno);
console.log("Matriculado:", matriculado);

console.log("Tipo do nome:", typeof nomeAluno);
console.log("Tipo da idade:", typeof idadeAluno);
console.log("Tipo de matriculado:", typeof matriculado);


// PARTE 3 — Operadores
let numero1 = 10;
let numero2 = 5;

console.log("Soma:", numero1 + numero2);
console.log("Subtração:", numero1 - numero2);
console.log("Multiplicação:", numero1 * numero2);
console.log("Divisão:", numero1 / numero2);
console.log("Resto da divisão:", numero1 % numero2);

// O primeiro número é maior que o segundo?
console.log("O primeiro é maior?", numero1 > numero2);

// Os números são estritamente iguais?
console.log("São estritamente iguais?", numero1 === numero2);


// PARTE 4 — Entrada e conversão
const n1 = Number(prompt("PARTE 4 — Digite o primeiro número:"));
const n2 = Number(prompt("PARTE 4 — Digite o segundo número:"));

console.log("Soma dos valores:", n1 + n2);
console.log("Tipo de n1:", typeof n1);
console.log("Tipo de n2:", typeof n2);

// Uma entrada inválida, como "abc", resulta em NaN.


// PARTE 5.1 — Maioridade
const idadeVerificacao = Number(prompt("PARTE 5.1 — Digite uma idade:"));

if (idadeVerificacao >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}


// PARTE 5.2 — Classificação de nota
const nota = Number(prompt("PARTE 5.2 — Digite uma nota de 0 a 100:"));

if (nota >= 90) {
    console.log("Excelente");
} else if (nota >= 70) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}


// PARTE 5.3 — Número par ou ímpar
const numeroParImpar = Number(prompt("PARTE 5.3 — Digite um número inteiro:"));

if (numeroParImpar % 2 === 0) {
    console.log("Par");
} else {
    console.log("Ímpar");
}


// PARTE 6 — Depuração
const idadeDepuracao = Number(prompt("PARTE 6 — Digite uma idade:"));

if (idadeDepuracao === 18) {
    console.log("Tem exatamente 18 anos");
} else {
    console.log("Idade diferente de 18");
}

console.log(idadeDepuracao);


// DESAFIO FINAL — Situação do aluno
const nome = prompt("DESAFIO FINAL — Digite o nome do aluno:");
const nota1 = Number(prompt("Digite a primeira nota:"));
const nota2 = Number(prompt("Digite a segunda nota:"));

const media = (nota1 + nota2) / 2;

let situacao;

if (media >= 70) {
    situacao = "Aprovado";
} else {
    situacao = "Reprovado";
}

console.log(`Aluno: ${nome} | Média: ${media} | Situação: ${situacao}`);
