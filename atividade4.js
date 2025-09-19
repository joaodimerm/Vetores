const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let nomes = [];
let contador = 0;

function lerNome() {
  rl.question(`Digite o nome ${contador + 1} de 10: `, (input) => {
    const nome = input.trim();

    if (nome === "") {
      console.log("Por favor, digite um nome válido.");
      lerNome();
    } else {
      nomes.push(nome);
      contador++;

      if (contador < 10) {
        lerNome();
      } else {
        // Após os 10 nomes, pede um nome para buscar
        rl.question("\nDigite um nome para buscar: ", (busca) => {
          const nomeBuscado = busca.trim();

          if (nomes.includes(nomeBuscado)) {
            console.log("\nACHEI");
          } else {
            console.log("\nNÃO ACHEI");
          }

          rl.close();
        });
      }
    }
  });
}

lerNome();
