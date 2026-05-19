
/*ATIVIDADE 01

let idade = Number(prompt("Digite sua idade: "))
if(idade < 18){
    console.log("Você é menor de idade")
}
else {
    console.log("Você é maior de idade")
}*/


/*ATIVIDADE 02
let num = Number(prompt("Digite um número: "))
if(num > 0){
    console.log("Seu número é positivo")
}
else if (num === 0) {
    console.log("Digite outro número")
}
else {
    console.log("Seu número é negativo")
}
*/ 

/*ATIVIDADE 03 

let nota = Number(prompt("Digite sua nota de '0 até 100':" ))
    if (nota >= 60){
        alert("Aprovado")
    } 
    else {
        alert("Reprovado")
    }
*/

/* ATIVIDADE 04


let num = Number(prompt("Digite um número: "))
if(num > 0){
    console.log("Seu número é positivo")
}
else if (num === 0) {
    console.log("Seu número é zero")
}
else {
    console.log("Seu número é negativo")
}
*/

/*ATIVIDADE 05

let idade = Number(prompt("Digite sua idade: "))
if (idade >= 0 && idade <= 12){
    alert("Criança")
}
else if(idade >= 13 && idade <= 17 ){
    alert("Adolescente")
}
else {
    alert("Você é adulto")
}
*/

/*ATIVIDADE 06

let num = Number(prompt("Digite um número: "))
if(num % 2 === 0){
    alert("Seu número é par")
}
else {
    alert("Seu número é ímpar")
}
*/

//---INTERMEDIÁRIO---//

/*ATIVIDADE 01
let num1 = Number(prompt("Insira um número: "))
let num2 = Number(prompt("Insira um número: "))
let op = prompt("Digite qual operação deseja fazer(+,-,* ou /): ")
if(op === "-"){
    res = num1 - num2
    alert(res)
}
else if (op === "+"){
     res = num1 + num2
    alert(res)
}
else if (op === "*"){
    res = num1 * num2
    alert(res)
}
else if (op === "/"){
    res = num1 / num2
    alert(res)
}
else{
    alert("Digite um símbolo válido")
}
*/

/*ATIVIDADE 02

let num1 = Number(prompt("Insira um número: "))
let num2 = Number(prompt("Insira outro número: "))
let num3 = Number(prompt("Insira o último número: "))

if(num1 > num2 && num1 > num3){
    alert(num1)
}
else if(num2 > num1 && num2 >num3){
    alert(num2)
}
else {
    alert(num3)
}
*/


/*ATIVIDADE 03
var valor = Number(prompt("Qual o valor da compra"))
if(valor > 100){
    var res = (valor * 10) / 100
    resultado = valor - res 
    alert("Seu produto será" + resultado )
}
else {
    alert("Seu produto será " + valor)
}
*/

/*ATIVIDADE 04

let usuario = prompt("Digite o seu usuário:")
let senha = Number(prompt("Digite sua senha:"))
if(usuario == "admin" && senha == "1234"){
    alert("Login bem-sucedido")
}
else {
    alert("Acesso negado")
}
*/



//---AVANÇADO---//

/* ATIVIDADE 01 

var valorCompra = Number(prompt("Valor de sua compra: "))

if(valorCompra === 100){
    alert("Seu frete será GRATIS")
}
else if (valorCompra === 50){
    alert("Seu frete será no valor de 10 reais")
}
else {
    alert("Seu frete será no valor de 20 reais")
}
*/

/* ATIVIDADE 02

var idade = Number(prompt("Diga-me sua idade"))
var temConvite = prompt("Você tem convite ?")
if(idade >= 18 || temConvite === "Sim" ){
    alert("Pode entrar")
}
else {
    alert("Barrado")
}
*/

/*ATIVIDADE 03 
var nota = Number(prompt("Digite sua nota, de 0 a 100: "))
if (nota >= 90 && nota <= 100){
    alert("A")
}
else if (nota >= 80 && nota <= 89){
    alert("B")
}
else if (nota >= 70 && nota <= 79){
    alert("C")
}
else if (nota >= 60 && nota <= 69){
    alert("D")
}
else if (nota<60){
    alert("F")
}
else {
    alert("Digite um valor dentro do especifícado")
}
*/

/*ATIVIDADE 04

let alt = Number(prompt("Em CMs, Digite sua altura: "))
let peso = Number(prompt("Digite seu peso atual: "))
let altMetros = alt / 100;
let res = peso / (altMetros * altMetros);
if(res < 18.5){
    alert("Abaixo do peso")
}
else if(res >= 18.5 && res <=24.9){
    alert("Peso normal")
}
else if(res >= 25 && res <= 29.9){
    alert("Sobrepeso")
}
else{
    alert("Obesidade")
}
*/
/*ATIVIDADE 04

var estoque = Number(prompt("Digite a quantidade de produtos: "))
if (estoque > 10){
    alert("Produto disponível")
}
else if (estoque >= 1 && estoque <=10){
    alert("Últimas unidades")
}
else {
    alert("Esgotado")
}
*/


