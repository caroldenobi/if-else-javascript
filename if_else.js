//if-else
    //condicionais permite executar diferentes tipos de blocos

//EXECÍCIO 1 
let numero = -3;
if (numero >= 0){
    console.log("Seu número é positivo!");
}else{
    console.log("Seu número é negativo!");
}

//EXERCÍCIO 2 
let idade = 18; 
if (idade >= 18){
    console.log("você é maior de idade!");
}else{
    console.log("você é menor de idade!");
}

//EXERCÍCIO 3
let numeros= 10;

if (numeros % 2 === 0) {
    console.log("O número é par");
} else {
    console.log("O número é ímpar");
}

//EXERCÍCIO 4
let nota = 7;
if (nota >= 6){
    console.log("voce esta aprovado");
}else{
    console.log("voce foi reprovado");
}

//EXERCÍCIO 5
let idade2 = 17; 
if (idade2 >= 16){
    console.log("você pode votar nas eleições!");
}else{
    console.log("você não pode votar nas eleições!");
}

//EXERCÍCIO 6
let senha = "1234";
if(senha === "1234"){
    console.log("acesso permitido");
}else{
    console.log("acesso negado");
}

//EXERCÍCIO 7
let temperatura = 21;
if(temperatura >= 25){
    console.log("Está quente hoje!");
}else{
    console.log("Está frio hoje!");
}

//EXERCÍCIO 8
let altura = 21;
if(altura >= 1.40){
    console.log("Você pode entrar no brinquedo!");
}else{
    console.log("Você não pode entrar no brinquedo!");
}

//EXERCÍCIO 9
let numero2 = -3;
if (numero2 >= 0){
    console.log("Seu número é positivo!");
}else if(numero === 0){
    ("Seu nnúmero é zero!")
}else{
    console.log("Seu número é negativo!");
}

//EXERCÍCIO 10
let nota2 = 7;
if (nota2 >= 9){
    console.log("Excelente");
}else if (nota2 >= 7){
    console.log("Bom");
}else if (numero === 6){
    console.log("Regular");
}else{
    console.log("Reprovado");
}

//EXERCÍCIO 11
let dirigir = 19; 
let cnh = true;
if (dirigir >= 18 && cnh === true ){
    console.log("você pode dirigir!");
}else{
    console.log("você não pode dirigir!");
}

//EXERCÍCIO 12
let desconto = 220; 
if (desconto >= 100){
    console.log("você ganhou um desconto!");
}else{
    console.log("você não teve desconto!");
}

//EXERCÍCIO 13
let usuario = "admin"; 
let senha2 = 1234;
if (usuario === "admin" && senha2 === 1234){
    console.log("acesso permitido!");
}else{
    console.log("acesso negativo!");
}

//EXERCÍCIO 14
let filmeIdade = 17; 
if (filmeIdade >= 16){
    console.log("você pode assistir!");
}else{
    console.log("você não assistir!");
}

//EXERCÍCIO 15
let semaforo = "verde"
if (semaforo === "verde"){
    console.log("pode passar");
}else if(semaforo === "amarelo"){
    console.log("atenção");
}else if (semaforo === "vermelho"){
    console.log("pare");
}