const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Qual nome do evento?",function(nome){
    console.log(nome);
    rl.question("Números de jogadores:", function(valor){
        console.log(valor);
        rl.question("Quantos números já foram sorteados?",function(valor){
            console.log(valor);
                rl.question("Qual número é maior ou menor que 38:",function(valor){
                    console.log(valor);
                    rl.close()
                })
        })
    })
})
