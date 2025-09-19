const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let original = [];
let contador = 0;

function lerNumero() {
  rl.question(`Digite o número inteiro ${contador + 1} de 10: `, (input) => {
    const numero = parseInt(input);

    if (isNaN(numero)) {
      console.log("Por favor, digite um número inteiro válido.");
      lerNumero();
    } else {
      original.push(numero);
      contador++;

      if (contador < 10) {
        lerNumero();
      } else {
        const invertido = [...original].reverse(); // Cria o vetor invertido

        // Exibe os vetores
        console.log("\nVetor original:");
        console.log(original.join(", "));

        console.log("\nVetor invertido:");
        console.log(invertido.join(", "));

        rl.close();
      }
    }
  });
}

lerNumero();
