const  readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
 rl.question("Digite a temperatura em celsius:", (celsius) => {
    rl.question("Digite a temperatura fahrenheit:", (fahrenheit)=>{   

       let conversaoCF = Number(celsius)*1.8 + 32;
       let conversaoFC = (Number(fahrenheit) - 32) / 1.8;

       console.log(`${celsius}C° equivale ${conversaoCF.toFixed(2)}`);
       console.log(`${fahrenheit}F° equivale ${conversaoFC.toFixed(2)}`);


        rl.close()
    })
 })
 