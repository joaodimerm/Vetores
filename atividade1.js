const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numeros = [];
let contador = 0;

function lerNumero() {
  rl.question(`Digite o número inteiro ${contador + 1} de 10: `, (input) => {
    const numero = parseInt(input);

    if (isNaN(numero)) {
      console.log("Por favor, digite um número inteiro válido.");
      lerNumero(); // Tenta novamente
    } else {
      numeros.push(numero);
      contador++;

      if (contador < 10) {
        lerNumero(); // Continua lendo
      } else {
        // Exibe o vetor nos dois sentidos
        console.log("\nVetor na ordem normal:");
        console.log(numeros.join(", "));

        console.log("\nVetor na ordem inversa:");
        console.log(numeros.slice().reverse().join(", "));

        rl.close();
      }
    }
  });
}

lerNumero();
