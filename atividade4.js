const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número:",function(valor){
    console.log("Você digitou:", valor);
    console.log("Tipo:",typeof valor);
    let numero = Number(valor)
    console.log("Como número",numero)
    console.log("Tipo agora:",typeof numero)
    rl.close();
})
