const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Qual é o seu nome? ",(nome) =>  {
  console.log(`Olá, ${nome}! Seja bem-vindo(a) ao curso Transforme-se!`);
        rl.question("Qual é a sua atividade favorita?", function(atividade){
            console.log(`Que legal ${nome}! Sua atividade favorita é ${atividade}!`);
            rl.question("Qual é a sua comida favorita? ", function(comida){
                console.log(`Sua comida favorita é ${comida}!`);
                rl.question("Digite a primeira nota:", function(nota1){
                    rl.question("Digite a segunda nota:", function(nota2){
                        let media = (Number(nota1) + Number(nota2)) / 2;
                        console.log("A média é: " + media);
                        rl.close();
                    })
                })
            })
        })
    })

