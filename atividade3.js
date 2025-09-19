const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let original = [];
let contador = 0;

function lerNumero() {
  rl.question(`Digite o número inteiro e positivo ${contador + 1} de 10: `, (input) => {
    const numero = parseInt(input);

    if (isNaN(numero) || numero <= 0) {
      console.log("Por favor, digite um número inteiro **positivo** válido.");
      lerNumero();
    } else {
      original.push(numero);
      contador++;

      if (contador < 10) {
        lerNumero();
      } else {
        // Criar o vetor modificado conforme a regra
        let modificado = original.map((valor, indice) => {
          if (indice % 2 === 0) {
            return valor / 2;
          } else {
            return valor * 3;
          }
        });

        // Imprimir os vetores
        console.log("\nVetor original:");
        console.log(original.join(", "));

        console.log("\nVetor modificado:");
        console.log(modificado.join(", "));

        rl.close();
      }
    }
  });
}

lerNumero();
