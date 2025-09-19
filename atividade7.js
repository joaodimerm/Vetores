const readline = require('readline');

// Cria a interface de leitura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function lerVetor(mensagem, callback) {
  rl.question(mensagem, (entrada) => {
  
    const vetor = entrada.trim().split(/\s+/).map(Number);

    // Verifica se todos os valores são válidos
    if (vetor.some(isNaN)) {
      console.log("Por favor, digite apenas números inteiros separados por espaço.");
      return lerVetor(mensagem, callback); // repete a leitura
    }

    callback(vetor);
  });
}

// Função para comparar os vetores
function vetoresIguais(v1, v2) {
  if (v1.length !== v2.length) return false;

  for (let i = 0; i < v1.length; i++) {
    if (v1[i] !== v2[i]) return false;
  }

  return true;
}

// Início do programa
console.log("Digite os dois vetores de números inteiros (valores separados por espaço):");

lerVetor("Vetor 1: ", (vetor1) => {
  lerVetor("Vetor 2: ", (vetor2) => {
    const iguais = vetoresIguais(vetor1, vetor2);

    console.log("\nVetor 1:", vetor1);
    console.log("Vetor 2:", vetor2);

    if (iguais) {
      console.log("✅ Os vetores são iguais.");
    } else {
      console.log("❌ Os vetores são diferentes.");
    }

    rl.close();
  });
});
