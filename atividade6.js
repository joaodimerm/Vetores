const readline = require('readline');

// Interface de leitura do terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numeros = [];


function lerNumeros() {
  rl.question("Digite um número inteiro (ou pressione ENTER para finalizar): ", (entrada) => {
    if (entrada.trim() === '') {
      organizarNumeros();
      rl.close();
      return;
    }

    const numero = parseInt(entrada, 10);
    if (isNaN(numero)) {
      console.log("Por favor, digite um número inteiro válido.");
    } else {
      numeros.push(numero);
    }

    lerNumeros();
  });
}


function organizarNumeros() {
  const pares = numeros.filter(n => n % 2 === 0).sort((a, b) => a - b);
  const impares = numeros.filter(n => n % 2 !== 0).sort((a, b) => b - a);

  const resultado = pares.concat(impares);

  console.log("\nNúmeros originais:", numeros);
  console.log("Números organizados (pares crescentes + ímpares decrescentes):");
  console.log(resultado);
}

// Iniciar leitura
console.log("Digite números inteiros. Pressione ENTER em branco para finalizar.");
lerNumeros();
