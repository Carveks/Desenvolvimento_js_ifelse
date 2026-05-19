
//VARIÁVEIS
/*
LET     -> Quando o valor da varíavel pode mudar, usamos "let"
VAR     -> Forma antiga - evitar usar (está sendo descontinuado por muito problemas)
CONST   -> Quando o valor da varíavel NÃO pode mudar, usamos "const"
*/
/*
let nome = "Caio";
const idade = 25;
var cidade = "São Paulo";

// console.log() -> Imprime os valores na tela
console.log(nome);
console.log(idade);

//Trocando informações da variável com "let"
nome = "Késsia";
console.log(nome);

//Trocando informações da variável com "const"
// idade = "30";
// console.log(idade);

//imrpimindo valores juntos
console.log(nome + cidade);

//Imprimindo valores junto com texto
console.log( "Nome:  " + nome + ", Cidade: " + cidade);

//Interpolação
console.log(`Nome: ${nome}, Cidade:${cidade}`);
*/

/*
//Tipos primitivos

//String (Texto)
let mensagem = "Olá, mundo!";
console.log(typeof mensagem);

// Number (número)
let idade = 30;
let temperatura = 36.5;
console.log(typeof idade);
console.log(typeof temperatura);

//Boolean (booleano -> verdadeiro / falso)
let estaChovendo = true;
console.log(typeof estaChovendo);

// Undefined -> Quando não definimos um valor para uma variável

let nome;
console.log(typeof nome);

//Null / object -> usado para a ausência intencional de um valor
let endereco = null;
console.log(typeof endereco);

//Conversão dos tipos
//Conversão implícita (automática)

let soma = "5" + 3;
let sub = "5" - 3;

console.log(typeof soma);
console.log(soma); //53 String
console.log(typeof sub)
console.log(sub) // 2 Number

//Conversão explicíta
//Converter string para número
let numero = "42";
let convertido = Number(numero)

//Converter número para string
let numero2 = 100;
let texto = String(numero2);
*/

// Operadores Relacionais 
/*
    >   MAIOR QUE
    <   MENOR QUE 
    >=  MAIOR OU IGUAL 
    <=  MENOR OU IGUAL 
    ==  IGUALDADE (ignora tipo)
    === IGUALDADE ESTRITRA  (verifica tipo)
    != DIFERENTE (ignora tipo)
    !== DIFERENTE ESTRITO (verifica tipo) 
*/

//Exemplo 
// console.log (10 > 5); //True
// console.log(10 < 5); //False

// console.log(5 == "5") //True
// console.log(5 === "5") //False -> Compara o valor e o tipo

//Operadores Matemático
/*
    +   SOM
    -   SUBTRAÇÃO
    /   DIVISÃO
    %   RESTO DA DIVISÃO
    **  POTÊNCIA 
*/

//Exemplo
// let a = 10;
// let b = 5;

// console.log(a + b); //Soma
// console.log(a - b); //Subtração
// console.log(a * b); //Multiplicação
// console.log(a / b); //Divisão

// //Resto
// console.log(a % b); //Resto da divisão
// console.log(a ** b); //Potência

//Operadores lógicos
/*  
    &&(AND) -> OPERADOR E
    || (OR) -> OPERADOR OU
    !(NOT)  -> OPERADOR NÃO (negaçâo)
*/

//Operador &&
//Só retorna verdadeiro quando todas as condições forem verdadeiras
// let num1 = 5
// let num2 = 5
// let num3 = 10
// console.log(num1 == num2 && num3 > num2); //true

// //Operador ||
// //Retorna verdadeiro se pelo menos uma das condições forem verdadeiras
// let num4 = 9
// console.log(num1 == num4 || num1 == num2); //true

// //Operador !(não)
// //inverte a condição, se é verdadeiro -> vira falso e vice e versa
// let logado = false;
// console.log(!logado); //true
// console.log(!(5!=3)); //false

//ARRAY

// let frutas = ["maçã", "banana", "uva"];
// //Lista completa de frutas
// console.log(frutas);
// //Imprimindo a fruta na posião 1
// console.log([1]);
// //Imprimindo o tamanho da lista 

// console.log(length)

//Objetos 
// let pessoa = {
//     nome: "Juca",
//     idade: "28",

// };

// //Imprime a pessoa completa
// console.log(pessoa);

// //Imprime somente o nome da pessoa
// console.log(pessoa.nome)

// //Imprime somente  a idade da pessoa
// console.log(pessoa.idade)

//Recebendo dados do usuário
// let nome = prompt("Digite seu nome: ")
// alert(`Olá, ${nome}`)

// function mensagem (){
// alert("Olá, seja bem vindo(a)!")
// }
