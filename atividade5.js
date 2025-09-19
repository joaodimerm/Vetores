const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tamanho = 20;
let vetor1 = [];
let vetor2 = [];

let index = 0;


function lerVetor() {
  if (index < tamanho) {
    rl.question(`Digite o ${index + 1}º número do vetor 1: `, (res1) => {
      let num1 = parseInt(res1, 10);
      if (isNaN(num1)) {
        console.log("Por favor, digite um número inteiro válido.");
        return lerVetor(); // repete a leitura
      }

      rl.question(`Digite o ${index + 1}º número do vetor 2: `, (res2) => {
        let num2 = parseInt(res2, 10);
        if (isNaN(num2)) {
          console.log("Por favor, digite um número inteiro válido.");
          return lerVetor(); // repete a leitura
        }

        vetor1.push(num1);
        vetor2.push(num2);
        index++;
        lerVetor(); // próxima iteração
      });
    });
  } else {
    processarVetores();
    rl.close();
  }
}


function processarVetores() {
  let soma = [];
  let diferenca = [];
  let multiplicacao = [];

  for (let i = 0; i < tamanho; i++) {
    soma.push(vetor1[i] + vetor2[i]);
    diferenca.push(vetor1[i] - vetor2[i]);
    multiplicacao.push(vetor1[i] * vetor2[i]);
  }

  console.log("\nVetor 1:", vetor1);
  console.log("Vetor 2:", vetor2);
  console.log("Soma:", soma);
  console.log("Diferença:", diferenca);
  console.log("Multiplicação:", multiplicacao);
}

// Inicia a leitura
lerVetor();
